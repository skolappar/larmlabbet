#!/usr/bin/env python3
"""Ikoner för Larmlabbet: en klocka (larm) i appens blå, med guldkläpp."""
import os
from PIL import Image, ImageDraw

BLÅ = (51, 82, 95)
PAPER = (251, 247, 239)
GULD = (232, 185, 74)
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), BLÅ)
    d = ImageDraw.Draw(im)
    c = S // 2
    r = int(S * (0.22 if maskable else 0.27))
    # klockans kupol
    d.pieslice([c - r, c - r, c + r, c + int(r * 0.75)], 180, 360, fill=PAPER)
    # klockans kropp
    d.rectangle([c - r, c - int(r * 0.05), c + r, c + int(r * 0.55)], fill=PAPER)
    # fot
    d.rounded_rectangle([c - int(r * 1.15), c + int(r * 0.5), c + int(r * 1.15), c + int(r * 0.78)],
                        radius=int(r * 0.12), fill=PAPER)
    # kläpp
    d.ellipse([c - int(r * 0.28), c + int(r * 0.84), c + int(r * 0.28), c + int(r * 1.38)], fill=GULD)
    # handtag
    d.rounded_rectangle([c - int(r * 0.22), c - int(r * 1.2), c + int(r * 0.22), c - int(r * 0.9)],
                        radius=int(r * 0.1), fill=PAPER)
    return im.resize((size, size), Image.LANCZOS)


def main():
    draw(512).save(os.path.join(PUB, "icon-512.png"))
    draw(192).save(os.path.join(PUB, "icon-192.png"))
    draw(512, maskable=True).save(os.path.join(PUB, "icon-maskable-512.png"))
    draw(180).save(os.path.join(PUB, "apple-touch-icon.png"))
    draw(48).save(os.path.join(PUB, "favicon-48.png"))
    print("ikoner skrivna")


if __name__ == "__main__":
    main()
