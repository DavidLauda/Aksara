import type { LanguageSettings } from './languages';

export const OCR_LIMITS = Object.freeze({ timeoutMs: 90_000, maxText: 20_000, maxLines: 500, maxLineText: 2000, lowConfidence: 0.6 });
export type OcrLine = { segmentId: string; blockId?: string; paragraphId?: string; visualRegionId?: string; text: string; confidence: number; lowConfidence: boolean; box: { x: number; y: number; width: number; height: number } };
export type OcrResult = LanguageSettings & { text: string; confidence: number; lowConfidence: boolean; truncated: boolean; lines: OcrLine[]; imageWidth: number; imageHeight: number; elapsedMs: number;
  layout?: { candidates: number; recoveryAttempts: number; recoveredRegions: number; layoutMs: number; recoveryMs: number } };
const object = (value: unknown): Record<string, unknown> => value !== null && typeof value === 'object' ? value as Record<string, unknown> : {};
const list = (value: unknown): unknown[] => Array.isArray(value) ? value : [];
const clean = (value: unknown) => typeof value === 'string' ? value.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').trim() : '';
const confidence = (value: unknown) => typeof value === 'number' && Number.isFinite(value) ? Math.max(0, Math.min(1, value / 100)) : 0;

/** Return only bounded text and natural-image coordinates; never Tesseract's full page graph. */
export function normalizeOcr(data: unknown, width: number, height: number, languages: LanguageSettings, elapsedMs: number, regionForBox?: (box: OcrLine['box']) => string | undefined): OcrResult {
  const page = object(data), text = clean(page.text), lines: OcrLine[] = [];
  let truncated = text.length > OCR_LIMITS.maxText;
  let blockIndex = 0;
  for (const block of list(page.blocks)) {
    const blockId = `b${++blockIndex}`; let paragraphIndex = 0;
    for (const paragraph of list(object(block).paragraphs)) {
      const paragraphId = `${blockId}p${++paragraphIndex}`;
      for (const original of list(object(paragraph).lines)) for (const candidate of regionForBox ? separateRegionWords(original, regionForBox) : [original]) {
        const line = object(candidate), lineText = clean(line.text), box = object(line.bbox);
        if (!lineText) continue;
        if (lines.length >= OCR_LIMITS.maxLines) { truncated = true; continue; }
        if (![box.x0, box.y0, box.x1, box.y1].every(value => typeof value === 'number' && Number.isFinite(value))) continue;
        const x = Math.max(0, Math.min(width, Math.floor(Number(box.x0)))), y = Math.max(0, Math.min(height, Math.floor(Number(box.y0))));
        const right = Math.max(0, Math.min(width, Math.ceil(Number(box.x1)))), bottom = Math.max(0, Math.min(height, Math.ceil(Number(box.y1))));
        if (right <= x || bottom <= y) continue;
        const score = confidence(line.confidence);
        truncated ||= lineText.length > OCR_LIMITS.maxLineText;
        const naturalBox = { x, y, width: right - x, height: bottom - y };
        const visualRegionId = regionForBox ? regionForBox(naturalBox) ?? (typeof line.visualRegionId === 'string' ? line.visualRegionId : undefined) : undefined;
        lines.push({ segmentId: `s${lines.length + 1}`, blockId, paragraphId, ...(visualRegionId ? { visualRegionId } : {}), text: lineText.slice(0, OCR_LIMITS.maxLineText), confidence: score, lowConfidence: score < OCR_LIMITS.lowConfidence, box: naturalBox });
      }
    }
  }
  const score = confidence(page.confidence);
  return { ...languages, text: text.slice(0, OCR_LIMITS.maxText), confidence: score, lowConfidence: Boolean(text) && (score < OCR_LIMITS.lowConfidence || lines.some(line => line.lowConfidence)), truncated, lines, imageWidth: width, imageHeight: height, elapsedMs: Math.max(0, Math.round(elapsedMs)) };
}

