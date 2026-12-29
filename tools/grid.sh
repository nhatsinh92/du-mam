#!/bin/bash
# tools/grid.sh out.png t map map map map [...]  — chụp nhiều map song song, ghép lưới 2 cột
O=$1; T=$2; shift 2; D=$(mktemp -d); for m in "$@"; do node "$(dirname $0)/shot.js" "http://localhost:8099/tools/scene.html?m=$m&t=$T" $D/$m.png 1024 716 1 3500 2>&1 | grep -v "ms/frame" & done; wait
python3 - "$O" "$D" "$@" <<'P'
import sys;from PIL import Image
o,d,*L=sys.argv[1:];im=Image.new('RGB',(2048,716*((len(L)+1)//2)))
for i,m in enumerate(L): im.paste(Image.open(f'{d}/{m}.png').convert('RGB'),((i%2)*1024,i//2*716))
im.save(o)
P
