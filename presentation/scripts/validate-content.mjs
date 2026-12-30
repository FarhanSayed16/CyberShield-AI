import fs from "node:fs";
import path from "node:path";

const root = path.join(process.cwd(), "content");
const layouts = new Set([
  "title",
  "concept",
  "compare",
  "pipeline",
  "checklist",
  "feature-wall",
  "screenshot",
  "demo",
  "lab",
  "quote",
  "resources",
  "video",
]);

function read(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

const meta = read(path.join(root, "workshop.meta.json"));
for (const key of ["title", "productUrl", "liveUrl", "demoVideoUrl", "durationMinutes", "audience"]) {
  if (!(key in meta)) throw new Error(`workshop.meta.json missing ${key}`);
}

const chapters = read(path.join(root, "chapters.json"));
const sceneDir = path.join(root, "scenes");
const files = fs.readdirSync(sceneDir).filter((name) => name.endsWith(".json"));
const ids = new Set();

for (const file of files) {
  const scene = read(path.join(sceneDir, file));
  if (!scene.id || !scene.title || !scene.act || !scene.layout || !scene.content?.headline) {
    throw new Error(`${file} is missing required fields`);
  }
  if (!layouts.has(scene.layout)) throw new Error(`${file} has unknown layout ${scene.layout}`);
  if (ids.has(scene.id)) throw new Error(`Duplicate scene id ${scene.id}`);
  ids.add(scene.id);
}

for (const chapter of chapters) {
  for (const id of chapter.sceneIds) {
    if (!ids.has(id)) throw new Error(`Chapter ${chapter.id} references missing scene ${id}`);
  }
}

console.log(`Validated ${files.length} scenes.`);
