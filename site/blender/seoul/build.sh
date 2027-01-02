#!/bin/sh
# 서울 하늘 여행의 지도와 모델을 다시 만든다. 사용: sh build.sh <자료를 받아 둘 폴더>
# 필요한 것: pip install bpy==5.3.1 pyarrow shapely scipy numpy pillow
set -e
cd "$(dirname "$0")"
OUT=../../public/seoul
mkdir -p "$1/raw" "$1/dem"
python3 fetch.py "$1" building segment place water land_use land land_cover
python3 city.py "$1/raw" $OUT
python3 models.py $OUT
(cd ../pack && npm install --silent && node pack.mjs seoul)
