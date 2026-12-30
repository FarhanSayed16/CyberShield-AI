"use client";

import { IconExplain, IconEye, IconLink, IconLock, IconPrompt, IconScore, IconShield, IconUsers, IconWarn } from "./icons";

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
      <div className="float-slow absolute inset-x-0 top-0 right-10">
        <BrowserFrame
          src="/screenshots/live-scan.png"
          alt="Live Scan console"
          className="h-[240px] xl:h-[320px]"
          imgClassName="h-[204px] w-full object-cover object-top xl:h-[284px]"
        />
      </div>
      <div className="absolute bottom-0 right-0 w-[150px] xl:w-[168px]">
        <BrowserFrame
          src="/screenshots/extension-action-center.png"
          alt="Extension Action Center"
          label="Action Center"
          className="h-[220px] xl:h-[270px]"
          imgClassName="h-[184px] w-full object-cover object-top xl:h-[234px]"
        />
      </div>
    </div>
  );
}

export function LeakFlow() {
  const nodes = [
    { title: "Employee", body: "Works in the browser", icon: IconUsers },
    { title: "Public AI", body: "ChatGPT, Claude, Gemini, Search", icon: IconPrompt },
    { title: "Company blind spot", body: "No review, no record", icon: IconEye },
  ];
  const leaks = ["API keys", "Customer notes", "Internal text"];
  return (
    <div className="flex h-full flex-col rounded-[28px] bg-[var(--sand)] p-4 lg:p-5">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">Where the data goes</p>
      <div className="stagger mt-4 flex min-h-0 flex-1 flex-col justify-center gap-1">
        {nodes.map((node, index) => {
          const Icon = node.icon;
          return (
            <div key={node.title}>
              <div className="lift flex items-center gap-4 rounded-[22px] border border-[var(--line)] bg-white px-4 py-3 shadow-sm lg:py-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Icon className="h-7 w-7" />
                </span>
                <div>
                  <p className="text-xl font-semibold">{node.title}</p>
                  <p className="text-sm text-[var(--muted)]">{node.body}</p>
                </div>
                <span className="ml-auto text-sm font-semibold text-[var(--accent)]">0{index + 1}</span>
              </div>
              {index < nodes.length - 1 ? <div className="flow-line mx-auto my-2 h-6 w-px" /> : null}
            </div>
          );
        })}
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {leaks.map((item) => (
          <div key={item} className="rounded-2xl bg-white/80 px-3 py-3 text-center text-sm font-medium text-[var(--ink)]">
            {item}
          </div>
        ))}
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
    { title: "Chrome extension", body: "Capture and first checks", group: 0, icon: IconPrompt },
    { title: "Admin console", body: "Review people and alerts", group: 0, icon: IconEye },
    { title: "FastAPI on Render", body: "Auth, events, scans, alerts", group: 1, icon: IconShield },
    { title: "MongoDB Atlas", body: "Org history", group: 2, icon: IconLock },
    { title: "Gemini", body: "Structured explanation", group: 3, icon: IconExplain },
  ];
  return (
    <div className="flex h-full min-h-0 flex-col justify-between overflow-hidden rounded-[28px] border border-[var(--line)] bg-[linear-gradient(180deg,#f7fbfa,#eef6f4)] p-3 lg:p-5">
      <div className="grid grid-cols-2 gap-3">
        {nodes.slice(0, 2).map((node) => (
          <Node key={node.title} title={node.title} body={node.body} icon={node.icon} active={active === node.group} onClick={() => onSelect?.(node.group)} />
        ))}
      </div>
      <Connector label="HTTPS" />
      <Node title={nodes[2].title} body={nodes[2].body} icon={nodes[2].icon} wide active={active === 1} onClick={() => onSelect?.(1)} />
      <div className="grid grid-cols-2 gap-3">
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
        <IconShield className="h-7 w-7 text-[#7dd3c7]" />
      </div>
      <div className="mb-3 hidden grid-cols-3 gap-2 sm:grid">
        {["Score", "Level", "Action"].map((item) => (
          <div key={item} className="rounded-2xl bg-white/10 px-3 py-3 text-center text-sm font-semibold">
            {item}
          </div>
        ))}
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-2 lg:justify-between">
        {rows.map(([label, value], index) => (
          <div
            key={label}
            className={`flex items-center justify-between rounded-2xl px-4 py-3 transition ${active === index ? "bg-[#1aa6b7]/30 ring-1 ring-[#7dd3c7]/50" : "bg-white/10"}`}
          >
            <span className="text-sm text-white/70">{label}</span>
            <span className="font-semibold">{value}</span>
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
      <p className={`text-sm font-semibold uppercase tracking-[0.16em] ${accent ? "text-white/80" : "text-[var(--muted)]"}`}>{kicker}</p>
      <p className="display mt-2 text-4xl lg:mt-3 lg:text-5xl">{price}</p>
      {extra ? <p className={`mt-2 text-lg ${accent ? "text-white/85" : "text-[var(--muted)]"}`}>{extra}</p> : null}
      <p className="mt-3 text-lg">{detail}</p>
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
          <li key={item} className={`flex flex-1 items-center rounded-2xl px-4 py-2 text-base lg:py-3 ${accent ? "bg-white/10" : "bg-[var(--sand)]"}`}>
            {item}
          </li>
        ))}
      </ul>
      <span className="sr-only">{accent ? "Published Starter plan after the trial." : "A new org starts here, then moves to Starter."}</span>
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
    <div className="relative flex h-[150px] w-[150px] items-center justify-center lg:h-[210px] lg:w-[210px]">
      <span className="pulse-ring absolute inset-3 rounded-full border border-[var(--accent)]/25" />
      <span className="pulse-ring absolute inset-8 rounded-full border border-[var(--accent-2)]/30" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.png" alt="CyberSentinel mark" className="relative h-24 w-24 rounded-[28px] shadow-lg lg:h-28 lg:w-28" />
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
    <div className="flex flex-col items-center py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
      <span className="flow-line h-3 w-px lg:h-5" />
      {label}
      <span className="flow-line h-3 w-px lg:h-5" />
    </div>
  );
}

export function CautionMark() {
  return <IconWarn className="h-6 w-6" />;
}
