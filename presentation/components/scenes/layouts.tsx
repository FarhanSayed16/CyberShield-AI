"use client";

import { useState } from "react";
import { QrMark } from "@/components/visuals/QrMark";
import {
  ArchitectureMap,
  BrowserFrame,
  CompareFooter,
  ExplainCard,
  LeakFlow,
  OfferCards,
  PillarRow,
  SurfacePair,
  TitleCollage,
  TitleMark,
} from "@/components/visuals/diagrams";
import { iconForLabel } from "@/components/visuals/icons";
import type { Scene, WorkshopMeta } from "@/lib/content/schemas";

const MODULE_SHOTS: Record<string, string> = {
  overview: "/screenshots/ai-overview.png",
  scan: "/screenshots/live-scan.png",
  alerts: "/screenshots/ai-alerts.png",
  action: "/screenshots/extension-action-center.png",
  live: "/screenshots/extension-results.png",
  quickball: "/screenshots/extension-results.png",
};

function Headline({ scene, hideKicker = false }: { scene: Scene; hideKicker?: boolean }) {
  return (
    <div className="mb-4">
      {!hideKicker && scene.content.kicker ? (
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">{scene.content.kicker}</p>
      ) : null}
      <h1 className="text-[clamp(1.8rem,3.2vw,3.2rem)] font-semibold leading-[1.08] text-[var(--ink)]">{scene.content.headline}</h1>
      {scene.content.body ? <p className="mt-3 max-w-3xl text-lg text-[var(--muted)] md:text-xl">{scene.content.body}</p> : null}
    </div>
  );
}

function isCaution(text: string) {
  const value = text.toLowerCase();
  return value.includes("video") || value.includes("not") || value.includes("no ") || value.includes("simulated") || value.includes("yet");
}

export function TitleLayout({ scene, meta }: { scene: Scene; meta: WorkshopMeta }) {
  const qrValue = meta.liveUrl || meta.productUrl;
  return (
    <div className="grid h-full items-start gap-6 pt-2 lg:grid-cols-[1.05fr_0.95fr]">
      <div>
        <Headline scene={scene} hideKicker />
        <PillarRow />
      </div>
      <div className="flex h-full flex-col items-center justify-center gap-4">
        <div className="lg:hidden">
          <TitleMark />
        </div>
        <div className="hidden min-h-0 w-full flex-1 lg:block">
          <TitleCollage />
        </div>
        <div className="hidden w-full lg:block">
          <SurfacePair />
        </div>
        <QrMark value={qrValue} label={meta.liveUrl ? "Scan for this deck" : "Scan for the live product"} />
      </div>
    </div>
  );
}

