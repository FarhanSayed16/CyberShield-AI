"use client";

import { useState } from "react";
import { QrMark } from "@/components/visuals/QrMark";
import {
  ArchitectureMap,
  AudienceBoard,
  BulletList,
  ExplainCard,
  FlowBoard,
  IndexGrid,
  LeakFlow,
  OfferCards,
  PolicyModes,
  ProofBoard,
  RetentionBoard,
  TitleStory,
  WalkthroughBoard,
} from "@/components/visuals/diagrams";
import { BrandMark, IconCheck, iconForLabel } from "@/components/visuals/icons";
import type { Scene, WorkshopMeta } from "@/lib/content/schemas";

function splitLead(text: string): { lead: string; rest?: string } {
  const idx = text.indexOf(" — ");
  if (idx === -1) return { lead: text };
  return { lead: text.slice(0, idx), rest: text.slice(idx + 3) };
}

function Headline({ scene }: { scene: Scene }) {
  return (
    <div className="mb-2.5 shrink-0">
      {scene.content.kicker ? (
        <p className="mb-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--muted)]">{scene.content.kicker}</p>
      ) : null}
      <h1 className="text-[clamp(1.3rem,2vw,1.9rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[var(--ink)]">
        {scene.content.headline}
      </h1>
      {scene.content.body ? (
        <p className="mt-0.5 max-w-3xl text-[12.5px] leading-snug text-[var(--muted)] md:text-[13.5px]">{scene.content.body}</p>
      ) : null}
    </div>
  );
}

