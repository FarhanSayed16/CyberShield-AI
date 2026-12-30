"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";

export function QrMark({ value, label, large = false }: { value: string; label: string; large?: boolean }) {
  const [src, setSrc] = useState("");

  useEffect(() => {
    if (!value) return;
    QRCode.toDataURL(value, { margin: 1, width: 240, color: { dark: "#16324f", light: "#ffffff" } })
      .then(setSrc)
      .catch(() => setSrc(""));
  }, [value]);

  return (
    <div className="flex flex-col items-center gap-2 rounded-[24px] border border-[var(--line)] bg-white p-4 shadow-sm">
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={label} className={`rounded-xl bg-white p-1 ${large ? "h-28 w-28 lg:h-36 lg:w-36" : "h-24 w-24 lg:h-28 lg:w-28"}`} />
      ) : (
        <div className={`flex items-center justify-center rounded-xl border border-dashed border-[var(--line)] text-sm text-[var(--muted)] ${large ? "h-28 w-28 lg:h-36 lg:w-36" : "h-24 w-24 lg:h-28 lg:w-28"}`}>
          QR pending
        </div>
      )}
      <p className="max-w-[12rem] text-center text-xs font-medium text-[var(--muted)]">{label}</p>
    </div>
  );
}
