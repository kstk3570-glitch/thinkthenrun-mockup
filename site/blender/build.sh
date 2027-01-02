#!/bin/sh
# 게임 모델을 다시 만든다. 필요한 것: pip install bpy==5.3.1 pillow numpy, Node.js
# 지도까지 새로 만들 때는 Overture Maps에서 받은 자료 폴더를 첫 인자로 준다: sh build.sh <자료 폴더>
set -e
cd "$(dirname "$0")"
OUT=../public/boramae
[ -n "$1" ] && python3 -I map.py "$1" . $OUT
python3 actors.py $OUT & python3 park.py $OUT "" f4,f86,f5,t33 & python3 park.py $OUT "" c123,uh1,trees & python3 park.py $OUT "" props,school,city & python3 town.py $OUT
wait
for f in $OUT/*.glb; do npx -y @gltf-transform/cli@4.5.1 quantize "$f" "$f" --pattern '{NORMAL,COLOR_0}' > /dev/null; done
ls -la $OUT
