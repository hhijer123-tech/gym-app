#!/bin/sh
# Copies the web app into the iPhone project.
cd "$(dirname "$0")/.." && cp index.html app.css app.js data.js exdb.js body.js body-mesh.js zxing.js food.js food-labels.js food-vision.onnx ort.wasm.min.js ort-wasm-simd-threaded.mjs ort-wasm-simd-threaded.wasm archivo.woff2 ios/Gym/
