#!/bin/bash
# Prep a www payload before building: regenerate the data/*.data.js wrappers that
# index.html loads, and crop the printed title band off the skeleton drawing.
# Usage: ./prep-payload.sh /path/to/www
set -e
W="${1:?path to www}"
for s in arabic french science islamic math; do
  [ -f "$W/data/$s.json" ] || { echo "missing $W/data/$s.json"; exit 1; }
  printf '(window.RAIDA_RAW=window.RAIDA_RAW||[]).push(' > "$W/data/$s.data.js"
  cat "$W/data/$s.json" >> "$W/data/$s.data.js"
  printf ');\n' >> "$W/data/$s.data.js"
done
python3 - "$W" <<'PY'
import sys
from PIL import Image
w=sys.argv[1]
import os
p=w+"/img/6069c052ce.jpg"
if not os.path.exists(p):
    print("no skeleton image in this payload")
    raise SystemExit(0)
im=Image.open(p)
if im.size[1] > 720:          # still carries the printed title band
    im.crop((0,124,im.size[0],im.size[1])).save(p,quality=92)
    print("skeleton cropped ->", Image.open(p).size)
else:
    print("skeleton already cropped", im.size)
PY
"$(dirname "$0")/apply-font.sh" "$W"
echo "wrappers written for 5 subjects"
