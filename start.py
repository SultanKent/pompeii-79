"""Launch only a byte-verified local copy of Pompeii 79 on a loopback address."""
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from urllib.parse import unquote, urlsplit
import hashlib, json, sys, webbrowser
here=Path(__file__).resolve().parent
root=here/'public'
manifest=json.loads((here/'build'/'release58.6.json').read_bytes())
public={('/'+k):d for k,d in manifest.items()}
def verify():
    for rel,sha in manifest.items():
        p=(root/rel).resolve()
        if not p.is_relative_to(root) or not p.is_file() or hashlib.sha256(p.read_bytes()).hexdigest()!=sha:
            raise SystemExit(f'Не совпал файл {rel}. Распакуйте папку с игрой из архива заново.')
class Game(SimpleHTTPRequestHandler):
    def __init__(self,*a,**kw):super().__init__(*a,directory=str(root),**kw)
    def copyfile(self,stream,out):
        try:super().copyfile(stream,out)
        except ConnectionError:pass
    def log_message(self,*a):pass
    def send_head(self):
        p=unquote(urlsplit(self.path).path)
        if p.endswith('/'):p+='index.html'
        if p not in public or self.headers.get('Host')!=self.server.authority:
            return self.send_error(404)
        return super().send_head()
if __name__=='__main__':
    verify()
    try:
        with ThreadingHTTPServer(('127.0.0.1',5869 if '--preview' in sys.argv else (0 if '--test'in sys.argv else 5868)),Game) as server:
            server.authority=f'127.0.0.1:{server.server_port}'
            url='http://'+server.authority+'/'
            print('Помпеи 79 · 58.6',url,flush=True)
            if '--test' in sys.argv:
                import threading, urllib.request as req,urllib.error
                worker=threading.Thread(target=server.serve_forever,daemon=True);worker.start()
                try:
                    for path in ('/','/assets/traces70.png','/assets/lanx67.webp','/assets/canis67.webp','/assets/frescoPop67.webp','/civitas.html','/civitas65pics/impluvium-b.webp','/basilica.html','/pictura64/cinnabaris-b.webp','/assets/calcis64.webp','/arena.html','/muneraImgs62/sica-b.webp','/viridia61.html','/viridia61/flos-b.webp','/portici60.html','/portici60/natatio-b.webp','/plans52.html','/assets/index-v52.js'):
                        with req.urlopen('http://'+server.authority+path) as u:assert u.status==200 and hashlib.sha256(u.read()).hexdigest()==public["/index.html" if path=="/" else path]
                    try:req.urlopen('http://'+server.authority+'/../start75.py')
                    except urllib.error.HTTPError as e:assert e.code==404
                    else:raise ValueError('unexpected access')
                    print('OK',len(public))
                finally:server.shutdown()
            else:
                print('Оставьте это окно открытым во время игры. Нажмите Ctrl+C, чтобы завершить работу.')
                if '--preview' not in sys.argv:webbrowser.open_new_tab(url)
                server.serve_forever()
    except KeyboardInterrupt:pass
    except OSError as e:sys.exit(str(e))