export function ConceptLayout({ scene }: { scene: Scene }) {
  if (scene.id === "02-the-leak") {
    return (
      <div className="grid h-full gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="flex flex-col justify-center">
          <Headline scene={scene} />
          <IconList items={scene.content.bullets || []} />
        </div>
        <LeakFlow />
      </div>
    );
  }
  if (scene.id === "20-offer") {
    return (
      <div className="flex h-full flex-col">
        <Headline scene={scene} />
        <div className="min-h-0 flex-1">
          <OfferCards />
        </div>
      </div>
    );
  }
  return (
    <div className="grid h-full gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="flex flex-col justify-center">
        <Headline scene={scene} />
        <IconList items={scene.content.bullets || []} />
      </div>
      <div className="flex h-full flex-col justify-center rounded-[28px] bg-[var(--sand)] p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">{scene.content.caption || "In this room"}</p>
        <div className="stagger mt-5 space-y-3">
          {(scene.content.bullets || []).map((item, index) => {
            const Icon = iconForLabel(item);
            return (
              <div key={item} className="flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-white px-4 py-4 shadow-sm">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">Check {index + 1}</p>
                  <p className="text-lg font-semibold">{item}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function CompareLayout({ scene }: { scene: Scene }) {
  const footers: Record<string, [string, string]> = {
    "03-the-gap": ["Typical tools stop at a verdict.", "CyberSentinel adds the reason and the next action."],
    "05-two-jobs": ["Guard watches AI use as it happens.", "Explainer checks links, mail, prompts, and images."],
    "11-policy": ["New orgs record first.", "Warn and block stay available when the team is ready."],
  };
  const footer = footers[scene.id];
  return (
    <div className="flex h-full flex-col">
      <Headline scene={scene} />
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-5 md:grid-cols-2">
        <CompareCard title={scene.content.leftTitle || "Before"} items={scene.content.leftItems || []} />
        <CompareCard title={scene.content.rightTitle || "After"} items={scene.content.rightItems || []} accent />
      </div>
      {footer ? <CompareFooter left={footer[0]} right={footer[1]} /> : null}
    </div>
  );
}

function CompareCard({ title, items, accent = false }: { title: string; items: string[]; accent?: boolean }) {
  const Icon = iconForLabel(title);
  return (
    <div className={`flex h-full flex-col rounded-[28px] border p-5 ${accent ? "border-[var(--accent)] bg-[var(--accent)] text-white" : "border-[var(--line)] bg-white"}`}>
      <div className="mb-4 flex items-center gap-3">
        <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${accent ? "bg-white/15" : "bg-[var(--accent-soft)] text-[var(--accent)]"}`}>
          <Icon className="h-6 w-6" />
        </span>
        <h2 className="text-2xl font-semibold">{title}</h2>
      </div>
      <ul className="stagger flex flex-col gap-3">
        {items.map((item, index) => {
          const ItemIcon = iconForLabel(item);
          return (
            <li key={item} className={`flex items-center gap-3 rounded-2xl px-4 py-4 ${accent ? "bg-white/10" : "bg-[var(--sand)]"}`}>
              <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${accent ? "bg-white/15" : "bg-white text-[var(--accent)]"}`}>
                <ItemIcon className="h-5 w-5" />
              </span>
              <div>
                <p className={`text-xs font-semibold uppercase tracking-[0.14em] ${accent ? "text-white/70" : "text-[var(--muted)]"}`}>0{index + 1}</p>
                <span className={`text-lg ${accent ? "text-white" : "text-[var(--ink)]"}`}>{item}</span>
              </div>
            </li>
          );
        })}
      </ul>
      <div className={`mt-auto grid grid-cols-3 gap-2 pt-5`}>
        {items.map((item, index) => {
          const ItemIcon = iconForLabel(item);
          return (
            <div key={`${item}-mark`} className={`rounded-2xl px-2 py-3 text-center ${accent ? "bg-white/10" : "bg-[var(--accent-soft)]"}`}>
              <ItemIcon className={`mx-auto h-5 w-5 ${accent ? "text-white" : "text-[var(--accent)]"}`} />
              <p className={`mt-2 text-xs font-semibold ${accent ? "text-white/80" : "text-[var(--muted)]"}`}>0{index + 1}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function PipelineLayout({ scene }: { scene: Scene }) {
  const steps = scene.content.steps || [];
  const [active, setActive] = useState(0);
  if (scene.id === "09-architecture") {
    return (
      <div className="flex h-full flex-col gap-4 lg:grid lg:grid-cols-[0.9fr_1.1fr] lg:gap-6">
        <div className="flex flex-col justify-center">
          <Headline scene={scene} />
          <div className="stagger hidden space-y-3 lg:block">
            {steps.map((step, index) => {
              const Icon = iconForLabel(step.title);
              return (
                <button
                  key={step.title}
                  type="button"
                  onClick={() => setActive(index)}
                  className={`lift flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left ${active === index ? "border-[var(--accent)] bg-[var(--accent-soft)]" : "border-[var(--line)] bg-white"}`}
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold">{step.title}</p>
                    <p className="text-sm text-[var(--muted)]">{step.body}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
        <div className="min-h-0 flex-1">
          <ArchitectureMap active={active} onSelect={setActive} />
        </div>
      </div>
    );
  }
  const current = steps[active] || steps[0];
  const CurrentIcon = iconForLabel(current?.title || "");
  return (
    <div className="flex h-full flex-col">
      <Headline scene={scene} />
      <div className="mb-4 flex items-stretch gap-2">
        {steps.map((step, index) => {
          const Icon = iconForLabel(step.title);
          const on = index === active;
          return (
            <div key={step.title} className="flex min-w-0 flex-1 items-center gap-2">
              <button
                type="button"
                onClick={() => setActive(index)}
                className={`lift flex w-full items-center gap-3 rounded-2xl border px-3 py-3 text-left ${on ? "border-[var(--accent)] bg-[var(--accent)] text-white" : "border-[var(--line)] bg-white"}`}
              >
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${on ? "bg-white/15" : "bg-[var(--accent-soft)] text-[var(--accent)]"}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className={`text-xs font-semibold ${on ? "text-white/75" : "text-[var(--muted)]"}`}>0{index + 1}</p>
                  <p className="font-semibold leading-tight">{step.title}</p>
                </div>
              </button>
              {index < steps.length - 1 ? <span className="flow-line-x hidden h-px w-4 shrink-0 md:block" /> : null}
            </div>
          );
        })}
      </div>
      <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="relative flex h-full flex-col justify-center overflow-hidden rounded-[28px] border border-[var(--line)] bg-white p-6 shadow-sm">
          <p className="display absolute right-5 top-3 text-[7rem] leading-none text-[var(--accent)]/10">{String(active + 1).padStart(2, "0")}</p>
          <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-[22px] bg-[var(--accent-soft)] text-[var(--accent)]">
            <CurrentIcon className="h-8 w-8" />
          </span>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">Selected step {active + 1} of {steps.length}</p>
          <h2 className="mt-2 text-4xl font-semibold">{current?.title}</h2>
          <p className="mt-3 text-xl text-[var(--muted)]">{current?.body}</p>
          <div className="mt-6 h-2 overflow-hidden rounded-full bg-[var(--sand)]">
            <div className="h-full rounded-full bg-[var(--accent)] transition-all" style={{ width: `${((active + 1) / Math.max(steps.length, 1)) * 100}%` }} />
          </div>
        </div>
        <div className="grid min-h-0 grid-cols-1 gap-3">
          {steps.map((step, index) => (
            <button
              key={`${step.title}-rail`}
              type="button"
              onClick={() => setActive(index)}
              className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-left ${index === active ? "bg-[var(--accent-soft)]" : "bg-[var(--sand)]"}`}
            >
              <span className="text-sm font-semibold text-[var(--accent)]">0{index + 1}</span>
              <div>
                <p className="font-semibold">{step.title}</p>
                <p className="text-sm text-[var(--muted)]">{step.body}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ChecklistLayout({ scene }: { scene: Scene }) {
  const [active, setActive] = useState(0);
  if (scene.id === "13-explainability") {
    const items = scene.content.bullets || [];
    return (
      <div className="grid h-full gap-6 lg:grid-cols-[1fr_0.9fr]">
        <div className="flex flex-col">
          <Headline scene={scene} />
          <div className="stagger grid min-h-0 flex-1 grid-cols-1 gap-3 md:grid-cols-2">
            {items.map((item, index) => {
              const Icon = iconForLabel(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setActive(index)}
                  className={`lift flex items-center gap-3 rounded-2xl border px-4 py-3 text-left lg:py-4 ${active === index ? "border-[var(--accent)] bg-[var(--accent-soft)]" : "border-[var(--line)] bg-white"}`}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-lg">{item}</span>
                </button>
              );
            })}
          </div>
        </div>
        <ExplainCard active={active} />
      </div>
    );
  }
  const items = scene.content.bullets || [];
  return (
    <div className="flex h-full flex-col">
      <Headline scene={scene} />
      <div className={`stagger grid min-h-0 flex-1 gap-3 ${items.length > 4 ? "grid-cols-2 lg:grid-cols-3" : "grid-cols-1 md:grid-cols-2"}`}>
        {items.map((item, index) => {
          const Icon = iconForLabel(item);
          const caution = isCaution(item);
          return (
            <div
              key={item}
              className={`lift relative flex h-full flex-col overflow-hidden rounded-[24px] border px-5 py-5 shadow-sm ${caution ? "border-[#e7cfc3] bg-[var(--warn-soft)]" : "border-[var(--line)] bg-white"}`}
            >
              <Icon className={`tile-mark h-24 w-24 ${caution ? "text-[var(--warn)]" : "text-[var(--accent)]"}`} />
              <div className="mb-4 flex items-center justify-between">
                <span className={`flex h-14 w-14 items-center justify-center rounded-2xl ${caution ? "bg-white text-[var(--warn)]" : "bg-[var(--accent-soft)] text-[var(--accent)]"}`}>
                  <Icon className="h-7 w-7" />
                </span>
                <span className="text-sm font-semibold text-[var(--muted)]">0{index + 1}</span>
              </div>
              <p className="relative text-xl font-semibold">{item}</p>
              <div className={`mt-auto h-1.5 overflow-hidden rounded-full ${caution ? "bg-white" : "bg-[var(--sand)]"}`}>
                <div className={`h-full rounded-full ${caution ? "bg-[var(--warn)]" : "bg-[var(--accent)]"}`} style={{ width: `${((index + 1) / items.length) * 100}%` }} />
              </div>
            </div>
          );
        })}
      </div>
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
  const SelectedIcon = iconForLabel(selected?.title || "");
  const shot = selected ? MODULE_SHOTS[selected.id] : undefined;
  return (
    <div className="flex h-full flex-col">
      <Headline scene={scene} />
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-5 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {cards.map((card) => {
            const Icon = iconForLabel(card.title);
            const on = selected?.id === card.id;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => onSelect(card.id)}
                className={`lift rounded-2xl border px-4 py-4 text-left ${on ? "border-[var(--accent)] bg-[var(--accent-soft)] shadow-sm" : "border-[var(--line)] bg-white"}`}
              >
                <span className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${on ? "bg-white text-[var(--accent)]" : "bg-[var(--sand)] text-[var(--accent)]"}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <p className="text-base font-semibold md:text-lg">{card.title}</p>
              </button>
            );
          })}
        </div>
        <div className="flex h-full min-h-0 flex-col overflow-hidden rounded-[28px] border border-[var(--line)] bg-white p-5 shadow-sm">
          <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
            <SelectedIcon className="h-6 w-6" />
          </span>
          <h2 className="text-2xl font-semibold">{selected?.title}</h2>
          <p className="mt-2 text-lg text-[var(--muted)]">{selected?.body}</p>
          {selected?.detail ? <p className="mt-3 text-base font-medium text-[var(--accent)]">{selected.detail}</p> : null}
          {shot ? (
            <div className="mt-4 hidden min-h-0 flex-1 lg:flex lg:items-start">
              <BrowserFrame src={shot} alt={selected?.title || "Module screenshot"} fit={selected?.id === "overview" ? "hug" : "fill"} className="w-full" />
            </div>
          ) : (
            <div className="mt-4 hidden flex-1 rounded-2xl bg-[var(--sand)] p-5 lg:flex lg:flex-col lg:justify-center">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">Module detail</p>
              <p className="mt-3 text-2xl font-semibold text-[var(--ink)]">{selected?.title}</p>
              <p className="mt-2 text-lg text-[var(--muted)]">{selected?.body}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function ScreenshotLayout({ scene }: { scene: Scene }) {
  const extension = scene.id === "17-extension";
  return (
    <div className="flex h-full flex-col">
      <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <Headline scene={scene} />
        <div className="mb-4 grid gap-2 sm:grid-cols-3">
          {(scene.content.bullets || []).map((item) => {
            const Icon = iconForLabel(item);
            return (
              <div key={item} className="flex items-center gap-2 rounded-2xl border border-[var(--line)] bg-white px-3 py-2">
                <Icon className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span className="text-sm">{item}</span>
              </div>
            );
          })}
        </div>
      </div>
      {extension ? (
        <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 md:grid-cols-2">
          <BrowserFrame src="/screenshots/extension-action-center.png" alt="Action Center" label="Action Center" className="h-full" />
          <BrowserFrame src="/screenshots/extension-results.png" alt="Extension analysis results" label="Analysis results" className="h-full" />
        </div>
      ) : (
        <figure className="flex min-h-0 flex-1 items-center justify-center">
          {scene.content.image ? (
            <BrowserFrame
              src={scene.content.image}
              alt={scene.content.imageAlt || scene.title}
              fit={scene.id === "15-ai-overview" ? "hug" : "fill"}
              className="w-full"
            />
          ) : (
            <div className="flex h-48 w-full items-center justify-center rounded-[28px] bg-[#0b1220] text-white">Screenshot missing</div>
          )}
        </figure>
      )}
    </div>
  );
}

export function VideoLayout({ scene, meta }: { scene: Scene; meta: WorkshopMeta }) {
  const embed = toEmbedUrl(meta.demoVideoUrl);
  return (
    <div className="flex h-full flex-col">
      <Headline scene={scene} />
      <div className={`min-h-0 flex-1 overflow-hidden rounded-[28px] ${embed || meta.demoVideoUrl ? "border border-[#1c3148] bg-[#0b1220] shadow-lg" : ""}`}>
        {embed ? (
          <iframe title="CyberSentinel demo video" src={embed} className="h-full w-full" allow="autoplay; fullscreen" allowFullScreen />
        ) : meta.demoVideoUrl ? (
          <div className="flex h-full flex-col items-center justify-center gap-4 text-white">
            <p>Open the demo video</p>
            <a className="rounded-full bg-[var(--accent)] px-5 py-3" href={meta.demoVideoUrl} target="_blank" rel="noreferrer">
              Play video
            </a>
          </div>
        ) : (
          <div className="grid h-full grid-cols-1 items-center gap-4 md:grid-cols-2">
            <StillFrame src="/screenshots/ai-overview.png" label="AI Workplace Overview" hug />
            <StillFrame src="/screenshots/live-scan.png" label="Live Scan result" hug />
          </div>
        )}
      </div>
    </div>
  );
}

function StillFrame({ src, label, hug = false }: { src: string; label: string; hug?: boolean }) {
  return (
    <BrowserFrame src={src} alt={label} label={label} fit={hug ? "hug" : "fill"} className="w-full" />
  );
}

export function QuoteLayout({ scene }: { scene: Scene }) {
  return (
    <div className="flex h-full flex-col items-center justify-center text-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.png" alt="" className="mb-4 h-16 w-16 rounded-2xl shadow-sm" />
      <Headline scene={scene} />
      <p className="display max-w-4xl text-3xl font-medium text-[var(--ink)]">{scene.content.quote || scene.content.body}</p>
      <div className="mt-7 grid w-full grid-cols-2 gap-4 md:grid-cols-4">
        {(scene.content.cards || []).map((card) => (
          <div key={card.id} className="lift rounded-[24px] border border-[var(--line)] bg-white px-4 py-5 shadow-sm">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent-soft)] text-sm font-semibold text-[var(--accent)]">
              {card.title.split(" ").map((part) => part[0]).join("")}
            </div>
            <p className="text-lg font-semibold">{card.title}</p>
            <p className="mt-2 text-sm text-[var(--muted)]">{card.body}</p>
          </div>
        ))}
      </div>
      <PillarRow />
    </div>
  );
}

export function ResourcesLayout({ scene, meta }: { scene: Scene; meta: WorkshopMeta }) {
  return (
    <div className="grid h-full grid-cols-1 items-center gap-8 lg:grid-cols-[1.15fr_auto]">
      <div className="flex h-full flex-col justify-center">
        <Headline scene={scene} />
        <div className="space-y-3">
          {(scene.content.links || []).map((link) => (
            <CopyRow key={link.href} label={link.label} href={link.href} />
          ))}
          <CopyRow label="Live product" href={meta.productUrl} />
          {meta.liveUrl ? <CopyRow label="This deck" href={meta.liveUrl} /> : null}
        </div>
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-[var(--sand)] px-4 py-5">
            <p className="text-sm font-semibold text-[var(--accent)]">Product</p>
            <p className="mt-1 text-[var(--muted)]">Open the live console on Render.</p>
          </div>
          <div className="rounded-2xl bg-[var(--accent-soft)] px-4 py-5">
            <p className="text-sm font-semibold text-[var(--accent)]">Deck</p>
            <p className="mt-1 text-[var(--muted)]">This briefing stays on its own site.</p>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-5">
        <QrMark value={meta.productUrl} label="Live product" large />
        <QrMark value={meta.liveUrl || meta.productUrl} label="Deck" large />
      </div>
    </div>
  );
}

function IconList({ items }: { items: string[] }) {
  return (
    <ul className="stagger space-y-3">
      {items.map((item) => {
        const Icon = iconForLabel(item);
        return (
          <li key={item} className="lift flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-white px-4 py-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
              <Icon className="h-5 w-5" />
            </span>
            <span className="text-lg">{item}</span>
          </li>
        );
      })}
    </ul>
  );
}

function CopyRow({ label, href }: { label: string; href: string }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-[var(--line)] bg-white px-4 py-3 shadow-sm">
      <div>
        <p className="text-sm text-[var(--muted)]">{label}</p>
        <p className="text-lg">{href}</p>
      </div>
      <button
        type="button"
        className="rounded-full bg-[var(--accent)] px-4 py-2 text-sm text-white"
        onClick={() => navigator.clipboard.writeText(href)}
      >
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
