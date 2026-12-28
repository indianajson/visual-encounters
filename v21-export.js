/* VisualEncounters V2.1: server-source grounded export formats. */
(function (root) {
    'use strict';

    const PACKAGE_DIRECTORY = 'assets/ezlibs-assets/ezencounters/';
    const ENCOUNTER_DIRECTORY = 'encounters/';
    const CATEGORIES = ['encounters', 'special_encounters', 'bosses'];
    const TARGET_LABELS = {
        liberations: 'Nebulous Liberations',
        ezencounters: 'EZEncounters',
        endless_runner: 'Endless Runner'
    };
    const TARGET_DESCRIPTIONS = {
        liberations: 'Shared ezencounters.zip for all missions. No battle rewards. Freedom missions default to three turns. Tiled must select this base area and its named encounters.',
        ezencounters: 'Area encounter table and standard ezencounters.zip. Rewards, enemy fallback rewards and battle properties are preserved.',
        endless_runner: 'Same encounter table as EZEncounters, keyed by the Runner base-area ID. Runner floor sections/overrides are configured in Tiled.'
    };
    const ENEMY_FIELDS = [
        'name', 'rank', 'rank_override', 'nickname', 'health', 'max_hp', 'starting_hp', 'scale',
        'attack_multiplier', 'defense_multiplier'
    ];
    const ENCOUNTER_FIELDS = [
        'name', 'path', 'weight', 'enemies', 'obstacles', 'positions',
        'obstacle_positions', 'player_positions', 'tiles', 'teams', 'freedom_mission',
        'no_battle_rewards', 'rewards', 'music', 'persistent_health', 'no_results'
    ];
    const MATRIX_FIELDS = ['positions', 'player_positions', 'obstacle_positions', 'teams', 'tiles'];
    const TOP_LEVEL_FIELDS = ['rewards', 'enemy_rewards', 'persistent_health'];

    function mapIdentity(value) {
        const name = String(value || '').trim();
        if (!name || !/^[A-Za-z0-9][A-Za-z0-9 _-]*$/.test(name)) {
            throw new Error('Enter the exact base area name (letters, numbers, spaces, _ or -, no path or .tmx).');
        }
        if (name.length > 90) throw new Error('Area name must be at most 90 characters.');
        const slug = name.toLowerCase().replace(/\s+/g, '-');
        return {
            name, slug,
            encounterFile: ENCOUNTER_DIRECTORY + name + '.lua',
            clientPath: '/server/' + PACKAGE_DIRECTORY + 'ezencounters.zip'
        };
    }

    function grid(rows, label, min, max, required) {
        if (rows === undefined && !required) return undefined;
        if (!Array.isArray(rows) || rows.length !== 3) throw new Error(label + ': expected exactly three rows.');
        return rows.map((row, rowIndex) => {
            if (!Array.isArray(row) || row.length !== 6) throw new Error(label + ' row ' + (rowIndex + 1) + ': expected six columns.');
            return row.map(value => {
                const n = Number(value);
                if (!Number.isInteger(n) || n < min || n > max) throw new Error(label + ': invalid grid index ' + String(value));
                return n;
            });
        });
    }

    function prepareTable(data, options) {
        options = options || {};
        const target = options.target || 'liberations';
        if (!Object.prototype.hasOwnProperty.call(TARGET_LABELS, target)) throw new Error('Unknown export target: ' + target);
        const identity = options.identity || mapIdentity(data.area_id);
        const forLiberation = target === 'liberations';
        const minSteps = Number(data.minimum_steps_before_encounter ?? 80);
        const chance = Number(data.encounter_chance_per_step ?? 0.05);
        if (!Number.isInteger(minSteps) || minSteps < 0) throw new Error('Minimum steps must be a non-negative integer.');
        if (!Number.isFinite(chance) || chance < 0 || chance > 1) throw new Error('Encounter chance must be between 0 and 1.');
        const output = { minimum_steps_before_encounter: minSteps, encounter_chance_per_step: chance };
        if (!forLiberation) for (const key of TOP_LEVEL_FIELDS) {
            if (data[key] !== undefined) output[key] = data[key];
        }
        const names = new Set();
        for (const category of CATEGORIES) {
            const entries = data[category] || [];
            if (!Array.isArray(entries)) throw new Error(category + ' must be an array of encounters.');
            output[category] = entries.map((original, index) => {
                if (!original || typeof original !== 'object' || Array.isArray(original)) throw new Error(category + '[' + index + '] must be an encounter table.');
                const name = String(original.name || '').trim();
                if (!name || !/^[A-Za-z0-9_ -]+$/.test(name)) throw new Error(category + '[' + index + '] needs a valid encounter name.');
                if (names.has(name)) throw new Error('Duplicate encounter name: ' + name + ' (across categories).');
                names.add(name);
                const enemies = Array.isArray(original.enemies) ? original.enemies : [];
                if (enemies.length < 1 || enemies.length > 9) throw new Error(name + ': expected 1–9 enemies.');
                const clean = {};
                for (const key of ENCOUNTER_FIELDS) if (original[key] !== undefined) clean[key] = original[key];
                clean.name = name;
                clean.path = identity.clientPath;
                clean.weight = Number(original.weight ?? 10);
                if (!Number.isFinite(clean.weight) || clean.weight < 0) throw new Error(name + ': invalid weight.');
                clean.enemies = enemies.map((raw, i) => {
                    const enemy = {};
                    for (const key of ENEMY_FIELDS) if (raw && raw[key] !== undefined) enemy[key] = raw[key];
                    if (typeof enemy.name !== 'string' || !/^[A-Za-z_][A-Za-z0-9_]*$/.test(enemy.name)) {
                        throw new Error(name + ' enemy ' + (i + 1) + ': invalid EZEncounters alias.');
                    }
                    const rank = Number(enemy.rank ?? 1);
                    // The verified EZEncounters client uses 1-based rank indices
                    // into the [0..7] character rank table. Never export rank 0.
                    if (!Number.isInteger(rank) || rank < 1 || rank > 8) {
                        throw new Error(name + ' enemy ' + (i + 1) + ': rank must be 1..8 (1=V1, 8=Nightmare).');
                    }
                    enemy.rank = rank;
                    if (enemy.rank_override !== undefined) {
                        const override = Number(enemy.rank_override);
                        if (!Number.isInteger(override) || override < 0 || override > 7) {
                            throw new Error(name + ' enemy ' + (i + 1) + ': rank_override must be 0..7 (engine index).');
                        }
                        enemy.rank_override = override;
                    }
                    for (const key of ['health', 'starting_hp', 'max_hp']) if (enemy[key] !== undefined) {
                        const n = Number(enemy[key]);
                        if (!Number.isInteger(n) || n <= 0) throw new Error(name + ': ' + key + ' must be positive integer.');
                        enemy[key] = n;
                    }
                    if (enemy.max_hp !== undefined) {
                        const effectiveHealth = enemy.health !== undefined ? enemy.health : enemy.starting_hp;
                        if (effectiveHealth !== undefined && effectiveHealth > enemy.max_hp) {
                            throw new Error(name + ': starting health exceeds max_hp.');
                        }
                    }
                    if (enemy.health !== undefined && enemy.starting_hp !== undefined
                        && enemy.health !== enemy.starting_hp) {
                        throw new Error(name + ': health and starting_hp specify different values. Choose one.');
                    }
                    for (const key of ['scale', 'attack_multiplier', 'defense_multiplier']) if (enemy[key] !== undefined) {
                        const n = Number(enemy[key]);
                        if (!Number.isFinite(n) || (key === 'scale' ? n <= 0 : n < 0)) throw new Error(name + ': invalid ' + key);
                        enemy[key] = n;
                    }
                    return enemy;
                });
                clean.positions = grid(original.positions, name + ' enemy positions', 0, enemies.length, true);
                const placed = new Set();
                for (const row of clean.positions) for (const slot of row) if (slot > 0) {
                    if (placed.has(slot)) throw new Error(name + ': duplicate position index ' + slot + '; each enemy needs a separate record.');
                    placed.add(slot);
                }
                if (placed.size !== enemies.length) throw new Error(name + ': every enemy must be placed exactly once on the 3×6 grid.');
                clean.player_positions = grid(original.player_positions || [[0,0,0,0,0,0],[0,1,0,0,0,0],[0,0,0,0,0,0]], name + ' player positions', 0, 1, true);
                const playerCount = clean.player_positions.flat().filter(Boolean).length;
                if (playerCount !== 1) throw new Error(name + ': place exactly one player marker.');
                for (let y = 0; y < 3; y++) for (let x = 0; x < 6; x++) {
                    if (clean.player_positions[y][x] && clean.positions[y][x]) throw new Error(name + ': player and enemy occupy the same cell.');
                }
                const manual = !!((options.manualDefaults || {})[category] || original.manual_battlefield_override === true);
                clean.obstacles = Array.isArray(original.obstacles) ? original.obstacles : [];
                if (manual) {
                    clean.teams = grid(original.teams, name + ' teams', 1, 2, true);
                    clean.tiles = grid(original.tiles, name + ' tiles', 1, 18, true);
                    clean.obstacle_positions = grid(original.obstacle_positions || Array.from({length:3}, () => Array(6).fill(0)), name + ' obstacle positions', 0, clean.obstacles.length, true);
                } else {
                    delete clean.teams;
                    delete clean.tiles;
                    delete clean.obstacle_positions;
                }
                if (forLiberation) {
                    if (original.freedom_mission && original.freedom_mission.enabled === false) {
                        // Explicit non-Freedom battles are supported by the
                        // same server payload; only missing settings default to 3.
                        delete clean.freedom_mission;
                    } else {
                        const turns = Number(original.freedom_mission && (original.freedom_mission.turn_count ?? original.freedom_mission.turns) || 3);
                        if (!Number.isInteger(turns) || turns < 1) throw new Error(name + ': freedom turn_count must be positive.');
                        clean.freedom_mission = { enabled: true, turn_count: turns, player_can_flip: false };
                    }
                    clean.no_battle_rewards = true;

                    delete clean.rewards;
                    delete clean.persistent_health;
                    delete clean.no_results;
                } else {
                    if (!clean.freedom_mission || clean.freedom_mission.enabled === false) {
                        delete clean.freedom_mission;
                    } else {
                        const fm = clean.freedom_mission;
                        clean.freedom_mission = {enabled: true, turn_count: Number(fm.turn_count ?? fm.turns ?? 3), player_can_flip: !!fm.player_can_flip};
                    }
                    if (clean.no_battle_rewards !== true) delete clean.no_battle_rewards;
                }
                return clean;
            });
        }
        return output;
    }

    root.VisualEncountersV21 = {
        mapIdentity, prepareTable, TARGET_LABELS, TARGET_DESCRIPTIONS, PACKAGE_DIRECTORY
    };
})(typeof window !== 'undefined' ? window : globalThis);
