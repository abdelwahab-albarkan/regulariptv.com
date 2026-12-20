/**
 * Zero-dependency RFC 4180 CSV parser and German URL slug utilities.
 */

export interface ParsedCsv {
  headers: string[];
  rows: Record<string, string>[];
}

export function parseCsv(content: string): ParsedCsv {
  const clean = content.replace(/^\uFEFF/, "").trim();
  if (!clean) return { headers: [], rows: [] };

  const rawRows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    const next = clean[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field.trim());
      field = "";
    } else if (ch === "\r" && next === "\n") {
      row.push(field.trim());
      rawRows.push(row);
      row = [];
      field = "";
      i++;
    } else if (ch === "\n") {
      row.push(field.trim());
      rawRows.push(row);
      row = [];
      field = "";
    } else {
      field += ch;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field.trim());
    rawRows.push(row);
  }

  const [headerRow, ...dataRows] = rawRows;
  if (!headerRow) return { headers: [], rows: [] };

  const headers = headerRow.map((h) => h.toLowerCase().trim());
  const rows = dataRows
    .filter((r) => r.some((cell) => cell.length > 0))
    .map((cells) => {
      const record: Record<string, string> = {};
      headers.forEach((header, idx) => {
        record[header] = (cells[idx] ?? "").trim();
      });
      return record;
    });

  return { headers, rows };
}

export function normalizeKeyword(keyword: string): string {
  return keyword
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ");
}

export function toGermanSlug(input: string): string {
  const normalized = input
    .toLowerCase()
    .trim()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9/]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^\/+|\/+$/g, "")
    .replace(/^-+|-+$/g, "");

  return `/${normalized}`;
}
