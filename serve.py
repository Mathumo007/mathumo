from __future__ import annotations

import json
import mimetypes
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlsplit

import requests


ROOT = Path(__file__).resolve().parent
SITE = ROOT / "site"
ORIGIN = "https://proofofmath.fun"
HOST = "127.0.0.1"
PORT = 4327
SESSION = requests.Session()
SESSION.headers.update({"User-Agent": "Mozilla/5.0 (compatible; ProofOfMathLocalMirror/1.0)"})


def local_file(path: str) -> Path | None:
    candidate = (SITE / unquote(path).lstrip("/")).resolve()
    if not candidate.is_relative_to(SITE.resolve()):
        return None
    if candidate.is_dir():
        candidate = candidate / "index.html"
    elif not candidate.suffix and not candidate.is_file():
        candidate = candidate / "index.html"
    return candidate if candidate.is_file() else None


def snapshot_file(path: str) -> Path | None:
    if not path.startswith("/api/"):
        return None
    direct = local_file(path)
    if direct:
        return direct
    return local_file(path + "/index.json")


class Handler(BaseHTTPRequestHandler):
    server_version = "ProofOfMathLocal/1.0"

    def send_file(self, file: Path) -> None:
        data = file.read_bytes()
        content_type = mimetypes.guess_type(file.name)[0] or "application/octet-stream"
        if file.name == "frame":
            label = file.parent / "frame.content-type"
            content_type = label.read_text(encoding="utf-8").strip() if label.exists() else "image/png"
        if file.suffix in {".html", ".js", ".css", ".json", ".svg"}:
            content_type += "; charset=utf-8"
        self.send_response(200)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(data)

    def proxy_read(self) -> bool:
        headers = {"Accept": self.headers.get("Accept", "*/*")}
        for name in ("RSC", "Next-Router-State-Tree", "Next-Router-Prefetch", "Next-Url"):
            if self.headers.get(name):
                headers[name] = self.headers[name]
        try:
            upstream = SESSION.get(ORIGIN + self.path, headers=headers, timeout=7)
            if upstream.status_code >= 500:
                return False
            self.send_response(upstream.status_code)
            self.send_header("Content-Type", upstream.headers.get("Content-Type", "application/octet-stream"))
            self.send_header("Content-Length", str(len(upstream.content)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(upstream.content)
            return True
        except requests.RequestException:
            return False

    def do_GET(self) -> None:
        parsed = urlsplit(self.path)
        path = parsed.path
        rsc = "_rsc=" in parsed.query or self.headers.get("RSC") == "1"
        if path.startswith("/api/"):
            cached = snapshot_file(path)
            if cached:
                if path.endswith("/agent") and "after" in parse_qs(parsed.query):
                    after = int(parse_qs(parsed.query)["after"][0])
                    data = json.loads(cached.read_text(encoding="utf-8"))
                    data["logs"] = [entry for entry in data.get("logs", []) if entry.get("id", 0) > after]
                    payload = json.dumps(data, ensure_ascii=False).encode("utf-8")
                    self.send_response(200)
                    self.send_header("Content-Type", "application/json; charset=utf-8")
                    self.send_header("Content-Length", str(len(payload)))
                    self.send_header("Cache-Control", "no-store")
                    self.end_headers()
                    self.wfile.write(payload)
                    return
                self.send_file(cached)
                return
            if self.proxy_read():
                return
        elif rsc:
            if self.proxy_read():
                return
        else:
            cached = local_file(path)
            if cached:
                self.send_file(cached)
                return
            if path.startswith("/coin/") and self.proxy_read():
                return
        self.send_error(404, "Page or resource not available in the local package")

    def do_POST(self) -> None:
        payload = json.dumps({"error": "The original site's write backend is not part of this frontend package."}).encode()
        self.send_response(501)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(payload)))
        self.end_headers()
        self.wfile.write(payload)


if __name__ == "__main__":
    mimetypes.add_type("application/javascript", ".js")
    print(f"Proof of Math local preview: http://{HOST}:{PORT}/", flush=True)
    ThreadingHTTPServer((HOST, PORT), Handler).serve_forever()
