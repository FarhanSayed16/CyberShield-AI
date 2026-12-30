"use client";

import { iconForLabel, IconExplain, IconEye, IconLock, IconPrompt, IconScore, IconShield, IconUsers } from "./icons";

export function TitleStory() {
  const steps = [
    { n: "01", title: "Employee uses AI", body: "ChatGPT, Claude, Gemini, Search", icon: IconPrompt },
    { n: "02", title: "Prompt is recorded", body: "The extension captures the send", icon: IconEye },
    { n: "03", title: "Team gets the reason", body: "Score, indicators, next action", icon: IconExplain },
  ];
  return (
    <div className="flex h-full min-h-0 flex-col justify-center gap-3 rounded-[24px] bg-[var(--sand)] p-4 lg:p-5">
      <WorkScene />
      <div className="grid grid-cols-1 gap-2">
        {steps.map((step) => {
          const Icon = step.icon;
          return (
            <div key={step.n} className="flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-white px-3 py-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--ink)] text-[11px] font-semibold text-white">{step.n}</span>
              <Icon className="h-5 w-5 shrink-0" />
              <div>
                <p className="font-semibold leading-tight">{step.title}</p>
                <p className="text-sm text-[var(--muted)]">{step.body}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function LeakFlow() {
  const nodes = [
    { n: "01", title: "Employee pastes", body: "Keys, notes, or internal text", icon: IconUsers },
    { n: "02", title: "Public AI receives it", body: "ChatGPT, Claude, Gemini, Search", icon: IconPrompt },
    { n: "03", title: "No company record", body: "Nothing to review later", icon: IconLock },
  ];
  return (
    <div className="flex h-full min-h-0 flex-col justify-center rounded-[24px] bg-[var(--sand)] p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">Where the data goes</p>
      <div className="mt-4 grid min-h-0 flex-1 grid-cols-1 gap-3 md:grid-cols-3">
        {nodes.map((node) => {
          const Icon = node.icon;
          return (
            <div key={node.n} className="flex flex-col justify-center rounded-[20px] border border-[var(--line)] bg-white p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--ink)] text-xs font-semibold text-white">{node.n}</span>
                <Icon className="h-6 w-6" />
              </div>
              <p className="mt-4 text-lg font-semibold">{node.title}</p>
              <p className="mt-1 text-sm text-[var(--muted)]">{node.body}</p>
            </div>
          );
        })}
      </div>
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
  const nodes = [
    { title: "Chrome extension", body: "Capture", group: 0, icon: IconPrompt },
    { title: "Admin console", body: "Review", group: 0, icon: IconEye },
    { title: "FastAPI on Render", body: "One API", group: 1, icon: IconShield },
    { title: "MongoDB Atlas", body: "Org history", group: 2, icon: IconLock },
    { title: "Gemini", body: "Explanation", group: 3, icon: IconExplain },
  ];
  return (
    <div className="flex h-full min-h-0 flex-col justify-center gap-3 rounded-[24px] border border-[var(--line)] bg-[var(--sand)] p-4">
      <div className="grid grid-cols-2 gap-3">
        {nodes.slice(0, 2).map((node) => (
          <Node key={node.title} title={node.title} body={node.body} icon={node.icon} active={active === node.group} onClick={() => onSelect?.(node.group)} />
        ))}
      </div>
      <p className="text-center text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">HTTPS</p>
      <Node title={nodes[2].title} body={nodes[2].body} icon={nodes[2].icon} wide active={active === 1} onClick={() => onSelect?.(1)} />
      <div className="grid grid-cols-2 gap-3">
        <Node title={nodes[3].title} body={nodes[3].body} icon={nodes[3].icon} active={active === 2} onClick={() => onSelect?.(2)} />
        <Node title={nodes[4].title} body={nodes[4].body} icon={nodes[4].icon} active={active === 3} onClick={() => onSelect?.(3)} />
      </div>
    </div>
  );
}

export function ExplainCard({ active = 0 }: { active?: number }) {
  const rows = ["Risk score", "Threat level", "Indicators", "Recommended actions"];
  return (
    <div className="flex h-full flex-col justify-center rounded-[24px] bg-[var(--ink)] p-5 text-white">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">Same result on every scan</p>
      <div className="mt-4 space-y-3">
        {rows.map((label, index) => (
          <div key={label} className={`rounded-2xl px-4 py-4 text-lg font-semibold ${active === index ? "bg-white text-[var(--ink)]" : "bg-white/10"}`}>
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}

export function FlowBoard({
  steps,
  active,
  onSelect,
}: {
  steps: { title: string; body: string }[];
  active: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className={`grid min-h-0 flex-1 gap-3 ${steps.length === 5 ? "grid-cols-1 sm:grid-cols-5" : steps.length === 4 ? "grid-cols-2 lg:grid-cols-4" : "grid-cols-1 md:grid-cols-3"}`}>
      {steps.map((step, index) => (
        <button
          key={step.title}
          type="button"
          onClick={() => onSelect(index)}
          className={`lift flex min-h-0 flex-col justify-center rounded-[22px] border px-4 py-5 text-left ${index === active ? "border-[var(--ink)] bg-[var(--ink)] text-white" : "border-[var(--line)] bg-[var(--sand)]"}`}
        >
          <span className={`flex h-10 w-10 items-center justify-center rounded-full text-xs font-semibold ${index === active ? "bg-white text-[var(--ink)]" : "bg-[var(--ink)] text-white"}`}>
            0{index + 1}
          </span>
          <p className="mt-4 text-xl font-semibold">{step.title}</p>
          <p className={`mt-2 text-sm ${index === active ? "text-white/75" : "text-[var(--muted)]"}`}>{step.body}</p>
        </button>
      ))}
    </div>
  );
}

export function OfferCards() {
  return (
    <div className="grid h-full min-h-0 grid-cols-1 gap-4 lg:grid-cols-[0.85fr_1.15fr]">
      <SeatChart />
      <div className="grid min-h-0 grid-cols-1 gap-4 md:grid-cols-2">
        <div className="flex h-full flex-col justify-center rounded-[24px] border border-[var(--line)] bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">Trial</p>
          <p className="mt-2 text-4xl font-semibold">14 days</p>
          <p className="mt-2 text-lg">Up to 5 people</p>
          <p className="mt-4 text-sm text-[var(--muted)]">Observe by default</p>
        </div>
        <div className="flex h-full flex-col justify-center rounded-[24px] bg-[var(--ink)] p-5 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">Starter</p>
          <p className="mt-2 text-4xl font-semibold">Rs 4,999</p>
          <p className="mt-1 text-white/75">or $149 / month</p>
          <p className="mt-2 text-lg">Up to 10 people</p>
        </div>
      </div>
    </div>
  );
}

function SeatChart() {
  const rows = [
    { label: "Trial seats", value: 5, max: 10 },
    { label: "Starter seats", value: 10, max: 10 },
  ];
  return (
    <div className="flex h-full flex-col justify-center rounded-[24px] bg-[var(--sand)] p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">Published seat caps</p>
      <div className="mt-6 space-y-6">
        {rows.map((row) => (
          <div key={row.label}>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span>{row.label}</span>
              <span className="font-semibold">{row.value}</span>
            </div>
            <div className="h-8 overflow-hidden rounded-full bg-white">
              <div className="h-full rounded-full bg-[var(--ink)]" style={{ width: `${(row.value / row.max) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm text-[var(--muted)]">Published plan limits.</p>
    </div>
  );
}

export function PolicyModes() {
  const modes = [
    { title: "Observe", body: "Default for new orgs. Record the prompt. The AI site still sends.", dark: false },
    { title: "Warn", body: "The person can cancel before send. The event is stored.", dark: false },
    { title: "Block", body: "The send is stopped. The event is still stored.", dark: true },
  ];
  return (
    <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 md:grid-cols-3">
      {modes.map((mode, index) => (
        <div key={mode.title} className={`flex flex-col justify-center rounded-[24px] p-6 ${mode.dark ? "bg-[var(--ink)] text-white" : "border border-[var(--line)] bg-[var(--sand)]"}`}>
          <span className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold ${mode.dark ? "bg-white text-[var(--ink)]" : "bg-[var(--ink)] text-white"}`}>0{index + 1}</span>
          <p className="mt-5 text-3xl font-semibold">{mode.title}</p>
          <p className={`mt-3 text-base ${mode.dark ? "text-white/75" : "text-[var(--muted)]"}`}>{mode.body}</p>
        </div>
      ))}
    </div>
  );
}

export function RetentionBoard() {
  const roles = [
    { title: "Admin", body: "Team and policy" },
    { title: "Manager", body: "Reviews alerts" },
    { title: "Employee", body: "Sees own events" },
  ];
  return (
    <div className="grid h-full min-h-0 grid-cols-1 gap-4 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {roles.map((role, index) => (
          <div key={role.title} className="flex flex-col justify-center rounded-[22px] border border-[var(--line)] bg-[var(--sand)] p-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--ink)] text-xs font-semibold text-white">0{index + 1}</span>
            <p className="mt-4 text-2xl font-semibold">{role.title}</p>
            <p className="mt-2 text-[var(--muted)]">{role.body}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-col justify-center rounded-[24px] bg-[var(--ink)] p-6 text-white">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">Default retention</p>
        <p className="mt-3 text-5xl font-semibold">90 days</p>
        <p className="mt-4 text-white/75">Full prompt text stays with admin and manager.</p>
      </div>
    </div>
  );
}

export function PillarRow() {
  const items = [
    { icon: IconEye, title: "See the prompt" },
    { icon: IconScore, title: "Score the risk" },
    { icon: IconExplain, title: "Explain the next step" },
  ];
  return (
    <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
      {items.map((item, index) => {
        const Icon = item.icon;
        return (
          <div key={item.title} className="rounded-2xl border border-[var(--line)] bg-[var(--sand)] px-4 py-4">
            <div className="mb-3 flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--ink)] text-[10px] font-semibold text-white">0{index + 1}</span>
              <Icon className="h-4 w-4" />
            </div>
            <p className="font-semibold">{item.title}</p>
          </div>
        );
      })}
    </div>
  );
}

export function ProofBoard({ kind }: { kind: string }) {
  const boards: Record<string, { title: string; points: string[]; scene: "console" | "scan" | "page" }> = {
    "15-ai-overview": { title: "Admin console", points: ["Who used AI", "Which platform", "What needs review"], scene: "console" },
    "16-live-scan": { title: "Live Scan", points: ["Risk score", "Named reason", "Next action"], scene: "scan" },
    "17-extension": { title: "On the page", points: ["Scan in the tab", "See the result", "Keep working"], scene: "page" },
  };
  const board = boards[kind] || boards["16-live-scan"];
  return (
    <div className="grid h-full min-h-0 gap-4 lg:grid-cols-[0.95fr_1.05fr]">
      <div className="flex min-h-0 items-center justify-center overflow-hidden rounded-[24px] bg-[var(--ink)] p-4">
        {board.scene === "console" ? <ConsoleScene /> : board.scene === "scan" ? <ScanScene /> : <PageScene />}
      </div>
      <div className="grid min-h-0 grid-cols-1 gap-3">
        {board.points.map((point, index) => (
          <div key={point} className="flex items-center gap-4 rounded-[20px] border border-[var(--line)] bg-[var(--sand)] px-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--ink)] text-sm font-semibold text-white">0{index + 1}</span>
            <p className="text-2xl font-semibold">{point}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function WalkthroughBoard() {
  const steps = [
    { n: "01", title: "Open the console", body: "Start in the signed-in admin view." },
    { n: "02", title: "Run a scan", body: "Show score, reason, and next action." },
    { n: "03", title: "Show the extension", body: "Keep the check on the page." },
  ];
  return (
    <div className="grid h-full min-h-0 grid-cols-1 gap-4 md:grid-cols-3">
      {steps.map((step) => (
        <div key={step.n} className="flex flex-col justify-center rounded-[24px] border border-[var(--line)] bg-[var(--sand)] p-6">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--ink)] text-sm font-semibold text-white">{step.n}</span>
          <p className="mt-5 text-2xl font-semibold">{step.title}</p>
          <p className="mt-2 text-[var(--muted)]">{step.body}</p>
        </div>
      ))}
    </div>
  );
}

export function PointGrid({ items }: { items: string[] }) {
  return (
    <div className={`grid min-h-0 flex-1 gap-3 ${items.length === 3 ? "grid-cols-1 md:grid-cols-3" : "grid-cols-2"}`}>
      {items.map((item, index) => {
        const Icon = iconForLabel(item);
        return (
          <div key={item} className="flex items-center gap-4 rounded-[22px] border border-[var(--line)] bg-[var(--sand)] px-5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--ink)] text-xs font-semibold text-white">0{index + 1}</span>
            <Icon className="h-6 w-6 shrink-0" />
            <p className="text-xl font-semibold">{item}</p>
          </div>
        );
      })}
    </div>
  );
}

function WorkScene() {
  return (
    <svg viewBox="0 0 420 150" className="h-[120px] w-full" role="img" aria-label="Employee, prompt, and team review">
      <rect x="8" y="18" width="120" height="114" rx="16" fill="#ffffff" stroke="#111111" strokeWidth="2" />
      <circle cx="68" cy="52" r="14" fill="#111111" />
      <path d="M42 96c6-18 16-26 26-26s20 8 26 26" fill="none" stroke="#111111" strokeWidth="3" />
      <path d="M132 76h28" stroke="#111111" strokeWidth="2" />
      <rect x="160" y="28" width="120" height="94" rx="16" fill="#111111" />
      <rect x="174" y="46" width="92" height="12" rx="6" fill="#ffffff" />
      <rect x="174" y="68" width="68" height="10" rx="5" fill="#d9d9d4" />
      <rect x="174" y="88" width="50" height="10" rx="5" fill="#d9d9d4" />
      <path d="M280 76h28" stroke="#111111" strokeWidth="2" />
      <rect x="308" y="18" width="104" height="114" rx="16" fill="#ffffff" stroke="#111111" strokeWidth="2" />
      <path d="M338 78.5 352 92l28-32" fill="none" stroke="#111111" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ConsoleScene() {
  return (
    <svg viewBox="0 0 360 240" className="h-full w-full" role="img" aria-label="Admin console jobs">
      <rect x="16" y="18" width="328" height="204" rx="20" fill="#1c1c1c" />
      <rect x="36" y="40" width="88" height="160" rx="12" fill="#2a2a2a" />
      <rect x="140" y="40" width="180" height="46" rx="12" fill="#ffffff" />
      <rect x="140" y="98" width="180" height="46" rx="12" fill="#d9d9d4" />
      <rect x="140" y="156" width="180" height="44" rx="12" fill="#ffffff" />
    </svg>
  );
}

function ScanScene() {
  return (
    <svg viewBox="0 0 360 240" className="h-full w-full" role="img" aria-label="Scan result with reason">
      <rect x="28" y="28" width="304" height="184" rx="22" fill="#1c1c1c" />
      <circle cx="92" cy="112" r="30" fill="none" stroke="#ffffff" strokeWidth="6" />
      <path d="M114 134l22 22" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
      <rect x="154" y="78" width="140" height="18" rx="9" fill="#ffffff" />
      <rect x="154" y="112" width="118" height="14" rx="7" fill="#d9d9d4" />
      <rect x="154" y="142" width="96" height="14" rx="7" fill="#d9d9d4" />
    </svg>
  );
}

function PageScene() {
  return (
    <svg viewBox="0 0 360 240" className="h-full w-full" role="img" aria-label="Check stays in the browser tab">
      <rect x="24" y="28" width="312" height="184" rx="18" fill="#1c1c1c" />
      <rect x="24" y="28" width="312" height="36" rx="18" fill="#2f2f2f" />
      <circle cx="48" cy="46" r="6" fill="#ffffff" />
      <circle cx="68" cy="46" r="6" fill="#d9d9d4" />
      <rect x="48" y="86" width="180" height="16" rx="8" fill="#ffffff" />
      <rect x="48" y="116" width="140" height="12" rx="6" fill="#d9d9d4" />
      <rect x="236" y="108" width="72" height="72" rx="16" fill="#ffffff" />
      <path d="M252 144.5 266 158l28-32" fill="none" stroke="#111111" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Node({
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
      className={`lift rounded-2xl border px-4 py-3 text-left ${wide ? "w-full" : ""} ${active ? "border-[var(--ink)] bg-white" : "border-[var(--line)] bg-white"}`}
    >
      <div className="flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--sand)]">
          <Icon className="h-4 w-4" />
        </span>
        <div>
          <p className="font-semibold">{title}</p>
          <p className="text-sm text-[var(--muted)]">{body}</p>
        </div>
      </div>
    </button>
  );
}
