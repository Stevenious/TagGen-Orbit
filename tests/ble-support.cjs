// Run with: node tests/ble-support.cjs
// Bluetooth hint: without Web Bluetooth the connect button is off and the hint names beacio and Bluefy;
// when an extension adds navigator.bluetooth later, Orbit notices it and enables the button.
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const dir = path.join(__dirname, '..');
const server = http.createServer((req, res) => {
  const route = decodeURIComponent(req.url.split('?')[0]);
  const file = path.join(dir, route === '/' ? 'index.html' : route);
  if (!file.startsWith(dir + path.sep)) { res.writeHead(403); res.end(); return; }
  try { const body = fs.readFileSync(file); res.setHeader('Content-Type', file.endsWith('.js') ? 'text/javascript' : file.endsWith('.css') ? 'text/css' : 'text/html'); res.end(body); }
  catch { res.writeHead(404); res.end(); }
});

(async () => {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage();
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.addInitScript(() => { delete Navigator.prototype.bluetooth; });
    await page.route('https://raw.githubusercontent.com/**', route => route.fulfill({ status: 200, contentType: 'application/json', body: '[]' }));
    await page.goto('http://127.0.0.1:' + server.address().port + '/');
    await page.waitForFunction(() => /kein Web Bluetooth/.test(document.getElementById('ble-support').textContent));
    const text = await page.locator('#ble-support').textContent();
    assert.match(text, /beacio/); assert.match(text, /Bluefy/);
    assert(await page.locator('#ble-connect').isDisabled());
    // An extension injects the API after start-up.
    await page.evaluate(() => Object.defineProperty(navigator, 'bluetooth', { value: {}, configurable: true }));
    await page.waitForFunction(() => /Web Bluetooth verfügbar/.test(document.getElementById('ble-support').textContent), null, { timeout: 5000 });
    assert(await page.locator('#ble-connect').isEnabled());
    assert.deepEqual(errors, []);
    console.log('Bluetooth hint: beacio and Bluefy named, late Web Bluetooth detected and connect enabled');
  } finally { await browser.close(); server.close(); }
})().catch(error => { console.error(error); server.close(); process.exit(1); });
