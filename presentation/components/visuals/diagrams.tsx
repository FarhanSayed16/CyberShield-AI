"use client";

import {
  IconExplain,
  IconEye,
  IconImage,
  IconLink,
  IconLock,
  IconMail,
  IconPrompt,
  IconScore,
  IconShield,
  IconUsers,
  IconWarn,
} from "./icons";

export function BrowserFrame({
  src,
  alt,
  label = "cybersentinel-d7z3.onrender.com",
  className = "",
  imgClassName,
  fit = "fill",
}: {
  src: string;
  alt: string;
  label?: string;
  className?: string;
  imgClassName?: string;
  fit?: "fill" | "hug";
}) {
  const imageClass =
    imgClassName ||
    (fit === "hug" ? "h-auto w-full object-contain object-top" : "min-h-0 w-full flex-1 object-contain object-top");
  return (
    <div className={`browser-frame flex min-h-0 flex-col overflow-hidden ${fit === "fill" ? "h-full" : "w-full"} ${className}`}>
      <div className="browser-bar shrink-0">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff6b6b]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#ffd166]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#3ddc97]" />
        <span className="ml-2 truncate rounded-full bg-white/10 px-3 py-1 text-xs text-white/70">{label}</span>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className={imageClass} />
    </div>
  );
}

export function TitleCollage() {
  return (
    <div className="relative h-full min-h-[280px]">
      <div className="float-slow absolute inset-x-0 top-0 right-10 bottom-8 xl:right-16 xl:bottom-10">
        <BrowserFrame
          src="/screenshots/live-scan.png"
          alt="Live Scan console"
          className="h-full"
          imgClassName="min-h-0 w-full flex-1 object-contain object-top"
        />
      </div>
      <div className="absolute bottom-0 right-0 w-[148px] xl:w-[188px]">
        <BrowserFrame
          src="/screenshots/extension-action-center.png"
          alt="Extension Action Center"
          label="Action Center"
          className="h-[210px] xl:h-[280px]"
          imgClassName="min-h-0 w-full flex-1 object-contain object-top"
        />
      </div>
      <div className="absolute bottom-4 left-0 rounded-2xl border border-[var(--line)] bg-white/95 px-3 py-2 shadow-sm">
        <p className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">Live proof</p>
        <p className="text-sm font-semibold">Console and extension</p>
      </div>
    </div>
  );
}

