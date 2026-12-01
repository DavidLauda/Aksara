# ONNX inference optimization — 0.8.3

After 0.8.2 reduced cold checksum verification, token generation remained the main delay. This change enables ONNX Runtime's standard graph optimizations in the shared translation loader: `graphOptimizationLevel` changes from `disabled` to `all`. Both the page's dedicated worker and the service-worker diagnostic path use that loader.

## What changes

The runtime can simplify redundant graph operations and fuse supported operators before inference. These are [standard ONNX Runtime optimizations](https://onnxruntime.ai/docs/performance/model-optimizations/graph-optimizations.html), enabled by default in ORT; the earlier feasibility configuration explicitly disabled them. No special approximate-generation setting or additional model is selected.

The model ID, revision, q8 weights and hashes remain pinned. Native checksum verification still precedes cold model loading. The same complete speech-bubble inputs, source/target languages, greedy decoding (`num_beams: 1`), 128-token image input/output limits, character/chunk budgets and partial-output handling remain in place. The 48-token diagnostic sample budget is also unchanged. A speedup is not obtained by dropping regions, lowering output limits or replacing OCR with expected words.

`enableCpuMemArena` and `enableMemPattern` remain false, WASM uses one thread, and the existing one-job gate, cancellation/restart behavior and 60-second idle worker release remain. Optimized graph preparation can affect loading cost and memory use; unchanged options do not imply identical peak memory on every device. This step does not claim a RAM/VRAM reduction or that every model operation executes on the GPU.

## Measurement and regression checks

The experiment uses the existing cached model and local pixel fixtures. An initial optimized English/Indonesian pair is followed by a fresh disabled-optimization package baseline with two cold/warm repeats. The final build is checked against the full corpus and repeated package measurements, keeping cold verification/loading separate from generation. Source/build fingerprints and model metadata are retained so an experimental build is not silently presented as the released baseline.

Correctness checks compare source strings, translated strings, region count, boxes and inference-call count for paired inputs. Broader corpus checks retain per-region missing/split/merged counts and overflow states. Execution success and exact agreement with an older output are regression evidence, not proof of semantic accuracy. The corpus still consists of three views of the same real comic plus eight controlled layouts.

Browser lifecycle checks cover both translation directions, French output, offline cached inference, warm reuse, cancellation, background restart and switching between inference hosts. No remote inference API or additional weight download is used. The new runtime choice needs only an extension reload; existing downloaded weights are reused.

See the [QA evidence and measurements](evidence/inference-optimization/QA.md). Results come from one Windows/NVIDIA device and a small development corpus, with uncontrolled power/thermal conditions and OS caches. They are not universal latency or translation-quality guarantees. Interjection/title/nonstandard-word translation limitations and the full-comic artwork OCR false positive remain separate work.
