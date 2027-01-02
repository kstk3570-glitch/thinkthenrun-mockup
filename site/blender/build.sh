#!/bin/sh
# 게임 모델을 다시 만든다. 필요한 것: pip install bpy==5.3.1 pillow numpy, Node.js 20.11 이상
# 행인은 MakeHuman의 CC0 자료 폴더(npm 꾸러미 ara3d-data 1.4.0의 assets)를 두 번째 인자로 줄 때만 다시 만든다.
# 지도까지 새로 만들 때는 Overture Maps에서 받은 자료 폴더를 첫 인자로 준다: sh build.sh <지도 자료 폴더> <사람 자료 폴더>
set -e
cd "$(dirname "$0")"
OUT=../public/boramae
[ -n "$1" ] && python3 -I map.py "$1" . $OUT
python3 actors.py $OUT & python3 park.py $OUT "" f4,f86,f5,t33 & python3 park.py $OUT "" c123,uh1,trees & python3 park.py $OUT "" props,school,city & python3 town.py $OUT & python3 hazards.py $OUT
wait
[ -n "$2" ] && python3 walkers.py $OUT "$2" /tmp
(cd pack && npm install --silent && node pack.mjs boramae)
ls -la $OUT
