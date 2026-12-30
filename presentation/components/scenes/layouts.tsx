"use client";

import { useState } from "react";
import { QrMark } from "@/components/visuals/QrMark";
import {
  ArchitectureMap,
  BriefingPath,
  ExplainCard,
  LeakFlow,
  ModuleArt,
  OfferCards,
  PillarRow,
  ProofBoard,
  StepVisual,
  TitleArt,
  WalkthroughBoard,
} from "@/components/visuals/diagrams";
import { iconForLabel } from "@/components/visuals/icons";
import type { Scene, WorkshopMeta } from "@/lib/content/schemas";

const CHECK_DETAIL: Record<string, string> = {
  "10 to 100 person startups": "Engineering-led teams, not a full SOC.",
  "India first, then wider": "First market is Indian startups.",
  "Fast setup, one extension": "One Chrome extension. No second product.",
  "Admin sees people and tools": "Console view of staff and AI use.",
  "Employees keep working": "People stay in ChatGPT, Claude, Gemini, Search.",
  "Trial before paid seats": "A new org starts on a 14-day trial.",
  "Phishing and malicious URLs": "Live Scan checks links.",
  "Email and message lures": "Email Scanner reads .eml uploads.",
  "Prompt injection patterns": "Prompt checks look for injection.",
  "Image authenticity signals": "Image checks are in this release.",
  "Workplace secrets in AI prompts": "Guard DLP on supported AI sites.",
  "Video files are refused": "Video analysis is not included.",
  "Admin runs team and policy": "Team, invites, and org settings.",
  "Manager reviews alerts": "Managers can acknowledge AI alerts.",
  "Employee sees own events": "Own activity, not the whole org.",
  "Lists show a short preview": "Full prompt is an admin and manager view.",
  "Default retention is 90 days": "Default org retention window.",
  "Alert mail omits the prompt": "Mail does not dump prompt text.",
  "No video analysis": "Image checks only.",
  "Geo maps are simulated": "Not live location intel.",
  "Chrome Web Store not live": "Install is unpacked for now.",
  "Invites are copied, not emailed": "Admin copies the accept link.",
  "No SSO or SIEM yet": "Login and org data stay in this product.",
  "Observe does not block by default": "New orgs record first.",
  "Trial: 500 events, 100 scans": "Daily trial quota.",
  "Starter: 2,000 events, 500 scans": "Daily Starter quota.",
  "Growth is per seat later": "Later plan, not this briefing offer.",
  "Billing page shows plan and usage": "Admin can read the current plan.",
};

const EXPLAIN_DETAIL: Record<string, string> = {
  "Risk score": "A number the operator can say out loud.",
  "Threat level": "Safe, low, medium, high, or critical.",
  Indicators: "Named reasons behind the result.",
  "Plain explanation": "A short brief, not model internals.",
  "Recommended actions": "The next step after the verdict.",
  "Same shape in console and extension": "One contract on both surfaces.",
};

const COMPARE_DETAIL: Record<string, string> = {
  "Safe or unsafe": "A binary verdict with no working context.",
  "Little context": "The team cannot see why the check failed.",
  "Hard to brief a manager": "A yes or no is not enough for the next action.",
  "Risk score and level": "A number and a named level.",
  "Named indicators": "The reasons behind the result.",
  "Recommended actions": "The next step after the verdict.",
  "Who sent the prompt": "The console can show the person.",
  "DLP for secrets and PII": "Guard watches supported AI sites.",
  "Warn or block if policy says so": "Policy decides the local gate.",
  "URL, email, and prompt checks": "Live Scan covers these inputs.",
  "Image authenticity signals": "Image checks are in this release.",
  "Same explanation contract": "Score, reasons, and next action.",
  "Default for new orgs": "New organizations start in observe.",
  "Prompt is recorded": "The company can review the event.",
  "AI site still sends": "Observe does not stop the send.",
  "Warn lets the person cancel": "The person can stop before send.",
  "Block stops the send": "Block is a later policy choice.",
  "Event is still stored": "The review record remains.",
};

const LEAK_DETAIL: Record<string, string> = {
  "ChatGPT, Claude, Gemini": "People already work in these public tools.",
  "Google Search as well": "The same paste habit shows up in search.",
  "The company often cannot see it": "There is no review and no record.",
};

