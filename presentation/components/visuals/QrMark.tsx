"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";

export function QrMark({ value, label, large = false }: { value: string; label: string; large?: boolean }) {
  const [src, setSrc] = useState("");

  useEffect(() => {
    if (!value) return;
    QRCode.toDataURL(value, { margin: 1, width: 240, color: { dark: "#111111", light: "#ffffff" } })
      .then(setSrc)
      .catch(() => setSrc(""));
  }, [value]);

  return (
    <div className="flex flex-col items-center gap-2 rounded-[22px] border border-[var(--line)] bg-white p-3">
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={label} className={`rounded-lg bg-white p-1 ${large ? "h-32 w-32 lg:h-40 lg:w-40" : "h-16 w-16 lg:h-20 lg:w-20"}`} />
      ) : (
        <div className={`flex items-center justify-center rounded-lg border border-dashed border-[var(--line)] text-sm text-[var(--muted)] ${large ? "h-32 w-32 lg:h-40 lg:w-40" : "h-16 w-16 lg:h-20 lg:w-20"}`}>
          QR pending
        </div>
      )}
      <p className="max-w-[12rem] text-center text-xs font-medium text-[var(--muted)]">{label}</p>
    </div>
  );
}
