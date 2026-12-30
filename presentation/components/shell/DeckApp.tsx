"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { SceneRenderer } from "@/components/scenes/SceneRenderer";
import { SlideBackdrop } from "@/components/visuals/diagrams";
import { BrandMark } from "@/components/visuals/icons";
import type { Chapter, Scene, WorkshopMeta } from "@/lib/content/schemas";

type Profile = "short" | "standard" | "long";

export function DeckApp({
  meta,
  chapters,
  scenes,
  notes,
}: {
  meta: WorkshopMeta;
  chapters: Chapter[];
  scenes: Scene[];
  notes: Record<string, string>;
}) {
  const [profile, setProfile] = useState<Profile>("standard");
  const visible = useMemo(
    () => scenes.filter((scene) => profile === "long" || !scene.flags.includes("optional")),
    [profile, scenes],
  );
  const [index, setIndex] = useState(0);
  const [overview, setOverview] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [presenter, setPresenter] = useState(false);
  const [demoTray, setDemoTray] = useState(false);
  const [selectedId, setSelectedId] = useState("");
  const [seconds, setSeconds] = useState(0);
  const [copiedDemo, setCopiedDemo] = useState(false);

  const safeIndex = Math.min(index, Math.max(0, visible.length - 1));
  const scene = visible[safeIndex];

  const go = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(visible.length - 1, next));
      setIndex(clamped);
      setSelectedId("");
      const id = visible[clamped]?.id;
      if (id) window.history.replaceState(null, "", `/#${id}`);
    },
    [visible],
  );

  useEffect(() => {
    function applyHash() {
      const hash = window.location.hash.replace("#", "");
      const found = visible.findIndex((item) => item.id === hash);
      if (found >= 0) setIndex(found);
    }
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, [visible]);

  useEffect(() => {
    const timer = window.setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const inInput = target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName);
      const inInteractive = target && (target.tagName === "BUTTON" || target.tagName === "A");
      if (inInput) return;

      const key = event.key.toLowerCase();
      if (key === "arrowright" || (key === " " && !inInteractive)) {
        event.preventDefault();
        go(safeIndex + 1);
      } else if (key === "arrowleft") {
        go(safeIndex - 1);
      } else if (key === "g") {
        setOverview((value) => !value);
      } else if (key === "n") {
        setNotesOpen((value) => !value);
      } else if (key === "p") {
        setPresenter((value) => !value);
      } else if (key === "d") {
        setDemoTray((value) => !value);
      } else if (key === "f") {
        if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => undefined);
        else document.exitFullscreen().catch(() => undefined);
      } else if (key === "escape") {
        setOverview(false);
        setNotesOpen(false);
        setPresenter(false);
        setDemoTray(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, safeIndex]);

  if (!scene) return null;
  const nextScene = visible[safeIndex + 1];
  const chapter = chapters.find((item) => item.sceneIds.includes(scene.id));
  const atStart = safeIndex === 0;
  const atEnd = safeIndex === visible.length - 1;

  function copyProductUrl() {
    navigator.clipboard.writeText(meta.productUrl).catch(() => undefined);
    setCopiedDemo(true);
    window.setTimeout(() => setCopiedDemo(false), 1500);
  }

  return (
    <div className="flex h-[100dvh] flex-col justify-between gap-1.5 overflow-hidden bg-[var(--bg)] py-1.5">
      <header className="deck-chrome relative z-20 flex h-9 shrink-0 items-center justify-between gap-4">
        <div className="flex shrink-0 items-center gap-2.5">
          <BrandMark className="h-7 w-7 shrink-0" />
          <div className="flex flex-col leading-tight">
            <p className="whitespace-nowrap text-[13px] font-bold tracking-[-0.01em] text-[var(--ink)]">CyberSentinel</p>
            <p className="hide-compact whitespace-nowrap text-[10.5px] text-[var(--muted)]">30-minute product briefing</p>
          </div>
        </div>
        <nav
          className="hide-compact flex shrink-0 flex-nowrap items-center gap-0.5 rounded-full border border-[var(--line)] bg-white p-1"
          aria-label="Deck chapters"
        >
          {chapters.map((item) => {
            const active = chapter?.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-semibold leading-none transition-colors ${
                  active
                    ? "bg-[var(--ink)] text-white"
                    : "text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)]"
                }`}
                onClick={() => {
                  const next = visible.findIndex((sceneItem) => item.sceneIds.includes(sceneItem.id));
                  if (next >= 0) go(next);
                }}
              >
                {item.title}
              </button>
            );
          })}
        </nav>
      </header>

      <main className="relative z-10 flex min-h-0 flex-1 items-center justify-center overflow-hidden">
        <section key={scene.id} className="scene-enter stage-shell slide-frame relative overflow-hidden rounded-[18px]">
          <SlideBackdrop layout={scene.layout} sceneId={scene.id} />
          <div className="relative z-10 flex h-full min-h-0 flex-col px-6 py-3 md:px-8 md:py-4">
            <div className="mb-1.5 flex shrink-0 items-center justify-between text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
              <span className="flex items-center gap-2 whitespace-nowrap">
                <span className="inline-block h-px w-4 bg-[var(--accent)]" />
                {chapter?.title || "Briefing"}
              </span>
              <span className="tabular-nums whitespace-nowrap">
                {String(safeIndex + 1).padStart(2, "0")} / {String(visible.length).padStart(2, "0")}
              </span>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden">
              <SceneRenderer scene={scene} meta={meta} selectedId={selectedId} onSelect={setSelectedId} />
            </div>
          </div>
        </section>
      </main>

      <footer className="deck-chrome relative z-20 flex h-7 shrink-0 items-center justify-between gap-3 text-xs text-[var(--muted)]">
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            type="button"
            className="shrink-0 cursor-pointer whitespace-nowrap rounded-full border border-[var(--line)] bg-white px-3 py-1 text-[11px] font-semibold text-[var(--ink)] hover:border-[var(--ink)]"
            onClick={() => setOverview(true)}
          >
            Grid
          </button>
          <span className="hide-compact whitespace-nowrap text-[11px]">Act {scene.act}</span>
          <span className="truncate text-[11px] font-medium text-[var(--ink)]">{scene.title}</span>
        </div>

        <div className="hidden shrink-0 items-center gap-3 md:flex">
          <div className="h-1 w-36 overflow-hidden rounded-full bg-[#d8d8d3]">
            <div
              className="h-full rounded-full bg-[var(--ink)] transition-all duration-200"
              style={{ width: `${((safeIndex + 1) / visible.length) * 100}%` }}
            />
          </div>
          <span className="whitespace-nowrap text-[10px] tracking-[0.04em] text-[var(--muted)]">← → · G · N · F</span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="tabular-nums whitespace-nowrap text-[11px]">
            {safeIndex + 1} / {visible.length}
          </span>
          <button
            type="button"
            disabled={atStart}
            className={`whitespace-nowrap rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors ${
              atStart
                ? "cursor-not-allowed border-[var(--line)] bg-[#f4f4f2] text-[#a1a1a6]"
                : "cursor-pointer border-[var(--line)] bg-white text-[var(--ink)] hover:border-[var(--ink)]"
            }`}
            onClick={() => go(safeIndex - 1)}
          >
            Prev
          </button>
          <button
            type="button"
            disabled={atEnd}
            className={`whitespace-nowrap rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors ${
              atEnd
                ? "cursor-not-allowed border-[var(--line)] bg-[#d8d8d3] text-white"
                : "cursor-pointer border-[var(--ink)] bg-[var(--ink)] text-white hover:bg-[#2a2a2e]"
            }`}
            onClick={() => go(safeIndex + 1)}
          >
            Next
          </button>
        </div>
      </footer>

      {overview ? (
        <Overlay onClose={() => setOverview(false)} title={`Overview (${visible.length} slides)`}>
          <div className="grid grid-cols-2 gap-2.5 md:grid-cols-4 lg:grid-cols-5">
            {visible.map((item, itemIndex) => {
              const current = itemIndex === safeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`cursor-pointer rounded-xl border p-3 text-left transition-colors ${
                    current
                      ? "border-[var(--ink)] bg-[var(--ink)] text-white"
                      : "border-[var(--line)] bg-white text-[var(--ink)] hover:border-[var(--ink)]"
                  }`}
                  onClick={() => {
                    go(itemIndex);
                    setOverview(false);
                  }}
                >
                  <p className={`text-[10px] font-semibold tabular-nums ${current ? "text-white/65" : "text-[var(--muted)]"}`}>
                    {String(itemIndex + 1).padStart(2, "0")} · Act {item.act}
                  </p>
                  <p className="mt-1 text-xs font-semibold">{item.title}</p>
                </button>
              );
            })}
          </div>
        </Overlay>
      ) : null}

      {notesOpen ? (
        <div className="fixed bottom-12 left-6 z-20 max-h-[55vh] w-full max-w-md overflow-auto rounded-xl border border-[var(--line)] bg-white p-4 text-sm shadow-lg">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--muted)]">Speaker notes · {scene.title}</p>
            <button type="button" className="cursor-pointer text-xs font-semibold text-[var(--muted)] hover:text-[var(--ink)]" onClick={() => setNotesOpen(false)}>
              Close
            </button>
          </div>
          <p className="whitespace-pre-wrap text-[13px] leading-relaxed text-[var(--ink)]">{notes[scene.id] || "No notes for this slide."}</p>
        </div>
      ) : null}

      {presenter ? (
        <aside className="fixed right-6 top-14 z-20 max-h-[75vh] w-80 overflow-auto rounded-xl border border-[var(--line)] bg-white p-4 shadow-lg">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-[0.12em]">Presenter</p>
            <button type="button" className="cursor-pointer text-xs font-semibold text-[var(--muted)] hover:text-[var(--ink)]" onClick={() => setPresenter(false)}>
              Close
            </button>
          </div>
          <p className="mt-2 text-xs tabular-nums text-[var(--muted)]">Elapsed: {formatTime(seconds)}</p>
          <p className="mt-1 text-xs text-[var(--ink)]">Next: {nextScene?.title || "End"}</p>
          <div className="mt-3 flex gap-1.5">
            {(["short", "standard", "long"] as Profile[]).map((item) => (
              <button
                key={item}
                type="button"
                className={`cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-semibold capitalize ${
                  profile === item ? "border-[var(--ink)] bg-[var(--ink)] text-white" : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink)]"
                }`}
                onClick={() => {
                  setProfile(item);
                  setIndex(0);
                }}
              >
                {item}
              </button>
            ))}
          </div>
          <p className="mt-3 whitespace-pre-wrap border-t border-[var(--line)] pt-3 text-xs leading-relaxed text-[var(--muted)]">{notes[scene.id]}</p>
        </aside>
      ) : null}

      {demoTray ? (
        <Overlay onClose={() => setDemoTray(false)} title="Demo tray">
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              <a
                className="inline-flex items-center rounded-lg bg-[var(--ink)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#2a2a2e]"
                href={meta.productUrl}
                target="_blank"
                rel="noreferrer"
              >
                Open live product
              </a>
              <button
                type="button"
                className="cursor-pointer rounded-lg border border-[var(--line)] bg-white px-4 py-2.5 text-sm font-semibold text-[var(--ink)] hover:border-[var(--ink)]"
                onClick={copyProductUrl}
              >
                {copiedDemo ? "Copied" : "Copy product URL"}
              </button>
            </div>
            <p className="text-xs text-[var(--muted)]">
              Video: {meta.demoVideoUrl || "Not attached yet. Paste the link into content/workshop.meta.json."}
            </p>
          </div>
        </Overlay>
      ) : null}
    </div>
  );
}

function Overlay({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-30 overflow-auto bg-[#18181b]/45 p-6 md:p-10" onClick={onClose}>
      <div className="mx-auto max-w-5xl rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-6" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold">{title}</h2>
          <button
            type="button"
            className="cursor-pointer rounded-full border border-[var(--line)] bg-white px-3 py-1 text-xs font-semibold hover:border-[var(--ink)]"
            onClick={onClose}
          >
            Close
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function formatTime(total: number) {
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}
