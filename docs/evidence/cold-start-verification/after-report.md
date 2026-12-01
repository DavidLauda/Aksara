# Aksara local benchmark

Run: 2026-12-01T15-12-23-717Z. Extension 0.8.2; Chromium 156.0.8078.4.

This starter corpus has **2 real panels** and **1 controlled synthetic cases**. Results must remain separate. They do not establish representative real-comic accuracy.

Execution completed: true; finished requests: 6; runtime failures: 0. This is an execution status, not a quality pass.

Cold means the dedicated inference worker was terminated before the request; model files and browser/OS disk caches remain. Warm immediately repeats the same pixels without release. Stage timings come from actual OCR/NLLB; wall time also includes acquisition/message/UI polling overhead. Memory sampling: disabled. No power/thermal controls; one cold/warm sample is not a statistical latency guarantee.

| Case | Source kind | Mode/repeat | Execution | Wall s | OCR s | Verify s | Load s | Inference s | Calls | CER | WER |
| --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| real-full-page | real | cold/1 | completed | 106.33 | 3.40 | 3.69 | 11.73 | 86.61 | 7 | 2.3% | 4.5% |
| real-full-page | real | warm/1 | completed | 87.79 | 1.92 | 0.00 | 0.00 | 85.35 | 7 | 2.3% | 4.5% |
| real-package | real | cold/1 | completed | 35.47 | 1.35 | 3.89 | 11.89 | 17.98 | 1 | 0.0% | 0.0% |
| real-package | real | warm/1 | completed | 17.32 | 1.34 | 0.00 | 0.00 | 15.67 | 1 | 0.0% | 0.0% |
| indonesian-negation | synthetic | cold/1 | completed | 32.50 | 1.23 | 4.03 | 11.15 | 15.80 | 1 | 0.0% | 0.0% |
| indonesian-negation | synthetic | warm/1 | completed | 16.55 | 0.94 | 0.00 | 0.00 | 15.34 | 1 | 0.0% | 0.0% |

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

### real-package · cold · repeat 1

- Expected source: We got this mysterious package.
- OCR: We got this mysterious package.
- Actual translation: Kami punya paket misterius ini.
- Meaning guide (equivalent wording is valid): Kami mendapat paket misterius ini.
- Review notes: Got refers to receiving a package, not encouragement. Kami/kita depends on the audience; both can be valid.
- Grouping: {"truePairs":3,"mergedPairs":0,"splitPairs":0,"precision":1,"recall":1,"mergedGroups":[],"splitRegions":[],"missingRegions":[],"unassignedLines":0,"untranslatedLines":0,"multiplyAssignedLines":0}
- Partial result: false; semantic review: pending.

### real-package · warm · repeat 1

- Expected source: We got this mysterious package.
- OCR: We got this mysterious package.
- Actual translation: Kami punya paket misterius ini.
- Meaning guide (equivalent wording is valid): Kami mendapat paket misterius ini.
- Review notes: Got refers to receiving a package, not encouragement. Kami/kita depends on the audience; both can be valid.
- Grouping: {"truePairs":3,"mergedPairs":0,"splitPairs":0,"precision":1,"recall":1,"mergedGroups":[],"splitRegions":[],"missingRegions":[],"unassignedLines":0,"untranslatedLines":0,"multiplyAssignedLines":0}
- Partial result: false; semantic review: pending.

### indonesian-negation · cold · repeat 1

- Expected source: Jangan buka kotak itu!
- OCR: Jangan buka kotak itu!
- Actual translation: Don't open that box!
- Meaning guide (equivalent wording is valid): Do not open that box!
- Review notes: Reference is an authored meaning guide; equivalent translations are valid.
- Grouping: {"truePairs":1,"mergedPairs":0,"splitPairs":0,"precision":1,"recall":1,"mergedGroups":[],"splitRegions":[],"missingRegions":[],"unassignedLines":0,"untranslatedLines":0,"multiplyAssignedLines":0}
- Partial result: false; semantic review: pending.

### indonesian-negation · warm · repeat 1

- Expected source: Jangan buka kotak itu!
- OCR: Jangan buka kotak itu!
- Actual translation: Don't open that box!
- Meaning guide (equivalent wording is valid): Do not open that box!
- Review notes: Reference is an authored meaning guide; equivalent translations are valid.
- Grouping: {"truePairs":1,"mergedPairs":0,"splitPairs":0,"precision":1,"recall":1,"mergedGroups":[],"splitRegions":[],"missingRegions":[],"unassignedLines":0,"untranslatedLines":0,"multiplyAssignedLines":0}
- Partial result: false; semantic review: pending.
