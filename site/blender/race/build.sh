#!/bin/sh
# 너울 레이스의 자동차를 다시 만든다. 필요한 것: pip install bpy==5.3.1, Node.js
# 다시 만들면 src/race/models.ts의 VERSION을 올린다.
set -e
cd "$(dirname "$0")"
OUT=../../public/race
for n in pebble breeze gull boulder cloud swallow bolt sedan van; do
  python3 cars.py $OUT $n
  npx -y @gltf-transform/cli@4.5.1 quantize $OUT/$n.glb $OUT/$n.glb --pattern '{NORMAL,COLOR_0}' > /dev/null
done
ls -la $OUT
