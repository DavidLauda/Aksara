# Selective full-page OCR recovery — 0.8.1

The two original comic crops hid an important failure: automatic page OCR can find a title or some dialogue while omitting other lines. Recovery previously ran only when the entire transcript was empty. On the original full page this produced an incomplete package sentence, a cross-panel line, missing dialogue and `cardpox` instead of the printed `cardbox`.

## Runtime change

- Keep the normal automatic/sparse OCR path, then inspect the existing bounded bright-region map even when some text was found.
- Split a cross-region line using Tesseract's actual word boxes and pixel-region membership. Words with unknown membership remain available; replacing a recovered bubble cannot delete its neighbour's words.
- Measure dark interior pixels against recognized line boxes. Retry a candidate when ink is uncovered or a member line has confidence below 85%. Skip blank regions and confidently covered text. Confidence is a heuristic, not a probability of correctness.
- Allow bright regions occupying at least half their bounding rectangle, accommodating speech tails. Boundary-connected backgrounds, oversized fields and irregular slivers remain excluded. Thin punctuation can receive membership only when a hole-filled interior mask supports it.
- Read selected masked crops at their original resolution with single-block OCR. Accept only the existing minimum-confidence, multi-character results. Preserve strong first-pass lines that spatially match a crop, and retain baseline rows that a crop misses. This avoids changing a good `It's` to a weaker `If's` guess during a regional retry.
- Rebuild globally unique line IDs and region reading order. Overlapping vertical region bands read left to right; individual region lines remain together. The existing translation planner still decides sentence grouping and enforces its input budget.

Recovery remains capped at six regions, two million natural pixels per crop and three million pixels total, within the existing 90-second OCR deadline. Mask grids remain limited to 1024 pixels per side and 32 candidates. Crop canvases and the OCR worker are released before inference. No new dependency, model, permission, network inference or stored text history is introduced. The close button's centered SVG from the preceding UI fix is retained.

## Rendering and measurement

Translated text keeps actual source-line union boxes. No guessed expansion beyond the detected text rectangle is introduced. Existing clipping, responsive image mapping, bounded font fitting and the full text reader continue to handle resizing and overflow. The benchmark now records screenshots and overflow states after the timed request, separately from OCR and translation metrics.

The new `real-full-page` fixture comes from the artist's [original comic](https://warandpeas.com/2025/01/19/mysterious-box/), the same artwork as the two existing crops. It is a third view of one comic, **not an independent real-comic evaluation sample**. The eight authored layouts provide controlled regressions for wrapping, speaker separation, punctuation, smaller text and Indonesian input. Reference annotations are used only for scoring; the runtime receives image pixels.

Tesseract's [quality guidance](https://tesseract-ocr.github.io/tessdoc/ImproveQuality.html) recommends choosing segmentation for the region being recognized and avoiding troublesome surrounding borders. These changes apply that guidance with pixel-derived masks rather than supplying expected text or annotation rectangles to the runtime.

## Limits

The heuristic still misses open, tinted, dark or touching bubbles and can mistake artwork for text. Reading order is a Latin left-to-right heuristic rather than a panel understanding model. NLLB can omit interjections, translate a comic title literally, or misunderstand the original nonstandard spelling `cardbox` even after correct OCR. A successful run is not proof of semantic accuracy. More recovered text can also mean more model calls and a longer end-to-end request. Cold model verification/loading and GPU inference latency remain separate from OCR time.

See the [saved QA evidence](evidence/full-page-ocr/QA.md) for measured before/after results and remaining issues.
