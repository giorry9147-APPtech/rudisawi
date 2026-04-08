import fs from "node:fs/promises";
import path from "node:path";
import { imageSize } from "image-size";

const projectRoot = process.cwd();
const inboxDir = path.join(projectRoot, "public", "images", "inbox");
const corruptDir = path.join(projectRoot, "public", "images", "reject", "corrupt");

const imageExts = new Set([".jpg", ".jpeg", ".png", ".webp"]);

async function ensureDir(dirPath) {
  await fs.mkdir(dirPath, { recursive: true });
}

async function main() {
  await ensureDir(corruptDir);

  const files = (await fs.readdir(inboxDir))
    .filter((name) => imageExts.has(path.extname(name).toLowerCase()))
    .sort((a, b) => a.localeCompare(b));

  let moved = 0;

  for (const file of files) {
    const fullPath = path.join(inboxDir, file);

    try {
      const data = await fs.readFile(fullPath);
      const info = imageSize(data);

      if (!info.width || !info.height) {
        throw new Error("Invalid dimensions");
      }
    } catch {
      const target = path.join(corruptDir, file);
      await fs.rename(fullPath, target);
      moved += 1;
      console.log(`Corrupt verplaatst: ${file}`);
    }
  }

  console.log(`Klaar. Corrupt verplaatst: ${moved}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