/** OCR sometimes calls words in different panels one line. Partition by actual
 * word boxes before recovery, so replacing a bubble cannot discard its neighbour. */
function separateRegionWords(value: unknown, regionForBox: (box: OcrLine['box']) => string | undefined): unknown[] {
  const line = object(value), words = list(line.words).map(object), box = object(line.bbox);
  const natural = { x: Number(box.x0), y: Number(box.y0), width: Number(box.x1) - Number(box.x0), height: Number(box.y1) - Number(box.y0) };
  if (!words.length || regionForBox(natural)) return [value];
  const groups: Array<{ id?: string; words: Record<string, unknown>[] }> = [];
  for (const word of words) {
    const b = object(word.bbox);
    if (![b.x0, b.y0, b.x1, b.y1].every(v => typeof v === 'number' && Number.isFinite(v)) || Number(b.x1) <= Number(b.x0) || Number(b.y1) <= Number(b.y0)) return [value];
    // A small background margin also assigns thin punctuation glyphs.
    const id = regionForBox({ x: Number(b.x0) - 2, y: Number(b.y0) - 2, width: Number(b.x1) - Number(b.x0) + 4, height: Number(b.y1) - Number(b.y0) + 4 });
    if (groups.length && groups.at(-1)!.id === id) groups.at(-1)!.words.push(word); else groups.push({ id, words: [word] });
  }
  if (groups.length < 2 || !groups.some(group => group.id)) return [value];
  return groups.map(group => ({ ...line, visualRegionId: group.id, text: group.words.map(word => clean(word.text)).join(' '),
    confidence: group.words.reduce((sum, word) => sum + Number(word.confidence || 0), 0) / group.words.length,
    bbox: { x0: Math.min(...group.words.map(w => Number(object(w.bbox).x0))), y0: Math.min(...group.words.map(w => Number(object(w.bbox).y0))),
      x1: Math.max(...group.words.map(w => Number(object(w.bbox).x1))), y1: Math.max(...group.words.map(w => Number(object(w.bbox).y1))) } }));
}

/** Replace only successfully recovered regions. Unreadable/limited crops never
 * erase baseline text. Regions in overlapping row bands read left to right. */
