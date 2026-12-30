"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { SceneRenderer } from "@/components/scenes/SceneRenderer";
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

  const scene = visible[Math.min(index, visible.length - 1)];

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
      const key = event.key.toLowerCase();
      if (key === "arrowright" || key === " ") {
        event.preventDefault();
        go(index + 1);
      } else if (key === "arrowleft") {
        go(index - 1);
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
  }, [go, index]);

  if (!scene) return null;
  const nextScene = visible[index + 1];
  const chapter = chapters.find((item) => item.sceneIds.includes(scene.id));

  return (
    <div className="atmosphere flex h-[100dvh] flex-col overflow-hidden">
      <header className="flex shrink-0 items-center justify-between px-4 py-2 md:px-6">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="" className="h-8 w-8 rounded-lg" />
          <div>
            <p className="text-sm font-semibold">CyberSentinel</p>
            <p className="hide-compact text-xs text-[var(--muted)]">30-minute product briefing</p>
          </div>
        </div>
        <div className="hide-compact flex items-center gap-2">
          {chapters.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`rounded-full px-3 py-1 text-xs font-medium ${chapter?.id === item.id ? "bg-[var(--ink)] text-white" : "bg-white text-[var(--muted)]"}`}
              onClick={() => {
                const next = visible.findIndex((sceneItem) => item.sceneIds.includes(sceneItem.id));
                if (next >= 0) go(next);
              }}
            >
              {item.title}
            </button>
          ))}
        </div>
      </header>

      <main className="flex min-h-0 flex-1 items-center justify-center px-2">
        <section key={scene.id} className="scene-enter stage-shell slide-frame relative overflow-hidden rounded-[22px] border border-white">
          <span className="geo right-8 top-10 h-16 w-16 rounded-full" />
          <span className="geo bottom-16 left-10 h-3 w-3 rotate-45" />
          <span className="geo bottom-20 left-16 h-2 w-2 rotate-45" />
          <div className="slide-pad relative z-10 flex h-full min-h-0 flex-col p-5 md:p-7">
            <div className="mb-3 flex shrink-0 items-center justify-between text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
              <span>{chapter?.title || "Briefing"}</span>
              <span>{String(index + 1).padStart(2, "0")}</span>
            </div>
            <div className="min-h-0 flex-1 overflow-hidden">
              <SceneRenderer scene={scene} meta={meta} selectedId={selectedId} onSelect={setSelectedId} />
            </div>
          </div>
        </section>
      </main>

      <footer className="flex shrink-0 items-center justify-between gap-3 px-4 py-2 text-sm text-[var(--muted)] md:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <button type="button" className="rounded-full bg-white px-3 py-1.5" onClick={() => setOverview(true)}>
            Grid
          </button>
          <span className="hide-compact">Act {scene.act}</span>
          <span className="truncate">{scene.title}</span>
        </div>
        <div className="hidden h-1.5 w-48 overflow-hidden rounded-full bg-white md:block">
          <div className="h-full rounded-full bg-[var(--ink)] transition-all" style={{ width: `${((index + 1) / visible.length) * 100}%` }} />
        </div>
        <div className="flex items-center gap-2">
          <span>
            {index + 1} / {visible.length}
          </span>
          <button type="button" className="rounded-full bg-white px-3 py-1.5" onClick={() => go(index - 1)}>
            Prev
          </button>
          <button type="button" className="rounded-full bg-[var(--ink)] px-3 py-1.5 text-white" onClick={() => go(index + 1)}>
            Next
          </button>
        </div>
      </footer>

      {overview ? (
        <Overlay onClose={() => setOverview(false)} title="Overview">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {visible.map((item, itemIndex) => (
              <button
                key={item.id}
                type="button"
                className="rounded-2xl border border-[var(--line)] bg-white p-4 text-left"
                onClick={() => {
                  go(itemIndex);
                  setOverview(false);
                }}
              >
                <p className="text-xs text-[var(--muted)]">{itemIndex + 1}</p>
                <p className="font-semibold">{item.title}</p>
              </button>
            ))}
          </div>
        </Overlay>
      ) : null}

      {notesOpen ? (
        <div className="absolute bottom-14 left-6 max-w-xl rounded-2xl border border-[var(--line)] bg-white p-4 text-sm shadow-lg">
          <p className="mb-2 font-semibold">Notes</p>
          <p className="whitespace-pre-wrap text-[var(--muted)]">{notes[scene.id] || "No notes for this slide."}</p>
        </div>
      ) : null}

      {presenter ? (
        <aside className="absolute right-6 top-14 w-80 rounded-2xl border border-[var(--line)] bg-white p-4 shadow-lg">
          <p className="font-semibold">Presenter</p>
          <p className="mt-2 text-sm text-[var(--muted)]">Timer {formatTime(seconds)}</p>
          <p className="mt-2 text-sm">Next: {nextScene?.title || "End"}</p>
          <div className="mt-3 flex gap-2">
            {(["short", "standard", "long"] as Profile[]).map((item) => (
              <button
                key={item}
                type="button"
                className={`rounded-full px-3 py-1 text-xs ${profile === item ? "bg-[var(--ink)] text-white" : "bg-[var(--sand)]"}`}
                onClick={() => {
                  setProfile(item);
                  setIndex(0);
                }}
              >
                {item}
              </button>
            ))}
          </div>
          <p className="mt-3 whitespace-pre-wrap text-sm text-[var(--muted)]">{notes[scene.id]}</p>
        </aside>
      ) : null}

      {demoTray ? (
        <Overlay onClose={() => setDemoTray(false)} title="Demo tray">
          <div className="space-y-3">
            <a className="block rounded-xl bg-[var(--ink)] px-4 py-3 text-white" href={meta.productUrl} target="_blank" rel="noreferrer">
              Open live product
            </a>
            <button type="button" className="rounded-xl border border-[var(--line)] px-4 py-3" onClick={() => navigator.clipboard.writeText(meta.productUrl)}>
              Copy product URL
            </button>
            <p className="text-sm text-[var(--muted)]">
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
    <div className="absolute inset-0 z-20 overflow-auto bg-[#111111]/45 p-6 md:p-10">
      <div className="mx-auto max-w-5xl rounded-3xl bg-[var(--bg)] p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-semibold">{title}</h2>
          <button type="button" onClick={onClose}>Close</button>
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
