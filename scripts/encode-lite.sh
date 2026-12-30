#!/bin/sh
# Run manually with ffmpeg (libx264). Commit the output and use a new version
# directory when changing an already published, immutable playback file.
set -eu
cd "$(dirname "$0")/.."
mkdir -p assets/v6
encode() {
  ffmpeg -nostdin -n -hide_banner -loglevel error -i "assets/$1.mp4" \
    -map 0:v:0 -map 0:a:0 -map_metadata -1 -vf "scale=$3:flags=lanczos,setsar=1" \
    -c:v libx264 -preset slow -profile:v baseline -level:v 3.0 -pix_fmt yuv420p \
    -crf 23 -maxrate 520k -bufsize 520k -g 48 -refs 3 -threads 4 \
    -c:a aac -ac 2 -ar 44100 -b:a 80k -movflags +faststart "assets/v6/$2.mp4"
}
encode v5/sweetest-battle-zh battle 640:360
encode v4/cat-solo cat 640:360
encode v3/rain rain 636:360
encode tvc-soda-hd tvc 640:360
encode ugc-01 ugc-01 360:480
encode ugc-02 ugc-02 360:640
encode ugc-03 ugc-03 360:640