function Headline({ scene, hideKicker = false }: { scene: Scene; hideKicker?: boolean }) {
  return (
    <div className="mb-3 shrink-0">
      {!hideKicker && scene.content.kicker ? (
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">{scene.content.kicker}</p>
      ) : null}
      <h1 className="text-[clamp(1.55rem,2.8vw,2.7rem)] font-semibold leading-[1.08]">{scene.content.headline}</h1>
      {scene.content.body ? <p className="mt-2 max-w-3xl text-base text-[var(--muted)] lg:text-lg">{scene.content.body}</p> : null}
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
    <div className="grid h-full min-h-0 gap-5 lg:grid-cols-[1.08fr_0.92fr]">
      <div className="flex h-full min-h-0 flex-col justify-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">Product briefing</p>
        <h1 className="mt-2 text-[clamp(1.9rem,3.6vw,3.4rem)] font-semibold leading-[0.98]">{scene.content.headline}</h1>
        <p className="mt-2 max-w-xl text-base text-[var(--muted)] lg:text-lg">{scene.content.body}</p>
        <PillarRow />
        <BriefingPath />
      </div>
      <div className="flex h-full min-h-0 flex-col overflow-hidden rounded-[24px] bg-[var(--sand)] p-3">
        <div className="min-h-0 flex-1">
          <TitleArt />
        </div>
        <div className="flex shrink-0 justify-end pt-1">
          <QrMark value={qrValue} label={meta.liveUrl ? "Scan for this deck" : "Scan for the live product"} />
        </div>
      </div>
    </div>
  );
}

