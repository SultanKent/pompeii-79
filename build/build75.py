from pathlib import Path as P
import re,json,hashlib,sys,shutil
base=P('trial74');dest=P('trial75')
def digest(p):return {f.relative_to(p).as_posix():hashlib.sha256(f.read_bytes()).hexdigest() for f in sorted(p.rglob('*')) if f.is_file()}
def read(f):return (base/f).read_text('utf8')
def put(f,s):(dest/f).write_bytes(s.encode('utf8'))
fast='--fast' in sys.argv
prev=json.loads(P('release58.5.json').read_bytes())
if not fast:assert digest(base)==prev
if not dest.exists():shutil.copytree(base,dest)
asset="assets/index-v52.js"
s=read(asset)
def change(a,b):
 global s
 assert s.count(a)==1,(a[:65],s.count(a))
 s=s.replace(a,b)
def cut(a,b,value):
 global s
 i=s.index(a);j=s.index(b,i+len(a))
 s=s[:i]+value+s[j:]
change('version:58,revision:5,','version:58,revision:6,')

s=s.replace('?v=58.5','?v=58.6').replace('14 лестниц · 58.5','14 лестниц · 58.6')
exec(P('render75.py').read_text('utf8'))
put(asset,s)
put('assets/lang69.js',read('assets/lang69.js').replace('14 staircases · 58.5','14 staircases · 58.6').replace('14 лестниц · 58.5','14 лестниц · 58.6'))
put('index.html',read('index.html').replace('?v=58.5','?v=58.6'))
if not fast:
 h=digest(dest)
 assert h.keys()==prev.keys()
 print('changed',[k for k,v in h.items() if v!=prev.get(k)])
 p=P('release58.6.json')
 if '--verify'in sys.argv:assert h==json.loads(p.read_bytes())
 else:p.write_text(json.dumps(h,indent=1),'utf8')
 print(len(h))