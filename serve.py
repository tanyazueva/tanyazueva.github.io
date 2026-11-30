#!/usr/bin/env python3
"""Локальное превью как на GitHub Pages: /cases/ai отдаёт cases/ai.html.

Запуск:  python3 serve.py [порт]   (по умолчанию 8765)
"""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import sys

ROOT = Path(__file__).parent


class Handler(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        fs = Path(super().translate_path(path))
        if not fs.exists() and fs.with_name(fs.name + ".html").is_file():
            return str(fs.with_name(fs.name + ".html"))
        return str(fs)


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
    server = ThreadingHTTPServer(("127.0.0.1", port), partial(Handler, directory=str(ROOT)))
    print(f"http://127.0.0.1:{port}/")
    server.serve_forever()
