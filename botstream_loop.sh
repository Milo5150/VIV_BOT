#!/usr/bin/env bash
set -euo pipefail
systemctl --user stop pipewire pipewire-pulse wireplumber 2>/dev/null || true
while true; do
  /usr/bin/rpicam-vid -n --codec mjpeg --width 1280 --height 720 --framerate 25 -t 0 -o - \
  | /usr/bin/ffmpeg -nostdin -v warning -re -i - -c:v mjpeg -q:v 5 -r 25 -f mpjpeg \
      -listen 1 -content_type "multipart/x-mixed-replace; boundary=ffmpeg" \
      http://0.0.0.0:8080/stream
  sleep 1
done
