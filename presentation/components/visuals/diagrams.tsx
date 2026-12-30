"use client";

import {
  IconExplain,
  IconEye,
  IconLock,
  IconPrompt,
  IconScore,
  IconShield,
  IconUsers,
} from "./icons";

const STEP_CAPTION: Record<string, string> = {
  "Admin signs in": "The first signed-in admin opens the console.",
  "Trial org created": "A new org starts on the 14-day trial.",
  "Console ready": "The admin room is ready for the team.",
  "Copy accept link": "The admin copies the invite link.",
  "Share with staff": "People join with that copied link.",
  "Not emailed yet": "Invites are copied, not emailed.",
  "Load extension": "Install is unpacked for now.",
  "Add org tokens": "Org and user tokens go in the popup.",
  "Action Center on": "The in-page check surface is ready.",
  "Use AI as usual": "People stay in ChatGPT, Claude, Gemini, Search.",
  "Guard can record": "Supported AI sites can send a prompt event.",
  "Checks stay on page": "A first check does not need a second product.",
  "Open AI Overview": "The admin reads usage and recent prompts.",
  "Read alerts": "Managers can acknowledge AI alerts.",
  "Brief the team": "The next action stays with the score.",
  "Send is pressed": "Capture starts when the person sends.",
  "Composer is read": "The extension reads the prompt text.",
  "Supported AI sites": "Guard covers the named public AI sites.",
  "Observe records": "New orgs record first.",
  "Warn can cancel": "Warn lets the person stop the send.",
  "Block can stop": "Block stops the send when policy says so.",
  "Secrets patterns": "Server DLP looks for secrets and PII.",
  "Custom org rules": "Admins can add org rules on top.",
  "Risk is scored": "The event gets a score and a level.",
  "Medium and above": "Alerts can fire at medium and above.",
  "Manager is notified": "The manager can review the alert.",
  "Prompt stays scoped": "Full prompt text follows the role.",
  "URL heuristics": "The first pass scores the input fast.",
  "Text patterns": "Known risky patterns raise the score.",
  "Fast first score": "Tier 1 stays local and quick.",
  "Safe Browsing": "Used when that intel is available.",
  "VirusTotal if keyed": "Extra intel is optional.",
  "Optional intel": "Live production can stay Gemini-only.",
  "Gemini JSON": "Tier 3 returns a structured result.",
  "Score and reasons": "The same contract comes back.",
  "Recommended actions": "The operator gets the next step.",
  "Extension capture": "The browser records AI use.",
  "Console review": "Admins review people and alerts.",
  "One signed-in org": "Both surfaces share one org.",
  "Auth and events": "The API owns login and events.",
  "Scans and alerts": "Scans and alerts stay in one service.",
  "One Render service": "The live product runs as one service.",
  "Org history": "Atlas stores the org record.",
  "Role scoped lists": "Lists follow admin, manager, employee.",
  "Default 90-day retain": "Default retention is 90 days.",
  "Structured JSON": "Gemini writes the explanation.",
  "Named indicators": "Reasons stay named, not hidden.",
};

export function TitleArt() {
  return (
    <svg viewBox="0 0 420 320" className="h-full w-full" aria-hidden="true">
      <circle cx="318" cy="78" r="54" fill="#ecece8" />
      <circle cx="78" cy="248" r="36" fill="#f0f0ec" />
      <circle cx="352" cy="248" r="18" fill="none" stroke="#111" strokeWidth="1.4" />
      <rect x="78" y="58" width="250" height="168" rx="18" fill="#111" />
      <rect x="92" y="74" width="222" height="124" rx="10" fill="#1c1c1c" />
      <rect x="108" y="92" width="86" height="10" rx="5" fill="#3a3a3a" />
      <rect x="108" y="114" width="148" height="8" rx="4" fill="#2c2c2c" />
      <rect x="108" y="132" width="126" height="8" rx="4" fill="#2c2c2c" />
      <circle cx="268" cy="136" r="28" fill="#0f766e" />
      <path d="M268 122.5 276 126v7.2c0 5.2-3.4 9-8 10.6-4.6-1.6-8-5.4-8-10.6V126l8-3.5Z" fill="none" stroke="#fff" strokeWidth="1.8" />
      <rect x="168" y="226" width="70" height="10" rx="5" fill="#111" />
      <rect x="292" y="168" width="78" height="118" rx="16" fill="#fff" stroke="#111" strokeWidth="3" />
      <rect x="304" y="186" width="54" height="8" rx="4" fill="#111" />
      <rect x="304" y="204" width="42" height="6" rx="3" fill="#cfcfcb" />
      <rect x="304" y="218" width="48" height="6" rx="3" fill="#cfcfcb" />
      <rect x="304" y="246" width="54" height="22" rx="8" fill="#0f766e" />
      <path d="M42 92h28M42 104h18" stroke="#111" strokeWidth="2" />
      <circle cx="54" cy="78" r="8" fill="none" stroke="#111" strokeWidth="2" />
    </svg>
  );
}

