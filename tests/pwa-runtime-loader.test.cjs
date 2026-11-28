const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
test('runtime loader retries failed public files sequentially and preserves Blazor autostart', async () => {
  const activity = [];
  let attempts = 0, active = 0, maximum = 0;
  const templates = ['sdk.js', 'blazor.js'].map(name => ({
    getAttribute: key => key === 'src' ? name : 'false',
    hasAttribute: () => name === 'blazor.js'
  }));
  const document = { baseURI: 'https://example.com/',
    querySelectorAll: () => templates,
    createElement: () => ({ setAttribute: (key, value) => activity.push(key + '=' + value), remove() {} }),
    body: { append(script) {
      active++; maximum = Math.max(maximum, active); activity.push(script.src);
      queueMicrotask(() => { active--; if (attempts++ === 0) script.onerror(); else script.onload(); });
    } }, querySelector: () => null, getElementById: () => null };
  const source = fs.readFileSync('src/StellarVault.Pwa/wwwroot/js/pwa-runtime.js', 'utf8');
  await vm.runInNewContext(source, { document, location: { origin: 'https://example.com' }, URL, setTimeout, clearTimeout, console });
  assert.equal(maximum, 1);
  assert.deepEqual(activity, ['https://example.com/sdk.js', 'https://example.com/sdk.js', 'autostart=false', 'https://example.com/blazor.js']);
});
