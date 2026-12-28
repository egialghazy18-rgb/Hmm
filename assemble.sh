#!/usr/bin/env bash
set -e
for f in part*.mp4; do echo "file '$f'"; done > list.txt
ffmpeg -y -f concat -safe 0 -i list.txt -i voice.mp3 -vf "ass=captions.ass:fontsdir=." -map 0:v -map 1:a \
  -af loudnorm=I=-14:TP=-1.5 -ar 48000 -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p -c:a aac -b:a 192k -shortest final.mp4
