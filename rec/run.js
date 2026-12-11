// CI driver: opens the recorder page in headless Chrome (software WebGL) and waits until all clips are saved.
const puppeteer = require('puppeteer');
const fs = require('fs');
(async () => {
  const browser = await puppeteer.launch({ headless: 'new', protocolTimeout: 0,
    args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--window-size=1600,700', '--autoplay-policy=no-user-gesture-required'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1600, height: 700 });
  page.on('console', m => console.log('page:', m.text()));
  page.on('pageerror', e => console.log('pageerror:', e.message));
  await page.goto('http://localhost:8777/rec.html?list=' + process.env.LIST, { timeout: 0 });
  const t0 = Date.now();
  while (!fs.readFileSync('rec/log.txt', 'utf8').match(/DONE|ERR /)) {
    if (Date.now() - t0 > 5 * 3600e3) break;
    await new Promise(r => setTimeout(r, 5000));
  }
  console.log(fs.readFileSync('rec/log.txt', 'utf8'));
  await browser.close();
})();
