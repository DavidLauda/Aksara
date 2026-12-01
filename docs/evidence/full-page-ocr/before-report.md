# Aksara local benchmark

Run: 2026-11-11T14-42-00-994Z. Extension 0.8.0; Chromium 156.0.8078.4.

This starter corpus has **1 real panels** and **0 controlled synthetic cases**. Results must remain separate. They do not establish representative real-comic accuracy.

Execution completed: true; finished requests: 2; runtime failures: 0. This is an execution status, not a quality pass.

Cold means the dedicated inference worker was terminated before the request; model files and browser/OS disk caches remain. Warm immediately repeats the same pixels without release. Stage timings come from actual OCR/NLLB; wall time also includes acquisition/message/UI polling overhead. Memory sampling: disabled. No power/thermal controls; one cold/warm sample is not a statistical latency guarantee.

| Case | Source kind | Mode/repeat | Execution | Wall s | OCR s | Verify s | Load s | Inference s | Calls | CER | WER |
| --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| real-full-page | real | cold/1 | completed | 133.73 | 1.40 | 13.21 | 11.68 | 107.02 | 6 | 23.7% | 27.3% |
| real-full-page | real | warm/1 | completed | 105.81 | 1.16 | 0.00 | 0.00 | 104.33 | 6 | 23.7% | 27.3% |

CER includes normalized punctuation/spaces; WER uses Unicode word tokens. Both normalize NFKC, case, smart apostrophes and whitespace. Global OCR scores include reading-order errors. Per-region OCR and pairwise grouping measurements are in report.json. Empty denominators are null, not a perfect score. Translation meaning is **not automatically graded**. Use review-template.json: adequacy 0=unusable to 4=meaning preserved, fluency 0=unreadable to 4=natural, context 0=wrong sense/speaker to 4=preserved. Leave uncertain ratings null and record reviewer/notes.

### real-full-page · cold · repeat 1

- Expected source: We got this mysterious package. / How strange. / Huh? There's nothing inside. / It's just an empty cardbox. / Oh, that's mine! / War and Peas
- OCR: We got this mysterious How strange. i) There's nothing inside. It's just an empty cardpox. War and Peas
- Actual translation: Kita bisa melakukannya. misterius betapa anehnya. (i) Tidak ada apa-apa di dalam. Ini hanya cacar air kosong. Perang dan kacang
- Meaning guide (equivalent wording is valid): Kami mendapat paket misterius ini. / Aneh sekali. / Hah? Tidak ada apa-apa di dalamnya. / Ini hanya kotak kardus kosong. / Oh, itu milikku! / War and Peas
- Review notes: Full-page regression from the same comic, not a new independent quality sample. Keep five dialogue bubbles separate; title is a proper name. Preserve the original spelling cardbox.
- Grouping: {"truePairs":4,"mergedPairs":0,"splitPairs":0,"precision":1,"recall":1,"mergedGroups":[],"splitRegions":[],"missingRegions":["strange","mine"],"unassignedLines":2,"untranslatedLines":0,"multiplyAssignedLines":0}
- Partial result: false; semantic review: pending.

### real-full-page · warm · repeat 1

- Expected source: We got this mysterious package. / How strange. / Huh? There's nothing inside. / It's just an empty cardbox. / Oh, that's mine! / War and Peas
- OCR: We got this mysterious How strange. i) There's nothing inside. It's just an empty cardpox. War and Peas
- Actual translation: Kita bisa melakukannya. misterius betapa anehnya. (i) Tidak ada apa-apa di dalam. Ini hanya cacar air kosong. Perang dan kacang
- Meaning guide (equivalent wording is valid): Kami mendapat paket misterius ini. / Aneh sekali. / Hah? Tidak ada apa-apa di dalamnya. / Ini hanya kotak kardus kosong. / Oh, itu milikku! / War and Peas
- Review notes: Full-page regression from the same comic, not a new independent quality sample. Keep five dialogue bubbles separate; title is a proper name. Preserve the original spelling cardbox.
- Grouping: {"truePairs":4,"mergedPairs":0,"splitPairs":0,"precision":1,"recall":1,"mergedGroups":[],"splitRegions":[],"missingRegions":["strange","mine"],"unassignedLines":2,"untranslatedLines":0,"multiplyAssignedLines":0}
- Partial result: false; semantic review: pending.
