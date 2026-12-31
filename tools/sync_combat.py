"""Refresh the catalog from a trusted patched ONB checkout, then rebuild the site version."""
import json
import pathlib
import subprocess
import sys
app=pathlib.Path(__file__).resolve().parents[1]
server=pathlib.Path(sys.argv[1]).resolve()
lua=sys.argv[2] if len(sys.argv)>2 else 'lua'
data=json.loads(subprocess.check_output([lua,'tools/export-combat-catalog.lua'],cwd=server))
assert all(data[k] for k in ('bots','base','effects','enums','defaults'))
p=app/'combat-editor.js'
head,body=p.read_text(encoding='utf-8').split('const CATALOG=\n',1)
old,tail=body.split('\n;',1)
json.loads(old)
p.write_text(head+'const CATALOG=\n'+json.dumps(data,separators=(',',':'))+'\n;'+tail,encoding='utf-8')
# Refresh the workshop from the same rank definitions as the map editor.
p=app/'attack-workshop.js'
head,raw=p.read_text(encoding='utf-8').split('const BUILT_INS = ',1)
seeds,end=json.JSONDecoder().raw_decode(raw)
for name,bot in data['bots'].items():
    if not bot.get('ranks'):continue
    source='enemies/template_'+name.lower()+'.lua'
    seeds={k:v for k,v in seeds.items() if v.get('source')!=source}
    for row in bot['ranks'].values():
        seeds[name+'_'+row['tier']]=dict(data['base'][row['profile']],source=source,runtime=bot['ai'])
p.write_text(head+'const BUILT_INS = '+json.dumps(seeds,separators=(',',':'))+raw[end:],encoding='utf-8')
subprocess.run([sys.executable,str(app/'tools/update_site_version.py')],check=True)
