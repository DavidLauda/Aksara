# Aksara local benchmark

Run: 2026-11-11T15-10-55-179Z. Extension 0.8.1; Chromium 156.0.8078.4.

This starter corpus has **2 real panels** and **1 controlled synthetic cases**. Results must remain separate. They do not establish representative real-comic accuracy.

Execution completed: true; finished requests: 6; runtime failures: 0. This is an execution status, not a quality pass.

Cold means the dedicated inference worker was terminated before the request; model files and browser/OS disk caches remain. Warm immediately repeats the same pixels without release. Stage timings come from actual OCR/NLLB; wall time also includes acquisition/message/UI polling overhead. Memory sampling: disabled. No power/thermal controls; one cold/warm sample is not a statistical latency guarantee.

| Case | Source kind | Mode/repeat | Execution | Wall s | OCR s | Verify s | Load s | Inference s | Calls | CER | WER |
| --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| real-full-page | real | cold/1 | completed | 117.06 | 1.47 | 12.97 | 5.64 | 96.61 | 7 | 2.3% | 4.5% |
| real-full-page | real | warm/1 | completed | 94.66 | 1.16 | 0.00 | 0.00 | 93.27 | 7 | 2.3% | 4.5% |
| real-two-bubbles | real | cold/1 | completed | 53.74 | 0.79 | 12.77 | 5.21 | 34.80 | 2 | 0.0% | 0.0% |
| real-two-bubbles | real | warm/1 | completed | 36.12 | 1.07 | 0.00 | 0.00 | 34.85 | 2 | 0.0% | 0.0% |
| idiom | synthetic | cold/1 | completed | 32.50 | 0.76 | 12.70 | 5.09 | 13.61 | 1 | 0.0% | 0.0% |
| idiom | synthetic | warm/1 | completed | 12.09 | 0.75 | 0.00 | 0.00 | 11.21 | 1 | 0.0% | 0.0% |

CER includes normalized punctuation/spaces; WER uses Unicode word tokens. Both normalize NFKC, case, smart apostrophes and whitespace. Global OCR scores include reading-order errors. Per-region OCR and pairwise grouping measurements are in report.json. Empty denominators are null, not a perfect score. Translation meaning is **not automatically graded**. Use review-template.json: adequacy 0=unusable to 4=meaning preserved, fluency 0=unreadable to 4=natural, context 0=wrong sense/speaker to 4=preserved. Leave uncertain ratings null and record reviewer/notes.

### real-full-page · cold · repeat 1

- Expected source: We got this mysterious package. / How strange. / Huh? There's nothing inside. / It's just an empty cardbox. / Oh, that's mine! / War and Peas
- OCR: We got this mysterious package. How strange. i) Huh? There's nothing inside. It's just an empty cardbox. Oh, that's mine! War and Peas
- Actual translation: Kami punya paket misterius ini. Itu aneh. (i) Tidak ada apa-apa di dalam. Ini hanya kotak kartu kosong. Oh, itu milikku! Perang dan kacang
- Meaning guide (equivalent wording is valid): Kami mendapat paket misterius ini. / Aneh sekali. / Hah? Tidak ada apa-apa di dalamnya. / Ini hanya kotak kardus kosong. / Oh, itu milikku! / War and Peas
- Review notes: Full-page regression from the same comic, not a new independent quality sample. Keep five dialogue bubbles separate; title is a proper name. Preserve the original spelling cardbox.
- Grouping: {"truePairs":10,"mergedPairs":0,"splitPairs":0,"precision":1,"recall":1,"mergedGroups":[],"splitRegions":[],"missingRegions":[],"unassignedLines":1,"untranslatedLines":0,"multiplyAssignedLines":0}
- Partial result: false; semantic review: pending.

### real-full-page · warm · repeat 1

