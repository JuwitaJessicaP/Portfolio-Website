"""Local preview at http://127.0.0.1:4450 . Usage: python3 tools/serve.py"""
import functools, http.server, pathlib
class S(http.server.ThreadingHTTPServer): request_queue_size = 128
class H(http.server.SimpleHTTPRequestHandler):
    def end_headers(self): self.send_header('Cache-Control', 'no-cache'); super().end_headers()
site = pathlib.Path(__file__).resolve().parent.parent / 'site'
S(('127.0.0.1', 4450), functools.partial(H, directory=str(site))).serve_forever()