export function reconcileRegionOcr(base: OcrResult, parts: Array<{ ocr: OcrResult; x: number; y: number; visualRegionId: string }>, elapsedMs: number, limited = false, visualRegions: Array<{ id: string; box: OcrLine['box'] }> = []): OcrResult {
  const recovered = mergeRecoveredOcr(parts, base.imageWidth, base.imageHeight, base, elapsedMs);
  const replaced = new Set(parts.map(part => part.visualRegionId));
  const overlap = (a: OcrLine, b: OcrLine) => Math.max(0, Math.min(a.box.x + a.box.width,b.box.x + b.box.width) - Math.max(a.box.x,b.box.x))
    * Math.max(0, Math.min(a.box.y + a.box.height,b.box.y + b.box.height) - Math.max(a.box.y,b.box.y));
  const used = new Set<OcrLine>();
  const repaired = recovered.lines.map(line => {
    const strong = base.lines.find(old => !used.has(old) && old.visualRegionId === line.visualRegionId && old.confidence >= .85 && !old.lowConfidence
      && overlap(old,line) / (old.box.width * old.box.height + line.box.width * line.box.height - overlap(old,line)) >= .65);
    if (strong) { used.add(strong); return { ...line, text: strong.text, confidence: strong.confidence, lowConfidence: strong.lowConfidence, box: strong.box }; }
    return line;
  });
  const lines = [...base.lines.filter(line => !line.visualRegionId || !replaced.has(line.visualRegionId)
    || !repaired.some(row => row.visualRegionId === line.visualRegionId && overlap(line,row) >= line.box.width * line.box.height * .5)), ...repaired];
  if (!lines.length) return { ...base, truncated: base.truncated || limited, elapsedMs: Math.round(elapsedMs) };
  const groups = new Map<string, OcrLine[]>();
  for (const line of lines) { const key = line.visualRegionId ?? `${line.blockId}-${line.paragraphId}`; const group = groups.get(key) ?? []; group.push(line); groups.set(key, group); }
  const regions = [...groups.values()].map(rows => {
    const bounds = visualRegions.find(region => region.id === rows[0].visualRegionId)?.box;
    return { rows: rows.sort((a,b) => a.box.y - b.box.y || a.box.x - b.box.x), x: bounds?.x ?? Math.min(...rows.map(row => row.box.x)),
      y: bounds?.y ?? Math.min(...rows.map(row => row.box.y)), bottom: bounds ? bounds.y + bounds.height : Math.max(...rows.map(row => row.box.y + row.box.height)) };
  }).sort((a,b) => a.y - b.y || a.x - b.x);
  const ordered: OcrLine[] = [];
  for (let start = 0; start < regions.length;) {
    let end = start + 1, bottom = regions[start].bottom;
    while (end < regions.length && regions[end].y < bottom) { bottom = Math.max(bottom, regions[end].bottom); end++; }
    for (const region of regions.slice(start,end).sort((a,b) => a.x - b.x || a.y - b.y)) ordered.push(...region.rows);
    start = end;
  }
  const retained = ordered.slice(0, OCR_LIMITS.maxLines).map((line,index) => ({ ...line, segmentId: `s${index + 1}` }));
  const text = retained.map(line => line.text).join('\n'), characters = retained.reduce((sum,line) => sum + line.text.length,0);
  const score = characters ? retained.reduce((sum,line) => sum + line.confidence * line.text.length,0) / characters : 0;
  return { ...base, lines: retained, text: text.slice(0,OCR_LIMITS.maxText), confidence: score, lowConfidence: retained.some(line => line.lowConfidence),
    truncated: base.truncated || recovered.truncated || limited || ordered.length > retained.length || text.length > OCR_LIMITS.maxText, elapsedMs: Math.round(elapsedMs) };
}

/** Normalized crop results retain actual text and translate boxes back into the
 * original image. IDs are regenerated globally; each crop keeps its own layout. */
export function mergeRecoveredOcr(parts: Array<{ ocr: OcrResult; x: number; y: number; visualRegionId: string }>, width: number, height: number, languages: LanguageSettings, elapsedMs: number, limited = false): OcrResult {
  const text = parts.map(part => part.ocr.text).join('\n\n'), lines: OcrLine[] = [];
  let truncated = limited || text.length > OCR_LIMITS.maxText || parts.some(part => part.ocr.truncated);
  for (const [index, part] of parts.entries()) for (const line of part.ocr.lines) {
    if (lines.length >= OCR_LIMITS.maxLines) { truncated = true; break; }
    const x = Math.max(0, Math.min(width, line.box.x + part.x)), y = Math.max(0, Math.min(height, line.box.y + part.y));
    const right = Math.max(0, Math.min(width, line.box.x + part.x + line.box.width)), bottom = Math.max(0, Math.min(height, line.box.y + part.y + line.box.height));
    if (![x, y, right, bottom].every(Number.isFinite) || right <= x || bottom <= y) continue;
    lines.push({ ...line, segmentId: `s${lines.length + 1}`, blockId: `r${index + 1}-${line.blockId ?? 'b1'}`, paragraphId: `r${index + 1}-${line.paragraphId ?? 'p1'}`, visualRegionId: part.visualRegionId, box: { x, y, width: right - x, height: bottom - y } });
  }
  const characters = parts.reduce((sum, part) => sum + part.ocr.text.length, 0);
  const confidence = characters ? parts.reduce((sum, part) => sum + part.ocr.confidence * part.ocr.text.length, 0) / characters : 0;
  return { ...languages, text: text.slice(0, OCR_LIMITS.maxText), confidence, lowConfidence: parts.some(part => part.ocr.lowConfidence), truncated, lines,
    imageWidth: width, imageHeight: height, elapsedMs: Math.round(elapsedMs) };
}
