import fs from "node:fs/promises";
import path from "node:path";

const projectRoot = process.cwd();
const inboxDir = path.join(projectRoot, "public", "images", "inbox");
const mappingFile = path.join(projectRoot, "scripts", "photo-map.csv");

function isValidCategory(category) {
  return category.startsWith("hero/")
    || category.startsWith("categories/")
    || category.startsWith("styles/")
    || category.startsWith("projects/")
    || category.startsWith("showroom/")
    || category.startsWith("team/")
    || category.startsWith("service/")
    || category.startsWith("reject/ads")
    || category.startsWith("reject/duplicates");
}

async function ensureDir(dirPath) {
  await fs.mkdir(dirPath, { recursive: true });
}

async function main() {
  const csvRaw = await fs.readFile(mappingFile, "utf8");
  const lines = csvRaw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0 && !line.startsWith("#"));

  if (lines.length <= 1) {
    console.log("Geen data gevonden in photo-map.csv");
    return;
  }

  const header = lines[0].toLowerCase();
  if (header !== "filename,category,newname") {
    throw new Error("Header moet exact zijn: filename,category,newname");
  }

  let moved = 0;

  for (const line of lines.slice(1)) {
    const [filename, category, newName] = line.split(",").map((part) => part.trim());

    if (!filename || !category || !newName) {
      console.log(`Overgeslagen (onvolledige regel): ${line}`);
      continue;
    }

    if (!isValidCategory(category)) {
      console.log(`Overgeslagen (ongeldige categorie): ${category}`);
      continue;
    }

    const source = path.join(inboxDir, filename);
    const targetDir = path.join(projectRoot, "public", "images", category);
    const target = path.join(targetDir, newName);

    try {
      await ensureDir(targetDir);
      await fs.rename(source, target);
      moved += 1;
      console.log(`Verplaatst: ${filename} -> images/${category}/${newName}`);
    } catch (error) {
      console.log(`Niet gelukt voor ${filename}: ${error.message}`);
    }
  }

  console.log(`Klaar. Totaal verplaatst: ${moved}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