export function TitleLayout({ scene, meta }: { scene: Scene; meta: WorkshopMeta }) {
  const qrValue = meta.liveUrl || meta.productUrl;
  const bullets = scene.content.bullets || [];
  const steps = scene.content.steps || [];

  return (
    <div className="grid h-full min-h-0 items-center gap-8 lg:grid-cols-[1fr_0.96fr]">
      <div className="flex flex-col items-start">
        <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[var(--muted)]">
          {scene.content.kicker || "Product briefing"}
        </p>
        <h1 className="mt-2.5 text-[clamp(2rem,3.3vw,2.95rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-[var(--ink)]">
          {scene.content.headline}
        </h1>
        <p className="mt-3 max-w-md text-[14.5px] leading-relaxed text-[var(--muted)]">{scene.content.body}</p>

        {bullets.length ? (
          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5">
            {bullets.map((item) => (
              <li key={item} className="flex items-center gap-1.5 text-[12px] font-semibold text-[var(--ink)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                {item}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-5">
          <QrMark value={qrValue} label={meta.liveUrl ? "Scan for this deck" : "Scan for the live product"} />
        </div>
      </div>

      <TitleStory steps={steps} />
    </div>
  );
}

export function ConceptLayout({ scene }: { scene: Scene }) {
  if (scene.id === "02-the-leak") {
    return (
      <div className="flex h-full min-h-0 flex-col">
        <div className="mb-2.5 flex shrink-0 items-center justify-between gap-6">
          <div className="min-w-0">
            {scene.content.kicker ? (
              <p className="mb-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--muted)]">{scene.content.kicker}</p>
            ) : null}
            <h1 className="text-[clamp(1.3rem,2vw,1.9rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[var(--ink)]">
              {scene.content.headline}
            </h1>
            {scene.content.body ? (
              <p className="mt-0.5 max-w-2xl text-[12.5px] leading-snug text-[var(--muted)] md:text-[13.5px]">{scene.content.body}</p>
            ) : null}
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/illustrations/leak-concept.png"
            alt="Laptop sending document, key, and code icons into an unmonitored cloud chat bubble"
            className="hide-compact h-auto max-h-[min(108px,18dvh)] w-auto shrink-0 object-contain"
          />
        </div>
        <LeakFlow cards={scene.content.cards || []} caption={scene.content.caption} />
      </div>
    );
  }
  if (scene.id === "20-offer") {
    return (
      <div className="flex h-full min-h-0 flex-col">
        <Headline scene={scene} />
        <OfferCards cards={scene.content.cards || []} caption={scene.content.caption} />
      </div>
    );
  }
  return (
    <div className="flex h-full min-h-0 flex-col">
      <Headline scene={scene} />
      <IndexGrid cards={scene.content.cards} bullets={scene.content.bullets} caption={scene.content.caption} />
    </div>
  );
}

export function CompareLayout({ scene }: { scene: Scene }) {
  if (scene.id === "11-policy") {
    return (
      <div className="flex h-full min-h-0 flex-col">
        <Headline scene={scene} />
        <PolicyModes cards={scene.content.cards || []} caption={scene.content.caption} />
      </div>
    );
  }
  return (
    <div className="flex h-full min-h-0 flex-col">
      <Headline scene={scene} />
      <div className="my-auto grid grid-cols-1 gap-4 md:grid-cols-2">
        <CompareCard title={scene.content.leftTitle || "Before"} items={scene.content.leftItems || []} />
        <CompareCard title={scene.content.rightTitle || "After"} items={scene.content.rightItems || []} accent />
      </div>
    </div>
  );
}

function CompareCard({ title, items, accent = false }: { title: string; items: string[]; accent?: boolean }) {
  return (
    <div
      className={`flex flex-col rounded-xl border p-5 ${
        accent ? "border-[var(--ink)] bg-[var(--ink)] text-white" : "border-[var(--line)] bg-white text-[var(--ink)]"
      }`}
    >
      <div className="flex items-center justify-between border-b pb-2.5" style={{ borderColor: accent ? "rgba(255,255,255,0.14)" : "var(--line)" }}>
        <h2 className="text-[17px] font-bold tracking-[-0.015em]">{title}</h2>
        <span className={`h-2 w-2 rounded-full ${accent ? "bg-[var(--accent)]" : "bg-[#d4d4d8]"}`} />
      </div>
      <ul className="mt-3.5 space-y-2.5">
        {items.map((item, index) => {
          const { lead, rest } = splitLead(item);
          return (
            <li key={item} className="flex items-start gap-3">
              <span
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold tabular-nums ${
                  accent ? "bg-white text-[var(--ink)]" : "border border-[var(--ink)] text-[var(--ink)]"
                }`}
              >
                0{index + 1}
              </span>
              <div className="min-w-0">
                <p className="text-[13.5px] font-bold leading-snug">{lead}</p>
                {rest ? <p className={`mt-0.5 text-[12px] leading-snug ${accent ? "text-white/70" : "text-[var(--muted)]"}`}>{rest}</p> : null}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function PipelineLayout({ scene }: { scene: Scene }) {
  const steps = scene.content.steps || [];
  const cards = scene.content.cards;
  const [active, setActive] = useState(0);

  if (scene.id === "09-architecture") {
    return (
      <div className="grid h-full min-h-0 items-center gap-6 lg:grid-cols-[0.88fr_1.12fr]">
        <div className="flex flex-col">
          <Headline scene={scene} />
          <div className="space-y-2">
            {steps.map((step, index) => (
              <button
                key={step.title}
                type="button"
                onClick={() => setActive(index)}
                className={`lift flex w-full cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left ${
                  active === index ? "border-[var(--ink)] bg-[var(--ink)] text-white" : "border-[var(--line)] bg-white text-[var(--ink)]"
                }`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold tabular-nums ${
                    active === index ? "bg-white text-[var(--ink)]" : "border border-[var(--ink)] text-[var(--ink)]"
                  }`}
                >
                  0{index + 1}
                </span>
                <div className="min-w-0">
                  <p className="text-[13px] font-bold leading-tight">{step.title}</p>
                  <p className={`text-[11.5px] ${active === index ? "text-white/70" : "text-[var(--muted)]"}`}>{step.body}</p>
                </div>
              </button>
            ))}
          </div>
          {scene.content.caption ? <p className="mt-3 text-[11px] font-mono text-[var(--muted)]">{scene.content.caption}</p> : null}
        </div>
        <ArchitectureMap active={active} onSelect={setActive} />
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      <Headline scene={scene} />
      <FlowBoard steps={steps} cards={cards} active={active} onSelect={setActive} caption={scene.content.caption} />
    </div>
  );
}

export function ChecklistLayout({ scene }: { scene: Scene }) {
  const [active, setActive] = useState(0);
  const cards = scene.content.cards || [];

  if (scene.id === "13-explainability") {
    return (
      <div className="grid h-full min-h-0 items-center gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="flex flex-col">
          <Headline scene={scene} />
          <div className="space-y-1.5">
            {cards.map((card, index) => {
              const selected = active === index;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setActive(index)}
                  className={`lift flex w-full cursor-pointer items-center gap-3 rounded-xl border px-3 py-1.5 text-left ${
                    selected ? "border-[var(--ink)] bg-[var(--ink)] text-white" : "border-[var(--line)] bg-white text-[var(--ink)]"
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold tabular-nums ${
                      selected ? "bg-white text-[var(--ink)]" : "border border-[var(--ink)] text-[var(--ink)]"
                    }`}
                  >
                    0{index + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[13px] font-bold leading-tight">{card.title}</p>
                    <p className={`text-[11.5px] ${selected ? "text-white/70" : "text-[var(--muted)]"}`}>{card.body}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
        <ExplainCard active={active} cards={cards} />
      </div>
    );
  }

  if (scene.id === "04-who-it-is-for") {
    return (
      <div className="flex h-full min-h-0 flex-col">
        <Headline scene={scene} />
        <AudienceBoard cards={cards} />
      </div>
    );
  }

  if (scene.id === "18-roles-privacy") {
    return (
      <div className="flex h-full min-h-0 flex-col">
        <Headline scene={scene} />
        <RetentionBoard cards={cards} bullets={scene.content.bullets || []} caption={scene.content.caption} />
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      <Headline scene={scene} />
      <IndexGrid cards={cards} bullets={scene.content.bullets} caption={scene.content.caption} />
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
      <div className="my-auto flex flex-col gap-2">
        <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
          {cards.map((card, index) => {
            const active = selected?.id === card.id;
            const Icon = iconForLabel(`${card.title} ${card.body}`);
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => onSelect(card.id)}
                className={`lift flex cursor-pointer flex-col rounded-xl border px-3.5 py-2.5 text-left ${
                  active ? "border-[var(--ink)] bg-[var(--ink)] text-white" : "border-[var(--line)] bg-white text-[var(--ink)]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full text-[9.5px] font-bold tabular-nums ${
                        active ? "bg-white text-[var(--ink)]" : "border border-[var(--ink)] text-[var(--ink)]"
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <Icon className={`h-3.5 w-3.5 ${active ? "text-white/75" : "text-[var(--muted)]"}`} />
                  </div>
                  {card.detail ? (
                    <span className={`rounded-md px-2 py-0.5 font-mono text-[9.5px] ${active ? "bg-white/15 text-white" : "bg-[var(--surface)] text-[var(--muted)]"}`}>
                      {card.detail}
                    </span>
                  ) : null}
                </div>
                <p className="mt-1.5 text-[14px] font-bold leading-snug">{card.title}</p>
                <p className={`mt-0.5 text-[11.5px] leading-snug ${active ? "text-white/75" : "text-[var(--muted)]"}`}>{card.body}</p>
                {card.points?.length ? (
                  <div className={`mt-1.5 border-t pt-1.5 ${active ? "border-white/15" : "border-[var(--line)]"}`}>
                    <BulletList items={card.points} dark={active} compact />
                  </div>
                ) : null}
              </button>
            );
          })}
        </div>
        {scene.content.caption ? <p className="text-[11px] font-medium text-[var(--muted)]">{scene.content.caption}</p> : null}
      </div>
    </div>
  );
}

export function ScreenshotLayout({ scene }: { scene: Scene }) {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <Headline scene={scene} />
      <ProofBoard
        kind={scene.id}
        cards={scene.content.cards || []}
        caption={scene.content.caption}
        image={scene.content.image}
        imageAlt={scene.content.imageAlt}
      />
    </div>
  );
}

export function VideoLayout({ scene, meta }: { scene: Scene; meta: WorkshopMeta }) {
  const embed = toEmbedUrl(meta.demoVideoUrl);
  return (
    <div className="flex h-full min-h-0 flex-col">
      <Headline scene={scene} />
      {embed ? (
        <div className="min-h-0 flex-1 overflow-hidden rounded-xl border border-[var(--line)] bg-white">
          <iframe title="CyberSentinel demo video" src={embed} className="h-full w-full" allow="autoplay; fullscreen" allowFullScreen />
        </div>
      ) : meta.demoVideoUrl ? (
        <div className="my-auto flex flex-col items-center justify-center gap-3 rounded-xl bg-[var(--ink)] px-6 py-12 text-white">
          <p className="text-[15px] font-semibold">Open the demo video</p>
          <a className="rounded-full bg-white px-5 py-2 text-[13px] font-semibold text-[var(--ink)]" href={meta.demoVideoUrl} target="_blank" rel="noreferrer">
            Play video
          </a>
        </div>
      ) : (
        <WalkthroughBoard cards={scene.content.cards || []} />
      )}
    </div>
  );
}

export function QuoteLayout({ scene }: { scene: Scene }) {
  const cards = scene.content.cards || [];
  return (
    <div className="my-auto flex w-full flex-col items-center text-center">
      <BrandMark className="mb-3 h-10 w-10" />
      <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[var(--muted)]">Close &amp; Q&amp;A</p>
      <h1 className="mt-1 text-[clamp(1.7rem,2.6vw,2.4rem)] font-bold tracking-[-0.025em] text-[var(--ink)]">
        {scene.content.headline}
      </h1>
      <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[var(--muted)]">
        {scene.content.quote || scene.content.body}
      </p>

      {cards.length ? (
        <div className="relative mt-8 w-full max-w-3xl">
          <svg viewBox="0 0 760 44" className="pointer-events-none mx-auto mb-1 hidden h-8 w-full max-w-2xl md:block" aria-hidden="true">
            <path d="M24 38 C 190 -4, 570 -4, 736 38" fill="none" stroke="var(--ink)" strokeOpacity="0.18" strokeWidth="1.2" strokeDasharray="4 4" />
          </svg>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {cards.map((card) => (
              <div key={card.id} className="flex flex-col items-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[var(--ink)] bg-white p-1">
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-[var(--ink)] text-[14px] font-bold tracking-[0.04em] text-white">
                    {card.title
                      .split(" ")
                      .map((part) => part[0])
                      .join("")}
                  </div>
                </div>
                <p className="mt-2.5 text-[14px] font-bold text-[var(--ink)]">{card.title}</p>
                <p className="mt-0.5 text-[11.5px] text-[var(--muted)]">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      ) : scene.content.caption ? (
        <div className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-[var(--line)] bg-white px-5 py-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
          <p className="text-[13.5px] font-bold tracking-[-0.01em] text-[var(--ink)]">{scene.content.caption}</p>
        </div>
      ) : null}
    </div>
  );
}

export function ResourcesLayout({ scene, meta }: { scene: Scene; meta: WorkshopMeta }) {
  return (
    <div className="grid h-full min-h-0 items-center gap-8 lg:grid-cols-[1.15fr_auto]">
      <div className="flex flex-col">
        <Headline scene={scene} />
        <div className="space-y-2.5">
          <CopyRow label="Live product" href={meta.productUrl} />
          {meta.liveUrl ? <CopyRow label="This deck" href={meta.liveUrl} /> : null}
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <QrMark value={meta.productUrl} label="Live product" large />
        <QrMark value={meta.liveUrl || meta.productUrl} label="This deck" large />
      </div>
    </div>
  );
}

function CopyRow({ label, href }: { label: string; href: string }) {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    navigator.clipboard.writeText(href).catch(() => undefined);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-[var(--line)] bg-white px-4 py-3">
      <div className="min-w-0">
        <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[var(--muted)]">{label}</p>
        <p className="truncate text-[13.5px] font-medium text-[var(--ink)]">{href}</p>
      </div>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-[var(--ink)] px-3.5 py-1.5 text-[11.5px] font-semibold text-white hover:bg-[#2a2a2e]"
      >
        {copied ? (
          <>
            <IconCheck className="h-3.5 w-3.5" /> Copied
          </>
        ) : (
          "Copy"
        )}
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
