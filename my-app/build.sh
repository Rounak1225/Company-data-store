#!/bin/sh
# Rebuilds index.html from src/. Needs Node; fetches three.js and esbuild into a temporary folder.
set -e
here=$(cd "$(dirname "$0")" && pwd); tmp=${BUILD_DIR:-$(mktemp -d)}; cd "$tmp"
[ -d node_modules/three ] || { npm init -y >/dev/null; npm i three@0.170 esbuild --silent; }
cp "$here/src/room.js" room-entry.js
npx esbuild room-entry.js --bundle --minify --format=iife --global-name=ROOM --log-level=warning --outfile=room.iife.js
node - "$here" <<'JS'
const fs = require('fs'), h = process.argv[2] + '/', r = f => fs.readFileSync(h + 'src/' + f, 'utf8'), safe = s => s.replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');
fs.writeFileSync(h + 'index.html', `${r('head.html')}<style id="css">\n${r('style.css')}</style>\n</head>\n<body>\n<div id="root"></div>\n<script id="snap" type="application/json">{"profile":{"name":"Rounak Saraf"},"cv":"auto","projects":[],"history":[]}</script>\n<script id="room3d">${safe(fs.readFileSync('room.iife.js', 'utf8'))}</script>\n<script id="js">\n{\n${safe(r('lib.js') + '\n' + r('cv.js') + r('app.js'))}}\n</script>\n</body>\n</html>\n`);
JS
echo built