- Expected source: We got this mysterious package. / How strange. / Huh? There's nothing inside. / It's just an empty cardbox. / Oh, that's mine! / War and Peas
- OCR: We got this mysterious package. How strange. i) Huh? There's nothing inside. It's just an empty cardbox. Oh, that's mine! War and Peas
- Actual translation: Kami punya paket misterius ini. Itu aneh. (i) Tidak ada apa-apa di dalam. Ini hanya kotak kartu kosong. Oh, itu milikku! Perang dan kacang
- Meaning guide (equivalent wording is valid): Kami mendapat paket misterius ini. / Aneh sekali. / Hah? Tidak ada apa-apa di dalamnya. / Ini hanya kotak kardus kosong. / Oh, itu milikku! / War and Peas
- Review notes: Full-page regression from the same comic, not a new independent quality sample. Keep five dialogue bubbles separate; title is a proper name. Preserve the original spelling cardbox.
- Grouping: {"truePairs":10,"mergedPairs":0,"splitPairs":0,"precision":1,"recall":1,"mergedGroups":[],"splitRegions":[],"missingRegions":[],"unassignedLines":1,"untranslatedLines":0,"multiplyAssignedLines":0}
- Partial result: false; semantic review: pending.

### real-two-bubbles · cold · repeat 1

- Expected source: Huh? There's nothing inside. / It's just an empty cardbox.
- OCR: Huh? There's nothing inside. It's just an empty cardbox.
- Actual translation: Tidak ada apa-apa di dalam. Ini hanya kotak kartu kosong.
- Meaning guide (equivalent wording is valid): Hah? Tidak ada apa-apa di dalamnya. / Ini hanya kotak kardus kosong.
- Review notes: Preserve the interjection and negation. Cardbox is the original nonstandard spelling; the Indonesian reference is an interpretation, not an authoritative exact answer.
- Grouping: {"truePairs":6,"mergedPairs":0,"splitPairs":0,"precision":1,"recall":1,"mergedGroups":[],"splitRegions":[],"missingRegions":[],"unassignedLines":0,"untranslatedLines":0,"multiplyAssignedLines":0}
- Partial result: false; semantic review: pending.

### real-two-bubbles · warm · repeat 1

- Expected source: Huh? There's nothing inside. / It's just an empty cardbox.
- OCR: Huh? There's nothing inside. It's just an empty cardbox.
- Actual translation: Tidak ada apa-apa di dalam. Ini hanya kotak kartu kosong.
- Meaning guide (equivalent wording is valid): Hah? Tidak ada apa-apa di dalamnya. / Ini hanya kotak kardus kosong.
- Review notes: Preserve the interjection and negation. Cardbox is the original nonstandard spelling; the Indonesian reference is an interpretation, not an authoritative exact answer.
- Grouping: {"truePairs":6,"mergedPairs":0,"splitPairs":0,"precision":1,"recall":1,"mergedGroups":[],"splitRegions":[],"missingRegions":[],"unassignedLines":0,"untranslatedLines":0,"multiplyAssignedLines":0}
- Partial result: false; semantic review: pending.

### idiom · cold · repeat 1

- Expected source: We got this!
- OCR: We got this!
- Actual translation: Kita bisa melakukannya!
- Meaning guide (equivalent wording is valid): Kita pasti bisa!
- Review notes: Here the isolated exclamation is encouragement. Contrast with receiving a package in real-package.
- Grouping: {"truePairs":0,"mergedPairs":0,"splitPairs":0,"precision":null,"recall":null,"mergedGroups":[],"splitRegions":[],"missingRegions":[],"unassignedLines":0,"untranslatedLines":0,"multiplyAssignedLines":0}
- Partial result: false; semantic review: pending.

### idiom · warm · repeat 1

- Expected source: We got this!
- OCR: We got this!
- Actual translation: Kita bisa melakukannya!
- Meaning guide (equivalent wording is valid): Kita pasti bisa!
- Review notes: Here the isolated exclamation is encouragement. Contrast with receiving a package in real-package.
- Grouping: {"truePairs":0,"mergedPairs":0,"splitPairs":0,"precision":null,"recall":null,"mergedGroups":[],"splitRegions":[],"missingRegions":[],"unassignedLines":0,"untranslatedLines":0,"multiplyAssignedLines":0}
- Partial result: false; semantic review: pending.
