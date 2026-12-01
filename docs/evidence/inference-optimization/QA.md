# ONNX inference optimization — 0.8.3 — QA

Date: 1 December 2026. Chromium 156.0.8078.4 on Windows, AMD Ryzen 5 5600H and a WebGPU adapter reporting NVIDIA/Turing. The same pinned q8 weights and isolated test profile are used throughout. The regular Chrome profile is untouched and no new weights are downloaded.

## Configuration and repeatability

`graphOptimizationLevel` changes from `disabled` to ONNX Runtime's standard `all` setting. Model identity/hashes, native checksum verification, grouped source text, languages, token/character budgets and greedy decoding are retained. Memory-arena/pattern settings remain false, WASM remains single-threaded and the one-job gate/idle cleanup remain active.

The sequence was an optimized candidate, a fresh disabled baseline repeated twice, then the final optimized corpus run. The candidate report still labels its extension version 0.8.2 because it was an experiment on that build; it used `all`, unlike the released 0.8.2 baseline. Source/build fingerprints distinguish the runs.

| Package crop, warm generation only | Observations | Median |
|---|---|---:|
| Disabled baseline, two repeats | 13.602 / 12.983 s | 13.293 s |
| Optimized candidate and final build | 5.157 / 5.161 s | 5.159 s |

This measured generation stage is approximately **61% shorter**, or 2.58× as fast, on this device. [Repeat comparison](repeat-comparison.json), [disabled baseline](baseline-repeat-report.md), [candidate](candidate-report.md). The direction holds after returning to disabled and enabling optimizations again. This is not randomized benchmarking, a field latency guarantee or a claim of statistical significance; power/thermal conditions and OS/browser caches are uncontrolled.

## Full-comic observation

| Original comic | 0.8.2, disabled | 0.8.3, optimized |
|---|---:|---:|
| Cold whole request | 106.33 s | 44.07 s |
| Warm whole request | 87.79 s | 31.77 s |
| Cold generation | 86.61 s | 32.18 s |
| Warm generation | 85.35 s | 30.40 s |
| Model calls | 7 | 7 |

The 0.8.2 values come from the same-day [cold-start after report](../cold-start-verification/after-report.json), with one cold/warm pair per build. The extra package repeats above provide a separate direction check; they do not turn this full-comic observation into a large sample. [Actual optimized overlay](full-comic-after.png).

All five dialogue bubbles retain their source sentences and boxes. Full-page OCR error remains 2.3% due to the existing artwork insertion `i)`. The model still omits the interjection, translates the title literally and renders the nonstandard `cardbox` as `kotak kartu`. This work improves execution speed rather than semantic quality.

## Regression evidence

- Production TypeScript/Vite build: passed, 0.8.3.
- Unit/distribution checks: 114/114 passed; no change to executable/host permission boundaries or bundled model integrity checks.
- Final full-corpus benchmark: 22/22 actual OCR → NLLB requests completed, one cold/warm pair for each of the 11 cases. [Report](after-report.md), [raw data and fingerprints](after-report.json).
- [Output comparison](output-comparison.json): fixture hashes and OCR strings match the selected saved references; every final translated string, region box and inference-call count also matches. References use the final corrected full-page/crop reports where applicable, rather than the exploratory report with a known paragraph split.
- No missing/split/merged annotated regions or overlay overflow in the 22 final cases. The corpus is three views of one real comic and eight authored controlled layouts, not independent real-comic/holdout coverage.
- Cached-model lifecycle: 9/9 checks passed for English→Indonesian, Indonesian→English, English→French, cold offline inference, warm reuse, cancellation, background restart and responsive fallback/accessibility. [Report](translation-cached-report.json).
- Host switch: 2/2 checks passed. The old dedicated model worker is actually terminated before service-worker inference; both paths translate successfully, followed by responsive/accessibility checks. [Report](translation-host-switch-report.json).

Candidate, disabled-repeat, final-corpus and lifecycle reports contain zero console/page errors and zero external network requests. Expected fixture traffic is local. No remote inference, model substitution, shorter input, reduced output limit or persisted translation history is used for the speedup.

## Limits

Only one Windows/NVIDIA device is covered. Other GPUs, older Chrome versions, physical memory pressure and real-world pages need additional testing. Peak RAM/VRAM is not measured, so unchanged memory options do not establish a memory reduction. Loading still has a cost, and this optimization cannot guarantee immediate translation or fix NLLB's remaining semantic problems.

See [implementation details](../../INFERENCE_OPTIMIZATION.md) and [ONNX Runtime's graph optimization documentation](https://onnxruntime.ai/docs/performance/model-optimizations/graph-optimizations.html).
