set -eu
cd "$(dirname "$0")"
mkdir -p ../public/audio
for layer in valley remember return; do
  ffmpeg -loglevel error -y -stream_loop 1 -i "$layer.flac" -t 160.5 -c:a libmp3lame -b:a 160k "../public/audio/$layer.mp3"
done
ffmpeg -loglevel error -y -i end.flac -c:a libmp3lame -b:a 192k ../public/audio/end.mp3
