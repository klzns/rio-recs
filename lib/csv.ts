// Minimal RFC 4180-ish CSV parser: handles quoted fields, embedded commas,
// escaped quotes (""), and CRLF/LF line endings. No external dependencies.
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  const pushField = () => {
    row.push(field);
    field = "";
  };
  const pushRow = () => {
    pushField();
    rows.push(row);
    row = [];
  };

  for (let i = 0; i < text.length; i++) {
    const c = text[i];

    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += c;
      }
      continue;
    }

    if (c === '"') {
      inQuotes = true;
    } else if (c === ",") {
      pushField();
    } else if (c === "\r") {
      // skip; \n (or end of input) handles the row break
    } else if (c === "\n") {
      pushRow();
    } else {
      field += c;
    }
  }
  // last field/row (file may or may not end with a newline)
  if (field.length > 0 || row.length > 0) pushRow();

  return rows.filter((r) => r.some((cell) => cell.trim() !== ""));
}

export function csvToRecords(text: string): Record<string, string>[] {
  const rows = parseCsv(text);
  const [header, ...body] = rows;
  return body.map((row) => {
    const rec: Record<string, string> = {};
    header.forEach((key, i) => {
      rec[key.trim()] = (row[i] ?? "").trim();
    });
    return rec;
  });
}
