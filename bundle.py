from pathlib import Path
import re,json,base64
d=Path("game")
s=(d/'index.html').read_text()
s=s.replace('<link rel="stylesheet" href="pads.css">','<style>'+(d/'pads.css').read_text()+'</style>')
def encoded(path):
 return base64.b64encode(path.read_bytes()).decode('ascii')
def embed(m):
 code=(d/m[1]).read_text()
 if m[1]=='soundboard.js':
  lookup={p.stem:encoded(p) for p in sorted((d/'sounds').glob('*.mp3'))}
  code='const localClips='+json.dumps(lookup)+';\n'+code
  old="fetch('sounds/'+id+'.mp3').then(r=>r.arrayBuffer())"
  assert old in code
  code=code.replace(old,"Promise.resolve().then(()=>Uint8Array.from(atob(localClips[id]),ch=>ch.charCodeAt(0)).buffer)")
 return '<script>'+code+'</script>'
s=re.sub(r'<script src="([^"]+[.]js)"></script>',embed,s)
s=s.replace("new Audio('dhol.mp3')","new Audio('data:audio/mpeg;base64,"+encoded(d/'dhol.mp3')+"')")
s=s.replace('<title>',"""<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; media-src data:; img-src data:; base-uri 'none'; form-action 'none'"><title>""")
assert not re.search('fetch[(]|<script src=|<link rel=',s)
p=Path(".")
(p/'index.html').write_text(s)
