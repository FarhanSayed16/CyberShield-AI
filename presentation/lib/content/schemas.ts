import { z } from "zod";

export const layoutSchema = z.enum([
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

export const cardSchema = z.object({
  id: z.string(),
  title: z.string(),
  body: z.string(),
  detail: z.string().optional(),
  points: z.array(z.string()).optional(),
});

export const sceneSchema = z.object({
  id: z.string(),
  title: z.string(),
  act: z.string(),
  flags: z.array(z.enum(["core", "optional", "wow", "lab", "shock"])),
  layout: layoutSchema,
  content: z.object({
    kicker: z.string().optional(),
    headline: z.string(),
    body: z.string().optional(),
    bullets: z.array(z.string()).optional(),
    leftTitle: z.string().optional(),
    leftItems: z.array(z.string()).optional(),
    rightTitle: z.string().optional(),
    rightItems: z.array(z.string()).optional(),
    steps: z.array(z.object({ title: z.string(), body: z.string() })).optional(),
    cards: z.array(cardSchema).optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    caption: z.string().optional(),
    quote: z.string().optional(),
    links: z.array(z.object({ label: z.string(), href: z.string() })).optional(),
  }),
});

export const metaSchema = z.object({
  title: z.string(),
  productUrl: z.string().url(),
  liveUrl: z.string(),
  demoVideoUrl: z.string(),
  durationMinutes: z.number(),
  audience: z.string(),
});

export const chapterSchema = z.object({
  id: z.string(),
  title: z.string(),
  sceneIds: z.array(z.string()),
});

export type Scene = z.infer<typeof sceneSchema>;
export type WorkshopMeta = z.infer<typeof metaSchema>;
export type Chapter = z.infer<typeof chapterSchema>;
