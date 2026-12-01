import assert from 'node:assert/strict';
import { access, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { build } from 'vite';

process.env.PLAYWRIGHT_BROWSERS_PATH ||= resolve('.browser');
const { chromium } = await import('playwright');
const manifestPath = resolve('src/model-manifest.json'), original = await readFile(manifestPath, 'utf8'), model = JSON.parse(original);
const extensionPath = resolve('dist'), helper = resolve(extensionPath, 'model-chunk-pin-probe.js');
assert.equal(helper, resolve('dist/model-chunk-pin-probe.js'));
await assert.rejects(access(helper), 'Do not overwrite an existing development helper.');
let context;
const requests = [], started = Date.now();
try {
  await build({ configFile: false, logLevel: 'error', build: { outDir: extensionPath, emptyOutDir: false,
    lib: { entry: resolve('scripts/model-chunk-probe.js'), formats: ['es'], fileName: () => 'model-chunk-pin-probe.js' } } });
  context = await chromium.launchPersistentContext(resolve('.test-profile-current'), { channel: 'chromium', headless: true,
    args: ['--enable-unsafe-extension-debugging', `--disable-extensions-except=${extensionPath}`] });
  await context.route(/^https?:\/\//, route => route.abort('blockedbyclient'));
  context.on('request', request => { if (/^https?:/.test(request.url())) requests.push(new URL(request.url()).origin); });
  const session = await context.browser().newBrowserCDPSession();
  const { id } = await session.send('Extensions.loadUnpacked', { path: extensionPath });
  const page = await context.newPage(); await page.goto(`chrome-extension://${id}/options.html`);
  const files = await page.evaluate(async model => (await import(chrome.runtime.getURL('model-chunk-pin-probe.js'))).pinChunks(model), model);
  assert.deepEqual(requests, []);
  assert.equal(files.length, model.files.filter(file => file.bytes > 32 * 1024 * 1024).length);
  for (const derived of files) {
    const file = model.files.find(file => file.path === derived.path);
    assert.equal(derived.fullSha256, file.sha256); assert.equal(derived.bytes, file.bytes);
    assert.equal(derived.verification.sha256.length, Math.ceil(file.bytes / derived.verification.chunkBytes));
    assert.ok(derived.verification.sha256.every(digest => /^[a-f0-9]{64}$/.test(digest)));
    file.verification = derived.verification;
  }
  assert.equal(await readFile(manifestPath, 'utf8'), original, 'Manifest changed during pinning; preserve concurrent edits.');
  await mkdir('test-results', { recursive: true });
  await writeFile('test-results/model-chunk-provenance.json', JSON.stringify({ generatedAt: new Date().toISOString(),
    browser: context.browser().version(), modelId: model.modelId, revision: model.revision, dtype: model.dtype,
    note: 'Chunk digests and the already-pinned full-file SHA-256 were computed from the same bounded stream. Cache-supplied hashes were not used as trusted references. No model bytes exported or downloaded.',
    maxBufferBytes: 16 * 1024 * 1024, externalRequests: requests, elapsedMs: Date.now() - started, files }, null, 2) + '\n');
  await writeFile(manifestPath, JSON.stringify(model, null, 2) + '\n');
  console.log(`Pinned native-verification digests for ${files.length} model files; full-file SHA-256 matched; no network requests.`);
} finally {
  await context?.close();
  await rm(helper, { force: true });
}
