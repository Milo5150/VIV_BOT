#!/usr/bin/env bash
set -euo pipefail

# Optional: keep PipeWire/WirePlumber from grabbing the cam (uncomment if needed)
# systemctl --user stop pipewire pipewire-pulse wireplumber || true

/usr/bin/rpicam-vid -n --codec mjpeg --width 1280 --height 720 --framerate 25 -t 0 -o - \
| /usr/bin/ffmpeg -nostdin -v warning -re -i - -c:v mjpeg -q:v 5 -r 25 -f mpjpeg \
  -listen 1 -content_type "multipart/x-mixed-replace; boundary=ffmpeg" \
  http://0.0.0.0:8080/stream