export function BriefingPath() {
  const acts = [
    { n: "01", title: "The leak", body: "Why prompts leave the company" },
    { n: "02", title: "The product", body: "Guard and Explainer together" },
    { n: "03", title: "How it works", body: "One API, one explanation" },
    { n: "04", title: "Proof", body: "Console, scan, and limits" },
    { n: "05", title: "Open it", body: "Scan the live product" },
  ];
  return (
    <div className="mt-5 flex min-h-0 flex-1 flex-col justify-end">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">This briefing</p>
      <div className="grid grid-cols-5 gap-2">
        {acts.map((act, index) => (
          <div key={act.n} className="relative">
            {index < acts.length - 1 ? <span className="flow-line-x absolute left-[70%] top-5 hidden h-px w-[60%] xl:block" /> : null}
            <div className="lift relative rounded-2xl border border-[var(--line)] bg-white px-2 py-3 shadow-sm xl:px-3">
              <span className="mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent)] text-xs font-semibold text-white">{act.n}</span>
              <p className="text-sm font-semibold leading-tight">{act.title}</p>
              <p className="mt-1 hidden text-xs text-[var(--muted)] sm:block">{act.body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function LeakFlow() {
  const nodes = [
    { title: "Employee pastes", body: "Keys, notes, or internal text", icon: IconUsers },
    { title: "Public AI receives it", body: "ChatGPT, Claude, Gemini, Search", icon: IconPrompt },
    { title: "Company stays blind", body: "No review and no record", icon: IconEye },
  ];
  const leaks = [
    { title: "API keys", icon: IconLock },
    { title: "Customer notes", icon: IconUsers },
    { title: "Internal text", icon: IconPrompt },
  ];
  return (
    <div className="flex h-full flex-col rounded-[28px] bg-[var(--sand)] p-4 lg:p-5">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">Where the data goes</p>
      <div className="mt-3 hidden rounded-[22px] border border-[var(--line)] bg-white p-3 shadow-sm lg:block">
        <div className="mb-2 flex items-center gap-2 text-xs text-[var(--muted)]">
          <span className="h-2 w-2 rounded-full bg-[#ff6b6b]" />
          <span className="h-2 w-2 rounded-full bg-[#ffd166]" />
          <span className="h-2 w-2 rounded-full bg-[#3ddc97]" />
          <span>Public AI tab</span>
        </div>
        <div className="rounded-xl bg-[var(--sand)] px-3 py-3 text-sm text-[var(--ink)]">
          Paste happens here. The company often never sees the prompt.
        </div>
      </div>
      <div className="stagger mt-3 flex min-h-0 flex-1 flex-col justify-center gap-1">
        {nodes.map((node, index) => {
          const Icon = node.icon;
          return (
            <div key={node.title}>
              <div className="lift flex items-center gap-4 rounded-[22px] border border-[var(--line)] bg-white px-4 py-3 shadow-sm">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)] lg:h-14 lg:w-14">
                  <Icon className="h-6 w-6 lg:h-7 lg:w-7" />
                </span>
                <div>
                  <p className="text-lg font-semibold lg:text-xl">{node.title}</p>
                  <p className="text-sm text-[var(--muted)]">{node.body}</p>
                </div>
                <span className="ml-auto text-sm font-semibold text-[var(--accent)]">0{index + 1}</span>
              </div>
              {index < nodes.length - 1 ? <div className="flow-line mx-auto my-1.5 h-5 w-px" /> : null}
            </div>
          );
        })}
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {leaks.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="rounded-2xl bg-white px-2 py-3 text-center shadow-sm">
              <Icon className="mx-auto mb-1 h-4 w-4 text-[var(--accent)]" />
              <p className="text-xs font-medium text-[var(--ink)] lg:text-sm">{item.title}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function CompareVisual({ sceneId, accent = false }: { sceneId: string; accent?: boolean }) {
  const sets: Record<string, { left: { label: string; icon: typeof IconShield }[]; right: { label: string; icon: typeof IconShield }[] }> = {
    "03-the-gap": {
      left: [
        { label: "Yes / no", icon: IconWarn },
        { label: "Little context", icon: IconEye },
        { label: "Hard to brief", icon: IconUsers },
      ],
      right: [
        { label: "Score + level", icon: IconScore },
        { label: "Named reasons", icon: IconExplain },
        { label: "Next action", icon: IconShield },
      ],
    },
    "05-two-jobs": {
      left: [
        { label: "Who sent it", icon: IconUsers },
        { label: "DLP check", icon: IconLock },
        { label: "Policy gate", icon: IconShield },
      ],
      right: [
        { label: "URL / mail", icon: IconLink },
        { label: "Prompt / image", icon: IconImage },
        { label: "Same contract", icon: IconExplain },
      ],
    },
    "11-policy": {
      left: [
        { label: "Record", icon: IconEye },
        { label: "Site still sends", icon: IconPrompt },
        { label: "Default start", icon: IconShield },
      ],
      right: [
        { label: "Warn, then cancel", icon: IconWarn },
        { label: "Block the send", icon: IconLock },
        { label: "Event still stored", icon: IconScore },
      ],
    },
  };
  const items = accent ? sets[sceneId]?.right : sets[sceneId]?.left;
  if (!items) return null;
  return (
    <div className={`mt-auto grid grid-cols-3 gap-2 pt-4`}>
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <div key={item.label} className={`rounded-2xl px-2 py-3 text-center ${accent ? "bg-white/10" : "bg-[var(--accent-soft)]"}`}>
            <span className={`mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl ${accent ? "bg-white/15" : "bg-white text-[var(--accent)]"}`}>
              <Icon className="h-5 w-5" />
            </span>
            <p className={`text-xs font-semibold leading-tight ${accent ? "text-white" : "text-[var(--ink)]"}`}>{item.label}</p>
          </div>
        );
      })}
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
    { title: "Chrome extension", body: "Capture and first checks", group: 0, icon: IconPrompt },
    { title: "Admin console", body: "Review people and alerts", group: 0, icon: IconEye },
    { title: "FastAPI on Render", body: "Auth, events, scans, alerts", group: 1, icon: IconShield },
    { title: "MongoDB Atlas", body: "Org history", group: 2, icon: IconLock },
    { title: "Gemini", body: "Structured explanation", group: 3, icon: IconExplain },
  ];
  return (
    <div className="relative flex h-full min-h-0 flex-col justify-between overflow-hidden rounded-[28px] border border-[var(--line)] bg-[linear-gradient(180deg,#f7fbfa,#eef6f4)] p-3 lg:p-5">
      <div className="relative z-10 grid grid-cols-2 gap-3">
        {nodes.slice(0, 2).map((node) => (
          <Node key={node.title} title={node.title} body={node.body} icon={node.icon} active={active === node.group} onClick={() => onSelect?.(node.group)} />
        ))}
      </div>
      <Connector label="HTTPS" />
      <div className="relative z-10">
        <Node title={nodes[2].title} body={nodes[2].body} icon={nodes[2].icon} wide active={active === 1} onClick={() => onSelect?.(1)} />
        <p className="mt-2 text-center text-xs font-medium text-[var(--muted)]">One Render service behind both surfaces</p>
      </div>
      <div className="relative z-10 grid grid-cols-2 gap-3">
        <div>
          <Connector label="store" />
          <Node title={nodes[3].title} body={nodes[3].body} icon={nodes[3].icon} active={active === 2} onClick={() => onSelect?.(2)} />
        </div>
        <div>
          <Connector label="explain" />
          <Node title={nodes[4].title} body={nodes[4].body} icon={nodes[4].icon} active={active === 3} onClick={() => onSelect?.(3)} />
        </div>
      </div>
    </div>
  );
}

export function ExplainCard({ active = 0 }: { active?: number }) {
  const rows = [
    ["Risk score", "Numeric result"],
    ["Threat level", "Safe to critical"],
    ["Indicators", "Named reasons"],
    ["Explanation", "Plain language"],
    ["Next actions", "What to do now"],
    ["Same shape", "Console and extension"],
  ];
  return (
    <div className="flex h-full flex-col rounded-[28px] border border-[var(--line)] bg-[var(--navy)] p-4 text-white shadow-lg lg:p-5">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.16em] text-[#7dd3c7]">Explainability contract</p>
          <p className="mt-1 text-sm text-white/60">Same fields on every surface</p>
        </div>
        <span className="pulse-ring flex h-11 w-11 items-center justify-center rounded-full border border-[#7dd3c7]/40">
          <IconShield className="h-6 w-6 text-[#7dd3c7]" />
        </span>
      </div>
      <div className="mb-3 grid grid-cols-3 gap-2">
        {["Score", "Level", "Action"].map((item, index) => (
          <div key={item} className={`rounded-2xl px-3 py-3 text-center text-sm font-semibold ${active === index || (index === 2 && active > 2) ? "bg-[#1aa6b7]/30" : "bg-white/10"}`}>
            {item}
          </div>
        ))}
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-2 lg:justify-between">
        {rows.map(([label, value], index) => (
          <div
            key={label}
            className={`${index > 2 ? "hidden lg:flex" : "flex"} items-center justify-between rounded-2xl px-4 py-3 transition ${active === index ? "bg-[#1aa6b7]/30 ring-1 ring-[#7dd3c7]/50" : "bg-white/10"}`}
          >
            <span className="text-sm text-white/70">{label}</span>
            <span className="font-semibold">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function StepVisual({ sceneId, title }: { sceneId: string; title: string }) {
  const key = `${sceneId}:${title}`;
  const visuals: Record<string, { chips: { label: string; icon: typeof IconShield }[]; shot?: { src: string; alt: string; label: string } }> = {
    "06-user-journey:Signup": {
      chips: [
        { label: "Admin signs in", icon: IconUsers },
        { label: "Trial org created", icon: IconShield },
        { label: "Console ready", icon: IconEye },
      ],
      shot: { src: "/screenshots/login.png", alt: "Sign in screen", label: "Sign in" },
    },
    "06-user-journey:Invite": {
      chips: [
        { label: "Copy accept link", icon: IconLink },
        { label: "Share with staff", icon: IconUsers },
        { label: "Not emailed yet", icon: IconMail },
      ],
      shot: { src: "/screenshots/login.png", alt: "Create organization from sign in", label: "Invite start" },
    },
    "06-user-journey:Install": {
      chips: [
        { label: "Load extension", icon: IconPrompt },
        { label: "Add org tokens", icon: IconLock },
        { label: "Action Center on", icon: IconShield },
      ],
      shot: { src: "/screenshots/extension-action-center.png", alt: "Action Center", label: "Action Center" },
    },
    "06-user-journey:Work": {
      chips: [
        { label: "Use AI as usual", icon: IconPrompt },
        { label: "Guard can record", icon: IconEye },
        { label: "Checks stay on page", icon: IconShield },
      ],
      shot: { src: "/screenshots/extension-results.png", alt: "Extension results", label: "Analysis results" },
    },
    "06-user-journey:Review": {
      chips: [
        { label: "Open AI Overview", icon: IconEye },
        { label: "Read alerts", icon: IconWarn },
        { label: "Brief the team", icon: IconUsers },
      ],
      shot: { src: "/screenshots/ai-overview.png", alt: "AI Overview", label: "AI Overview" },
    },
    "10-guard-flow:Capture": {
      chips: [
        { label: "Send is pressed", icon: IconPrompt },
        { label: "Composer is read", icon: IconEye },
        { label: "Supported AI sites", icon: IconShield },
      ],
      shot: { src: "/screenshots/extension-action-center.png", alt: "Extension on the page", label: "Action Center" },
    },
    "10-guard-flow:Local gate": {
      chips: [
        { label: "Observe records", icon: IconEye },
        { label: "Warn can cancel", icon: IconWarn },
        { label: "Block can stop", icon: IconLock },
      ],
    },
    "10-guard-flow:Server DLP": {
      chips: [
        { label: "Secrets patterns", icon: IconLock },
        { label: "Custom org rules", icon: IconShield },
        { label: "Risk is scored", icon: IconScore },
      ],
    },
    "10-guard-flow:Alert": {
      chips: [
        { label: "Medium and above", icon: IconWarn },
        { label: "Manager is notified", icon: IconUsers },
        { label: "Prompt stays scoped", icon: IconLock },
      ],
    },
    "12-threat-pipeline:Tier 1": {
      chips: [
        { label: "URL heuristics", icon: IconLink },
        { label: "Text patterns", icon: IconPrompt },
        { label: "Fast first score", icon: IconScore },
      ],
    },
    "12-threat-pipeline:Tier 2": {
      chips: [
        { label: "Safe Browsing", icon: IconShield },
        { label: "VirusTotal if keyed", icon: IconLock },
        { label: "Optional intel", icon: IconEye },
      ],
    },
    "12-threat-pipeline:Tier 3": {
      chips: [
        { label: "Gemini JSON", icon: IconExplain },
        { label: "Score and reasons", icon: IconScore },
        { label: "Recommended actions", icon: IconShield },
      ],
      shot: { src: "/screenshots/live-scan.png", alt: "Live Scan result", label: "Live Scan" },
    },
  };
  const visual = visuals[key];
  if (!visual) return null;
  return (
    <div className="mt-4 flex min-h-0 flex-1 flex-col self-stretch">
      <div className="grid grid-cols-3 gap-2">
        {visual.chips.map((chip) => {
          const Icon = chip.icon;
          return (
            <div key={chip.label} className="rounded-2xl bg-[var(--sand)] px-2 py-3 text-center">
              <Icon className="mx-auto mb-1 h-5 w-5 text-[var(--accent)]" />
              <p className="text-xs font-semibold leading-tight text-[var(--ink)]">{chip.label}</p>
            </div>
          );
        })}
      </div>
      {visual.shot ? (
        <div className="mt-3 hidden min-h-0 flex-1 lg:flex">
          <BrowserFrame src={visual.shot.src} alt={visual.shot.alt} label={visual.shot.label} fit="fill" className="w-full" />
        </div>
      ) : (
        <div className="mt-3 hidden min-h-0 flex-1 rounded-2xl bg-[linear-gradient(180deg,#f7fbfa,#eef6f4)] p-4 lg:flex lg:flex-col lg:justify-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">Sequence</p>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {visual.chips.map((chip, index) => {
              const Icon = chip.icon;
              return (
                <div key={`${chip.label}-flow`} className="relative rounded-[22px] bg-white px-3 py-5 text-center shadow-sm">
                  <span className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Icon className="h-6 w-6" />
                  </span>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">0{index + 1}</p>
                  <p className="mt-1 text-sm font-semibold leading-tight">{chip.label}</p>
                  {index < visual.chips.length - 1 ? (
                    <span className="flow-line-x absolute right-[-14px] top-1/2 hidden h-px w-4 xl:block" />
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export function ModuleFallback({ title, body, detail }: { title: string; body: string; detail?: string }) {
  const facts = [body, detail || "Signed-in console module", "Same org, same explanation shape"];
  return (
    <div className="mt-4 hidden min-h-0 flex-1 flex-col justify-center rounded-[24px] bg-[linear-gradient(180deg,#f7fbfa,#eef6f4)] p-5 md:flex">
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">Module map</p>
      <p className="mt-2 text-2xl font-semibold">{title}</p>
      <div className="mt-4 grid gap-2">
        {facts.map((fact, index) => (
          <div key={fact} className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-sm">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent-soft)] text-sm font-semibold text-[var(--accent)]">0{index + 1}</span>
            <p className="text-[var(--ink)]">{fact}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function OfferCards() {
  return (
    <div className="grid h-full grid-cols-1 gap-4 md:grid-cols-2">
      <OfferCard
        kicker="Trial"
        price="14 days"
        detail="Up to 5 people"
        seats={5}
        items={["AI Workplace Guard", "Threat Explainer", "Observe by default", "Same explanation contract"]}
      />
      <OfferCard
        kicker="Starter"
        price="Rs 4,999"
        extra="or $149 / month"
        detail="Up to 10 people"
        seats={10}
        items={["Same Guard and Explainer jobs", "Published monthly plan", "Trial before paid seats"]}
        accent
      />
    </div>
  );
}

function OfferCard({
  kicker,
  price,
  extra,
  detail,
  seats,
  items,
  accent = false,
}: {
  kicker: string;
  price: string;
  extra?: string;
  detail: string;
  seats: number;
  items: string[];
  accent?: boolean;
}) {
  return (
    <div className={`flex h-full flex-col rounded-[28px] p-5 shadow-sm lg:p-6 ${accent ? "bg-[var(--accent)] text-white shadow-lg" : "border border-[var(--line)] bg-white"}`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className={`text-sm font-semibold uppercase tracking-[0.16em] ${accent ? "text-white/80" : "text-[var(--muted)]"}`}>{kicker}</p>
          <p className="display mt-2 text-4xl lg:mt-3 lg:text-5xl">{price}</p>
          {extra ? <p className={`mt-2 text-lg ${accent ? "text-white/85" : "text-[var(--muted)]"}`}>{extra}</p> : null}
          <p className="mt-3 text-lg">{detail}</p>
        </div>
        <span className={`hidden rounded-2xl px-3 py-2 text-sm font-semibold lg:inline ${accent ? "bg-white/15" : "bg-[var(--accent-soft)] text-[var(--accent)]"}`}>
          {seats} seats
        </span>
      </div>
      <div className="mt-3 flex flex-wrap gap-2 lg:mt-5">
        {Array.from({ length: seats }).map((_, index) => (
          <span
            key={index}
            className={`flex h-8 w-8 items-center justify-center rounded-full lg:h-9 lg:w-9 ${accent ? "bg-white/15" : "bg-[var(--accent-soft)] text-[var(--accent)]"}`}
          >
            <IconUsers className="h-4 w-4" />
          </span>
        ))}
      </div>
      <ul className="stagger mt-4 flex min-h-0 flex-1 flex-col justify-between gap-2 lg:mt-6">
        {items.map((item) => (
          <li key={item} className={`flex flex-1 items-center gap-3 rounded-2xl px-4 py-2 text-base lg:py-3 ${accent ? "bg-white/10" : "bg-[var(--sand)]"}`}>
            <span className={`flex h-8 w-8 items-center justify-center rounded-xl ${accent ? "bg-white/15" : "bg-white text-[var(--accent)]"}`}>
              <IconShield className="h-4 w-4" />
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PillarRow() {
  const items = [
    { icon: IconEye, title: "See the prompt", body: "The extension records AI use" },
    { icon: IconScore, title: "Score the risk", body: "The console shows the level" },
    { icon: IconExplain, title: "Explain the next step", body: "Reason and action stay together" },
  ];
  return (
    <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <div key={item.title} className="lift rounded-2xl border border-[var(--line)] bg-white px-4 py-4 shadow-sm">
            <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
              <Icon className="h-5 w-5" />
            </span>
            <p className="font-semibold">{item.title}</p>
            <p className="mt-1 text-sm text-[var(--muted)]">{item.body}</p>
          </div>
        );
      })}
    </div>
  );
}

export function TitleMark() {
  return (
    <div className="relative flex h-[108px] w-[108px] items-center justify-center">
      <span className="pulse-ring absolute inset-2 rounded-full border border-[var(--accent)]/25" />
      <span className="pulse-ring absolute inset-6 rounded-full border border-[var(--accent-2)]/30" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.png" alt="CyberSentinel mark" className="relative h-16 w-16 rounded-[22px] shadow-lg" />
    </div>
  );
}

export function SurfacePair() {
  return (
    <div className="grid w-full grid-cols-2 gap-3">
      <div className="rounded-2xl border border-[var(--line)] bg-white px-4 py-3 text-center shadow-sm">
        <p className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">Surface</p>
        <p className="mt-1 font-semibold">Chrome extension</p>
      </div>
      <div className="rounded-2xl border border-[var(--line)] bg-white px-4 py-3 text-center shadow-sm">
        <p className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">Surface</p>
        <p className="mt-1 font-semibold">Admin console</p>
      </div>
    </div>
  );
}

export function CompareFooter({ left, right }: { left: string; right: string }) {
  return (
    <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
      <div className="rounded-2xl bg-[var(--sand)] px-4 py-3 text-sm text-[var(--muted)]">{left}</div>
      <div className="rounded-2xl bg-[var(--accent-soft)] px-4 py-3 text-sm font-medium text-[var(--accent)]">{right}</div>
    </div>
  );
}

export function DestinationCards() {
  return (
    <div className="mt-5 hidden grid-cols-2 gap-3 lg:grid">
      <div className="overflow-hidden rounded-[22px] border border-[var(--line)] bg-white shadow-sm">
        <BrowserFrame src="/screenshots/live-scan.png" alt="Live Scan console" className="h-[148px] rounded-none border-0 lg:h-[168px]" imgClassName="h-[112px] w-full object-contain object-top lg:h-[132px]" />
        <div className="px-4 py-3">
          <p className="text-sm font-semibold text-[var(--accent)]">Product</p>
          <p className="text-sm text-[var(--muted)]">Open the live console on Render.</p>
        </div>
      </div>
      <div className="overflow-hidden rounded-[22px] border border-[var(--line)] bg-white shadow-sm">
        <BrowserFrame src="/screenshots/ai-overview.png" alt="AI Workplace Overview" label="AI Overview" className="h-[148px] rounded-none border-0 lg:h-[168px]" imgClassName="h-[112px] w-full object-contain object-top lg:h-[132px]" />
        <div className="px-4 py-3">
          <p className="text-sm font-semibold text-[var(--accent)]">Admin view</p>
          <p className="text-sm text-[var(--muted)]">Usage, platforms, and review live here.</p>
        </div>
      </div>
    </div>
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
      className={`lift rounded-2xl border px-4 py-4 text-left shadow-sm ${wide ? "w-full" : ""} ${active ? "border-[var(--accent)] bg-[var(--accent-soft)]" : "border-[var(--line)] bg-white"}`}
    >
      <div className="mb-2 flex items-center gap-2 text-[var(--accent)]">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft)]">
          <Icon className="h-4 w-4" />
        </span>
        <p className="font-semibold text-[var(--ink)]">{title}</p>
      </div>
      <p className="text-sm text-[var(--muted)]">{body}</p>
    </button>
  );
}

function Connector({ label }: { label: string }) {
  return (
    <div className="relative z-10 flex flex-col items-center py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
      <span className="flow-line h-3 w-px lg:h-5" />
      {label}
      <span className="flow-line h-3 w-px lg:h-5" />
    </div>
  );
}

export function CautionMark() {
  return <IconWarn className="h-6 w-6" />;
}
