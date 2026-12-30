"use client";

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
    <ul className={compact ? "space-y-1.5" : "space-y-2"}>
      {items.map((item) => (
        <li
          key={item}
          className={`flex items-start gap-2 ${compact ? "text-[12px] leading-[1.4]" : "text-[12.5px] leading-[1.45]"} ${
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
    <div className="my-auto flex w-full flex-col gap-3.5">
      <WorkScene />
      <div className="space-y-2">
        {steps.map((step, index) => {
          const Icon = icons[index % icons.length];
          return (
            <div key={step.title} className="flex items-center gap-3 rounded-xl border border-[var(--line)] bg-white px-3.5 py-2.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--ink)] text-[10px] font-bold tabular-nums text-white">
                0{index + 1}
              </span>
              <Icon className="h-4 w-4 shrink-0 text-[var(--ink)]" />
              <div className="min-w-0">
                <p className="text-[13px] font-bold leading-tight text-[var(--ink)]">{step.title}</p>
                <p className="text-[11.5px] text-[var(--muted)]">{step.body}</p>
              </div>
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
    <div className="my-auto flex w-full flex-col gap-4">
      <div className="grid grid-cols-1 items-stretch gap-2.5 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
        {cards.map((card, index) => {
          const Icon = icons[index % icons.length];
          const isLast = index === cards.length - 1;
          return (
            <div key={card.id} className="contents">
              <div
                className={`flex flex-col rounded-xl border p-4 ${
                  isLast ? "border-[var(--ink)] bg-[var(--ink)] text-white" : "border-[var(--line)] bg-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-bold tabular-nums ${
                      isLast ? "bg-white text-[var(--ink)]" : "border border-[var(--ink)] text-[var(--ink)]"
                    }`}
                  >
                    0{index + 1}
                  </span>
                  <Icon className={`h-4 w-4 ${isLast ? "text-white/80" : "text-[var(--muted)]"}`} />
                </div>
                <p className="mt-3 text-[15px] font-bold leading-snug">{card.title}</p>
                <p className={`mt-1 text-[12px] leading-snug ${isLast ? "text-white/75" : "text-[var(--muted)]"}`}>{card.body}</p>
                {card.points?.length ? (
                  <div className={`mt-3 border-t pt-2.5 ${isLast ? "border-white/15" : "border-[var(--line)]"}`}>
                    <BulletList items={card.points} dark={isLast} compact />
                  </div>
                ) : null}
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
        <p className="flex items-center gap-2 text-[12px] font-medium text-[var(--muted)]">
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
    <div className="my-auto w-full rounded-xl bg-[var(--ink)] p-4 text-white">
      <div className="flex items-center justify-between border-b border-white/15 pb-2.5">
        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/60">Shared response contract</span>
        <span className="text-[10px] font-mono text-white/50">schema only</span>
      </div>
      <div className="mt-3 space-y-1.5 font-mono text-[11.5px]">
        <p className="text-white/40">{"{"}</p>
        {rows.map((row, index) => {
          const isSelected = active === index;
          return (
            <div
              key={row.key}
              className={`rounded-md px-2.5 py-2 transition-colors ${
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

export function ProofBoard({ kind, cards, caption }: { kind: string; cards: Card[]; caption?: string }) {
  const sceneType = kind === "15-ai-overview" ? "console" : kind === "17-extension" ? "page" : "scan";
  return (
    <div className="my-auto grid w-full grid-cols-1 items-center gap-5 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="rounded-xl border border-[var(--line)] bg-white p-3">
        <div className="mb-2 flex items-center justify-between px-1">
          <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
            <span className="h-2 w-2 rounded-full border border-[var(--line)]" />
            <span className="h-2 w-2 rounded-full border border-[var(--line)]" />
            <span className="ml-1">Schematic view</span>
          </span>
          {caption ? <span className="text-[10px] font-mono text-[var(--muted)]">{caption}</span> : null}
        </div>
        <div className="overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--surface)]">
          {sceneType === "console" ? <ConsoleScene /> : sceneType === "scan" ? <ScanScene /> : <PageScene />}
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

  const cols = items.length === 3 ? "grid-cols-1 md:grid-cols-1 max-w-2xl" : "grid-cols-1 md:grid-cols-2";

  return (
    <div className="my-auto flex w-full flex-col gap-4">
      <div className={`grid gap-x-8 gap-y-4 ${cols}`}>
        {items.map((item, index) => {
          const Icon = iconForLabel(`${item.title} ${item.body}`);
          return (
            <div key={item.id} className="flex items-start gap-3.5 border-b border-[var(--line)] pb-3.5">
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

function WorkScene() {
  return (
    <svg viewBox="0 0 460 156" className="w-full" role="img" aria-label="Employee, prompt, and team review">
      <rect x="8" y="24" width="122" height="108" rx="12" fill="#ffffff" stroke="#18181b" strokeWidth="1.5" />
      <circle cx="69" cy="60" r="14" fill="#f2f2ef" stroke="#18181b" strokeWidth="1.5" />
      <path d="M45 104c5-15 14-22 24-22s19 7 24 22" fill="none" stroke="#18181b" strokeWidth="1.5" strokeLinecap="round" />
      <text x="69" y="122" textAnchor="middle" fontSize="9.5" fill="#5a5a60" fontFamily="sans-serif">Employee</text>

      <path d="M130 78h34" stroke="#18181b" strokeWidth="1.3" strokeDasharray="3 3" />
      <path d="M159 73l6 5-6 5" fill="none" stroke="#18181b" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />

      <rect x="168" y="34" width="124" height="88" rx="12" fill="#18181b" />
      <circle cx="186" cy="52" r="3" fill="#0f766e" />
      <rect x="196" y="49" width="76" height="6" rx="3" fill="#ffffff" />
      <rect x="184" y="69" width="90" height="6" rx="3" fill="#71717a" />
      <rect x="184" y="83" width="66" height="6" rx="3" fill="#71717a" />
      <text x="230" y="109" textAnchor="middle" fontSize="9.5" fill="#d4d4d8" fontFamily="sans-serif">Prompt send</text>

      <path d="M292 78h34" stroke="#18181b" strokeWidth="1.3" strokeDasharray="3 3" />
      <path d="M321 73l6 5-6 5" fill="none" stroke="#18181b" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />

      <rect x="330" y="24" width="122" height="108" rx="12" fill="#ffffff" stroke="#18181b" strokeWidth="1.5" />
      <circle cx="391" cy="68" r="20" fill="#eef5f4" stroke="#0f766e" strokeWidth="1.5" />
      <path d="M382 68.5l6.5 6.5 12-13" fill="none" stroke="#0f766e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="391" y="114" textAnchor="middle" fontSize="9.5" fill="#5a5a60" fontFamily="sans-serif">Reviewed reason</text>
    </svg>
  );
}

function ConsoleScene() {
  return (
    <svg viewBox="0 0 420 248" className="block w-full" role="img" aria-label="AI Overview console schematic">
      <rect x="12" y="12" width="396" height="224" rx="10" fill="#ffffff" stroke="#e0e0db" strokeWidth="1.2" />
      <rect x="12" y="12" width="94" height="224" rx="10" fill="#f7f7f5" stroke="#e0e0db" strokeWidth="1" />
      <rect x="26" y="30" width="52" height="8" rx="4" fill="#18181b" />
      <rect x="26" y="54" width="66" height="18" rx="4" fill="#18181b" />
      <rect x="26" y="80" width="58" height="12" rx="4" fill="#e0e0db" />
      <rect x="26" y="102" width="52" height="12" rx="4" fill="#e0e0db" />
      <rect x="26" y="124" width="60" height="12" rx="4" fill="#e0e0db" />

      <text x="124" y="37" fontSize="10" fontWeight="700" fill="#18181b" fontFamily="sans-serif">AI Workplace Overview</text>
      <rect x="124" y="50" width="84" height="44" rx="6" fill="#f7f7f5" stroke="#e0e0db" />
      <rect x="218" y="50" width="84" height="44" rx="6" fill="#f7f7f5" stroke="#e0e0db" />
      <rect x="312" y="50" width="80" height="44" rx="6" fill="#f7f7f5" stroke="#e0e0db" />
      <text x="134" y="67" fontSize="8" fill="#5a5a60" fontFamily="sans-serif">Prompts</text>
      <rect x="134" y="74" width="32" height="8" rx="4" fill="#d4d4d8" />
      <text x="228" y="67" fontSize="8" fill="#5a5a60" fontFamily="sans-serif">Platforms</text>
      <rect x="228" y="74" width="42" height="8" rx="4" fill="#d4d4d8" />
      <text x="322" y="67" fontSize="8" fill="#5a5a60" fontFamily="sans-serif">Flagged</text>
      <rect x="322" y="74" width="28" height="8" rx="4" fill="#0f766e" fillOpacity="0.5" />

      <rect x="124" y="108" width="268" height="58" rx="6" fill="#ffffff" stroke="#e0e0db" />
      <text x="134" y="124" fontSize="8" fontWeight="600" fill="#5a5a60" fontFamily="sans-serif">Platform split (ChatGPT · Claude · Gemini · Search)</text>
      <rect x="134" y="135" width="76" height="8" rx="4" fill="#18181b" />
      <rect x="216" y="135" width="48" height="8" rx="4" fill="#a1a1aa" />
      <rect x="270" y="135" width="34" height="8" rx="4" fill="#0f766e" />
      <rect x="310" y="135" width="24" height="8" rx="4" fill="#d4d4d8" />
      <rect x="134" y="150" width="180" height="6" rx="3" fill="#f2f2ef" />

      <rect x="124" y="176" width="268" height="46" rx="6" fill="#ffffff" stroke="#e0e0db" />
      <text x="134" y="192" fontSize="8" fontWeight="600" fill="#5a5a60" fontFamily="sans-serif">Recent prompts queue</text>
      <rect x="134" y="200" width="210" height="5" rx="2.5" fill="#e0e0db" />
      <rect x="134" y="210" width="160" height="5" rx="2.5" fill="#e0e0db" />
    </svg>
  );
}

function ScanScene() {
  return (
    <svg viewBox="0 0 420 248" className="block w-full" role="img" aria-label="Live Scan schematic">
      <rect x="12" y="12" width="396" height="224" rx="10" fill="#ffffff" stroke="#e0e0db" strokeWidth="1.2" />
      <text x="28" y="34" fontSize="10" fontWeight="700" fill="#18181b" fontFamily="sans-serif">Live Scan (/dashboard)</text>
      <rect x="28" y="44" width="364" height="30" rx="6" fill="#f7f7f5" stroke="#e0e0db" />
      <text x="40" y="63" fontSize="9" fill="#5a5a60" fontFamily="monospace">Paste URL, email, prompt, or image</text>
      <rect x="318" y="50" width="66" height="18" rx="5" fill="#18181b" />
      <text x="351" y="62" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#ffffff" fontFamily="sans-serif">Scan</text>

      <rect x="28" y="88" width="114" height="132" rx="8" fill="#f7f7f5" stroke="#e0e0db" />
      <circle cx="85" cy="136" r="28" fill="none" stroke="#e0e0db" strokeWidth="6" />
      <path d="M85 108 A28 28 0 0 1 113 136" fill="none" stroke="#18181b" strokeWidth="6" strokeLinecap="round" />
      <text x="85" y="139" textAnchor="middle" fontSize="9" fontWeight="700" fill="#18181b" fontFamily="monospace">0–100</text>
      <text x="85" y="182" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#5a5a60" fontFamily="sans-serif">Threat level</text>
      <rect x="53" y="191" width="64" height="15" rx="7.5" fill="#18181b" />
      <text x="85" y="201" textAnchor="middle" fontSize="7.5" fill="#ffffff" fontFamily="sans-serif">level badge</text>

      <rect x="154" y="88" width="238" height="60" rx="8" fill="#ffffff" stroke="#e0e0db" />
      <text x="166" y="106" fontSize="8.5" fontWeight="700" fill="#18181b" fontFamily="sans-serif">Indicators</text>
      <rect x="166" y="114" width="70" height="18" rx="9" fill="#f2f2ef" stroke="#e0e0db" />
      <rect x="242" y="114" width="84" height="18" rx="9" fill="#f2f2ef" stroke="#e0e0db" />
      <rect x="332" y="114" width="48" height="18" rx="9" fill="#eef5f4" stroke="#0f766e" strokeOpacity="0.4" />

      <rect x="154" y="158" width="238" height="62" rx="8" fill="#18181b" />
      <text x="166" y="176" fontSize="8.5" fontWeight="700" fill="#ffffff" fontFamily="sans-serif">Recommended actions</text>
      <circle cx="171" cy="191" r="2.5" fill="#0f766e" />
      <rect x="180" y="188" width="160" height="5" rx="2.5" fill="#a1a1aa" />
      <circle cx="171" cy="205" r="2.5" fill="#0f766e" />
      <rect x="180" y="202" width="128" height="5" rx="2.5" fill="#a1a1aa" />
    </svg>
  );
}

function PageScene() {
  return (
    <svg viewBox="0 0 420 248" className="block w-full" role="img" aria-label="Browser extension Action Center schematic">
      <rect x="12" y="12" width="396" height="224" rx="10" fill="#ffffff" stroke="#e0e0db" strokeWidth="1.2" />
      <rect x="12" y="12" width="396" height="28" rx="10" fill="#f7f7f5" stroke="#e0e0db" strokeWidth="1" />
      <circle cx="28" cy="26" r="3.5" fill="#d4d4d8" />
      <circle cx="40" cy="26" r="3.5" fill="#d4d4d8" />
      <rect x="60" y="19" width="210" height="14" rx="7" fill="#ffffff" stroke="#e0e0db" />
      <text x="72" y="29" fontSize="7.5" fill="#5a5a60" fontFamily="monospace">chatgpt.com / claude.ai / gemini</text>

      <rect x="28" y="62" width="194" height="10" rx="5" fill="#e0e0db" />
      <rect x="28" y="82" width="152" height="8" rx="4" fill="#f2f2ef" />
      <rect x="28" y="98" width="174" height="8" rx="4" fill="#f2f2ef" />
      <rect x="28" y="138" width="196" height="68" rx="8" fill="#f7f7f5" stroke="#e0e0db" strokeDasharray="3 3" />
      <text x="40" y="160" fontSize="8.5" fill="#5a5a60" fontFamily="sans-serif">Prompt composer monitored on send</text>
      <rect x="40" y="172" width="90" height="6" rx="3" fill="#d4d4d8" />

      <rect x="242" y="48" width="154" height="174" rx="10" fill="#18181b" />
      <text x="256" y="69" fontSize="8.5" fontWeight="700" fill="#ffffff" fontFamily="sans-serif">Action Center</text>
      <circle cx="380" cy="66" r="4" fill="#0f766e" />
      <rect x="256" y="82" width="126" height="24" rx="6" fill="#27272a" />
      <text x="266" y="97" fontSize="8" fill="#d4d4d8" fontFamily="sans-serif">Tier 3 · Gemini</text>
      <rect x="256" y="114" width="126" height="24" rx="6" fill="#27272a" />
      <text x="266" y="129" fontSize="8" fill="#d4d4d8" fontFamily="sans-serif">Scan current page</text>
      <rect x="256" y="146" width="126" height="24" rx="6" fill="#27272a" />
      <text x="266" y="161" fontSize="8" fill="#d4d4d8" fontFamily="sans-serif">Ask CyberSentinel</text>
      <rect x="256" y="182" width="126" height="26" rx="6" fill="#ffffff" />
      <text x="319" y="198" textAnchor="middle" fontSize="8" fontWeight="700" fill="#18181b" fontFamily="sans-serif">Observe · Warn · Block</text>
    </svg>
  );
}
