// Robust parser for CSV, TXT, JSON, ZIP (stub for ZIP)
export async function parseStimuli(file: File): Promise<string[]> {
  const ext = file.name.split('.').pop()?.toLowerCase();
  if (ext === 'csv' || ext === 'txt') {
    const text = await file.text();
    return text.split(/\r?\n|,|;/).map(s => s.trim()).filter(Boolean);
  }
  if (ext === 'json') {
    const text = await file.text();
    const data = JSON.parse(text);
    if (Array.isArray(data)) return data.map(String);
    if (typeof data === 'object') return Object.values(data).map(String);
    return [String(data)];
  }
  if (ext === 'zip') {
    // ZIP parsing stub (implement with JSZip or similar)
    throw new Error('ZIP parsing not implemented yet.');
  }
  throw new Error('Unsupported file type.');
}
