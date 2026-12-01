# Comic context regressions

`comic-context.png` and `comic-two-bubbles.png` are cropped panels from the screenshot supplied by the user to report the broken sentence-context behavior in Aksara. The artwork is from War and Peas. These local regression fixtures are not extension assets and are not packaged into `dist`.

The first panel contains the wrapped sentence “We got this / mysterious / package.” The second contains two separate bubbles: “Huh? / There's nothing / inside.” and “It's just / an empty / cardbox.” Preserve the original wording, including “cardbox”; these fixtures test actual OCR and contextual translation rather than corrected input strings.

The browser suite must derive text from the pixels, retain paragraph boundaries, translate each region with real cached NLLB and assert grouped source-line membership and union geometry. It must never substitute the expected words for OCR/model output.

`comic-full.png` is the same comic in its original full-page layout, retrieved from [the artist's page](https://warandpeas.com/2025/01/19/mysterious-box/) on 11 November 2026. The public 768×891 JPEG was converted losslessly to PNG for the raster fixture. It adds the two right-hand bubbles and title and exposes failures hidden by testing isolated crops. This is another view of the same artwork, not an independent real-comic sample. All three files remain development-only and outside `dist`.