export function LeakFlow() {
  const nodes = [
    { n: "01", title: "Employee pastes", body: "Keys, notes, or internal text", icon: IconUsers },
    { n: "02", title: "Public AI receives it", body: "ChatGPT, Claude, Gemini, Search", icon: IconPrompt },
    { n: "03", title: "Company stays blind", body: "No review and no record", icon: IconEye },
  ];
  return (
    <div className="flex h-full min-h-0 flex-col rounded-[24px] bg-[var(--sand)] p-4 lg:p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">Where the data goes</p>
      <div className="stagger mt-4 flex min-h-0 flex-1 flex-col justify-between gap-2">
        {nodes.map((node, index) => {
          const Icon = node.icon;
          return (
            <div key={node.title} className="flex min-h-0 flex-1 flex-col">
              <div className="flex h-full items-center gap-3 rounded-[18px] border border-[var(--line)] bg-white px-4 py-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--ink)] text-xs font-semibold text-white">{node.n}</span>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--sand)] text-[var(--ink)]">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold">{node.title}</p>
                  <p className="text-sm text-[var(--muted)]">{node.body}</p>
                </div>
              </div>
              {index < nodes.length - 1 ? <div className="flow-line mx-auto my-1 h-3 w-px" /> : null}
            </div>
          );
        })}
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {["API keys", "Customer notes", "Internal text"].map((item) => (
          <div key={item} className="rounded-2xl bg-white px-2 py-2 text-center text-xs font-semibold">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

export function BriefingPath() {
  const acts = [
    { n: "01", title: "The leak", body: "Why prompts leave" },
    { n: "02", title: "The product", body: "Guard and Explainer" },
    { n: "03", title: "How it works", body: "One explanation" },
    { n: "04", title: "Proof", body: "Console and limits" },
    { n: "05", title: "Open it", body: "Scan the product" },
  ];
  return (
    <div className="mt-4 grid shrink-0 grid-cols-5 gap-2">
      {acts.map((act) => (
        <div key={act.n} className="rounded-2xl border border-[var(--line)] bg-[var(--sand)] px-2 py-3">
          <span className="mb-2 flex h-7 w-7 items-center justify-center rounded-full bg-[var(--ink)] text-[10px] font-semibold text-white">{act.n}</span>
          <p className="text-sm font-semibold leading-tight">{act.title}</p>
          <p className="mt-1 hidden text-xs text-[var(--muted)] sm:block">{act.body}</p>
        </div>
      ))}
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
  const captions = [
    "Browser surfaces capture AI use and review it.",
    "One FastAPI service on Render owns auth, events, scans, and alerts.",
    "MongoDB Atlas stores the org history.",
    "Gemini writes the structured explanation.",
  ];
  return (
    <div className="flex h-full min-h-0 flex-col justify-between overflow-hidden rounded-[24px] border border-[var(--line)] bg-[var(--sand)] p-3 lg:p-4">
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
      <p className="rounded-2xl bg-white px-4 py-3 text-sm text-[var(--muted)]">{captions[active] || captions[0]}</p>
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
    <div className="flex h-full flex-col rounded-[24px] bg-[var(--ink)] p-4 text-white lg:p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">Explainability contract</p>
      <p className="mt-1 text-sm text-white/70">Same fields on every surface</p>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {["Score", "Level", "Action"].map((item, index) => (
          <div key={item} className={`rounded-2xl px-3 py-3 text-center text-sm font-semibold ${active === index || (index === 2 && active > 2) ? "bg-white text-[var(--ink)]" : "bg-white/10"}`}>
            {item}
          </div>
        ))}
      </div>
      <div className="mt-3 flex min-h-0 flex-1 flex-col gap-2">
        {rows.map(([label, value], index) => (
          <div key={label} className={`flex min-h-0 flex-1 items-center justify-between rounded-2xl px-4 py-2 ${active === index ? "bg-white text-[var(--ink)]" : "bg-white/10"}`}>
            <span className="text-sm opacity-70">{label}</span>
            <span className="text-sm font-semibold">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function StepVisual({ title }: { sceneId?: string; title: string }) {
  const chips: Record<string, string[]> = {
    Signup: ["Admin signs in", "Trial org created", "Console ready"],
    Invite: ["Copy accept link", "Share with staff", "Not emailed yet"],
    Install: ["Load extension", "Add org tokens", "Action Center on"],
    Work: ["Use AI as usual", "Guard can record", "Checks stay on page"],
    Review: ["Open AI Overview", "Read alerts", "Brief the team"],
    Capture: ["Send is pressed", "Composer is read", "Supported AI sites"],
    "Local gate": ["Observe records", "Warn can cancel", "Block can stop"],
    "Server DLP": ["Secrets patterns", "Custom org rules", "Risk is scored"],
    Alert: ["Medium and above", "Manager is notified", "Prompt stays scoped"],
    "Tier 1": ["URL heuristics", "Text patterns", "Fast first score"],
    "Tier 2": ["Safe Browsing", "VirusTotal if keyed", "Optional intel"],
    "Tier 3": ["Gemini JSON", "Score and reasons", "Recommended actions"],
    Browser: ["Extension capture", "Console review", "One signed-in org"],
    FastAPI: ["Auth and events", "Scans and alerts", "One Render service"],
    MongoDB: ["Org history", "Role scoped lists", "Default 90-day retain"],
    Gemini: ["Structured JSON", "Named indicators", "Recommended actions"],
  };
  const items = chips[title] || ["Review the step", "Keep the same contract", "Stay inside this product"];
  return (
    <div className="mt-4 grid min-h-0 flex-1 grid-cols-3 gap-3">
      {items.map((item, index) => (
        <div key={item} className="flex h-full flex-col rounded-[20px] border border-[var(--line)] bg-[var(--sand)] px-4 py-4">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--ink)] text-sm font-semibold text-white">0{index + 1}</span>
          <p className="mt-3 text-base font-semibold leading-tight lg:text-lg">{item}</p>
          <p className="mt-1 text-sm text-[var(--muted)]">{STEP_CAPTION[item] || "This step stays inside the live product."}</p>
          <div className="mt-3 flex min-h-0 flex-1 flex-col justify-center rounded-2xl bg-white p-3">
            <div className="mb-2 flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#111]" />
              <span className="h-2 w-2 rounded-full bg-[#bdbdb8]" />
              <span className="h-2 w-2 rounded-full bg-[#0f766e]" />
            </div>
            <div className="h-2.5 w-2/3 rounded bg-[var(--sand)]" />
            <div className="mt-2 h-2 w-full rounded bg-[var(--sand)]" />
            <div className="mt-2 h-2 w-4/5 rounded bg-[var(--sand)]" />
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="h-12 rounded-xl bg-[var(--sand)]" />
              <div className="h-12 rounded-xl bg-[var(--ink)]" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ModuleArt({ title, kind = "console" }: { title: string; kind?: "console" | "scan" | "extension" }) {
  const rows =
    kind === "scan"
      ? ["Input accepted", "Score and level", "Named indicators", "Recommended actions"]
      : kind === "extension"
        ? ["Quickball on the page", "Action Center open", "Tier picker", "Explanation on page"]
        : ["Usage over time", "Split by platform", "Recent prompts", "Getting started"];
  return (
    <div className="mt-3 flex min-h-0 flex-1 flex-col rounded-[20px] bg-[var(--sand)] p-3">
      <div className="flex min-h-0 flex-1 flex-col rounded-[16px] border border-[var(--line)] bg-white p-3">
        <div className="mb-3 flex shrink-0 items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#111]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#bdbdb8]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#0f766e]" />
          <span className="ml-2 text-xs text-[var(--muted)]">{title}</span>
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-[78px_1fr] gap-3">
          <div className="flex flex-col gap-2">
            {["Home", "Scan", "AI", "Team", "Rules"].map((item, index) => (
              <div key={item} className={`rounded-lg px-2 py-1.5 text-[11px] font-medium ${index === 2 ? "bg-[var(--ink)] text-white" : "bg-[var(--sand)] text-[var(--muted)]"}`}>
                {item}
              </div>
            ))}
          </div>
          <div className="flex min-h-0 flex-col gap-2">
            <div className="grid shrink-0 grid-cols-3 gap-2">
              <div className="rounded-xl bg-[var(--sand)] px-2 py-2">
                <p className="text-[10px] uppercase tracking-[0.12em] text-[var(--muted)]">Score</p>
                <p className="text-sm font-semibold">Level</p>
              </div>
              <div className="rounded-xl bg-[var(--sand)] px-2 py-2">
                <p className="text-[10px] uppercase tracking-[0.12em] text-[var(--muted)]">Reason</p>
                <p className="text-sm font-semibold">Named</p>
              </div>
              <div className="rounded-xl bg-[var(--ink)] px-2 py-2 text-white">
                <p className="text-[10px] uppercase tracking-[0.12em] text-white/60">Next</p>
                <p className="text-sm font-semibold">Action</p>
              </div>
            </div>
            <div className="grid min-h-0 flex-1 grid-cols-2 gap-2">
              <div className="flex min-h-0 flex-col rounded-xl bg-[var(--sand)] p-2">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">Activity</p>
                <div className="mt-2 flex min-h-0 flex-1 items-end justify-between gap-1.5 px-1">
                  <span className="h-[35%] w-4 rounded-sm bg-[#cfcfcb]" />
                  <span className="h-[62%] w-4 rounded-sm bg-[#bdbdb8]" />
                  <span className="h-[48%] w-4 rounded-sm bg-[var(--ink)]" />
                  <span className="h-[78%] w-4 rounded-sm bg-[#0f766e]" />
                  <span className="h-[42%] w-4 rounded-sm bg-[#cfcfcb]" />
                  <span className="h-[70%] w-4 rounded-sm bg-[#bdbdb8]" />
                  <span className="h-[55%] w-4 rounded-sm bg-[var(--ink)]" />
                </div>
              </div>
              <div className="flex min-h-0 flex-col gap-1.5 rounded-xl bg-[var(--sand)] p-2">
                {rows.map((row) => (
                  <div key={row} className="truncate rounded-lg bg-white px-2 py-1.5 text-[11px] font-medium">
                    {row}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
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
        items={[
          ["AI Workplace Guard", "See prompts from supported AI sites."],
          ["Threat Explainer", "Check links, mail, prompts, and images."],
          ["Observe by default", "New orgs record first."],
          ["Same explanation contract", "Score, reasons, and the next action."],
        ]}
      />
      <OfferCard
        kicker="Starter"
        price="Rs 4,999"
        extra="or $149 / month"
        detail="Up to 10 people"
        seats={10}
        items={[
          ["Same Guard and Explainer jobs", "The same two product jobs continue."],
          ["Published monthly plan", "Starter is the published paid plan."],
          ["Trial before paid seats", "A new org starts on trial."],
          ["Admin can read plan and usage", "The billing page shows the current plan."],
        ]}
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
  items: [string, string][];
  accent?: boolean;
}) {
  return (
    <div className={`flex h-full flex-col rounded-[24px] p-5 ${accent ? "bg-[var(--ink)] text-white" : "border border-[var(--line)] bg-white"}`}>
      <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${accent ? "text-white/60" : "text-[var(--muted)]"}`}>{kicker}</p>
      <p className="display mt-2 text-4xl font-semibold lg:text-5xl">{price}</p>
      {extra ? <p className={`mt-1 text-base ${accent ? "text-white/75" : "text-[var(--muted)]"}`}>{extra}</p> : null}
      <p className="mt-2 text-base">{detail}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {Array.from({ length: Math.min(seats, 10) }).map((_, index) => (
          <span key={index} className={`flex h-8 w-8 items-center justify-center rounded-full ${accent ? "bg-white/10" : "bg-[var(--sand)]"}`}>
            <IconUsers className="h-4 w-4" />
          </span>
        ))}
      </div>
      <ul className="mt-4 flex min-h-0 flex-1 flex-col gap-2">
        {items.map(([item, body], index) => (
          <li key={item} className={`flex min-h-0 flex-1 items-center gap-3 rounded-2xl px-3 py-2 ${accent ? "bg-white/10" : "bg-[var(--sand)]"}`}>
            <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${accent ? "bg-white text-[var(--ink)]" : "bg-[var(--ink)] text-white"}`}>0{index + 1}</span>
            <span>
              <span className="block font-semibold">{item}</span>
              <span className={`block text-sm ${accent ? "text-white/70" : "text-[var(--muted)]"}`}>{body}</span>
            </span>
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
    <div className="mt-4 grid shrink-0 grid-cols-1 gap-3 sm:grid-cols-3">
      {items.map((item, index) => {
        const Icon = item.icon;
        return (
          <div key={item.title} className="rounded-2xl border border-[var(--line)] bg-[var(--sand)] px-4 py-3">
            <div className="mb-3 flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--ink)] text-[10px] font-semibold text-white">0{index + 1}</span>
              <Icon className="h-4 w-4" />
            </div>
            <p className="font-semibold">{item.title}</p>
            <p className="mt-1 text-sm text-[var(--muted)]">{item.body}</p>
          </div>
        );
      })}
    </div>
  );
}

export function ProofBoard({ kind }: { kind: string }) {
  const boards: Record<string, { kicker: string; art: "console" | "scan" | "extension"; rows: [string, string][] }> = {
    "15-ai-overview": {
      kicker: "Admin console",
      art: "console",
      rows: [
        ["Usage over time", "The admin sees how AI use changes."],
        ["Split by platform", "Prompts are grouped by the AI site."],
        ["Getting started", "The console keeps the setup checklist visible."],
      ],
    },
    "16-live-scan": {
      kicker: "Live Scan",
      art: "scan",
      rows: [
        ["Score and level", "The operator can say the result out loud."],
        ["Named indicators", "The reasons stay visible with the verdict."],
        ["Recommended actions", "The next step sits with the explanation."],
      ],
    },
    "17-extension": {
      kicker: "Action Center",
      art: "extension",
      rows: [
        ["Scan on the page", "The check stays in the browser."],
        ["Tier picker", "The person can choose the check depth."],
        ["Ask the assistant", "The assistant stays in the Action Center."],
      ],
    },
  };
  const board = boards[kind] || boards["16-live-scan"];
  return (
    <div className="grid h-full min-h-0 gap-4 lg:grid-cols-[1.15fr_0.85fr]">
      <ModuleArt title={board.kicker} kind={board.art} />
      <div className="flex min-h-0 flex-col gap-3">
        {board.rows.map(([row, body], index) => (
          <div key={row} className="flex min-h-0 flex-1 items-center gap-3 rounded-2xl border border-[var(--line)] bg-white px-4 py-4">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--ink)] text-xs font-semibold text-white">0{index + 1}</span>
            <div>
              <p className="font-semibold">{row}</p>
              <p className="text-sm text-[var(--muted)]">{body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function WalkthroughBoard() {
  const steps = [
    { n: "01", title: "Open the console", body: "Start in the signed-in admin view.", kind: "console" as const },
    { n: "02", title: "Run a scan", body: "Show score, reasons, and the next action.", kind: "scan" as const },
    { n: "03", title: "Show the extension", body: "Keep the check on the page.", kind: "extension" as const },
  ];
  return (
    <div className="grid h-full min-h-0 grid-cols-1 gap-4 md:grid-cols-3">
      {steps.map((step) => (
        <div key={step.n} className="flex min-h-0 flex-col rounded-[24px] border border-[var(--line)] bg-[var(--sand)] p-4">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--ink)] text-sm font-semibold text-white">{step.n}</span>
          <ModuleArt title={step.title} kind={step.kind} />
          <p className="mt-3 text-lg font-semibold">{step.title}</p>
          <p className="mt-1 text-sm text-[var(--muted)]">{step.body}</p>
        </div>
      ))}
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
      className={`lift rounded-2xl border px-4 py-3 text-left ${wide ? "w-full" : ""} ${active ? "border-[var(--ink)] bg-white" : "border-[var(--line)] bg-white"}`}
    >
      <div className="mb-1 flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--sand)]">
          <Icon className="h-4 w-4" />
        </span>
        <p className="font-semibold">{title}</p>
      </div>
      <p className="text-sm text-[var(--muted)]">{body}</p>
    </button>
  );
}

function Connector({ label }: { label: string }) {
  return (
    <div className="flex shrink-0 flex-col items-center py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
      <span className="flow-line h-3 w-px" />
      {label}
      <span className="flow-line h-3 w-px" />
    </div>
  );
}
