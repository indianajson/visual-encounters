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
subprocess.run([sys.executable,str(app/'tools/update_site_version.py')],check=True)
