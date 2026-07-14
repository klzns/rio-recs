// Build script: reads data-csv.csv + translations.ts, resolves bilingual
// labels, and writes index.html (fonts are linked from assets/fonts/, not
// inlined — keeps the HTML light and avoids giant single-line base64 blobs).
// Run with: node build.ts (Node 23.6+/24 runs .ts natively).
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

import { csvToRecords } from "./lib/csv.ts";
import { translations, categoryLabels, subcategoryLabels, tagLabels, type Label } from "./translations.ts";

const ROOT = dirname(fileURLToPath(import.meta.url));
const path = (...p: string[]) => join(ROOT, ...p);

interface CsvRow {
  category: string;
  subcategory: string;
  name: string;
  starred: string;
  instagram: string;
  maps: string;
  neighborhood: string;
  type: string;
  vibe: string;
  reservation: string;
  notes: string;
  notes_en: string;
}

interface Record_ {
  category: string;
  name: string;
  starred: boolean;
  instagram: string;
  maps: string;
  neighborhood: string;
  reservation: boolean;
  type_en: string;
  type_pt: string;
  vibe_en: string;
  vibe_pt: string;
  subcategory_en: string;
  subcategory_pt: string;
  notes_en: string;
  notes_pt: string;
}

function lookup(map: Record<string, Label>, key: string, kind: string, context: string): Label {
  const hit = map[key];
  if (hit) return hit;
  if (key !== "") {
    console.warn(`[build] no ${kind} translation for "${key}" (${context}) — falling back to raw value for both languages`);
  }
  return { en: key, pt: key };
}

function isYes(v: string): boolean {
  return v.trim().toLowerCase() === "yes" || v.trim().toLowerCase() === "true";
}

function buildData(): Record_[] {
  const csvText = readFileSync(path("data-csv.csv"), "utf-8");
  const rows = csvToRecords(csvText) as unknown as CsvRow[];

  return rows.map((row): Record_ => {
    const context = `${row.category} / ${row.name}`;
    const type = lookup(tagLabels, row.type, "type", context);
    const vibe = lookup(tagLabels, row.vibe, "vibe", context);
    const subcategory = lookup(subcategoryLabels, row.subcategory, "subcategory", context);
    const notesEn = row.notes_en.trim() || row.notes.trim();

    return {
      category: row.category,
      name: row.name,
      starred: isYes(row.starred),
      instagram: row.instagram,
      maps: row.maps,
      neighborhood: row.neighborhood,
      reservation: isYes(row.reservation),
      type_en: type.en,
      type_pt: type.pt,
      vibe_en: vibe.en,
      vibe_pt: vibe.pt,
      subcategory_en: subcategory.en,
      subcategory_pt: subcategory.pt,
      notes_en: notesEn,
      notes_pt: row.notes.trim(),
    };
  });
}

function assertAllCategoriesKnown(records: Record_[]) {
  const unknown = new Set(records.map((r) => r.category).filter((c) => !categoryLabels[c]));
  if (unknown.size) {
    throw new Error(`Unknown categor${unknown.size === 1 ? "y" : "ies"} in data-csv.csv (add to categoryLabels in translations.ts): ${[...unknown].join(", ")}`);
  }
}

function main() {
  const records = buildData();
  assertAllCategoriesKnown(records);

  const template = readFileSync(path("template.html"), "utf-8");
  const clientJs = readFileSync(path("client.js"), "utf-8");

  const dataJson = JSON.stringify(records).replace(/<\/script/g, "<\\/script");
  const translationsJson = JSON.stringify(translations).replace(/<\/script/g, "<\\/script");
  const categoryLabelsJson = JSON.stringify(categoryLabels).replace(/<\/script/g, "<\\/script");

  const html = template
    .replace("__DATA_JSON__", dataJson)
    .replace("__TRANSLATIONS_JSON__", translationsJson)
    .replace("__CATEGORY_LABELS_JSON__", categoryLabelsJson)
    .replace("__CLIENT_JS__", clientJs);

  writeFileSync(path("index.html"), html, "utf-8");

  const neighborhoods = new Set(records.map((r) => r.neighborhood).filter(Boolean)).size;
  console.log(`[build] wrote index.html — ${records.length} spots, ${neighborhoods} neighborhoods, ${(html.length / 1024).toFixed(0)} KB`);
}

main();
