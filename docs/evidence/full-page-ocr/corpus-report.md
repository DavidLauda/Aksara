# Aksara local benchmark

Run: 2026-11-11T14-53-56-861Z. Extension 0.8.1; Chromium 156.0.8078.4.

This starter corpus has **3 real panels** and **8 controlled synthetic cases**. Results must remain separate. They do not establish representative real-comic accuracy.

Execution completed: true; finished requests: 22; runtime failures: 0. This is an execution status, not a quality pass.

Cold means the dedicated inference worker was terminated before the request; model files and browser/OS disk caches remain. Warm immediately repeats the same pixels without release. Stage timings come from actual OCR/NLLB; wall time also includes acquisition/message/UI polling overhead. Memory sampling: disabled. No power/thermal controls; one cold/warm sample is not a statistical latency guarantee.

| Case | Source kind | Mode/repeat | Execution | Wall s | OCR s | Verify s | Load s | Inference s | Calls | CER | WER |
| --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| real-full-page | real | cold/1 | completed | 174.45 | 1.82 | 15.55 | 8.34 | 148.18 | 7 | 2.3% | 4.5% |
| real-full-page | real | warm/1 | completed | 127.30 | 1.39 | 0.00 | 0.00 | 125.46 | 7 | 2.3% | 4.5% |
| real-package | real | cold/1 | completed | 43.64 | 0.78 | 13.65 | 6.24 | 22.76 | 1 | 0.0% | 0.0% |
| real-package | real | warm/1 | completed | 21.53 | 0.68 | 0.00 | 0.00 | 20.70 | 1 | 0.0% | 0.0% |
| real-two-bubbles | real | cold/1 | completed | 74.10 | 0.89 | 13.57 | 5.88 | 53.37 | 3 | 0.0% | 0.0% |
| real-two-bubbles | real | warm/1 | completed | 49.01 | 0.84 | 0.00 | 0.00 | 47.87 | 3 | 0.0% | 0.0% |
| wrapped-parcel | synthetic | cold/1 | completed | 40.80 | 0.80 | 13.39 | 5.92 | 20.44 | 1 | 0.0% | 0.0% |
| wrapped-parcel | synthetic | warm/1 | completed | 20.19 | 0.76 | 0.00 | 0.00 | 19.17 | 1 | 0.0% | 0.0% |
| two-speakers | synthetic | cold/1 | completed | 57.96 | 0.82 | 13.49 | 5.74 | 37.75 | 2 | 2.5% | 22.2% |
| two-speakers | synthetic | warm/1 | completed | 36.06 | 0.81 | 0.00 | 0.00 | 35.13 | 2 | 2.5% | 22.2% |
| negation | synthetic | cold/1 | completed | 36.46 | 0.79 | 13.62 | 5.53 | 16.17 | 1 | 0.0% | 0.0% |
| negation | synthetic | warm/1 | completed | 16.34 | 0.82 | 0.00 | 0.00 | 15.31 | 1 | 0.0% | 0.0% |
| idiom | synthetic | cold/1 | completed | 33.05 | 0.78 | 13.14 | 5.42 | 13.09 | 1 | 0.0% | 0.0% |
| idiom | synthetic | warm/1 | completed | 12.58 | 0.75 | 0.00 | 0.00 | 11.57 | 1 | 0.0% | 0.0% |
| punctuation | synthetic | cold/1 | completed | 39.31 | 0.79 | 13.35 | 5.79 | 19.24 | 1 | 0.0% | 0.0% |
| punctuation | synthetic | warm/1 | completed | 18.57 | 0.81 | 0.00 | 0.00 | 17.51 | 1 | 0.0% | 0.0% |
| caption-and-dialogue | synthetic | cold/1 | completed | 45.94 | 0.78 | 13.07 | 5.28 | 26.57 | 2 | 0.0% | 0.0% |
| caption-and-dialogue | synthetic | warm/1 | completed | 26.11 | 0.82 | 0.00 | 0.00 | 25.06 | 2 | 0.0% | 0.0% |
| small-text | synthetic | cold/1 | completed | 36.46 | 0.77 | 12.82 | 4.94 | 17.77 | 1 | 0.0% | 0.0% |
| small-text | synthetic | warm/1 | completed | 17.43 | 0.75 | 0.00 | 0.00 | 16.59 | 1 | 0.0% | 0.0% |
| indonesian-negation | synthetic | cold/1 | completed | 36.02 | 0.52 | 12.81 | 5.14 | 17.39 | 1 | 0.0% | 0.0% |
| indonesian-negation | synthetic | warm/1 | completed | 17.00 | 0.52 | 0.00 | 0.00 | 16.27 | 1 | 0.0% | 0.0% |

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

### real-two-bubbles · cold · repeat 1

