#!/usr/bin/env python3
"""Render the Touseef Zahid mark to favicon.ico (16/32/48) + PNGs.

Pure stdlib: exact analytic coverage rasteriser for axis-aligned rects,
zlib-based PNG writer, BMP-entry ICO writer (widest compatibility).
"""
import struct, zlib  # noqa: E401

import os, re


def _token(name):
    """Read a colour from src/lib/tokens.ts, the one token source."""
    here = os.path.dirname(os.path.abspath(__file__))
    src = open(os.path.join(here, "..", "src", "lib", "tokens.ts")).read()
    m = re.search(name + r':\s*"#([0-9A-Fa-f]{6})"', src)
    h = m.group(1)
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


GROUND = _token("accent")  # deep green tile
MARK = _token("canvas")    # the T, in the page colour

# Source geometry in the 32-unit viewBox of public/icon.svg: a plain sans T,
# centred. The ground fills the whole tile (painted first in render()).
SVG_RECTS = [
    (8, 8, 16, 3.5, MARK),       # bar
    (14.25, 11.5, 3.5, 12.5, MARK),  # stem
]

# Hand-tuned small-size grids: every edge on a whole pixel, so the mark stays
# crisp in a browser tab instead of going soft on half-pixels.
SNAPPED = {
    16: [(3, 3, 10, 2, MARK), (7, 5, 2, 8, MARK)],
    32: [(8, 8, 16, 4, MARK), (14, 12, 4, 12, MARK)],
    48: [(12, 12, 24, 5, MARK), (21, 17, 6, 19, MARK)],
}


def coverage(px, py, x, y, w, h):
    """Exact area of pixel (px,py)..(px+1,py+1) covered by rect."""
    ox = max(0.0, min(px + 1, x + w) - max(px, x))
    oy = max(0.0, min(py + 1, y + h) - max(py, y))
    return ox * oy


def render(size, rects, scale):
    """Painter's algorithm over `rects` (in source units) at `size` px."""
    buf = [list(GROUND) for _ in range(size * size)]
    for (x, y, w, h, col) in rects:
        x, y, w, h = x * scale, y * scale, w * scale, h * scale
        for py in range(max(0, int(y)), min(size, int(y + h) + 1)):
            for px in range(max(0, int(x)), min(size, int(x + w) + 1)):
                a = coverage(px, py, x, y, w, h)
                if a <= 0:
                    continue
                p = buf[py * size + px]
                for c in range(3):
                    p[c] = round(p[c] * (1 - a) + col[c] * a)
    return buf


def icon(size):
    if size in SNAPPED:
        return render(size, SNAPPED[size], 1.0)
    # Above 48px anti-aliasing is invisible, so render the true SVG geometry.
    return render(size, SVG_RECTS, size / 32.0)


def write_png(path, size, buf):
    raw = b"".join(
        b"\x00" + bytes(v for px in buf[r * size:(r + 1) * size] for v in px)
        for r in range(size)
    )
    def chunk(tag, data):
        c = tag + data
        return struct.pack(">I", len(data)) + c + struct.pack(">I", zlib.crc32(c))
    png = (b"\x89PNG\r\n\x1a\n"
           + chunk(b"IHDR", struct.pack(">IIBBBBB", size, size, 8, 2, 0, 0, 0))
           + chunk(b"IDAT", zlib.compress(raw, 9))
           + chunk(b"IEND", b""))
    open(path, "wb").write(png)
    return len(png)


def bmp_entry(size, buf):
    """32bpp BGRA bottom-up DIB + AND mask, as embedded in an .ico."""
    hdr = struct.pack("<IiiHHIIiiII", 40, size, size * 2, 1, 32, 0, 0, 0, 0, 0, 0)
    xor = bytearray()
    for r in range(size - 1, -1, -1):
        for px in buf[r * size:(r + 1) * size]:
            xor += bytes((px[2], px[1], px[0], 255))
    stride = ((size + 31) // 32) * 4  # AND mask rows pad to 4 bytes
    return hdr + bytes(xor) + b"\x00" * (stride * size)


def write_ico(path, sizes):
    imgs = [(s, bmp_entry(s, icon(s))) for s in sizes]
    out = struct.pack("<HHH", 0, 1, len(imgs))
    offset = 6 + 16 * len(imgs)
    for s, data in imgs:
        out += struct.pack("<BBBBHHII", s % 256, s % 256, 0, 0, 1, 32,
                           len(data), offset)
        offset += len(data)
    out += b"".join(d for _, d in imgs)
    open(path, "wb").write(out)
    return len(out)


if __name__ == "__main__":
    import sys
    pub = sys.argv[1]
    n = write_ico(f"{pub}/favicon.ico", [16, 32, 48])
    print(f"favicon.ico  16/32/48  {n} bytes")
    for s in (96, 192, 512):
        n = write_png(f"{pub}/icon-{s}.png", s, icon(s))
        print(f"icon-{s}.png  {n} bytes")
    n = write_png(f"{pub}/apple-touch-icon.png", 180, icon(180))
    print(f"apple-touch-icon.png  {n} bytes")
