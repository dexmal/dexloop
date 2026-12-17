#!/usr/bin/env python3
"""Serve only site/; optionally emulate a GitHub Pages project subpath."""

import argparse
import os
import re
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit


class SiteHandler(SimpleHTTPRequestHandler):
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, ".webp": "image/webp"}

    def __init__(self, *args, base_path="/", **kwargs):
        self.base_path = base_path
        super().__init__(*args, **kwargs)

    def rewrite_path(self):
        parsed = urlsplit(self.path)
        if self.base_path != "/" and parsed.path == self.base_path.rstrip("/"):
            self.send_response(308)
            self.send_header(
                "Location",
                urlunsplit(("", "", self.base_path, parsed.query, "")),
            )
            self.end_headers()
            return False
        if not parsed.path.startswith(self.base_path):
            self.send_error(404)
            return False
        self.path = urlunsplit(
            ("", "", "/" + parsed.path[len(self.base_path):], parsed.query, "")
        )
        return True

    def do_GET(self):
        if self.rewrite_path():
            super().do_GET()

    def do_HEAD(self):
        if self.rewrite_path():
            super().do_HEAD()

    def send_head(self):
        self._range_remaining = None
        range_header = self.headers.get("Range")
        path = Path(self.translate_path(self.path))
        if not range_header or path.suffix.lower() != ".mp4" or not path.is_file():
            return super().send_head()

        # A range request must not follow a symlink outside the preview site.
        site = Path(self.directory).resolve()
        if not path.resolve().is_relative_to(site):
            self.send_error(404)
            return None

        match = re.fullmatch(r"bytes=(\d*)-(\d*)", range_header.strip())
        if not match or not any(match.groups()):
            return super().send_head()

        size = path.stat().st_size
        first, last = match.groups()
        try:
            if first:
                start = int(first)
                end = min(int(last), size - 1) if last else size - 1
            else:
                suffix = int(last)
                start = max(size - suffix, 0) if suffix else size
                end = size - 1
        except ValueError:
            start, end = size, size - 1

        if start >= size or start > end:
            self.send_response(416)
            self.send_header("Content-Range", f"bytes */{size}")
            self.send_header("Content-Length", "0")
            self.end_headers()
            return None

        try:
            file = path.open("rb")
        except OSError:
            self.send_error(404)
            return None
        self._range_remaining = end - start + 1
        file.seek(start)
        self.send_response(206)
        self.send_header("Content-Type", self.guess_type(str(path)))
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
        self.send_header("Content-Length", str(self._range_remaining))
        self.send_header("Last-Modified", self.date_time_string(os.fstat(file.fileno()).st_mtime))
        self.end_headers()
        return file

    def copyfile(self, source, outputfile):
        remaining = self._range_remaining
        if remaining is None:
            return super().copyfile(source, outputfile)
        while remaining:
            chunk = source.read(min(64 * 1024, remaining))
            if not chunk:
                break
            outputfile.write(chunk)
            remaining -= len(chunk)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=8793)
    parser.add_argument("--base", default="/")
    args = parser.parse_args()
    base = "/" + args.base.strip("/") + "/" if args.base.strip("/") else "/"
    site = Path(__file__).resolve().parents[1] / "site"
    handler = partial(SiteHandler, directory=str(site), base_path=base)
    server = ThreadingHTTPServer((args.host, args.port), handler)
    print(f"Ark project preview: http://{args.host}:{server.server_port}{base}", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
