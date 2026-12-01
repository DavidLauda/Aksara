# Cold-start model verification — 0.8.2

Cold model loading verifies approximately 912 MB before opening inference sessions. The 0.8.1 baseline on 1 December 2026 spent 26.7–28.6 seconds in the streaming JavaScript SHA-256 pass for the tested cases. This work targets that startup delay. Model generation, quantization, graph settings, translation limits, OCR and grouping are unchanged.

## Integrity and memory

Every byte is still checked on each cold load. The two large ONNX files have ordered 16 MiB block digests pinned in the packaged model manifest. Runtime verification compares browser-native SHA-256 results to that list, never to values taken from cached headers. Index order and the exact total length are enforced, including the final short block. Same-size corruption, reordering, truncation and oversized bodies fail verification and invalidate only the affected asset as before.

The 54 block digests were generated from the existing cached q8 files. The development generator computed their already-pinned full-file SHA-256 from **the same bytes** and refused to save a manifest unless those original hashes matched. The model ID, revision, dtype, full-file hashes and download size did not change. Block hashes are source-controlled metadata, not a newly trusted cache marker.

Native digest input is at most 32 MiB for a small file, or 16 MiB for each of the currently pinned large-file blocks. Verification does not assemble an ONNX file into one large buffer. Browser-internal copies, model loading and inference allocate additional memory; this is not a total RAM/VRAM bound. Storage chunk boundaries and stream packet boundaries need not match verification boundaries, so existing contiguous and virtual cache entries work without another model download.

Manifests without block hashes use streaming full-file SHA-256 for large assets. A context without native hashing also uses the full-file fallback. Invalid block metadata fails before allocation. Cancellation is checked before and after each native digest; the browser operation itself cannot be interrupted, but it handles only one bounded block. Cancellation and hashing-API failures preserve cached files rather than misclassifying them as corruption.

## Maintenance

`node scripts/pin-model-chunks.mjs` reads the already-prepared `.test-profile-current` cache offline. It uses a temporary bundled helper in the built extension, verifies each original full-file hash while deriving the block hashes, records provenance in `test-results/model-chunk-provenance.json`, and updates only `src/model-manifest.json` after every asset passes. It exports no weight bytes and starts no download. The helper is removed on exit and excluded by distribution checks. Run `npm run build` afterward.

Changing model revision or regenerating the base manifest does not silently reuse old block hashes. The full-file fallback remains available until new block hashes are derived from bytes matching the newly approved full-file digests. Model download consent, host permissions and cache identity are unchanged.

## Validation

Unit checks cover native block bounds, repeated verification, legacy contiguous caches, corruption, reordering, forged lengths/headers, malformed metadata, cancellation and native-hashing failure/fallback. The existing hardening browser suite now includes pinned block metadata in its tiny real-CacheStorage fixture, preserving eviction, explicit repair and GPU-unavailable coverage. The local OCR → NLLB benchmark compares the same pinned pixels, languages, generated text and stage timings before and after the change. No remote inference or model download is involved.

This change reduces checksum work, not the model's token-generation cost. Cold/warm results on one device are observations rather than a latency guarantee. The existing OCR false positive and NLLB's title/interjection/nonstandard-word limitations remain.

See the [QA evidence](evidence/cold-start-verification/QA.md) for measurements and source fingerprints. Browser-native hashing follows the [Web Crypto digest API](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/digest); it needs a bounded buffer, which is why large files use pinned blocks instead of one full-model allocation.
