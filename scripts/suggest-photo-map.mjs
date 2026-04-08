import fs from "node:fs/promises";
import path from "node:path";
import { createWorker } from "tesseract.js";

const projectRoot = process.cwd();
const inboxDir = path.join(projectRoot, "public", "images", "inbox");
const outputCsv = path.join(projectRoot, "scripts", "photo-map.csv");
const outputSummary = path.join(projectRoot, "scripts", "photo-scan-summary.json");

const categoryKeywords = {
  "categories/banken": ["bank", "sofa", "couch", "sectional", "lounge"],
  "categories/eettafels": ["tafel", "table", "dining", "eettafel", "salontafel"],
  "categories/stoelen": ["stoel", "chair", "stool", "fauteuil"],
  "categories/kasten": ["kast", "cabinet", "closet", "dressoir", "tv-meubel", "buffet"],
  "categories/raamdecoratie": ["gordijn", "curtain", "blinds", "raam", "jaloezie"],
  "categories/verlichting": ["lamp", "light", "lighting", "kroonluchter"],
  "categories/accessoires": ["accessoire", "decor", "vase", "tapijt", "carpet", "spiegel"],
  "styles/modern": ["modern"],
  "styles/landelijk": ["landelijk", "country"],
  "styles/hotel-chique": ["hotel", "chique", "luxe"],
  "styles/japandi": ["japandi"],
  "styles/tijdloos": ["tijdloos", "timeless"],
  "projects/moderne-woonkamer": ["woonkamer", "living room"],
  "projects/landelijke-eetkamer": ["eetkamer", "dining room"],
  "projects/complete-make-over": ["makeover", "renovatie", "restyle"],
  "projects/appartement-inrichting": ["appartement", "apartment"],
};

const adKeywords = [
  "korting",
  "discount",
  "sale",
  "aanbieding",
  "nu slechts",
  "voorheen",
  "nu",
  "actie",
  "promo",
  "%",
  "usd",
  "srd",
  "prijs",
  "was",
  "vanaf",
  "off",
];

const imageExts = new Set([".jpg", ".jpeg", ".png", ".webp"]);

function normalizeText(value) {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

function countKeywordHits(text, keywords) {
  let hits = 0;
  for (const keyword of keywords) {
    if (text.includes(keyword)) {
      hits += 1;
    }
  }
  return hits;
}

function buildNewName(category, index, ext) {
  const safeExt = ext.toLowerCase();
  const num = String(index).padStart(3, "0");

  if (category === "reject/ads") {
    return `ad-${num}${safeExt}`;
  }

  if (category === "reject/duplicates") {
    return `duplicate-${num}${safeExt}`;
  }

  const last = category.split("/").at(-1) ?? "image";
  const slug = last.replace(/[^a-z0-9-]/gi, "-").toLowerCase();
  return `${slug}-${num}${safeExt}`;
}

async function main() {
  const files = (await fs.readdir(inboxDir))
    .filter((name) => imageExts.has(path.extname(name).toLowerCase()))
    .sort((a, b) => a.localeCompare(b));

  const worker = await createWorker("eng");

  const lines = [
    "filename,category,newname",
    "# Automatisch gegenereerd via OCR-scan",
    "# Controleer altijd handmatig voordat je categoriseert",
  ];

  const summary = {
    total: files.length,
    byCategory: {},
    adsDetected: 0,
    duplicatesDetected: 0,
    defaultedToShowroom: 0,
  };

  let i = 1;

  for (const file of files) {
    const ext = path.extname(file);
    const base = path.basename(file, ext);

    let category = "showroom/general";

    if (/\.\d+$/.test(base)) {
      category = "reject/duplicates";
      summary.duplicatesDetected += 1;
    } else {
      let text = "";

      try {
        const result = await worker.recognize(path.join(inboxDir, file));
        text = normalizeText(result.data.text || "");
      } catch {
        text = "";
      }

      const adScore = countKeywordHits(text, adKeywords);
      const hasPricePattern = /\$|\d+\s?(usd|srd)|\d+%/.test(text);

      if (adScore >= 2 || (adScore >= 1 && hasPricePattern)) {
        category = "reject/ads";
        summary.adsDetected += 1;
      } else {
        let bestCategory = "";
        let bestScore = 0;

        for (const [candidate, keywords] of Object.entries(categoryKeywords)) {
          const score = countKeywordHits(text, keywords);
          if (score > bestScore) {
            bestScore = score;
            bestCategory = candidate;
          }
        }

        if (bestScore > 0) {
          category = bestCategory;
        } else {
          summary.defaultedToShowroom += 1;
        }
      }
    }

    const newName = buildNewName(category, i, ext);
    lines.push(`${file},${category},${newName}`);
    summary.byCategory[category] = (summary.byCategory[category] || 0) + 1;
    i += 1;
  }

  await worker.terminate();
  await fs.writeFile(outputCsv, `${lines.join("\n")}\n`, "utf8");
  await fs.writeFile(outputSummary, `${JSON.stringify(summary, null, 2)}\n`, "utf8");

  console.log(`Klaar: ${files.length} bestanden gescand.`);
  console.log(`CSV: ${outputCsv}`);
  console.log(`Samenvatting: ${outputSummary}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
