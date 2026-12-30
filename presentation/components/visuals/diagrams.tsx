"use client";

import { useState } from "react";
import {
  iconForLabel,
  IconArrowRight,
  IconCheck,
  IconExplain,
  IconEye,
  IconLock,
  IconPrompt,
  IconShield,
  IconUsers,
} from "./icons";
import type { Scene } from "@/lib/content/schemas";

type Card = NonNullable<Scene["content"]["cards"]>[number];
type Step = NonNullable<Scene["content"]["steps"]>[number];

export function SlideBackdrop({ layout, sceneId }: { layout: Scene["layout"]; sceneId: string }) {
  if (layout === "title") {
    return (
      <svg viewBox="0 0 1280 720" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
        <path d="M560 0h720v720H470c32-118 82-154 78-262-4-106-96-148-84-264 10-96 68-132 96-194Z" fill="var(--blob)" />
        <rect x="64" y="616" width="16" height="16" transform="rotate(45 72 624)" fill="none" stroke="var(--ink)" strokeOpacity="0.14" strokeWidth="1.2" />
        <circle cx="520" cy="88" r="7" fill="none" stroke="var(--ink)" strokeOpacity="0.14" strokeWidth="1.2" />
      </svg>
    );
  }
  if (layout === "quote") {
    return (
      <svg viewBox="0 0 1280 720" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
        <path d="M0 390c180-52 340-10 520-58 210-56 420-16 760-96v484H0V390Z" fill="var(--blob)" />
        <rect x="1156" y="72" width="14" height="14" transform="rotate(45 1163 79)" fill="none" stroke="var(--ink)" strokeOpacity="0.14" strokeWidth="1.2" />
        <circle cx="110" cy="116" r="6" fill="none" stroke="var(--ink)" strokeOpacity="0.16" strokeWidth="1.2" />
      </svg>
    );
  }
  if (layout === "checklist" || layout === "concept" || sceneId === "19-limits") {
    return (
      <svg viewBox="0 0 1280 720" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
        <path d="M770 0h510v540c-96 42-222 18-322-38-112-62-158-158-152-278 4-92-12-160-36-224Z" fill="var(--blob)" />
        <path d="M0 570c118-34 218 8 308 150H0V570Z" fill="var(--blob)" />
        <rect x="1194" y="608" width="14" height="14" transform="rotate(45 1201 615)" fill="none" stroke="var(--ink)" strokeOpacity="0.14" strokeWidth="1.2" />
        <circle cx="1166" cy="602" r="5" fill="none" stroke="var(--ink)" strokeOpacity="0.14" strokeWidth="1.2" />
      </svg>
    );
  }
  if (layout === "compare" || layout === "feature-wall") {
    return (
      <svg viewBox="0 0 1280 720" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
        <path d="M0 440c164-92 310-32 456-102 152-72 288-204 824-122v504H0V440Z" fill="var(--blob)" />
        <circle cx="1202" cy="86" r="8" fill="none" stroke="var(--ink)" strokeOpacity="0.13" strokeWidth="1.2" />
        <rect x="52" y="622" width="12" height="12" transform="rotate(45 58 628)" fill="none" stroke="var(--ink)" strokeOpacity="0.13" strokeWidth="1.2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 1280 720" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
      <path d="M0 0h360c-30 98-18 190-98 258-82 70-168 62-262 126V0Z" fill="var(--blob)" />
      <path d="M1280 430v290H890c36-92 108-146 212-176 74-20 128-64 178-114Z" fill="var(--blob)" />
      <rect x="1186" y="76" width="13" height="13" transform="rotate(45 1192 82)" fill="none" stroke="var(--ink)" strokeOpacity="0.13" strokeWidth="1.2" />
    </svg>
  );
}

export function BulletList({ items, dark = false, compact = false }: { items: string[]; dark?: boolean; compact?: boolean }) {
  return (
    <ul className={compact ? "space-y-0.5" : "space-y-1.5"}>
      {items.map((item) => (
        <li
          key={item}
          className={`flex items-start gap-2 ${compact ? "text-[11.5px] leading-[1.35]" : "text-[12.5px] leading-[1.4]"} ${
            dark ? "text-white/80" : "text-[var(--muted)]"
          }`}
        >
          <span
            className={`mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full ${
              dark ? "bg-white/60" : "bg-[var(--accent)]"
            }`}
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function TitleStory({ steps }: { steps: Step[] }) {
  const icons = [IconPrompt, IconEye, IconExplain];
  return (
    <div className="my-auto flex w-full flex-col gap-3">
      <div className="flex items-center justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/illustrations/hero-monitor.jpg"
          alt="Minimal desktop monitor with browser security and checklist motifs"
          className="max-h-[min(250px,34dvh)] w-auto object-contain mix-blend-multiply"
        />
      </div>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {steps.map((step, index) => {
          const Icon = icons[index % icons.length];
          return (
            <div key={step.title} className="flex flex-col gap-1 rounded-xl border border-[var(--line)] bg-white px-3 py-2">
              <div className="flex items-center gap-2">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--ink)] text-[9.5px] font-bold tabular-nums text-white">
                  0{index + 1}
                </span>
                <Icon className="h-3.5 w-3.5 shrink-0 text-[var(--muted)]" />
              </div>
              <p className="text-[12px] font-bold leading-tight text-[var(--ink)]">{step.title}</p>
              <p className="text-[10.5px] leading-snug text-[var(--muted)]">{step.body}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function LeakFlow({ cards, caption }: { cards: Card[]; caption?: string }) {
  const icons = [IconUsers, IconPrompt, IconLock];
  return (
    <div className="my-auto flex w-full flex-col gap-2">
      <div className="flex items-center justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/illustrations/leak-concept.jpg"
          alt="Laptop sending document, key, and code icons into an unmonitored cloud chat bubble"
          className="max-h-[min(155px,24dvh)] w-auto object-contain mix-blend-multiply"
        />
      </div>
      <div className="grid grid-cols-1 items-stretch gap-2 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
        {cards.map((card, index) => {
          const Icon = icons[index % icons.length];
          const isLast = index === cards.length - 1;
          return (
            <div key={card.id} className="contents">
              <div
                className={`flex flex-col rounded-xl border px-3.5 py-2.5 ${
                  isLast ? "border-[var(--ink)] bg-[var(--ink)] text-white" : "border-[var(--line)] bg-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full text-[9px] font-bold tabular-nums ${
                      isLast ? "bg-white text-[var(--ink)]" : "border border-[var(--ink)] text-[var(--ink)]"
                    }`}
                  >
                    0{index + 1}
                  </span>
                  <Icon className={`h-3.5 w-3.5 ${isLast ? "text-white/80" : "text-[var(--muted)]"}`} />
                </div>
                <p className="mt-1.5 text-[13.5px] font-bold leading-snug">{card.title}</p>
                {card.points?.length ? (
                  <div className={`mt-1.5 border-t pt-1.5 ${isLast ? "border-white/15" : "border-[var(--line)]"}`}>
                    <BulletList items={card.points} dark={isLast} compact />
                  </div>
                ) : (
                  <p className={`mt-1 text-[11.5px] leading-snug ${isLast ? "text-white/75" : "text-[var(--muted)]"}`}>{card.body}</p>
                )}
              </div>
              {index < cards.length - 1 ? (
                <div className="hidden items-center justify-center md:flex">
                  <IconArrowRight className="h-4 w-4 text-[var(--muted)]" />
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
      {caption ? (
        <p className="flex items-center gap-2 text-[11.5px] font-medium text-[var(--muted)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--warn)]" />
          {caption}
        </p>
      ) : null}
    </div>
  );
}

export function ArchitectureMap({
  active = 0,
  onSelect,
}: {
  active?: number;
  onSelect?: (index: number) => void;
}) {
  return (
    <div className="my-auto flex w-full flex-col gap-2 rounded-xl border border-[var(--line)] bg-white p-4">
      <div className="flex items-center justify-between border-b border-[var(--line)] pb-2">
        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--muted)]">System topology</span>
        <span className="flex items-center gap-1.5 text-[10px] font-semibold text-[var(--accent)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
          gemini_only live
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5 pt-1">
        <ArchNode title="Chrome extension" body="MV3 capture & Action Center" icon={IconPrompt} active={active === 0} onClick={() => onSelect?.(0)} />
        <ArchNode title="Admin console" body="React review & policy" icon={IconEye} active={active === 0} onClick={() => onSelect?.(0)} />
      </div>

      <div className="flex items-center justify-center gap-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
        <span className="h-4 w-px bg-[var(--line)]" />
        HTTPS
        <span className="h-4 w-px bg-[var(--line)]" />
      </div>

      <ArchNode title="FastAPI on Render" body="Auth · ingest · DLP · scan · alerts" icon={IconShield} wide active={active === 1} onClick={() => onSelect?.(1)} />

      <div className="flex items-center justify-around py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
        <span className="flex items-center gap-1.5">
          <span className="h-3.5 w-px bg-[var(--line)]" /> Store
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-3.5 w-px bg-[var(--line)]" /> Explain
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <ArchNode title="MongoDB Atlas" body="Org history & 90d retention" icon={IconLock} active={active === 2} onClick={() => onSelect?.(2)} />
        <ArchNode title="Gemini" body="Structured JSON explanation" icon={IconExplain} active={active === 3} onClick={() => onSelect?.(3)} />
      </div>
    </div>
  );
}

function ArchNode({
  title,
  body,
  icon: Icon,
  wide = false,
  active = false,
  onClick,
}: {
  title: string;
  body: string;
  icon: typeof IconShield;
  wide?: boolean;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`lift cursor-pointer rounded-lg border px-3 py-2.5 text-left ${wide ? "w-full" : ""} ${
        active ? "border-[var(--ink)] bg-[var(--surface)]" : "border-[var(--line)] bg-white"
      }`}
    >
      <div className="flex items-center gap-2.5">
        <span
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border ${
            active ? "border-[var(--ink)] bg-[var(--ink)] text-white" : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink)]"
          }`}
        >
          <Icon className="h-3.5 w-3.5" />
        </span>
        <div className="min-w-0">
          <p className="text-[12.5px] font-bold leading-tight text-[var(--ink)]">{title}</p>
          <p className="truncate text-[11px] text-[var(--muted)]">{body}</p>
        </div>
      </div>
    </button>
  );
}

export function ExplainCard({ active = 0, cards }: { active?: number; cards: Card[] }) {
  const schemaRows = [
    { key: "risk_score", value: "number (0–100)", hint: "Normalized severity score" },
    { key: "threat_level", value: '"low" | "medium" | "high" | "critical"', hint: "Consistent tier label" },
    { key: "indicators", value: "string[]", hint: "Named signals detected" },
    { key: "explanation", value: "string", hint: "Plain-language rationale" },
    { key: "recommended_actions", value: "string[]", hint: "Next steps for the team" },
  ];
  const rows = schemaRows.slice(0, Math.max(cards.length, 5));

  return (
    <div className="my-auto w-full rounded-xl bg-[var(--ink)] p-3.5 text-white md:p-4">
      <div className="flex items-center justify-between border-b border-white/15 pb-2">
        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/60">Shared response contract</span>
        <span className="text-[10px] font-mono text-white/50">schema only</span>
      </div>
      <div className="mt-2.5 space-y-1 font-mono text-[11px]">
        <p className="text-white/40">{"{"}</p>
        {rows.map((row, index) => {
          const isSelected = active === index;
          return (
            <div
              key={row.key}
              className={`rounded-md px-2.5 py-1.5 transition-colors ${
                isSelected ? "bg-white text-[var(--ink)]" : "bg-white/5 text-white/80"
              }`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-semibold">
                  &quot;{row.key}&quot;: <span className={isSelected ? "text-[var(--accent)]" : "text-white/60"}>{row.value}</span>
                </span>
              </div>
              <p className={`mt-0.5 font-sans text-[11px] ${isSelected ? "text-[var(--muted)]" : "text-white/45"}`}>{row.hint}</p>
            </div>
          );
        })}
        <p className="text-white/40">{"}"}</p>
      </div>
    </div>
  );
}

export function FlowBoard({
  steps,
  cards,
  active,
  onSelect,
  caption,
}: {
  steps: Step[];
  cards?: Card[];
  active: number;
  onSelect: (index: number) => void;
  caption?: string;
}) {
  const items: { key: string; title: string; body: string; points?: string[] }[] = cards?.length
    ? cards.map((card) => ({ key: card.id, title: card.title, body: card.body, points: card.points }))
    : steps.map((step) => ({ key: step.title, title: step.title, body: step.body }));

  const cols =
    items.length === 5
      ? "md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr_auto_1fr]"
      : items.length === 4
        ? "md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]"
        : "md:grid-cols-[1fr_auto_1fr_auto_1fr]";

  const current = items[Math.min(active, Math.max(0, items.length - 1))];

  return (
    <div className="my-auto flex w-full flex-col gap-3.5">
      <div className={`grid grid-cols-1 items-stretch gap-2 ${cols}`}>
        {items.map((item, index) => {
          const isActive = index === active;
          return (
            <div key={item.key} className="contents">
              <button
                type="button"
                onClick={() => onSelect(index)}
                className={`lift flex cursor-pointer flex-col rounded-xl border p-3.5 text-left ${
                  isActive ? "border-[var(--ink)] bg-[var(--ink)] text-white" : "border-[var(--line)] bg-white text-[var(--ink)]"
                }`}
              >
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold tabular-nums ${
                    isActive ? "bg-white text-[var(--ink)]" : "border border-[var(--ink)] text-[var(--ink)]"
                  }`}
                >
                  0{index + 1}
                </span>
                <p className="mt-2.5 text-[14px] font-bold leading-snug">{item.title}</p>
                <p className={`mt-1 text-[11.5px] leading-snug ${isActive ? "text-white/75" : "text-[var(--muted)]"}`}>{item.body}</p>
                {item.points?.length ? (
                  <div className={`mt-2.5 border-t pt-2 ${isActive ? "border-white/15" : "border-[var(--line)]"}`}>
                    <BulletList items={item.points} dark={isActive} compact />
                  </div>
                ) : null}
              </button>
              {index < items.length - 1 ? (
                <div className="hidden items-center justify-center md:flex">
                  <IconArrowRight className="h-3.5 w-3.5 text-[var(--muted)]" />
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2 text-[12px]">
        <span className="font-medium text-[var(--ink)]">
          <span className="mr-1.5 font-bold tabular-nums text-[var(--accent)]">0{active + 1}</span>
          {current?.title}: <span className="text-[var(--muted)]">{current?.body}</span>
        </span>
        {caption ? <span className="text-[11px] text-[var(--muted)]">{caption}</span> : null}
      </div>
    </div>
  );
}

export function OfferCards({ cards, caption }: { cards: Card[]; caption?: string }) {
  return (
    <div className="my-auto grid w-full grid-cols-1 items-center gap-4 lg:grid-cols-[0.8fr_1.2fr]">
      <SeatChart caption={caption} />
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {cards.map((card, index) => {
          const dark = index === 1;
          return (
            <div
              key={card.id}
              className={`flex flex-col rounded-xl border p-4 ${
                dark ? "border-[var(--ink)] bg-[var(--ink)] text-white" : "border-[var(--line)] bg-white text-[var(--ink)]"
              }`}
            >
              <div className="flex items-center justify-between">
                <p className={`text-[10px] font-bold uppercase tracking-[0.16em] ${dark ? "text-white/60" : "text-[var(--muted)]"}`}>
                  {card.title}
                </p>
                {card.detail ? (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      dark ? "bg-white/15 text-white" : "bg-[var(--surface)] text-[var(--ink)]"
                    }`}
                  >
                    {card.detail}
                  </span>
                ) : null}
              </div>
              <p className="mt-2.5 text-[24px] font-bold leading-tight tracking-[-0.025em]">{card.body}</p>
              {card.points?.length ? (
                <div className={`mt-3 border-t pt-3 ${dark ? "border-white/15" : "border-[var(--line)]"}`}>
                  <BulletList items={card.points} dark={dark} compact />
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SeatChart({ caption }: { caption?: string }) {
  const rows = [
    { label: "Trial", value: 5, max: 10, note: "5 seats" },
    { label: "Starter", value: 10, max: 10, note: "10 seats" },
  ];
  return (
    <div className="rounded-xl border border-[var(--line)] bg-white p-4">
      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--muted)]">Published seat caps</p>
      <div className="mt-4 space-y-4">
        {rows.map((row) => (
          <div key={row.label}>
            <div className="mb-1.5 flex items-center justify-between text-[12px]">
              <span className="font-semibold text-[var(--ink)]">{row.label}</span>
              <span className="tabular-nums text-[var(--muted)]">{row.note}</span>
            </div>
            <div className="relative h-5 overflow-hidden rounded-md bg-[var(--surface)]">
              <div
                className="h-full rounded-md bg-[var(--ink)]"
                style={{ width: `${(row.value / row.max) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex justify-between border-t border-[var(--line)] pt-2 text-[10px] tabular-nums text-[var(--muted)]">
        <span>0</span>
        <span>5</span>
        <span>10 seats</span>
      </div>
      {caption ? <p className="mt-2.5 text-[11px] text-[var(--muted)]">{caption}</p> : null}
    </div>
  );
}

export function PolicyModes({ cards }: { cards: Card[] }) {
  const icons = [IconEye, IconShield, IconLock];
  return (
    <div className="my-auto grid w-full grid-cols-1 gap-3 md:grid-cols-3">
      {cards.map((mode, index) => {
        const Icon = icons[index % icons.length];
        const dark = index === 2;
        const tinted = index === 1;
        return (
          <div
            key={mode.id}
            className={`flex flex-col rounded-xl border p-4 ${
              dark
                ? "border-[var(--ink)] bg-[var(--ink)] text-white"
                : tinted
                  ? "border-[#cfcfc9] bg-[var(--surface)] text-[var(--ink)]"
                  : "border-[var(--line)] bg-white text-[var(--ink)]"
            }`}
          >
            <div className="flex items-center justify-between">
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-bold tabular-nums ${
                  dark ? "bg-white text-[var(--ink)]" : "border border-[var(--ink)] text-[var(--ink)]"
                }`}
              >
                0{index + 1}
              </span>
              {mode.detail ? (
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                    dark ? "bg-white/15 text-white" : "bg-[var(--blob)] text-[var(--muted)]"
                  }`}
                >
                  {mode.detail}
                </span>
              ) : (
                <Icon className="h-4 w-4 text-[var(--muted)]" />
              )}
            </div>
            <p className="mt-3 text-[18px] font-bold tracking-[-0.02em]">{mode.title}</p>
            <p className={`mt-1 text-[12px] ${dark ? "text-white/75" : "text-[var(--muted)]"}`}>{mode.body}</p>
            {mode.points?.length ? (
              <div className={`mt-3 border-t pt-3 ${dark ? "border-white/15" : "border-[var(--line)]"}`}>
                <BulletList items={mode.points} dark={dark} compact />
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

export function RetentionBoard({ cards, bullets, caption }: { cards: Card[]; bullets: string[]; caption?: string }) {
  return (
    <div className="my-auto grid w-full grid-cols-1 items-center gap-4 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="space-y-2.5">
        {cards.map((role, index) => (
          <div key={role.id} className="flex items-start gap-3 rounded-xl border border-[var(--line)] bg-white px-4 py-3">
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--ink)] text-[10px] font-bold tabular-nums text-[var(--ink)]">
              0{index + 1}
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline gap-2">
                <p className="text-[14px] font-bold text-[var(--ink)]">{role.title}</p>
                <span className="text-[11.5px] text-[var(--muted)]">{role.body}</span>
              </div>
              {role.points?.length ? (
                <div className="mt-1.5">
                  <BulletList items={role.points} compact />
                </div>
              ) : null}
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl bg-[var(--ink)] p-5 text-white">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/60">Default retention</p>
        <p className="mt-2 text-[38px] font-bold leading-none tracking-[-0.03em]">{caption || "90 days"}</p>
        <div className="mt-4 border-t border-white/15 pt-3">
          <BulletList items={bullets} dark compact />
        </div>
      </div>
    </div>
  );
}

export function AudienceBoard({ cards }: { cards: Card[] }) {
  return (
    <div className="my-auto grid w-full grid-cols-1 items-center gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="space-y-3">
        {cards.map((item, index) => (
          <div key={item.id} className="flex items-start gap-3.5 border-b border-[var(--line)] pb-3 last:border-b-0 last:pb-0">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--ink)] bg-white text-[11px] font-bold tabular-nums text-[var(--ink)]">
              0{index + 1}
            </span>
            <div className="min-w-0">
              <p className="text-[15px] font-bold leading-snug text-[var(--ink)]">{item.title}</p>
              <p className="mt-0.5 text-[12.5px] leading-snug text-[var(--muted)]">{item.body}</p>
              {item.points?.length ? (
                <div className="mt-1.5">
                  <BulletList items={item.points} compact />
                </div>
              ) : null}
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/illustrations/team-audience.jpg"
          alt="Small startup engineering team collaborating with laptops under a shield motif"
          className="max-h-[min(310px,46dvh)] w-auto object-contain mix-blend-multiply"
        />
      </div>
    </div>
  );
}

export function ProofBoard({
  kind,
  cards,
  caption,
  image,
  imageAlt,
}: {
  kind: string;
  cards: Card[];
  caption?: string;
  image?: string;
  imageAlt?: string;
}) {
  const [view, setView] = useState<"history" | "analytics">("history");
  const isOverview = kind === "15-ai-overview";
  const isExtension = kind === "17-extension";

  if (isOverview) {
    const src = view === "history" ? "/screenshots/deck/scan-history.png" : "/screenshots/deck/console-analytics.png";
    const alt =
      view === "history"
        ? "CyberSentinel Threat History showing captured Extension and Dashboard scans"
        : "CyberSentinel Security Intelligence analytics dashboard capture";
    const label = view === "history" ? "Threat History · live /ai in demo" : "Security Analytics · live /ai in demo";

    return (
      <div className="my-auto flex w-full flex-col gap-3">
        <div className="rounded-xl border border-[var(--line)] bg-white p-2">
          <div className="mb-1.5 flex items-center justify-between gap-2 px-1">
            <span className="flex min-w-0 items-center gap-1.5">
              <span className="h-2 w-2 shrink-0 rounded-full border border-[var(--line)]" />
              <span className="h-2 w-2 shrink-0 rounded-full border border-[var(--line)]" />
              <span className="ml-1 truncate font-mono text-[10px] text-[var(--muted)]">{label}</span>
            </span>
            <div className="flex shrink-0 items-center gap-0.5 rounded-full border border-[var(--line)] bg-[var(--surface)] p-0.5">
              {(["history", "analytics"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setView(tab)}
                  className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[10px] font-semibold capitalize transition-colors ${
                    view === tab ? "bg-[var(--ink)] text-white" : "text-[var(--muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-center overflow-hidden rounded-lg border border-[var(--line)] bg-[#0b1120] p-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={alt} className="max-h-[min(305px,40dvh)] w-full rounded-md object-contain" />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {cards.map((card, index) => (
            <div key={card.id} className="flex items-start gap-2.5 rounded-lg border border-[var(--line)] bg-white px-3 py-2">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--ink)] text-[9.5px] font-bold tabular-nums text-white">
                0{index + 1}
              </span>
              <div className="min-w-0">
                <p className="text-[12.5px] font-bold leading-tight text-[var(--ink)]">{card.title}</p>
                <p className="mt-0.5 text-[11px] leading-snug text-[var(--muted)]">{card.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (isExtension) {
    return (
      <div className="my-auto grid w-full grid-cols-1 items-center gap-5 lg:grid-cols-[1.32fr_0.68fr]">
        <div className="rounded-xl border border-[var(--line)] bg-white p-2.5">
          <div className="mb-2 flex items-center justify-between gap-2 px-1">
            <span className="flex min-w-0 items-center gap-1.5">
              <span className="h-2 w-2 shrink-0 rounded-full border border-[var(--line)]" />
              <span className="h-2 w-2 shrink-0 rounded-full border border-[var(--line)]" />
              <span className="ml-1 truncate rounded-full border border-[var(--line)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--muted)]">
                chatgpt.com / claude.ai / gemini.google.com
              </span>
            </span>
            <span className="flex shrink-0 items-center gap-1 text-[10px] font-semibold text-[var(--accent)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              Extension overlay
            </span>
          </div>
          <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--surface)] sm:grid-cols-[1fr_270px]">
            <div className="hidden flex-col justify-between p-5 sm:flex">
              <div className="space-y-2.5">
                <div className="h-3 w-3/4 rounded-full bg-[#e2e2dd]" />
                <div className="h-2.5 w-5/6 rounded-full bg-[#e9e9e5]" />
                <div className="h-2.5 w-2/3 rounded-full bg-[#e9e9e5]" />
                <div className="pt-3" />
                <div className="h-2.5 w-4/5 rounded-full bg-[#e9e9e5]" />
                <div className="h-2.5 w-1/2 rounded-full bg-[#e9e9e5]" />
              </div>
              <div className="rounded-lg border border-dashed border-[#cfcfc9] bg-white px-3.5 py-3">
                <p className="text-[10.5px] font-medium text-[var(--muted)]">Employee AI prompt composer</p>
                <div className="mt-2 flex items-center justify-between">
                  <div className="h-2 w-1/2 rounded-full bg-[#e2e2dd]" />
                  <span className="rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[9px] font-semibold text-[var(--accent)]">
                    Monitored
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center bg-[#0b1120] p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image || ""}
                alt={imageAlt || "CyberSentinel Chrome extension Action Center"}
                className="max-h-[min(268px,43dvh)] w-auto rounded-md object-contain"
              />
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {cards.map((card, index) => (
            <div key={card.id} className="flex items-start gap-3 border-b border-[var(--line)] pb-3 last:border-b-0 last:pb-0">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--ink)] text-[10px] font-bold tabular-nums text-white">
                0{index + 1}
              </span>
              <div>
                <p className="text-[14px] font-bold text-[var(--ink)]">{card.title}</p>
                <p className="mt-0.5 text-[12.5px] leading-snug text-[var(--muted)]">{card.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="my-auto grid w-full grid-cols-1 items-center gap-5 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="rounded-xl border border-[var(--line)] bg-white p-2.5">
        <div className="mb-2 flex items-center justify-between gap-2 px-1">
          <span className="flex min-w-0 items-center gap-1.5">
            <span className="h-2 w-2 shrink-0 rounded-full border border-[var(--line)]" />
            <span className="h-2 w-2 shrink-0 rounded-full border border-[var(--line)]" />
            <span className="ml-1 truncate font-mono text-[10px] text-[var(--muted)]">{caption || "Live capture"}</span>
          </span>
          <span className="flex shrink-0 items-center gap-1 text-[10px] font-semibold text-[var(--accent)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            Capture
          </span>
        </div>
        <div className="flex items-center justify-center overflow-hidden rounded-lg border border-[var(--line)] bg-[#0b1120] p-1">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image || ""}
            alt={imageAlt || "CyberSentinel product capture"}
            className="max-h-[min(310px,46dvh)] w-full rounded-md object-contain"
          />
        </div>
      </div>

      <div className="space-y-3">
        {cards.map((card, index) => (
          <div key={card.id} className="flex items-start gap-3 border-b border-[var(--line)] pb-3 last:border-b-0 last:pb-0">
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--ink)] text-[10px] font-bold tabular-nums text-white">
              0{index + 1}
            </span>
            <div>
              <p className="text-[14px] font-bold text-[var(--ink)]">{card.title}</p>
              <p className="mt-0.5 text-[12.5px] leading-snug text-[var(--muted)]">{card.body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function WalkthroughBoard({ cards }: { cards: Card[] }) {
  return (
    <div className="my-auto grid w-full grid-cols-1 items-stretch gap-2.5 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
      {cards.map((step, index) => (
        <div key={step.id} className="contents">
          <div className="flex flex-col rounded-xl border border-[var(--line)] bg-white p-4">
            <div className="flex items-center justify-between">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--ink)] text-[10px] font-bold tabular-nums text-white">
                0{index + 1}
              </span>
              {step.detail ? (
                <span className="rounded-md bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--muted)]">{step.detail}</span>
              ) : null}
            </div>
            <p className="mt-3 text-[15px] font-bold text-[var(--ink)]">{step.title}</p>
            <p className="mt-1 text-[12px] text-[var(--muted)]">{step.body}</p>
            {step.points?.length ? (
              <div className="mt-3 border-t border-[var(--line)] pt-2.5">
                <BulletList items={step.points} compact />
              </div>
            ) : null}
          </div>
          {index < cards.length - 1 ? (
            <div className="hidden items-center justify-center md:flex">
              <IconArrowRight className="h-4 w-4 text-[var(--muted)]" />
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}

export function IndexGrid({ cards, bullets, caption }: { cards?: Card[]; bullets?: string[]; caption?: string }) {
  const hasCards = Boolean(cards && cards.length > 0);
  const items = hasCards
    ? cards!
    : (bullets || []).map((text, index) => ({ id: String(index), title: text, body: "", points: undefined as string[] | undefined, detail: undefined as string | undefined }));

  const cols = items.length === 3 ? "grid-cols-1 md:grid-cols-3" : "grid-cols-1 md:grid-cols-2";

  return (
    <div className="my-auto flex w-full flex-col gap-3">
      <div className={`grid gap-x-7 gap-y-2.5 ${cols}`}>
        {items.map((item, index) => {
          const Icon = iconForLabel(`${item.title} ${item.body}`);
          return (
            <div key={item.id} className="flex items-start gap-3 border-b border-[var(--line)] pb-2.5">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--ink)] bg-white text-[11px] font-bold tabular-nums text-[var(--ink)]">
                0{index + 1}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <Icon className="h-4 w-4 shrink-0 text-[var(--muted)]" />
                  <p className="text-[15px] font-bold leading-snug text-[var(--ink)]">{item.title}</p>
                </div>
                {item.body ? <p className="mt-0.5 text-[12.5px] leading-snug text-[var(--muted)]">{item.body}</p> : null}
                {item.points?.length ? (
                  <div className="mt-1.5">
                    <BulletList items={item.points} compact />
                  </div>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
      {caption ? (
        <p className="flex items-center gap-2 text-[11.5px] font-medium text-[var(--muted)]">
          <IconCheck className="h-3.5 w-3.5 text-[var(--accent)]" />
          {caption}
        </p>
      ) : null}
    </div>
  );
}
