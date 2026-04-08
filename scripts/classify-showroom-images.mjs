import fs from "node:fs/promises";
import path from "node:path";
import { pipeline } from "@xenova/transformers";

const projectRoot = process.cwd();
const showroomDir = path.join(projectRoot, "public", "images", "showroom", "general");
const categoriesRoot = path.join(projectRoot, "public", "images", "categories");
const reportPath = path.join(projectRoot, "scripts", "showroom-classification-report.json");

const imageExts = new Set([".jpg", ".jpeg", ".png", ".webp"]);

const labelToCategory = {
  sofa: "banken",
  couch: "banken",
  "sectional sofa": "banken",
  "dining table": "eettafels",
  "coffee table": "eettafels",
  chair: "stoelen",
  armchair: "stoelen",
  cabinet: "kasten",
  dresser: "kasten",
  "tv stand": "kasten",
  curtains: "raamdecoratie",
  blinds: "raamdecoratie",
  lamp: "verlichting",
  chandelier: "verlichting",
  rug: "accessoires",
  carpet: "accessoires",
  vase: "accessoires",
  "home decor": "accessoires",
  bed: "accessoires",
  desk: "accessoires",
};

const candidateLabels = Object.keys(labelToCategory);

async function ensureDir(dirPath) {
  await fs.mkdir(dirPath, { recursive: true });
}

async function main() {
  const files = (await fs.readdir(showroomDir))
    .filter((name) => imageExts.has(path.extname(name).toLowerCase()))
    .sort((a, b) => a.localeCompare(b));

  if (files.length === 0) {
    console.log("Geen bestanden gevonden in showroom/general.");
    return;
  }

  const classifier = await pipeline(
    "zero-shot-image-classification",
    "Xenova/clip-vit-base-patch32",
  );

  const counters = {
    banken: 0,
    eettafels: 0,
    stoelen: 0,
    kasten: 0,
    raamdecoratie: 0,
    verlichting: 0,
    accessoires: 0,
  };

  const report = [];

  for (const file of files) {
    const fullPath = path.join(showroomDir, file);
    const ext = path.extname(file).toLowerCase();

    let predictions = [];
    try {
      predictions = await classifier(fullPath, candidateLabels);
    } catch (error) {
      // If model cannot process a file, put it in accessories as safe fallback.
      predictions = [{ label: "home decor", score: 0 }];
      console.log(`Kon niet classificeren, fallback accessoires: ${file} (${error.message})`);
    }

    const top = predictions[0];
    const mapped = labelToCategory[top.label] ?? "accessoires";
    const finalCategory = top.score < 0.19 ? "accessoires" : mapped;

    counters[finalCategory] += 1;

    const index = String(counters[finalCategory]).padStart(3, "0");
    const newName = `${finalCategory}-auto-${index}${ext}`;

    const targetDir = path.join(categoriesRoot, finalCategory);
    const targetPath = path.join(targetDir, newName);

    await ensureDir(targetDir);
    await fs.rename(fullPath, targetPath);

    report.push({
      source: `showroom/general/${file}`,
      target: `categories/${finalCategory}/${newName}`,
      topLabel: top.label,
      topScore: Number(top.score.toFixed(4)),
      top3: predictions.slice(0, 3).map((p) => ({
        label: p.label,
        score: Number(p.score.toFixed(4)),
      })),
    });

    console.log(`Verplaatst: ${file} -> categories/${finalCategory}/${newName}`);
  }

  await fs.writeFile(
    reportPath,
    `${JSON.stringify({ totals: counters, items: report }, null, 2)}\n`,
    "utf8",
  );

  console.log("Klaar.");
  console.log(`Rapport: ${reportPath}`);
  console.log(`Totaal verwerkt: ${files.length}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
