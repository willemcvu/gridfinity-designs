#!/usr/bin/env python3
"""Draw a faint 42 mm Gridfinity grid behind a transparent preview render.

    python3 preview_grid.py render.png preview.png COLS ROWS

COLS and ROWS are the design's footprint in grid units (X and Y). The render must
be a transparent, orthographic PNG of the design, centred on the origin with its
feet on Z = 0, taken from EYE looking at TARGET. No extra packages are needed.
"""
import math
import struct
import sys
import zlib

EYE, TARGET = (150, -260, 210), (0, 0, 5)
VIEW_HEIGHT = 0.8           # SolidCraft orthographic view height / camera distance
UNIT = 42.0                 # mm
BACKGROUND = (46, 52, 64)
LINE = (255, 255, 255)
STRENGTH = 0.20             # line opacity
LINE_WIDTH = 1.3            # px
FADE = 5 * UNIT             # lines fade out over this distance past the design


def read_png(path):
    data = open(path, "rb").read()
    pos, idat = 8, b""
    while pos < len(data):
        size, kind = struct.unpack(">I4s", data[pos:pos + 8])
        body = data[pos + 8:pos + 8 + size]
        if kind == b"IHDR":
            w, h, depth, colour, _, _, interlace = struct.unpack(">IIBBBBB", body)
            if (depth, colour, interlace) != (8, 6, 0):
                sys.exit("expected an 8-bit RGBA PNG: render with a transparent background")
        elif kind == b"IDAT":
            idat += body
        pos += size + 12
    raw, stride, rows, prev = zlib.decompress(idat), w * 4, [], bytearray(w * 4)
    for y in range(h):
        start = y * (stride + 1)
        mode, row = raw[start], bytearray(raw[start + 1:start + 1 + stride])
        for i in range(stride):
            a = row[i - 4] if i >= 4 else 0
            b, c = prev[i], prev[i - 4] if i >= 4 else 0
            if mode == 1:
                row[i] = (row[i] + a) & 255
            elif mode == 2:
                row[i] = (row[i] + b) & 255
            elif mode == 3:
                row[i] = (row[i] + (a + b) // 2) & 255
            elif mode == 4:
                p = a + b - c
                pa, pb, pc = abs(p - a), abs(p - b), abs(p - c)
                row[i] = (row[i] + (a if pa <= pb and pa <= pc else b if pb <= pc else c)) & 255
        rows.append(row)
        prev = row
    return w, h, rows


def write_png(path, w, h, rows):
    def chunk(kind, body):
        return struct.pack(">I", len(body)) + kind + body + struct.pack(">I", zlib.crc32(kind + body))
    raw = b"".join(b"\0" + bytes(r) for r in rows)
    with open(path, "wb") as f:
        f.write(b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 2, 0, 0, 0))
                + chunk(b"IDAT", zlib.compress(raw, 9)) + chunk(b"IEND", b""))


def main(src, dst, cols, rows_):
    w, h, img = read_png(src)
    fx, fy, fz = (t - e for t, e in zip(TARGET, EYE))
    dist, flat = math.sqrt(fx * fx + fy * fy + fz * fz), math.hypot(fx, fy)
    scale = h / (VIEW_HEIGHT * dist)                    # px per mm
    hx, hy, sin, cos = fx / flat, fy / flat, -fz / dist, flat / dist
    # Ground point (Z = 0) under each pixel: p = right * u + ahead * v
    dux, duy, dvx, dvy = hy / scale, -hx / scale, -hx / (scale * sin), -hy / (scale * sin)
    v0 = TARGET[2] * cos / sin
    px_x, px_y = 1 / math.hypot(dux, dvx), 1 / math.hypot(duy, dvy)   # px per mm across each line set
    half_x, half_y = cols * UNIT / 2, rows_ * UNIT / 2
    out = []
    for y in range(h):
        row, new, ry = img[y], bytearray(w * 3), y + 0.5 - h / 2
        for x in range(w):
            i, j, rx = x * 4, x * 3, x + 0.5 - w / 2
            alpha, base = row[i + 3] / 255, BACKGROUND
            if alpha < 1:
                gx = TARGET[0] + dux * rx + dvx * ry + hx * v0
                gy = TARGET[1] + duy * rx + dvy * ry + hy * v0
                ax, ay = (gx + half_x) / UNIT, (gy + half_y) / UNIT
                d = min(abs(ax - round(ax)) * UNIT * px_x, abs(ay - round(ay)) * UNIT * px_y)
                cover = min(1.0, max(0.0, LINE_WIDTH / 2 + 0.5 - d))
                if cover:
                    past = math.hypot(max(0, abs(gx) - half_x - UNIT), max(0, abs(gy) - half_y - UNIT))
                    k = cover * STRENGTH * max(0.0, 1 - past / FADE)
                    base = [b + (l - b) * k for b, l in zip(BACKGROUND, LINE)]
            for c in range(3):
                new[j + c] = int(row[i + c] * alpha + base[c] * (1 - alpha) + 0.5)
        out.append(new)
    write_png(dst, w, h, out)


if __name__ == "__main__":
    if len(sys.argv) != 5:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]))