export function ConceptLayout({ scene }: { scene: Scene }) {
  if (scene.id === "02-the-leak") {
    return (
      <div className="grid h-full min-h-0 gap-5 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="flex h-full min-h-0 flex-col">
          <Headline scene={scene} />
          <IconList items={scene.content.bullets || []} details={LEAK_DETAIL} fill />
        </div>
        <LeakFlow />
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
    <div className="grid h-full min-h-0 gap-5 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="flex min-h-0 flex-col">
        <Headline scene={scene} />
        <IconList items={scene.content.bullets || []} fill />
      </div>
      <div className="flex h-full min-h-0 flex-col rounded-[24px] bg-[var(--sand)] p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">{scene.content.caption || "In this room"}</p>
        <div className="stagger mt-4 flex min-h-0 flex-1 flex-col gap-3">
          {(scene.content.bullets || []).map((item, index) => (
            <div key={item} className="flex min-h-0 flex-1 items-center gap-3 rounded-2xl border border-[var(--line)] bg-white px-4 py-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--ink)] text-xs font-semibold text-white">0{index + 1}</span>
              <p className="font-semibold">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const COMPARE_TAKEAWAY: Record<string, [string, string][]> = {
  "03-the-gap": [
    ["Verdict only", "Typical tools stop at safe or unsafe."],
    ["Missing reason", "The team still cannot brief a manager."],
    ["Need next action", "CyberSentinel keeps the reason and the next step."],
  ],
  "05-two-jobs": [
    ["Guard", "Watch AI use and who sent the prompt."],
    ["Explainer", "Check links, mail, prompts, and images."],
    ["One contract", "Both jobs return the same explanation shape."],
  ],
  "11-policy": [
    ["Observe first", "New orgs record before they lock AI."],
    ["Warn later", "The person can cancel a risky send."],
    ["Block when chosen", "Block stops the send and still stores the event."],
  ],
};

export function CompareLayout({ scene }: { scene: Scene }) {
  const takeaway = COMPARE_TAKEAWAY[scene.id] || [];
  return (
    <div className="flex h-full min-h-0 flex-col">
      <Headline scene={scene} />
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 md:grid-cols-2">
        <CompareCard title={scene.content.leftTitle || "Before"} items={scene.content.leftItems || []} />
        <CompareCard title={scene.content.rightTitle || "After"} items={scene.content.rightItems || []} accent />
      </div>
      {takeaway.length ? (
        <div className="mt-3 grid shrink-0 grid-cols-3 gap-2">
          {takeaway.map(([title, body], index) => (
            <div key={title} className="flex flex-col justify-center rounded-2xl border border-[var(--line)] bg-[var(--sand)] px-3 py-2">
              <p className="text-xs font-semibold text-[var(--muted)]">0{index + 1}</p>
              <p className="font-semibold">{title}</p>
              <p className="hidden text-sm text-[var(--muted)] lg:block">{body}</p>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function CompareCard({ title, items, accent = false }: { title: string; items: string[]; accent?: boolean }) {
  return (
    <div className={`flex h-full min-h-0 flex-col rounded-[24px] p-4 lg:p-5 ${accent ? "bg-[var(--ink)] text-white" : "border border-[var(--line)] bg-[var(--sand)]"}`}>
      <h2 className="text-2xl font-semibold">{title}</h2>
      <ul className="stagger mt-3 flex min-h-0 flex-1 flex-col justify-center gap-2">
        {items.map((item, index) => {
          const Icon = iconForLabel(item);
          return (
            <li key={item} className={`flex items-center gap-3 rounded-2xl px-4 py-3 ${accent ? "bg-white/10" : "bg-white"}`}>
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${accent ? "bg-white text-[var(--ink)]" : "bg-[var(--ink)] text-white"}`}>
                0{index + 1}
              </span>
              <Icon className={`h-5 w-5 shrink-0 ${accent ? "text-white/70" : "text-[var(--muted)]"}`} />
              <span>
                <span className="block text-base font-semibold lg:text-lg">{item}</span>
                <span className={`mt-0.5 block text-sm ${accent ? "text-white/70" : "text-[var(--muted)]"}`}>{COMPARE_DETAIL[item]}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function PipelineLayout({ scene }: { scene: Scene }) {
  const steps = scene.content.steps || [];
  const [active, setActive] = useState(0);
  if (scene.id === "09-architecture") {
    return (
      <div className="grid h-full min-h-0 grid-rows-[auto_1fr] gap-3 lg:grid-cols-[0.9fr_1.1fr] lg:grid-rows-1 lg:gap-5">
        <div className="flex min-h-0 flex-col">
          <Headline scene={scene} />
          <div className="stagger grid grid-cols-2 gap-2 lg:flex lg:min-h-0 lg:flex-1 lg:flex-col lg:justify-between">
            {steps.map((step, index) => (
              <button
                key={step.title}
                type="button"
                onClick={() => setActive(index)}
                className={`lift flex items-center gap-3 rounded-2xl border px-3 py-2 text-left lg:px-4 lg:py-3 ${active === index ? "border-[var(--ink)] bg-[var(--sand)]" : "border-[var(--line)] bg-white"}`}
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--ink)] text-xs font-semibold text-white">0{index + 1}</span>
                <div>
                  <p className="font-semibold">{step.title}</p>
                  <p className="hidden text-sm text-[var(--muted)] lg:block">{step.body}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
        <ArchitectureMap active={active} onSelect={setActive} />
      </div>
    );
  }
  const current = steps[active] || steps[0];
  return (
    <div className="flex h-full min-h-0 flex-col">
      <Headline scene={scene} />
      <div className="mb-3 flex items-stretch gap-2">
        {steps.map((step, index) => (
          <button
            key={step.title}
            type="button"
            onClick={() => setActive(index)}
            className={`lift flex min-w-0 flex-1 items-center gap-2 rounded-2xl border px-3 py-2.5 text-left ${index === active ? "border-[var(--ink)] bg-[var(--ink)] text-white" : "border-[var(--line)] bg-white"}`}
          >
            <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${index === active ? "bg-white text-[var(--ink)]" : "bg-[var(--ink)] text-white"}`}>
              0{index + 1}
            </span>
            <span className="truncate font-semibold">{step.title}</span>
          </button>
        ))}
      </div>
      <div className="flex min-h-0 flex-1 flex-col rounded-[24px] border border-[var(--line)] bg-white p-4 lg:p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">Selected step {active + 1} of {steps.length}</p>
        <h2 className="mt-1 text-2xl font-semibold lg:text-3xl">{current?.title}</h2>
        <p className="mt-1 text-base text-[var(--muted)] lg:text-lg">{current?.body}</p>
        <StepVisual title={current?.title || ""} />
      </div>
    </div>
  );
}

export function ChecklistLayout({ scene }: { scene: Scene }) {
  const [active, setActive] = useState(0);
  if (scene.id === "13-explainability") {
    const items = scene.content.bullets || [];
    return (
      <div className="grid h-full min-h-0 gap-4 lg:grid-cols-[1fr_0.9fr]">
        <div className="flex min-h-0 flex-col">
          <Headline scene={scene} />
          <div className="stagger grid min-h-0 flex-1 grid-cols-1 gap-2 md:grid-cols-2">
            {items.map((item, index) => {
              const Icon = iconForLabel(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setActive(index)}
                  className={`lift flex h-full flex-col justify-center rounded-2xl border px-4 py-3 text-left ${active === index ? "border-[var(--ink)] bg-[var(--ink)] text-white" : "border-[var(--line)] bg-[var(--sand)]"}`}
                >
                  <span className="flex items-center gap-2">
                    <span className={`flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-semibold ${active === index ? "bg-white text-[var(--ink)]" : "bg-[var(--ink)] text-white"}`}>0{index + 1}</span>
                    <Icon className={`h-4 w-4 ${active === index ? "text-white/70" : "text-[var(--muted)]"}`} />
                    <span className="font-semibold">{item}</span>
                  </span>
                  <span className={`mt-2 text-sm ${active === index ? "text-white/70" : "text-[var(--muted)]"}`}>{EXPLAIN_DETAIL[item]}</span>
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
  const selected = items[active] || items[0];
  return (
    <div className="flex h-full min-h-0 flex-col">
      <Headline scene={scene} />
      <div className="stagger grid min-h-0 flex-1 grid-cols-2 gap-3 lg:grid-cols-3">
        {items.map((item, index) => {
          const warn = isCaution(item);
          const Icon = iconForLabel(item);
          return (
            <button
              key={item}
              type="button"
              onClick={() => setActive(index)}
              className={`lift flex h-full flex-col justify-center rounded-[22px] border px-4 py-3 text-left ${index === active ? "border-[var(--ink)] bg-[var(--ink)] text-white" : warn ? "border-[#ead7cc] bg-[var(--warn-soft)]" : "border-[var(--line)] bg-[var(--sand)]"}`}
            >
              <div className="flex items-center justify-between">
                <span className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold ${index === active ? "bg-white text-[var(--ink)]" : "bg-[var(--ink)] text-white"}`}>0{index + 1}</span>
                <Icon className={`h-5 w-5 ${index === active ? "text-white/70" : "text-[var(--muted)]"}`} />
              </div>
              <p className="mt-3 text-base font-semibold leading-tight lg:text-lg">{item}</p>
              <p className={`mt-1 text-sm ${index === active ? "text-white/70" : "text-[var(--muted)]"}`}>{CHECK_DETAIL[item]}</p>
            </button>
          );
        })}
      </div>
      <p className="mt-2 shrink-0 text-sm text-[var(--muted)]">Selected: {selected}</p>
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
  const kind = scene.id === "08-extension-map" ? "extension" : "console";
  return (
    <div className="flex h-full min-h-0 flex-col">
      <Headline scene={scene} />
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="grid min-h-0 grid-cols-2 gap-2 md:grid-cols-3">
          {cards.map((card, index) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onSelect(card.id)}
              className={`lift flex h-full flex-col justify-center rounded-2xl border px-3 py-2 text-left ${selected?.id === card.id ? "border-[var(--ink)] bg-[var(--sand)]" : "border-[var(--line)] bg-white"}`}
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--ink)] text-[10px] font-semibold text-white">{String(index + 1).padStart(2, "0")}</span>
              <p className="mt-2 font-semibold">{card.title}</p>
              <p className="mt-1 hidden text-sm text-[var(--muted)] lg:block">{card.body}</p>
            </button>
          ))}
        </div>
        <div className="flex h-full min-h-0 flex-col rounded-[24px] border border-[var(--line)] bg-white p-4">
          <h2 className="text-2xl font-semibold">{selected?.title}</h2>
          <p className="mt-1 text-[var(--muted)]">{selected?.body}</p>
          {selected?.detail ? <p className="mt-1 text-sm font-semibold">{selected.detail}</p> : null}
          <ModuleArt title={selected?.title || "Module"} kind={kind} />
        </div>
      </div>
    </div>
  );
}

export function ScreenshotLayout({ scene }: { scene: Scene }) {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <Headline scene={scene} />
      <div className="mb-3 grid gap-2 sm:grid-cols-3">
        {(scene.content.bullets || []).map((item, index) => (
          <div key={item} className="flex items-center gap-2 rounded-2xl border border-[var(--line)] bg-[var(--sand)] px-3 py-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--ink)] text-[10px] font-semibold text-white">0{index + 1}</span>
            <span className="text-sm font-medium">{item}</span>
          </div>
        ))}
      </div>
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
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.png" alt="" className="mb-3 h-12 w-12 rounded-xl" />
        <Headline scene={scene} />
        <p className="max-w-3xl text-xl font-medium lg:text-2xl">{scene.content.quote || scene.content.body}</p>
      </div>
      <div className="grid shrink-0 grid-cols-2 gap-3 md:grid-cols-4">
        {(scene.content.cards || []).map((card) => (
          <div key={card.id} className="rounded-[22px] border border-[var(--line)] bg-[var(--sand)] px-3 py-4 text-center">
            <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--ink)] text-sm font-semibold text-white">
              {card.title.split(" ").map((part) => part[0]).join("")}
            </div>
            <p className="font-semibold">{card.title}</p>
            <p className="mt-1 text-sm text-[var(--muted)]">{card.body}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 hidden shrink-0 lg:block">
        <PillarRow />
      </div>
    </div>
  );
}

export function ResourcesLayout({ scene, meta }: { scene: Scene; meta: WorkshopMeta }) {
  return (
    <div className="grid h-full min-h-0 grid-cols-1 gap-5 lg:grid-cols-[1.15fr_auto]">
      <div className="flex min-h-0 flex-col">
        <Headline scene={scene} />
        <div className="space-y-3">
          <CopyRow label="Live product" href={meta.productUrl} />
          {meta.liveUrl ? <CopyRow label="This deck" href={meta.liveUrl} /> : null}
        </div>
        <div className="mt-4 grid min-h-0 flex-1 grid-cols-2 gap-3">
          <div className="flex flex-col justify-center rounded-2xl border border-[var(--line)] bg-[var(--sand)] px-4 py-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">01 Product</p>
            <p className="mt-2 text-lg font-semibold">Open the live console.</p>
            <p className="mt-1 text-sm text-[var(--muted)]">The product stays on its own Render site.</p>
          </div>
          <div className="flex flex-col justify-center rounded-2xl border border-[var(--line)] bg-[var(--sand)] px-4 py-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">02 Deck</p>
            <p className="mt-2 text-lg font-semibold">Share this briefing.</p>
            <p className="mt-1 text-sm text-[var(--muted)]">This deck is a separate public page.</p>
          </div>
          <div className="flex flex-col justify-center rounded-2xl border border-[var(--line)] bg-white px-4 py-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">03 Scan</p>
            <p className="mt-2 text-lg font-semibold">Use either QR code.</p>
            <p className="mt-1 text-sm text-[var(--muted)]">Scan from a phone during the close.</p>
          </div>
          <div className="flex flex-col justify-center rounded-2xl border border-[var(--line)] bg-white px-4 py-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">04 Copy</p>
            <p className="mt-2 text-lg font-semibold">Copy the links if needed.</p>
            <p className="mt-1 text-sm text-[var(--muted)]">Both URLs stay on this slide.</p>
          </div>
        </div>
      </div>
      <div className="flex h-full flex-col justify-center gap-4">
        <QrMark value={meta.productUrl} label="Live product" large />
        <QrMark value={meta.liveUrl || meta.productUrl} label="Deck" large />
      </div>
    </div>
  );
}

function IconList({ items, details, fill = false }: { items: string[]; details?: Record<string, string>; fill?: boolean }) {
  return (
    <ul className={`stagger flex min-h-0 flex-col gap-2 ${fill ? "flex-1" : ""}`}>
      {items.map((item, index) => {
        const Icon = iconForLabel(item);
        return (
          <li key={item} className={`flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-white px-4 py-3 ${fill ? "min-h-0 flex-1" : ""}`}>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--ink)] text-xs font-semibold text-white">0{index + 1}</span>
            <Icon className="h-4 w-4 text-[var(--muted)]" />
            <span>
              <span className="block text-base font-semibold lg:text-lg">{item}</span>
              {details?.[item] ? <span className="block text-sm text-[var(--muted)]">{details[item]}</span> : null}
            </span>
          </li>
        );
      })}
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
