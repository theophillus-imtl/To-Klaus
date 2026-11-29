#!/usr/bin/env bash
# Run from this folder:  npm install  &&  bash build.sh
set -euo pipefail
cd "$(dirname "$0")"
ffmpeg -v error -y -i input/voice-sample-26s.wav -t 10 film/clip10.wav
python3 make_env.py && cmp <(tr -d '\n ' < film/env.js) <(tr -d '\n ' < film/env.rebuilt.js) && echo "env.js matches"
node render.mjs
ffmpeg -v error -y -i out/silent.mp4 -i film/clip10.wav -map 0:v -map 1:a \
  -c:v libx264 -preset veryfast -crf 16 -pix_fmt yuv420p \
  -af loudnorm=I=-16:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k -t 10 -movflags +faststart out/say-it-show-it.mp4
echo "done: out/say-it-show-it.mp4"
