"""STARCORE layout editor — tiny local server (stdlib only).

Serves the whole starcore/ folder (so /public/img and /backgrounds work) and adds:
  GET  /layout-editor/api/ping   -> {"ok": true}
  POST /layout-editor/api/save   -> writes layout-editor/selected-layout.json
                                    and appends to layout-editor/history.jsonl
Also refreshes layout-editor/img-manifest.json from public/img on start.

    python starcore/layout-editor/serve.py 8767     ->  http://localhost:8767/layout-editor/
Binds to 127.0.0.1 only.
"""
import json
import os
import sys
import time
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent                      # starcore/
IMG = ROOT / "public" / "img"
OUT = HERE / "selected-layout.json"
HISTORY = HERE / "history.jsonl"
MAX_BYTES = 4 * 1024 * 1024


def build_manifest():
    groups = {}
    for p in sorted(IMG.rglob("*")):
        if p.suffix.lower() not in {".webp", ".png", ".jpg", ".jpeg", ".svg"}:
            continue
        rel = p.relative_to(IMG).as_posix()
        parts = rel.split("/")
        key = "/".join(parts[:-1]) or "root"
        groups.setdefault(key, []).append("/img/" + rel)
    (HERE / "img-manifest.json").write_text(json.dumps({"generated": time.strftime("%Y-%m-%dT%H:%M:%S"), "groups": groups}, ensure_ascii=False, indent=1), encoding="utf-8")
    return sum(len(v) for v in groups.values())


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=str(ROOT), **kw)

    def end_headers(self):
        # dev server: never cache, so edits to data/layouts show up on reload
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def _json(self, code, obj):
        body = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path.startswith("/layout-editor/api/ping"):
            return self._json(200, {"ok": True, "file": "starcore/layout-editor/selected-layout.json", "hasFile": OUT.exists()})
        return super().do_GET()

    def do_POST(self):
        if not self.path.startswith("/layout-editor/api/save"):
            return self._json(404, {"ok": False, "error": "not found"})
        n = int(self.headers.get("Content-Length") or 0)
        if n <= 0 or n > MAX_BYTES:
            return self._json(413, {"ok": False, "error": "bad size"})
        try:
            data = json.loads(self.rfile.read(n).decode("utf-8"))
            assert isinstance(data, dict) and str(data.get("schema", "")).startswith("starcore.layout-editor/")
        except Exception as e:  # noqa: BLE001
            return self._json(400, {"ok": False, "error": f"invalid json: {e}"})
        tmp = OUT.with_suffix(".tmp")
        tmp.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
        os.replace(tmp, OUT)
        sel = data.get("selected") or {}
        with HISTORY.open("a", encoding="utf-8") as f:
            f.write(json.dumps({"savedAt": data.get("savedAt"), "layoutId": sel.get("layoutId"), "reason": data.get("reason")}, ensure_ascii=False) + "\n")
        return self._json(200, {"ok": True, "file": "starcore/layout-editor/selected-layout.json", "savedAt": data.get("savedAt")})

    def log_message(self, fmt, *args):
        if args and "/api/" in str(args[0]):
            super().log_message(fmt, *args)


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8767
    print(f"manifest: {build_manifest()} images")
    print(f"STARCORE layout editor → http://localhost:{port}/layout-editor/")
    ThreadingHTTPServer(("127.0.0.1", port), Handler).serve_forever()
