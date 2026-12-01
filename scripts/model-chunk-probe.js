import { sha256 } from '@noble/hashes/sha2.js';

// Development-only, temporarily bundled into the isolated extension by
// pin-model-chunks.mjs. No bytes or cache-supplied checksums leave this realm.
export async function pinChunks(model) {
  const chunkBytes = 16 * 1024 * 1024, prefix = `https://huggingface.co/${model.modelId}/resolve/${model.revision}/`;
  const cacheName = `aksara-nllb-${model.revision}-${model.dtype}`;
  if (!await caches.has(cacheName)) throw new Error('Prepare the pinned model in the isolated test profile first.');
  const cache = await caches.open(cacheName), files = [];
  for (const file of model.files.filter(file => file.bytes > 32 * 1024 * 1024)) {
    const response = await cache.match(prefix + file.path);
    if (response?.headers.get('x-aksara-sha256') !== file.sha256) throw new Error(`Missing model asset: ${file.path}`);
    const fullHash = sha256.create(), buffer = new Uint8Array(chunkBytes), hashes = [];
    let received = 0, filled = 0;
    const digestBlock = async () => {
      const bytes = buffer.subarray(0, filled);
      fullHash.update(bytes);
      hashes.push(Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)), byte => byte.toString(16).padStart(2, '0')).join(''));
      filled = 0;
    };
    const consume = async source => {
      if (!source?.body) throw new Error(`Missing cached bytes: ${file.path}`);
      const reader = source.body.getReader();
      try {
        for (;;) {
          const { done, value } = await reader.read(); if (done) break;
          received += value.length;
          if (received > file.bytes) throw new Error('Model exceeds its pinned size.');
          for (let offset = 0; offset < value.length;) {
            const count = Math.min(buffer.length - filled, value.length - offset);
            buffer.set(value.subarray(offset, offset + count), filled); filled += count; offset += count;
            if (filled === buffer.length) await digestBlock();
          }
        }
      } finally { await reader.cancel().catch(() => {}); reader.releaseLock(); }
    };
    if (response.headers.get('x-aksara-virtual') === '1') {
      for (let start = 0; start < file.bytes; start += chunkBytes) await consume(await cache.match(`${prefix}${file.path}?aksara-part=${start}`));
    } else await consume(response);
    if (filled) await digestBlock();
    const fullSha256 = Array.from(fullHash.digest(), byte => byte.toString(16).padStart(2, '0')).join('');
    if (received !== file.bytes || fullSha256 !== file.sha256) throw new Error(`Pinned full-file SHA-256 mismatch: ${file.path}`);
    files.push({ path: file.path, bytes: received, fullSha256, verification: { chunkBytes, sha256: hashes } });
  }
  return files;
}
