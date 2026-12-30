import type { ReactNode } from "react";

type IconProps = { className?: string };

function Svg({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className || "h-6 w-6"} aria-hidden="true">
      {children}
    </svg>
  );
}

export function IconEye({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="2.6" stroke="currentColor" strokeWidth="1.7" />
    </Svg>
  );
}

export function IconScore({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M5 19V9.5M12 19V5M19 19v-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </Svg>
  );
}

export function IconExplain({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M5 6.5h14v9.2H9.2L5 19.2V6.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </Svg>
  );
}

export function IconShield({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M12 3.4 19 6v5.3c0 4.3-2.9 7.4-7 8.7-4.1-1.3-7-4.4-7-8.7V6l7-2.6Z" stroke="currentColor" strokeWidth="1.7" />
    </Svg>
  );
}

export function IconUsers({ className }: IconProps) {
  return (
    <Svg className={className}>
      <circle cx="9" cy="9" r="2.4" stroke="currentColor" strokeWidth="1.7" />
      <path d="M4.5 18c.6-2.5 2.3-3.8 4.5-3.8s3.9 1.3 4.5 3.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="16.2" cy="9.4" r="2" stroke="currentColor" strokeWidth="1.7" />
    </Svg>
  );
}

export function IconLink({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M9.5 14.5 8 16a3 3 0 0 1-4.2-4.2l2.3-2.3A3 3 0 0 1 10.3 9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M14.5 9.5 16 8a3 3 0 1 1 4.2 4.2l-2.3 2.3A3 3 0 0 1 13.7 15" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </Svg>
  );
}

export function IconMail({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="3.5" y="6" width="17" height="12" rx="2" stroke="currentColor" strokeWidth="1.7" />
      <path d="m4.2 7.2 7.8 5.4 7.8-5.4" stroke="currentColor" strokeWidth="1.7" />
    </Svg>
  );
}

export function IconPrompt({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="4" y="5" width="16" height="14" rx="2.2" stroke="currentColor" strokeWidth="1.7" />
      <path d="M8 9.5h8M8 12.5h5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </Svg>
  );
}

export function IconImage({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="3.5" y="5" width="17" height="14" rx="2" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="9" cy="10" r="1.4" fill="currentColor" />
      <path d="m7 16 3.2-3.4 2.3 2.2L16 11l3 5" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </Svg>
  );
}

export function IconLock({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="5" y="11" width="14" height="9" rx="2" stroke="currentColor" strokeWidth="1.7" />
      <path d="M8.2 11V8.4a3.8 3.8 0 0 1 7.6 0V11" stroke="currentColor" strokeWidth="1.7" />
    </Svg>
  );
}

export function IconWarn({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M12 4.5 21 19.5H3L12 4.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M12 10v4.2M12 16.8v.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </Svg>
  );
}

export function iconForLabel(label: string) {
  const text = label.toLowerCase();
  if (text.includes("url") || text.includes("link") || text.includes("phishing")) return IconLink;
  if (text.includes("email") || text.includes("mail") || text.includes("invite")) return IconMail;
  if (text.includes("prompt") || text.includes("chatgpt") || text.includes("ai ")) return IconPrompt;
  if (text.includes("image") || text.includes("deepfake")) return IconImage;
  if (text.includes("admin") || text.includes("team") || text.includes("employee") || text.includes("seat") || text.includes("people")) return IconUsers;
  if (text.includes("block") || text.includes("sso") || text.includes("lock")) return IconLock;
  if (text.includes("video") || text.includes("geo") || text.includes("limit") || text.includes("not")) return IconWarn;
  if (text.includes("score") || text.includes("risk")) return IconScore;
  if (text.includes("explain") || text.includes("reason")) return IconExplain;
  if (text.includes("see") || text.includes("observe") || text.includes("overview")) return IconEye;
  return IconShield;
}
