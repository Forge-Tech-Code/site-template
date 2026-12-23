#!/usr/bin/env python3
"""
Renders the PNG icons and the link-preview image (og.jpg) from
public/favicon.svg. Rerun after changing it, and commit the results:

    uv run --with cairosvg --with Pillow python3 scripts/build-icons.py

The first fill in the SVG is the background: iOS shows transparent corners as
black, so every image is flattened onto it.
"""
import re
from io import BytesIO
from pathlib import Path

import cairosvg
from PIL import Image

OUT = Path(__file__).resolve().parent.parent / 'public'
SVG = (OUT / 'favicon.svg').read_text()
GROUND = re.search(r'fill="(#[0-9A-Fa-f]{6})"', SVG)[1]


def render(width, height, mark):
    art = Image.open(BytesIO(cairosvg.svg2png(bytestring=SVG.encode(), output_width=mark, output_height=mark))).convert('RGBA')
    image = Image.new('RGB', (width, height), GROUND)
    image.paste(art, ((width - mark) // 2, (height - mark) // 2), art)
    return image


for name, size in {'favicon-32': 32, 'apple-touch-icon': 180, 'icon-192': 192, 'icon-512': 512}.items():
    render(size, size, size).save(OUT / f'{name}.png', optimize=True)
render(1200, 630, 400).save(OUT / 'og.jpg', quality=88)