- Expected source: Huh? There's nothing inside. / It's just an empty cardbox.
- OCR: Huh? There's nothing inside. It's just an empty cardbox.
- Actual translation: - Apa? Tidak ada apa-apa di dalam. Ini hanya kotak kartu kosong.
- Meaning guide (equivalent wording is valid): Hah? Tidak ada apa-apa di dalamnya. / Ini hanya kotak kardus kosong.
- Review notes: Preserve the interjection and negation. Cardbox is the original nonstandard spelling; the Indonesian reference is an interpretation, not an authoritative exact answer.
- Grouping: {"truePairs":4,"mergedPairs":0,"splitPairs":2,"precision":1,"recall":0.6666666666666666,"mergedGroups":[],"splitRegions":["empty"],"missingRegions":[],"unassignedLines":0,"untranslatedLines":0,"multiplyAssignedLines":0}
- Partial result: false; semantic review: pending.

### real-two-bubbles · warm · repeat 1

- Expected source: Huh? There's nothing inside. / It's just an empty cardbox.
- OCR: Huh? There's nothing inside. It's just an empty cardbox.
- Actual translation: - Apa? Tidak ada apa-apa di dalam. Ini hanya kotak kartu kosong.
- Meaning guide (equivalent wording is valid): Hah? Tidak ada apa-apa di dalamnya. / Ini hanya kotak kardus kosong.
- Review notes: Preserve the interjection and negation. Cardbox is the original nonstandard spelling; the Indonesian reference is an interpretation, not an authoritative exact answer.
- Grouping: {"truePairs":4,"mergedPairs":0,"splitPairs":2,"precision":1,"recall":0.6666666666666666,"mergedGroups":[],"splitRegions":["empty"],"missingRegions":[],"unassignedLines":0,"untranslatedLines":0,"multiplyAssignedLines":0}
- Partial result: false; semantic review: pending.

### wrapped-parcel · cold · repeat 1

- Expected source: We found a strange little parcel.
- OCR: We found a strange little parcel.
- Actual translation: Kami menemukan paket kecil yang aneh.
- Meaning guide (equivalent wording is valid): Kami menemukan sebuah paket kecil yang aneh.
- Review notes: Reference is an authored meaning guide; equivalent translations are valid.
- Grouping: {"truePairs":3,"mergedPairs":0,"splitPairs":0,"precision":1,"recall":1,"mergedGroups":[],"splitRegions":[],"missingRegions":[],"unassignedLines":0,"untranslatedLines":0,"multiplyAssignedLines":0}
- Partial result: false; semantic review: pending.

### wrapped-parcel · warm · repeat 1

- Expected source: We found a strange little parcel.
- OCR: We found a strange little parcel.
- Actual translation: Kami menemukan paket kecil yang aneh.
- Meaning guide (equivalent wording is valid): Kami menemukan sebuah paket kecil yang aneh.
- Review notes: Reference is an authored meaning guide; equivalent translations are valid.
- Grouping: {"truePairs":3,"mergedPairs":0,"splitPairs":0,"precision":1,"recall":1,"mergedGroups":[],"splitRegions":[],"missingRegions":[],"unassignedLines":0,"untranslatedLines":0,"multiplyAssignedLines":0}
- Partial result: false; semantic review: pending.

### two-speakers · cold · repeat 1

- Expected source: Did you open it? / No, it is still sealed.
- OCR: Did you open it? No, itis still sealed.
- Actual translation: Apa kau membukanya? Tidak, masih tertutup.
- Meaning guide (equivalent wording is valid): Apakah kamu sudah membukanya? / Belum, benda itu masih tersegel.
- Review notes: Reference is an authored meaning guide; equivalent translations are valid.
- Grouping: {"truePairs":1,"mergedPairs":0,"splitPairs":0,"precision":1,"recall":1,"mergedGroups":[],"splitRegions":[],"missingRegions":[],"unassignedLines":0,"untranslatedLines":0,"multiplyAssignedLines":0}
- Partial result: false; semantic review: pending.

### two-speakers · warm · repeat 1

- Expected source: Did you open it? / No, it is still sealed.
- OCR: Did you open it? No, itis still sealed.
- Actual translation: Apa kau membukanya? Tidak, masih tertutup.
- Meaning guide (equivalent wording is valid): Apakah kamu sudah membukanya? / Belum, benda itu masih tersegel.
- Review notes: Reference is an authored meaning guide; equivalent translations are valid.
- Grouping: {"truePairs":1,"mergedPairs":0,"splitPairs":0,"precision":1,"recall":1,"mergedGroups":[],"splitRegions":[],"missingRegions":[],"unassignedLines":0,"untranslatedLines":0,"multiplyAssignedLines":0}
- Partial result: false; semantic review: pending.

### negation · cold · repeat 1

