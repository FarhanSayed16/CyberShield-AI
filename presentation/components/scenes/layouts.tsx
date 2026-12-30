"use client";

import { useState } from "react";
import { QrMark } from "@/components/visuals/QrMark";
import {
  ArchitectureMap,
  ExplainCard,
  FlowBoard,
  LeakFlow,
  OfferCards,
  PointGrid,
  PolicyModes,
  ProofBoard,
  RetentionBoard,
  TitleStory,
  WalkthroughBoard,
} from "@/components/visuals/diagrams";
import type { Scene, WorkshopMeta } from "@/lib/content/schemas";

function Headline({ scene }: { scene: Scene }) {
  return (
    <div className="mb-4 shrink-0">
      {scene.content.kicker ? (
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">{scene.content.kicker}</p>
      ) : null}
      <h1 className="text-[clamp(1.7rem,3vw,2.8rem)] font-semibold leading-[1.08]">{scene.content.headline}</h1>
      {scene.content.body ? <p className="mt-2 max-w-3xl text-base text-[var(--muted)] lg:text-lg">{scene.content.body}</p> : null}
    </div>
  );
}

export function TitleLayout({ scene, meta }: { scene: Scene; meta: WorkshopMeta }) {
  const qrValue = meta.liveUrl || meta.productUrl;
  return (
    <div className="grid h-full min-h-0 gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="flex h-full min-h-0 flex-col justify-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">Product briefing</p>
        <h1 className="mt-3 text-[clamp(2.1rem,4vw,3.6rem)] font-semibold leading-[0.98]">{scene.content.headline}</h1>
        <p className="mt-3 max-w-xl text-lg text-[var(--muted)]">{scene.content.body}</p>
        <div className="mt-5">
          <QrMark value={qrValue} label={meta.liveUrl ? "Scan for this deck" : "Scan for the live product"} />
        </div>
      </div>
      <TitleStory />
    </div>
  );
}

export function ConceptLayout({ scene }: { scene: Scene }) {
  if (scene.id === "02-the-leak") {
    return (
      <div className="flex h-full min-h-0 flex-col">
        <Headline scene={scene} />
        <div className="min-h-0 flex-1">
          <LeakFlow />
        </div>
      </div>
    );
  }
  if (scene.id === "20-offer") {
    return (
      <div className="flex h-full min-h-0 flex-col">
        <Headline scene={scene} />
        <div className="min-h-0 flex-1">
          <OfferCards />
        </div>
      </div>
    );
  }
  return (
    <div className="flex h-full min-h-0 flex-col justify-center">
      <Headline scene={scene} />
      <PointList items={scene.content.bullets || []} />
    </div>
  );
}

export function CompareLayout({ scene }: { scene: Scene }) {
  if (scene.id === "11-policy") {
    return (
      <div className="flex h-full min-h-0 flex-col">
        <Headline scene={scene} />
        <PolicyModes />
      </div>
    );
  }
  return (
    <div className="flex h-full min-h-0 flex-col">
      <Headline scene={scene} />
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 md:grid-cols-2">
        <CompareCard title={scene.content.leftTitle || "Before"} items={scene.content.leftItems || []} />
        <CompareCard title={scene.content.rightTitle || "After"} items={scene.content.rightItems || []} accent />
      </div>
    </div>
  );
}

