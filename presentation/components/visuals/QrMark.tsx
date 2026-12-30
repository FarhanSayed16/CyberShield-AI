"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";

export function QrMark({ value, label, large = false }: { value: string; label: string; large?: boolean }) {
  const [src, setSrc] = useState("");

  useEffect(() => {
    if (!value) return;
    QRCode.toDataURL(value, { margin: 1, width: 240, color: { dark: "#18181b", light: "#ffffff" } })
      .then(setSrc)
      .catch(() => setSrc(""));
  }, [value]);

  const size = large ? "h-28 w-28 lg:h-32 lg:w-32" : "h-16 w-16 lg:h-[72px] lg:w-[72px]";

  return (
    <div className="inline-flex w-fit flex-col items-center gap-1.5 rounded-xl border border-[var(--line)] bg-white p-2.5">
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={label} className={`rounded-md bg-white ${size}`} />
      ) : (
        <div className={`flex items-center justify-center rounded-md border border-dashed border-[var(--line)] text-[11px] text-[var(--muted)] ${size}`}>
          QR pending
        </div>
      )}
      <p className="text-center text-[11px] font-medium text-[var(--muted)]">{label}</p>
    </div>
  );
}
