const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { test } = require('node:test');
const pkg = require('../package.json');
const { WavesConsoleAPI } = require('../dist/WavesConsoleAPI');
const { preProcess } = require('../dist/core/lib/run');

test('npm includes the component, types and browser assets', () => {
    const [pack] = JSON.parse(execFileSync(process.execPath, [
        process.env.npm_execpath, 'pack', '--dry-run', '--ignore-scripts', '--json'
    ], { encoding: 'utf8' }));
    const files = new Set(pack.files.map(file => file.path));
    for (const path of [pkg.main, pkg.types, 'dist/css/index.css', 'dist/core/jsconsole.css', 'dist/svg/prompt.svg']) {
        assert.ok(files.has(path), 'Missing ' + path);
    }
});

test('the console compiles Ride from the active editor and reports errors', () => {
    WavesConsoleAPI.setEnv({ file: () => 'true' });
    const api = new WavesConsoleAPI();
    assert.match(api.compile(api.contract()), /^[A-Za-z0-9+/]+=*$/);
    assert.throws(() => api.compile('let ='));
});

test('the console supports top-level await and saves the last result', async () => {
    const { content } = preProcess('await Promise.resolve(42)');
    const frame = {};
    assert.equal(await require('node:vm').runInNewContext(content, { window: frame }), 42);
    assert.equal(frame.$_, 42);
});