function CompareCard({ title, items, accent = false }: { title: string; items: string[]; accent?: boolean }) {
  return (
    <div className={`flex h-full min-h-0 flex-col justify-center rounded-[24px] p-5 ${accent ? "bg-[var(--ink)] text-white" : "border border-[var(--line)] bg-[var(--sand)]"}`}>
      <h2 className="text-2xl font-semibold">{title}</h2>
      <ul className="mt-4 space-y-3">
        {items.map((item, index) => (
          <li key={item} className={`flex items-center gap-3 rounded-2xl px-4 py-3 ${accent ? "bg-white/10" : "bg-white"}`}>
            <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${accent ? "bg-white text-[var(--ink)]" : "bg-[var(--ink)] text-white"}`}>
              0{index + 1}
            </span>
            <span className="text-lg font-semibold">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PipelineLayout({ scene }: { scene: Scene }) {
  const steps = scene.content.steps || [];
  const [active, setActive] = useState(0);
  if (scene.id === "09-architecture") {
    return (
      <div className="grid h-full min-h-0 gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="flex min-h-0 flex-col justify-center">
          <Headline scene={scene} />
          <div className="space-y-2">
            {steps.map((step, index) => (
              <button
                key={step.title}
                type="button"
                onClick={() => setActive(index)}
                className={`lift flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left ${active === index ? "border-[var(--ink)] bg-[var(--sand)]" : "border-[var(--line)] bg-white"}`}
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--ink)] text-xs font-semibold text-white">0{index + 1}</span>
                <span className="font-semibold">{step.title}</span>
              </button>
            ))}
          </div>
        </div>
        <ArchitectureMap active={active} onSelect={setActive} />
      </div>
    );
  }
  return (
    <div className="flex h-full min-h-0 flex-col">
      <Headline scene={scene} />
      <FlowBoard steps={steps} active={active} onSelect={setActive} />
    </div>
  );
}

export function ChecklistLayout({ scene }: { scene: Scene }) {
  const [active, setActive] = useState(0);
  const items = scene.content.bullets || [];
  if (scene.id === "13-explainability") {
    return (
      <div className="grid h-full min-h-0 gap-4 lg:grid-cols-[1fr_0.85fr]">
        <div className="flex min-h-0 flex-col justify-center">
          <Headline scene={scene} />
          <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
            {items.map((item, index) => (
              <button
                key={item}
                type="button"
                onClick={() => setActive(index)}
                className={`lift rounded-2xl border px-4 py-4 text-left font-semibold ${active === index ? "border-[var(--ink)] bg-[var(--ink)] text-white" : "border-[var(--line)] bg-[var(--sand)]"}`}
              >
                0{index + 1} {item}
              </button>
            ))}
          </div>
        </div>
        <ExplainCard active={active} />
      </div>
    );
  }
  if (scene.id === "18-roles-privacy") {
    return (
      <div className="flex h-full min-h-0 flex-col">
        <Headline scene={scene} />
        <div className="min-h-0 flex-1">
          <RetentionBoard />
        </div>
      </div>
    );
  }
  return (
    <div className="flex h-full min-h-0 flex-col">
      <Headline scene={scene} />
      <PointGrid items={items} />
    </div>
  );
}

export function FeatureWallLayout({
  scene,
  selectedId,
  onSelect,
}: {
  scene: Scene;
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  const cards = scene.content.cards || [];
  const selected = cards.find((card) => card.id === selectedId) || cards[0];
  return (
    <div className="flex h-full min-h-0 flex-col">
      <Headline scene={scene} />
      <div className="grid min-h-0 flex-1 grid-cols-2 gap-3">
        {cards.map((card, index) => (
          <button
            key={card.id}
            type="button"
            onClick={() => onSelect(card.id)}
            className={`lift flex flex-col justify-center rounded-[22px] border px-5 py-5 text-left ${selected?.id === card.id ? "border-[var(--ink)] bg-[var(--ink)] text-white" : "border-[var(--line)] bg-[var(--sand)]"}`}
          >
            <span className={`text-xs font-semibold ${selected?.id === card.id ? "text-white/60" : "text-[var(--muted)]"}`}>0{index + 1}</span>
            <p className="mt-3 text-2xl font-semibold">{card.title}</p>
            <p className={`mt-2 text-base ${selected?.id === card.id ? "text-white/75" : "text-[var(--muted)]"}`}>{card.body}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

export function ScreenshotLayout({ scene }: { scene: Scene }) {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <Headline scene={scene} />
      <div className="min-h-0 flex-1">
        <ProofBoard kind={scene.id} />
      </div>
    </div>
  );
}

export function VideoLayout({ scene, meta }: { scene: Scene; meta: WorkshopMeta }) {
  const embed = toEmbedUrl(meta.demoVideoUrl);
  return (
    <div className="flex h-full min-h-0 flex-col">
      <Headline scene={scene} />
      <div className="min-h-0 flex-1">
        {embed ? (
          <iframe title="CyberSentinel demo video" src={embed} className="h-full w-full rounded-[24px] border border-[var(--line)]" allow="autoplay; fullscreen" allowFullScreen />
        ) : meta.demoVideoUrl ? (
          <div className="flex h-full flex-col items-center justify-center gap-4 rounded-[24px] bg-[var(--ink)] text-white">
            <p>Open the demo video</p>
            <a className="rounded-full bg-white px-5 py-3 text-[var(--ink)]" href={meta.demoVideoUrl} target="_blank" rel="noreferrer">
              Play video
            </a>
          </div>
        ) : (
          <WalkthroughBoard />
        )}
      </div>
    </div>
  );
}

export function QuoteLayout({ scene }: { scene: Scene }) {
  return (
    <div className="flex h-full min-h-0 flex-col justify-center">
      <div className="text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.png" alt="" className="mx-auto mb-3 h-12 w-12 rounded-xl" />
        <Headline scene={scene} />
        <p className="mx-auto max-w-3xl text-xl font-medium lg:text-2xl">{scene.content.quote || scene.content.body}</p>
      </div>
      <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
        {(scene.content.cards || []).map((card) => (
          <div key={card.id} className="rounded-[22px] border border-[var(--line)] bg-[var(--sand)] px-3 py-4 text-center">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--ink)] text-sm font-semibold text-white">
              {card.title.split(" ").map((part) => part[0]).join("")}
            </div>
            <p className="font-semibold">{card.title}</p>
            <p className="mt-1 text-sm text-[var(--muted)]">{card.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ResourcesLayout({ scene, meta }: { scene: Scene; meta: WorkshopMeta }) {
  return (
    <div className="grid h-full min-h-0 items-center gap-6 lg:grid-cols-[1.2fr_auto]">
      <div>
        <Headline scene={scene} />
        <div className="space-y-3">
          <CopyRow label="Live product" href={meta.productUrl} />
          {meta.liveUrl ? <CopyRow label="This deck" href={meta.liveUrl} /> : null}
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-4">
        <QrMark value={meta.productUrl} label="Live product" large />
        <QrMark value={meta.liveUrl || meta.productUrl} label="Deck" large />
      </div>
    </div>
  );
}

function PointList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item, index) => (
        <li key={item} className="flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-white px-4 py-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--ink)] text-xs font-semibold text-white">0{index + 1}</span>
          <span className="text-lg font-semibold">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function CopyRow({ label, href }: { label: string; href: string }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-[var(--line)] bg-white px-4 py-3">
      <div>
        <p className="text-sm text-[var(--muted)]">{label}</p>
        <p className="text-base lg:text-lg">{href}</p>
      </div>
      <button type="button" className="rounded-full bg-[var(--ink)] px-4 py-2 text-sm text-white" onClick={() => navigator.clipboard.writeText(href)}>
        Copy
      </button>
    </div>
  );
}

export function toEmbedUrl(url: string): string {
  if (!url) return "";
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtube.com")) {
      const id = parsed.searchParams.get("v");
      return id ? `https://www.youtube.com/embed/${id}` : "";
    }
    if (parsed.hostname === "youtu.be") {
      return `https://www.youtube.com/embed/${parsed.pathname.replace("/", "")}`;
    }
    if (parsed.hostname.includes("vimeo.com")) {
      const id = parsed.pathname.split("/").filter(Boolean).pop();
      return id ? `https://player.vimeo.com/video/${id}` : "";
    }
    if (parsed.hostname.includes("drive.google.com")) {
      const match = parsed.pathname.match(/\/d\/([^/]+)/);
      return match ? `https://drive.google.com/file/d/${match[1]}/preview` : "";
    }
  } catch {
    return "";
  }
  return "";
}
