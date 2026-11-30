# The Every Body Exhibit - local server. Standard library only. Listens on this computer only (127.0.0.1).
#   python server.py            then open http://127.0.0.1:47700
# Pages:    /              the studio
# Commands: POST /state    JSON command for the studio to carry out (see README.md)
#           GET  /state    the latest command and its number
#           GET  /report   what the studio is showing right now
#           GET  /shot.png the last picture the studio took of itself
import os, json, base64, threading, time
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
HERE = os.path.dirname(os.path.abspath(__file__))
PORT = int(os.environ.get('EVERYBODY_PORT', '47710'))
FILES = {'/': ('index.html', 'text/html; charset=utf-8'), '/index.html': ('index.html', 'text/html; charset=utf-8'),
         '/kb.js': ('kb.js', 'text/javascript; charset=utf-8'),
        '/why.js': ('why.js', 'text/javascript; charset=utf-8'),
         '/film.js': ('film.js', 'text/javascript; charset=utf-8'),
         '/vr.js': ('vr.js', 'text/javascript; charset=utf-8'),
         '/model.glb': (os.path.join('model', 'every_body_female_v0.4.glb'), 'model/gltf-binary'),
         '/shot.png': (os.path.join('shots', 'latest.png'), 'image/png')}
lock = threading.Lock()
state = {'rev': 0, 'cmd': {}}
report = {'loaded': False}
shot_rev = [None]

class H(BaseHTTPRequestHandler):
    def log_message(self, *a): pass
    def _send(self, code, body, ctype='application/json'):
        if isinstance(body, (dict, list)): body = json.dumps(body).encode()
        self.send_response(code); self.send_header('Content-Type', ctype)
        self.send_header('Content-Length', str(len(body))); self.send_header('Cache-Control', 'no-store'); self.end_headers()
        self.wfile.write(body)
    def do_GET(self):
        p = self.path.split('?')[0]
        if p == '/state':
            with lock: return self._send(200, state)
        if p == '/report':
            with lock: return self._send(200, dict(report, shotRev=shot_rev[0]))
        if p.startswith('/model/') and '..' not in p and os.path.isfile(os.path.join(HERE, 'model', os.path.basename(p))):
            FILES[p] = (os.path.join('model', os.path.basename(p)), 'model/gltf-binary' if p.endswith('.glb') else 'text/plain; charset=utf-8')
        if p in FILES:
            fp = os.path.join(HERE, FILES[p][0])
            if not os.path.isfile(fp): return self._send(404, {'error': 'not found'})
            self.send_response(200); self.send_header('Content-Type', FILES[p][1])
            self.send_header('Content-Length', str(os.path.getsize(fp))); self.send_header('Cache-Control', 'no-store'); self.end_headers()
            with open(fp, 'rb') as f:
                while True:
                    b = f.read(1 << 20)
                    if not b: break
                    self.wfile.write(b)
            return
        self._send(404, {'error': 'not found'})
    def do_POST(self):
        global report
        p = self.path.split('?')[0]
        n = int(self.headers.get('Content-Length') or 0)
        if n > 40_000_000: return self._send(413, {'error': 'too large'})
        body = self.rfile.read(n)
        try:
            if p == '/state':
                cmd = json.loads(body or b'{}')
                if not isinstance(cmd, dict): raise ValueError('command must be a JSON object')
                with lock: state['rev'] += 1; state['cmd'] = cmd; r = state['rev']
                return self._send(200, {'ok': True, 'rev': r})
            if p == '/report':
                d = json.loads(body or b'{}'); d['at'] = time.strftime('%Y-%m-%d %H:%M:%S')
                with lock: report = d
                return self._send(200, {'ok': True})
            if p == '/frame':   # one film frame (JPEG) from the studio's film mode
                q = dict(x.split('=', 1) for x in self.path.split('?', 1)[1].split('&'))
                d = os.path.join(HERE, 'shots', 'film_' + ''.join(c for c in q.get('take', 'a') if c.isalnum())[:20])
                os.makedirs(d, exist_ok=True)
                with open(os.path.join(d, 'f_%05d.jpg' % int(q['i'])), 'wb') as f: f.write(body)
                return self._send(200, {'ok': True})
            if p == '/shot':
                d = json.loads(body); png = base64.b64decode(d['png'].split(',', 1)[1])
                os.makedirs(os.path.join(HERE, 'shots'), exist_ok=True)
                with open(os.path.join(HERE, 'shots', 'latest.png'), 'wb') as f: f.write(png)
                with lock: shot_rev[0] = d.get('rev')
                return self._send(200, {'ok': True, 'bytes': len(png)})
        except Exception as e:
            return self._send(400, {'error': str(e)})
        self._send(404, {'error': 'not found'})

if __name__ == '__main__':
    print('The Every Body Exhibit on http://127.0.0.1:%d' % PORT, flush=True)
    ThreadingHTTPServer(('127.0.0.1', PORT), H).serve_forever()
