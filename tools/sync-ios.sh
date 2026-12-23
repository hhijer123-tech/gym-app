#!/bin/sh
# Run before every release: stamps the web files with a new version (so phones
# never show a stale copy), then copies the web app into the iPhone project.
set -e
cd "$(dirname "$0")/.."
v=$(cat joints.js j-*.js well.js score.js coach.js ai-sdk.js recipes.js nutri.js usda.js app.css app.js data.js exdb.js food.js body.js body-mesh.js food-labels.js food-vision.onnx | sha256sum | cut -c1-8)
sed -i.bak -E "s/\?v=[0-9a-z]+/?v=$v/g" index.html
sed -i.bak -E "s/gym-v?[0-9a-z]+'/gym-$v'/" sw.js
rm -f index.html.bak sw.js.bak
cp recipes/*.webp j-*.js joints.js well.js score.js coach.js ai-sdk.js recipes.js nutri.js usda.js index.html app.css app.js data.js exdb.js body.js body-mesh.js zxing.js food.js food-labels.js food-vision.onnx ort.wasm.min.js ort-wasm-simd-threaded.mjs ort-wasm-simd-threaded.wasm archivo.woff2 ios/Gym/
