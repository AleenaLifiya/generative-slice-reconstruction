#!/bin/bash
# shot.sh <page> <name> [width] [height]  -> shots/<name>.png (+ downscaled parts for review)
P=$(cd "$(dirname "$0")/.." && pwd); W=${3:-1400}; H=${4:-7000}
timeout 120 chromium --headless=new --no-sandbox --no-proxy-server --disable-gpu --hide-scrollbars --virtual-time-budget=12000 --window-size=$W,$H --screenshot="$P/shots/$2.png" --allow-file-access-from-files "file://$P/site/$1" >/dev/null 2>&1
/home/aleena/miniforge3/envs/xdiff/bin/python -c "
from PIL import Image; im=Image.open('$P/shots/$2.png'); w,h=im.size; step=2400
for i,a in enumerate(range(0,h,step)):
    c=im.crop((0,a,w,min(h,a+step))); c.resize((c.width*7//10,c.height*7//10)).save('$P/shots/$2_%d.png'%i)
print(w,h)"
