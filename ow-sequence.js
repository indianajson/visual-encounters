// Beta only. Local axes are right and forward, in tiles. No scripts in map data.
(function(root){
'use strict';
const copy=v=>JSON.parse(JSON.stringify(v));
const line=n=>Array.from({length:n},(_,i)=>[0,i+1]);
const cross=[[0,0],[0,1],[1,0],[0,-1],[-1,0]];
const square=Array.from({length:9},(_,i)=>[i%3-1,Math.floor(i/3)-1]);
const ring=square.filter(([x,y])=>x||y);
const fan=n=>Array.from({length:n},(_,j)=>Array.from({length:2*j+1},(_,i)=>[i-j,j+1])).flat();
const phase=(effect='thunder',cells=[[0,0]],origin='target',travel='burst',damage=20)=>({origin,travel,effect,cells,damage,warning:400,ms:350,repeatHit:false});
const action=(props={})=>copy({v:1,kind:'cast',move:'stay',steps:2,target:'nearest',condition:'always',hp:50,minimum:2,cooldown:0,range:6,back:false,slot:'A',skin:'cloud',control:'auto',turns:3,place:'target',drift:'stay',reach:3,heal:10,phases:[phase()],...props});
const presets={
 'Storm cloud':action({kind:'spawn',drift:'hunt',phases:[phase('thunder',cross)]}),
 'Deploy relay':action({kind:'spawn',control:'manual',turns:4,place:'front'}),
 'Discharge relay':action({kind:'command',range:5,phases:[phase('thunder',cross),{...phase('wind_burst',square),repeatHit:true}]}),
 'Walking sentry':action({kind:'spawn',skin:'sentry',place:'front',slot:'B',drift:'hunt',reach:5,phases:[phase('shockwave',line(4),'actor','bend')]}),
 'Delayed mine':action({kind:'spawn',skin:'prog',turns:1,reach:1,phases:[phase('cannon_burst',square,'actor','burst',35)]}),
 'Turning seeker':action({phases:[phase('shockwave',line(4),'actor','bend')]}),
 'Arrow and burst':action({move:'align',phases:[phase('arrow',line(4),'actor','path'),{...phase('arrow_impact',cross,'last'),repeatHit:true}]}),
 'Expanding gust':action({target:'most',phases:[phase('wind_burst',fan(1),'actor'),phase('wind_burst',fan(2),'actor'),phase('thunder',fan(3),'actor')]}),
 'Shockwave':action({move:'align',phases:[phase('shockwave',line(3),'actor','path')]}),
 'Snowfall':action({range:4,move:'approach',phases:[phase('snowball',[...ring,[-1,2],[0,2],[1,2]],'actor','fall',40)]}),
 'Charge ring':action({range:4,move:'approach',phases:[phase('cannon_burst',ring,'actor')]}),
 'Ambush and return':action({range:10,move:'ambush',back:true,phases:[phase('sword_arc',[[0,1]],'actor','burst',60)]}),
 'Whip and retreat':action({range:10,move:'adjacent',back:true,phases:[phase('sword_arc',[[0,1]],'actor','burst',18)]}),
 'Target strike':action({range:2,phases:[phase('thunder',[[0,0]],'target','burst',25)]}),
 'Mend ally':action({kind:'heal',cooldown:1}),
 'Close distance':action({kind:'move',move:'approach',range:12})
};
const sets={ 'Storm keeper':['Discharge relay','Deploy relay','Shockwave','Close distance'],
 'Cloud shepherd':['Storm cloud','Turning seeker','Close distance'],
 'Sentry master':['Walking sentry','Arrow and burst','Close distance'],
 'Frost charge':['Snowfall','Close distance'],
 'Support scout':['Mend ally','Whip and retreat','Close distance'],
 'Ambusher':['Ambush and return','Close distance'] };
const kinds={cast:'Attack',spawn:'Spawn entity',command:'Command entity',move:'Move only',heal:'Heal ally or self'};
const moves={stay:'Stay',approach:'Approach',align:'Align',adjacent:'Any adjacent tile',ambush:'Ambush · above or left'};
const controls={auto:'Automatic',manual:'Owner orders'};
function validate(q,effects){
 const choice=(v,opts)=>{if(!opts.split(' ').includes(v))throw Error('Unknown sequence option '+v)};
 const num=(v,min,max)=>{if(!Number.isInteger(v)||v<min||v>max)throw Error('Expected an integer from '+min+' to '+max)};
 if(q.v!==1||typeof q.back!=='boolean'||!Array.isArray(q.phases))throw Error('Unsupported sequence version');
 choice(q.kind,Object.keys(kinds).join(' '));choice(q.move,Object.keys(moves).join(' '));
 choice(q.target,'nearest farthest weakest most');choice(q.condition,'always low crowd alone');
 choice(q.skin,'cloud sentry prog');choice(q.control,'auto manual');choice(q.drift,'stay hunt follow');choice(q.slot,'A B C');choice(q.place,'self target front');
 for(const k of ['range','reach'])num(q[k],1,32);
 num(q.hp,1,100);num(q.minimum,1,9);num(q.heal,1,100);num(q.steps,0,3);num(q.turns,1,12);num(q.cooldown,0,12);num(q.phases.length,1,8);
 let count=0,ms=0;
 for(const p of q.phases){
  if(!Array.isArray(p.cells)||typeof p.repeatHit!=='boolean')throw Error('Invalid phase');
  choice(p.origin,'actor target last');choice(p.travel,'burst path bend fall');
  if(!Object.hasOwn(effects,p.effect)&&p.effect!=='snowball')throw Error('Missing effect '+p.effect);
  num(p.damage,0,9999);num(p.warning,0,3000);num(p.ms,100,3000);num(p.cells.length,1,16);
  for(const a of p.cells){num(a[0],-8,8);num(a[1],-8,8)}
  const n=p.travel==='bend'?8:p.cells.length;
  count+=n;ms+=p.warning+(['path','bend'].includes(p.travel)?n*Math.max(340,p.ms):p.ms);
 }
 if(count>48||ms>20000||JSON.stringify(q).length>12000)throw Error('Reduce to 48 cells and 20 seconds per action');
 return ms;
}
const summary=q=>[kinds[q.kind],['spawn','command'].includes(q.kind)?q.slot:'',q.kind==='spawn'?controls[q.control]+' · '+q.turns+' turns':'',q.kind==='command'?'From entity':moves[q.move],q.condition==='always'?'':q.condition,q.cooldown?'CD '+q.cooldown:''].filter(Boolean).join(' · ');
function project(q,t,blocked){
 const [x,y]=t,dx=Math.abs(x)>Math.abs(y)?Math.sign(x):0,dy=dx?0:y>0?1:-1;
 let last=[0,0],result=[];
 for(const s of q.phases){
  const o=s.origin==='target'?t:s.origin==='last'?last:[0,0];
  let points=s.cells.map(([a,b])=>[o[0]+dx*b-dy*a,o[1]+dy*b+dx*a]),path=['path','bend'].includes(s.travel);
  if(s.travel==='bend'){
   let u=0,v=0;points=[];
   for(let i=0;i<8&&(u!==x||v!==y);i++){
    if(dx&&u!==x)u+=Math.sign(x-u);else if(v!==y)v+=Math.sign(y-v);else u+=Math.sign(x-u);
    points.push([u,v]);
   }
  }
  const cells=[];
  for(const p of points){if(blocked.has(p.join())){if(path)break;continue}cells.push(p);last=p}
  if(cells.length)result.push({s,cells,path});
  if(path&&cells.length<points.length)break;
 }
 return result;
}
function edit({form,preview,q,doc,shapes,save,dev,effects,uses,onClose}){
 const node=(tag,text,cls)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n};
 const btn=(text,fn,cls)=>{const b=node('button',text,cls);b.type='button';b.onclick=fn;return b};
 let active=0,mode='paint',target=[1,-3],blocked=new Set(),timer,step=0;
 const layers=[...doc.querySelectorAll('layer')].filter(l=>l.querySelector('data[encoding="csv"]')&&!l.querySelector('chunk'));
 let layer=-1,cx=0,cy=0;
 function applyTerrain(){
  blocked.clear();
  if(layer<0)return;
  const l=layers[layer],w=+l.getAttribute('width'),h=+l.getAttribute('height');
  const tiles=l.querySelector('data').textContent.trim().split(',').map(Number);
  for(let j=-24;j<=24;j++)for(let i=-24;i<=24;i++){
   const x=cx+i,y=cy+j;
   if(x<0||x>=w||y<0||y>=h||!tiles[y*w+x])blocked.add([i,j].join());
  }
 }
 const box=node('div',null,'os-editor');form.append(box);
 function grid(container,size,label,cell){
  const g=node('div',null,'os-board');g.style.setProperty('--n',size);g.setAttribute('aria-label',label);
  const r=(size-1)/2;
  for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){
   const b=cell(x,y);b.title=b.getAttribute('aria-label')||x+', '+y;b.setAttribute('aria-label',b.title);g.append(b)
  }
  container.append(g);
 }
 const update=()=>{clearTimeout(timer);save(q);render()};
 function render(){
  box.replaceChildren();preview.replaceChildren();
  const s=q.phases[active],manual=q.kind==='command',summon=q.kind==='spawn';
  let fields;
  function group(name){box.append(node('h3',name));fields=node('div',null,'cw-fields');box.append(fields)}
  function field(label,key,options,obj=q){
   const l=node('label',label),n=node(Array.isArray(options)?'input':'select');n.dataset.seq=key;
   if(Array.isArray(options)){
    n.type='number';n.min=options[0];n.max=options[1];n.step=1;
   }else for(const [v,t] of Object.entries(options))n.add(new Option(t,v));
   n.value=String(obj[key]);
   n.onchange=()=>{
    obj[key]=n.type==='number'?Math.max(+n.min,Math.min(+n.max,Math.round(+n.value))):typeof obj[key]==='boolean'?n.value==='true':n.value;
    if(key==='kind'&&q.kind==='move'){q.move='approach';q.steps=2;q.back=false}
    if(key==='kind'&&q.kind==='command')q.move='stay';
    update();
   };l.append(n);fields.append(l)
  }
  const yes={false:'No',true:'Yes'};
  group('1 · Decision');
  field('Action','kind',kinds);field('When','condition',{always:'Always',low:'Owner HP at or below',crowd:'At least N opponents nearby',alone:'Exactly one nearby'});
  if(q.condition==='low')field('HP threshold (%)','hp',[1,100]);
  if(q.condition==='crowd')field('Minimum opponents','minimum',[1,9]);
  if(q.kind!=='heal')field('Prefer','target',{nearest:'Nearest',farthest:'Farthest',weakest:'Lowest HP',most:'Most hits'});
  field(manual?'Range from entity':'Detection (tiles)','range',[1,32]);
  field('Turns skipped after use','cooldown',[0,12]);
  if(q.kind==='heal')field('Recover max HP (%)','heal',[1,100]);
  if(!manual&&q.kind!=='heal'){
   group('2 · Position');
   field('Movement','move',q.kind==='move'?{approach:'Approach',align:'Align'}:moves);
   if(['approach','align'].includes(q.move))field('Movement tiles','steps',[q.kind==='move'?1:0,3]);
   if(q.kind!=='move'&&q.move!=='stay')field('Return home','back',yes);
  }
  if(summon||manual){
   group(manual?'2 · Remote attack':'3 · Spawn entity');
   field('Owner slot','slot',{A:'A',B:'B',C:'C'});
   if(summon){
    field('Entity','skin',{cloud:'Thunder cloud',sentry:'Mettaur sentry',prog:'Prog'});
    field('Control','control',controls);field('Lifetime (turns)','turns',[1,12]);
    field('Spawn on','place',{target:'Target',self:'Owner',front:'One tile forward'});
    field('Move one tile per turn','drift',{stay:'Stay',hunt:'Hunt nearest',follow:'Follow owner'});
    if(q.control==='auto')field('Entity detection','reach',[1,32]);
   }
   box.append(node('p',manual?'Uses one owner action. Pair with an owner-ordered spawn in the same slot.':'Active from the next enemy turn. A slot holds one summon per owner.'));
  }
  preview.append(node('h2',summary(q)),node('p',uses?'Referenced by '+uses+' object(s). Changes apply to all of them.':'Unlinked. Assign this action to a bot.'));
  try{const ms=validate(q,effects);preview.append(node('small','Validated · v1 · '+JSON.stringify(q).length+' characters'))}catch(e){preview.append(node('p',e.message,'cw-warn'))}
  if(q.kind==='heal'||q.kind==='move'||(summon&&q.control==='manual')){
   preview.append(node('p',q.kind==='heal'?'Closest wounded ally, then self.':q.kind==='move'?'Only chosen if a legal move closes distance.':'Use a Command entity action to fire from this summon. No automatic attack.'));
  }else{
   group(summon?'4 · Entity attack':'3 · Attack phases');
   const tabs=node('div',null,'cw-row');box.append(tabs);
   q.phases.forEach((p,i)=>tabs.append(btn(String(i+1),()=>{active=i;clearTimeout(timer);render()},active===i?'cw-primary':'')));
   if(q.phases.length<8)tabs.append(btn('+ Phase',()=>{q.phases.push(phase());active=q.phases.length-1;update()}),btn('Duplicate',()=>{q.phases.splice(active+1,0,copy(s));active++;update()}));
   if(active>0)tabs.append(btn('Earlier',()=>{q.phases.splice(active,1);q.phases.splice(--active,0,s);update()}));
   if(q.phases.length>1)tabs.append(btn('Remove',()=>{q.phases.splice(active,1);active=Math.max(0,active-1);update()}));
   fields=node('div',null,'cw-fields');box.append(fields);
   field('Delivery','travel',{burst:'Simultaneous',path:'Painted path',bend:'Seek · one turn',fall:'Fall from above'},s);
   if(s.travel!=='bend')field('Origin','origin',{actor:manual||summon?'Entity':'Bot',target:'Locked target',last:'Previous endpoint'},s);
   field('Effect animation','effect',Object.fromEntries([...Object.keys(effects),'snowball'].map(k=>[k,k.replaceAll('_',' ')])),s);
   field('Damage · 0 inherits','damage',[0,9999],s);field('Warning (ms)','warning',[0,3000],s);field('Impact delay per step (ms)','ms',[100,3000],s);
   if(active)field('Allow another hit','repeatHit',yes,s);
   if(s.travel!=='bend'){
    const row=node('div',null,'cw-row');box.append(node('h3',s.travel==='path'?'Paint the path in order':'Paint the impact area'),row);
    for(const [k,v] of Object.entries({Point:[[0,0]],Line:line(4),Arc:[[-1,1],[0,1],[1,1]],Cross:cross,Ring:ring,Cone:fan(3)}))
     row.append(btn(k,()=>{s.cells=copy(v);update()}));
    row.append(btn('Rotate',()=>{s.cells=s.cells.map(([x,y])=>[y,-x]);update()}),btn('Mirror',()=>{s.cells=s.cells.map(([x,y])=>[-x,y]);update()}));
    const reuse=node('select');reuse.setAttribute('aria-label','Copy cells from another phase');
    reuse.add(new Option('Copy shape from a map action…',''));
    shapes.forEach((a,i)=>reuse.add(new Option(a.label,i)));
    reuse.onchange=()=>{if(reuse.value!==''){s.cells=copy(shapes[+reuse.value].cells);update()}};
    box.append(reuse);
    box.append(node('small','↑ Forward · + origin · click a tile again to remove it · '+s.cells.length+'/16'));
    const size=Math.max(9,1+2*Math.max(...s.cells.flat().map(Math.abs)));
    const wide=node('label','Show full 17 × 17 grid');const cb=node('input');cb.type='checkbox';cb.checked=box.dataset.wide==='yes'||size>9;cb.onchange=()=>{box.dataset.wide=cb.checked?'yes':'';render()};wide.className='cw-dev';wide.prepend(cb);box.append(wide);
    grid(box,cb.checked?17:9,'Paint attack',(x,y)=>{
     const i=s.cells.findIndex(a=>a[0]===x&&a[1]===-y);
     const b=btn(i>=0?String(i+1):!x&&!y?'+':'',()=>{
      if(i>=0)s.cells.splice(i,1);else if(s.cells.length<16)s.cells.push([x,-y]);update()
     },(i>=0?'os-hot ':'')+(!x&&!y?'os-zero':''));
     b.setAttribute('aria-label','Right '+x+' forward '+(-y));return b
    })
   }
   preview.append(node('h3','Test from the attack origin'),node('p','B is the bot or summon after movement. T is the locked target. Click to move T or mark blocking gaps.'));
   if(layers.length){
    const select=node('select');select.setAttribute('aria-label','Terrain layer');
    select.add(new Option('Open test field',-1));layers.forEach((l,i)=>select.add(new Option(l.getAttribute('name')||'Layer '+i,i)));select.value=String(layer);
    select.onchange=()=>{layer=+select.value;if(layer>=0){const l=layers[layer];cx=Math.floor(+l.getAttribute('width')/2);cy=Math.floor(+l.getAttribute('height')/2)}applyTerrain();clearTimeout(timer);render()};preview.append(select);
    if(layer>=0){
     const inputs=node('div',null,'cw-fields');preview.append(inputs);
     for(const [key,v] of [['X',cx],['Y',cy]]){
      const label=node('label','Origin '+key),n=node('input');n.type='number';n.value=v;n.min=0;n.max=+layers[layer].getAttribute(key==='X'?'width':'height')-1;
      n.onchange=()=>{if(!n.checkValidity())return;if(key==='X')cx=+n.value;else cy=+n.value;applyTerrain();clearTimeout(timer);render()};label.append(n);inputs.append(label);
     }
     preview.append(node('small','Floor cells from this CSV layer. Territory and actors are not simulated.'));
     if(blocked.has('0,0'))preview.append(node('p','Origin has no floor. Choose another tile.','cw-warn'))
    }
   }
   const controls=node('div',null,'cw-row');preview.append(controls);
   const frames=[];
   for(const f of project(q,target,blocked)){
    if(f.s.warning)frames.push({cells:f.cells,ms:f.s.warning,title:'Warning'});
    for(const cells of f.path?f.cells.map(c=>[c]):[f.cells])frames.push({cells,ms:f.path?Math.max(f.s.ms,340):f.s.ms,title:f.s.effect})
   }
   if(!frames.some(f=>f.cells.some(c=>c.join()===target.join())))preview.append(node('small','This aim misses T. Choose another target tile.'))
   if(frames.some(f=>f.cells.some(([x,y])=>Math.max(Math.abs(x),Math.abs(y))>5)))preview.append(node('small','Some cells fall outside the 11 × 11 view.'));
   let board=node('div'),caption=node('p');preview.append(board,caption);
   function paint(){
    if(!board.isConnected){clearTimeout(timer);return}
    board.replaceChildren();step=step%Math.max(1,frames.length);
    const f=frames[step];
    grid(board,11,'Sequence preview',(x,y)=>{
     const k=[x,y].join(),hit=f?.cells.some(c=>c.join()===k),aim=k===target.join();
     return btn(!x&&!y?'B':aim?'T':blocked.has(k)?'×':'',()=>{
      if(!x&&!y)return;
      if(mode==='gap'&&!aim){if(blocked.has(k))blocked.delete(k);else blocked.add(k)}
      else if(!blocked.has(k))target=[x,y];step=0;clearTimeout(timer);render()
     },blocked.has(k)?'os-gap':hit?(f.title==='Warning'?'os-warn':'os-hot'):aim?'os-target':'')
    });
    caption.textContent=f?(step+1)+' / '+frames.length+' · '+f.title+' · '+f.ms+' ms · '+f.cells.length+' cells':'No reachable cells';
   }
   controls.append(btn('Play',()=>{clearTimeout(timer);step=0;function tick(){paint();if(board.isConnected&&step<frames.length-1)timer=setTimeout(()=>{step++;tick()},frames[step].ms)}tick()},'cw-primary'),btn('Step',()=>{clearTimeout(timer);step++;paint()}),btn(mode==='gap'?'Edit target':'Edit gaps',()=>{mode=mode==='gap'?'paint':'gap';clearTimeout(timer);render()}));
   step=0;paint();
   for(const [i,f] of q.phases.entries())preview.append(node('small',(i+1)+' · '+f.effect+' · '+f.travel+' · '+(f.damage||'inherited')+' damage'));
  }
  try{const duration=validate(q,effects);if(q.kind==='cast'||manual||(summon&&q.control==='auto'))preview.append(node('p','Maximum attack time · '+(duration/1000)+' seconds'))}catch(err){preview.prepend(node('p','Before export · '+err.message,'cw-warn'))}
  if(dev)preview.append(node('pre',JSON.stringify(q,null,2)));
  box.append(node('h3','Compatibility'),btn('Restore base profile',onClose),node('small','Removes the sequence and uses the saved base profile again.'))
 }
 render()
}
root.OWSequences={edit,validate,project,summary,sets,presets,copy};
})(typeof window==='undefined'?globalThis:window);
