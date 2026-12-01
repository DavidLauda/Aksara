# Full-page OCR — 0.8.1

Date: 11 November 2026. Local Windows run, Chromium 156.0.8078.4, AMD Ryzen 5 5600H and a WebGPU adapter reporting NVIDIA/Turing. The pinned q8 model was already cached. This is one device and one cold/warm pair per case, without power/thermal controls or memory sampling.

## Original full-comic regression

The prior crop-only tests did not expose the full-page failure. The original 768×891 artwork, now a development fixture, reproduces it in the actual extension. An independent Node OCR probe was useful for diagnosis, but the numbers below come from browser canvas decoding, packaged Tesseract and actual NLLB inference. The two environments produce different first-pass transcripts; browser evidence is authoritative for this extension.

| Measurement | Before: 0.8.0 | After: 0.8.1 |
|---|---:|---:|
| Full-page character error, cold and warm | 23.7% | 2.3% |
| Full-page word error, cold and warm | 27.3% | 4.5% |
| Missing annotated regions | 2 | 0 |
| Split/merged annotated regions | 0/0 | 0/0 |
| OCR, cold / warm | 1.40 / 1.16 s | 1.47 / 1.16 s |
| Whole request, cold / warm | 133.73 / 105.81 s | 117.06 / 94.66 s |
| Inference calls | 6 | 7 |
| Recovery attempts | 0 | 4 |

All five dialogue bubbles are transcribed correctly after recovery, including `package.`, `Huh?`, `mine!` and the printed `cardbox.`. Their grouped source sentences and source-coordinate boxes remain separate. The remaining OCR insertion is `i)` from artwork near the table. This false positive remains visible in the report; it is not removed to improve the score.

More recovered text can require additional model calls. In the final after cold run, OCR took 1.47 seconds and inference took 96.61 seconds. An earlier exploratory after run took 174.45 seconds cold / 127.30 seconds warm, showing substantial timing variation on this machine. The request's wait is mostly inference; these samples do not establish a specific GPU capacity limit or a consistent speed improvement.

NLLB translates the complete package sentence as `Kami punya paket misterius ini.` rather than encouragement. It still omits `Huh?`, interprets `cardbox` as `kotak kartu`, and translates the title literally. These semantic issues remain distinct from OCR correctness. Numeric semantic-review ratings remain unset; completion is not a quality pass.

The actual full-page after screenshot shows no segment overflow at the tested 640-pixel display width. Rectangles stay at the union of the recognized glyph rows, rather than expanding into surrounding artwork. Pixel erasure/inpainting and universal bubble detection are not implemented.

## Regression coverage

The corpus contains the full page and two crops of the **same** real comic, plus eight authored controlled layouts. It does not establish accuracy across independent comic styles or a holdout dataset. Runtime inputs are pixels; transcripts and annotated rectangles are scoring data only.

- Production TypeScript build: passed, 0.8.1.
- Unit/distribution checks: 107/107 passed, including word separation, uncovered-ink selection, crop bounds/budgets, preserving strong and unmatched rows, recovered paragraph identity, reading order, local packaging and unchanged permissions.
- Broad corpus browser benchmark: [22 completed requests](corpus-report.md), [full data](corpus-report.json). This exploratory build exposed a split in the two-bubble crop: preserving strong text also preserved an obsolete paragraph ID. The final fix keeps stronger glyph text/boxes/confidence while adopting the recovered paragraph identity. The other controlled cases showed no new OCR/grouping regression; the existing `itis` word-joining error remains.
- Final affected-case browser benchmark: 6/6 actual OCR → NLLB requests completed for the full page, two-bubble crop and standalone idiom, each cold and warm. The final data has no missing/split/merged annotated regions and no overlay overflow at the tested width. The two-bubble crop produces exactly two segments. These requests use the final build and its separate fingerprint; see [after-report.json](after-report.json).
- Acquisition/OCR lifecycle regression: 30/30 checks passed, including empty bubbles/face-art false-positive controls in both languages, cancellation, initialization interruption, navigation, service-worker/extension restart, permissions, strict CSP, responsive layouts and source invalidation; see [images-report.json](images-report.json).

The final benchmark and image regression reports contain no console/page errors. The benchmark records zero external requests and is offline during measured OCR/inference; the image suite separately records its fixture traffic. The benchmark preserves the existing cached model and restores test-only language/site/contrast preferences. Model bytes, corpus fixtures and benchmark code remain outside the extension package. No regular Chrome profile is used.

## Evidence

- [Before browser report](before-report.md), [full data](before-report.json).
- [After browser report](after-report.md), [full data](after-report.json).
- [Full-comic actual overlay](full-comic-after.png).
- [Implementation and limitations](../../FULL_PAGE_OCR.md).

The interrupted exploratory run between these versions is not counted as a completed benchmark. Broader real-comic coverage, semantic evaluation and device testing remain open.
