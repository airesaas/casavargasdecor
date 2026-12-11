// Recording server: serves the site folder, injects the recorder into /rec.html, saves posted videos.
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = process.argv[2];
const OUT = path.join(ROOT, 'vid', 'c');
fs.mkdirSync(OUT, { recursive: true });
const MUX = fs.readFileSync(path.join(__dirname, 'node_modules/mp4-muxer/build/mp4-muxer.js'), 'utf8');
const INJ = fs.readFileSync(path.join(__dirname, 'inject.js'), 'utf8');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.png': 'image/png', '.css': 'text/css', '.mp4': 'video/mp4', '.json': 'application/json' };
http.createServer((req, res) => {
  const u = new URL(req.url, 'http://x');
  if (req.method === 'POST') {
    const chunks = []; req.on('data', c => chunks.push(c)); req.on('end', () => {
      const b = Buffer.concat(chunks);
      if (u.pathname === '/save') { fs.writeFileSync(path.join(OUT, u.searchParams.get('n').replace(/[^a-z0-9-]/g, '') + '.mp4'), b); console.log('saved', u.searchParams.get('n'), b.length); }
      if (u.pathname === '/log') console.log('LOG', b.toString());
      if (u.pathname === '/done') { fs.writeFileSync(path.join(OUT, 'meta.json'), b); console.log('DONE'); }
      res.end('ok');
    }); return;
  }
  if (u.pathname === '/mux.js') { res.writeHead(200, { 'content-type': 'text/javascript' }); return res.end(MUX); }
  let p = u.pathname === '/rec.html' ? '/index.html' : u.pathname;
  const f = path.join(ROOT, decodeURIComponent(p));
  fs.readFile(f, (e, d) => {
    if (e) { res.writeHead(404); return res.end(); }
    if (u.pathname === '/rec.html') d = d.toString().replace('<head>', '<head><script src="/mux.js"></script><script>' + INJ + '</script>');
    res.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); res.end(d);
  });
}).listen(8777, () => console.log('rec server 8777'));
