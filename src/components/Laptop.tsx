// src/components/Laptop.tsx
// Ilustração vetorial do produto de exemplo. Troque por uma foto real do seu produto.

interface LaptopProps {
  className?: string;
  /** Cor de destaque da tela. */
  accent?: string;
  /** Cor do corpo do notebook. */
  body?: string;
}

export default function Laptop({
  className = "",
  accent = "#c6ff3d",
  body = "#1d1d1f",
}: LaptopProps) {
  return (
    <svg
      viewBox="0 0 640 400"
      role="img"
      aria-label="Ilustração do notebook de exemplo"
      className={className}
    >
      <defs>
        <linearGradient id="lp-screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0d1117" />
          <stop offset="1" stopColor="#05070a" />
        </linearGradient>
        <radialGradient id="lp-glow" cx="0.3" cy="0.35" r="0.8">
          <stop offset="0" stopColor={accent} stopOpacity="0.55" />
          <stop offset="0.5" stopColor={accent} stopOpacity="0.08" />
          <stop offset="1" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="lp-base" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9d9de" />
          <stop offset="1" stopColor="#8e8e95" />
        </linearGradient>
        <linearGradient id="lp-shine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.12" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Tampa */}
      <rect x="92" y="18" width="456" height="300" rx="16" fill={body} />
      <rect x="104" y="30" width="432" height="270" rx="6" fill="url(#lp-screen)" />
      <rect x="104" y="30" width="432" height="270" rx="6" fill="url(#lp-glow)" />

      {/* Interface fictícia na tela */}
      <g opacity="0.9">
        <rect x="128" y="56" width="120" height="10" rx="5" fill="#ffffff" opacity="0.7" />
        <rect x="128" y="76" width="200" height="22" rx="6" fill="#ffffff" opacity="0.9" />
        <rect x="128" y="106" width="160" height="22" rx="6" fill={accent} />
        <rect x="128" y="150" width="180" height="8" rx="4" fill="#ffffff" opacity="0.35" />
        <rect x="128" y="166" width="150" height="8" rx="4" fill="#ffffff" opacity="0.35" />
        <rect x="128" y="200" width="96" height="28" rx="14" fill={accent} />
        <rect x="350" y="70" width="160" height="200" rx="12" fill="#ffffff" opacity="0.06" />
        <circle cx="430" cy="150" r="46" fill="none" stroke={accent} strokeWidth="6" opacity="0.85" />
        <path d="M398 232h64" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="8" strokeLinecap="round" />
      </g>
      <rect x="104" y="30" width="432" height="270" rx="6" fill="url(#lp-shine)" />
      <circle cx="320" cy="24" r="2.5" fill="#3a3a3d" />

      {/* Base */}
      <path d="M40 330h560l-22 34a14 14 0 0 1-12 7H74a14 14 0 0 1-12-7z" fill="url(#lp-base)" />
      <rect x="40" y="318" width="560" height="14" rx="4" fill="#c4c4ca" />
      <rect x="270" y="318" width="100" height="7" rx="3.5" fill="#9a9aa1" />
    </svg>
  );
}
