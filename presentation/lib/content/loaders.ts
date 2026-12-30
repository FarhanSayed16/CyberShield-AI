import fs from "node:fs";
import path from "node:path";
import {
  chapterSchema,
  metaSchema,
  sceneSchema,
  type Chapter,
  type Scene,
  type WorkshopMeta,
} from "./schemas";

const root = path.join(process.cwd(), "content");

function readJson(file: string): unknown {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

export function loadMeta(): WorkshopMeta {
  return metaSchema.parse(readJson(path.join(root, "workshop.meta.json")));
}

export function loadChapters(): Chapter[] {
  return zArray(chapterSchema, readJson(path.join(root, "chapters.json")));
}

export function loadScenes(): Scene[] {
  const dir = path.join(root, "scenes");
  const files = fs.readdirSync(dir).filter((name) => name.endsWith(".json")).sort();
  return files.map((name) => sceneSchema.parse(readJson(path.join(dir, name))));
}

export function loadNotes(): Record<string, string> {
  const dir = path.join(root, "notes");
  if (!fs.existsSync(dir)) return {};
  const notes: Record<string, string> = {};
  for (const name of fs.readdirSync(dir)) {
    if (!name.endsWith(".md")) continue;
    notes[name.replace(/\.md$/, "")] = fs.readFileSync(path.join(dir, name), "utf8");
  }
  return notes;
}

function zArray<T>(schema: { parse: (value: unknown) => T }, value: unknown): T[] {
  if (!Array.isArray(value)) throw new Error("Expected an array");
  return value.map((item) => schema.parse(item));
}

export function loadDeck() {
  const meta = loadMeta();
  const chapters = loadChapters();
  const scenes = loadScenes();
  const notes = loadNotes();
  const ids = new Set(scenes.map((scene) => scene.id));
  for (const chapter of chapters) {
    for (const id of chapter.sceneIds) {
      if (!ids.has(id)) throw new Error(`Chapter ${chapter.id} references missing scene ${id}`);
    }
  }
  return { meta, chapters, scenes, notes };
}
