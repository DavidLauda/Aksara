# Cold-start verification — 0.8.2 — QA

Date: 1 December 2026. The change speeds up model-byte verification before inference. It does not alter OCR, grouping, model weights, graph settings, generation limits or language handling.

## Same-session measurements

Chromium 156.0.8078.4 on Windows, AMD Ryzen 5 5600H and an adapter reporting NVIDIA/Turing. Both builds use the existing isolated profile and the same pinned q8 model. Cold means the inference worker is released, with model files and OS/browser caches retained. Each entry is one observation; power/thermal conditions are uncontrolled and no memory sampler is used.

| Case / mode | Verify 0.8.1 | Verify 0.8.2 | Whole request 0.8.1 | Whole request 0.8.2 |
|---|---:|---:|---:|---:|
| Package crop, cold | 28.58 s | 3.89 s | 64.36 s | 35.47 s |
| Package crop, warm | 0 s | 0 s | 16.66 s | 17.32 s |
| Indonesian command, cold | 26.72 s | 4.03 s | 54.85 s | 32.50 s |
| Indonesian command, warm | 0 s | 0 s | 18.47 s | 16.55 s |

The measured verification stage is about 85–86% shorter. Cold end-to-end waits improve in these samples; warm waits do not show a consistent speedup and token generation remains the main cost. This is not an eightfold whole-extension speed claim or a device-wide latency guarantee.

The after run also includes the original full comic: 106.33 seconds cold and 87.79 seconds warm, with verification at 3.69 seconds cold. That case has no same-session before counterpart and is used only as a regression check. All five annotated bubbles remain grouped correctly, with the existing 2.3% OCR character error caused by an artwork false positive. No overlay overflow occurs at the tested width. There is still no representative independent real-comic corpus or automatic semantic-quality score.

## Identical inputs and outputs

[Machine-readable comparison](comparison.json) checks matching fixture hashes, original model file sizes/full-file SHA-256 digests, OCR strings, translation strings, source boxes and inference-call counts for all four paired requests. Those values are identical between builds. The extra block-hash metadata does not change model bytes. The full-page after result also retains the same known translation limitations: dropped interjection, literal title and the nonstandard word `cardbox` interpreted as `kotak kartu`.

## Integrity and privacy

[Chunk provenance](chunk-provenance.json) records 54 ordered 16 MiB block digests for the two large ONNX files. The generator hashes the same byte stream with the existing full-file SHA-256 reference before updating the packaged manifest. Both original whole-file digests matched. It starts no download, exports no model bytes, and makes zero HTTP(S) requests.

At runtime all bytes are verified on every cold load. Expected digests come from source-controlled metadata rather than cache headers. Hash input is bounded to 16 MiB for these weights and at most 32 MiB for a small file. This is an input-buffer bound, not a measurement of total browser RAM or VRAM. Legacy files/manifests retain the full-file streaming fallback when needed. A malformed manifest fails before allocation; cancellation and hashing failures preserve cached files, while actual corruption removes only the affected file and requires explicit repair.

Model identity, permissions, network consent and temporary image/text handling are unchanged. Existing installed weights are reused without another download. The normal extension package contains neither weights nor the development pinning helper.

## Checks

- Production TypeScript/Vite build: passed, 0.8.2.
- `npm test`: 114/114 unit/distribution checks passed. Native checks cover bounded blocks, repeated verification, malformed metadata, corruption, reordering, forged lengths/headers, contiguous legacy files, cancellation during verification and preparation, marker safety/resume, API failure and full-file fallback.
- `npm run test:hardening`: 7/7 browser checks passed with real CacheStorage and browser-native SHA-256 on tiny pinned-block fixtures. Eviction, explicit repair, privacy links and GPU-unavailable behavior remain covered. [Report](hardening-report.json).
- Before baseline: 4/4 actual OCR → NLLB requests. [Report](before-report.md), [data and fingerprints](before-report.json).
- After change: 6/6 actual OCR → NLLB requests. [Report](after-report.md), [data and fingerprints](after-report.json). No missing/split/merged annotated regions or overlay overflow in these after cases.
- Before/after benchmark and hardening reports contain no console/page errors or external network requests. The regular Chrome profile is untouched and the cached test model is preserved.

The implementation and regeneration procedure are in [COLD_START_VERIFICATION.md](../../COLD_START_VERIFICATION.md). Model generation speed and semantic-quality work remain open.
