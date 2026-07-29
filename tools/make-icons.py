#!/usr/bin/env python3
"""Render the Touseef Zahid mark to favicon.ico (16/32/48) + PNGs.

Pure stdlib: exact analytic coverage rasteriser for axis-aligned rects,
zlib-based PNG writer, BMP-entry ICO writer (widest compatibility).
"""
import struct, zlib

PAPER = (0xF7, 0xF5, 0xF0)
INK   = (0x0A, 0x0A, 0x0A)
BRASS = (0xB4, 0x92, 0x4C)

# Source geometry in the 32-unit viewBox of src/app/icon.svg.
SVG_RECTS = [
    (6, 7, 20, 3.1, INK),        # top bar
    (6, 7, 2.1, 4.8, INK),       # left end serif
    (23.9, 7, 2.1, 4.8, INK),    # right end serif
    (14.35, 10, 3.3, 13.4, INK), # stem
    (11, 22.3, 10, 2.5, INK),    # base serif
    (6, 27.3, 20, 1.4, BRASS),   # brass rule
]

# Hand-tuned small-size grids. Every edge lands on a whole pixel, so nothing is
# anti-aliased: at 16-48px the source geometry's fractional edges (3.1, 3.3,
# 1.4) render as grey half-pixels and the mark goes soft exactly where it is
# viewed smallest. At 16px the end serifs are also dropped — they are sub-pixel
# there — and the strokes thickened so the T still reads in a tab or SERP row.
SNAPPED = {
    16: [
        (2, 3, 12, 2, INK),    # top bar
        (7, 5, 2, 7, INK),     # stem
        (5, 11, 6, 2, INK),    # base serif
        (2, 14, 12, 1, BRASS), # brass rule
    ],
    32: [
        (6, 7, 20, 3, INK),
        (6, 10, 2, 2, INK), (24, 10, 2, 2, INK),
        (14, 10, 4, 12, INK),
        (11, 22, 10, 3, INK),
        (6, 27, 20, 2, BRASS),
    ],
    48: [
        (9, 10, 30, 5, INK),
        (9, 15, 3, 3, INK), (36, 15, 3, 3, INK),
        (21, 15, 6, 20, INK),
        (16, 33, 16, 4, INK),
        (9, 41, 30, 2, BRASS),
    ],
}


def coverage(px, py, x, y, w, h):
    """Exact area of pixel (px,py)..(px+1,py+1) covered by rect."""
    ox = max(0.0, min(px + 1, x + w) - max(px, x))
    oy = max(0.0, min(py + 1, y + h) - max(py, y))
    return ox * oy


def render(size, rects, scale):
    """Painter's algorithm over `rects` (in source units) at `size` px."""
    buf = [list(PAPER) for _ in range(size * size)]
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