- Expected source: Don't open that box!
- OCR: Don't open that box!
- Actual translation: Jangan buka kotak itu!
- Meaning guide (equivalent wording is valid): Jangan buka kotak itu!
- Review notes: Reference is an authored meaning guide; equivalent translations are valid.
- Grouping: {"truePairs":1,"mergedPairs":0,"splitPairs":0,"precision":1,"recall":1,"mergedGroups":[],"splitRegions":[],"missingRegions":[],"unassignedLines":0,"untranslatedLines":0,"multiplyAssignedLines":0}
- Partial result: false; semantic review: pending.

### negation · warm · repeat 1

- Expected source: Don't open that box!
- OCR: Don't open that box!
- Actual translation: Jangan buka kotak itu!
- Meaning guide (equivalent wording is valid): Jangan buka kotak itu!
- Review notes: Reference is an authored meaning guide; equivalent translations are valid.
- Grouping: {"truePairs":1,"mergedPairs":0,"splitPairs":0,"precision":1,"recall":1,"mergedGroups":[],"splitRegions":[],"missingRegions":[],"unassignedLines":0,"untranslatedLines":0,"multiplyAssignedLines":0}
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

### punctuation · cold · repeat 1

- Expected source: Wait... Is that mine?
- OCR: Wait... Is that mine?
- Actual translation: Tunggu... itu milikku?
- Meaning guide (equivalent wording is valid): Tunggu... Apakah itu milikku?
- Review notes: Reference is an authored meaning guide; equivalent translations are valid.
- Grouping: {"truePairs":1,"mergedPairs":0,"splitPairs":0,"precision":1,"recall":1,"mergedGroups":[],"splitRegions":[],"missingRegions":[],"unassignedLines":0,"untranslatedLines":0,"multiplyAssignedLines":0}
- Partial result: false; semantic review: pending.

### punctuation · warm · repeat 1

- Expected source: Wait... Is that mine?
- OCR: Wait... Is that mine?
- Actual translation: Tunggu... itu milikku?
- Meaning guide (equivalent wording is valid): Tunggu... Apakah itu milikku?
- Review notes: Reference is an authored meaning guide; equivalent translations are valid.
- Grouping: {"truePairs":1,"mergedPairs":0,"splitPairs":0,"precision":1,"recall":1,"mergedGroups":[],"splitRegions":[],"missingRegions":[],"unassignedLines":0,"untranslatedLines":0,"multiplyAssignedLines":0}
- Partial result: false; semantic review: pending.

### caption-and-dialogue · cold · repeat 1

- Expected source: Later that night. / Where is the key?
- OCR: Later that night. Where is the key?
- Actual translation: Kemudian malam itu. Dimana kuncinya?
- Meaning guide (equivalent wording is valid): Malam harinya. / Di mana kuncinya?
- Review notes: Reference is an authored meaning guide; equivalent translations are valid.
- Grouping: {"truePairs":1,"mergedPairs":0,"splitPairs":0,"precision":1,"recall":1,"mergedGroups":[],"splitRegions":[],"missingRegions":[],"unassignedLines":0,"untranslatedLines":0,"multiplyAssignedLines":0}
- Partial result: false; semantic review: pending.

### caption-and-dialogue · warm · repeat 1

- Expected source: Later that night. / Where is the key?
- OCR: Later that night. Where is the key?
- Actual translation: Kemudian malam itu. Dimana kuncinya?
- Meaning guide (equivalent wording is valid): Malam harinya. / Di mana kuncinya?
- Review notes: Reference is an authored meaning guide; equivalent translations are valid.
- Grouping: {"truePairs":1,"mergedPairs":0,"splitPairs":0,"precision":1,"recall":1,"mergedGroups":[],"splitRegions":[],"missingRegions":[],"unassignedLines":0,"untranslatedLines":0,"multiplyAssignedLines":0}
- Partial result: false; semantic review: pending.

### small-text · cold · repeat 1

- Expected source: Please leave the package by the door.
- OCR: Please leave the package by the door.
- Actual translation: Tolong tinggalkan paket di depan pintu.
- Meaning guide (equivalent wording is valid): Tolong letakkan paketnya di dekat pintu.
- Review notes: Reference is an authored meaning guide; equivalent translations are valid.
- Grouping: {"truePairs":1,"mergedPairs":0,"splitPairs":0,"precision":1,"recall":1,"mergedGroups":[],"splitRegions":[],"missingRegions":[],"unassignedLines":0,"untranslatedLines":0,"multiplyAssignedLines":0}
- Partial result: false; semantic review: pending.

### small-text · warm · repeat 1

- Expected source: Please leave the package by the door.
- OCR: Please leave the package by the door.
- Actual translation: Tolong tinggalkan paket di depan pintu.
- Meaning guide (equivalent wording is valid): Tolong letakkan paketnya di dekat pintu.
- Review notes: Reference is an authored meaning guide; equivalent translations are valid.
- Grouping: {"truePairs":1,"mergedPairs":0,"splitPairs":0,"precision":1,"recall":1,"mergedGroups":[],"splitRegions":[],"missingRegions":[],"unassignedLines":0,"untranslatedLines":0,"multiplyAssignedLines":0}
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
