import type { PpeCategory } from "@/data/ppe-schema";

interface PpeIllustrationProps {
  readonly category: PpeCategory;
  readonly sku: string;
  readonly compact?: boolean;
}

/**
 * Clean industrial CAD schematic illustration per PPE product category.
 */
export function PpeIllustration({ category, sku, compact = false }: PpeIllustrationProps) {
  return (
    <div
      className={`relative overflow-hidden bg-slate-950 text-slate-100 select-none ${
        compact ? "h-44" : "h-64 sm:h-72"
      }`}
    >
      {/* Subtle technical blueprint grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(148,163,184,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.22) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent"
      />

      {/* Top technical callout */}
      <div className="relative z-10 flex items-center justify-between px-3.5 pt-3 text-[11px] font-mono tracking-wider text-slate-400">
        <span>CAD SPEC // {sku}</span>
        <span className="rounded border border-slate-700 bg-slate-900/90 px-1.5 py-0.5 text-[10px] text-orange-400">
          WORKX® PRO
        </span>
      </div>

      {/* Category vector schematic */}
      <div className="relative z-10 flex h-[calc(100%-2.25rem)] items-center justify-center px-6 pb-3">
        {category === "safety_footwear" && (
          <svg viewBox="0 0 260 150" className="h-full max-h-44 w-auto" role="img" aria-label="Safety boot schematic">
            <path
              d="M52 26 h54 l12 46 c16 14 44 22 76 26 c14 2 22 11 22 23 v7 H38 v-22 c0-16 6-46 14-80 Z"
              fill="#1E293B"
              stroke="#94A3B8"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            {/* Composite toe shield highlight */}
            <path
              d="M174 96 c26 3 42 12 42 25 v6 h-52 c-2-14 2-25 10-31 Z"
              fill="rgba(234,88,12,0.28)"
              stroke="#F97316"
              strokeWidth="2"
            />
            {/* Anti-penetration midsole & lugged HRO outsole */}
            <rect x="36" y="126" width="182" height="6" rx="2" fill="#F97316" />
            <path
              d="M36 132 h182 v8 h-16 l-6-4 h-14 l-6 4 h-18 l-6-4 h-14 l-6 4 H72 l-6-4 H52 l-6 4 H36 Z"
              fill="#CBD5E1"
            />
            {/* Lacing eyelets */}
            <circle cx="106" cy="42" r="2.5" fill="#F8FAFC" />
            <circle cx="111" cy="56" r="2.5" fill="#F8FAFC" />
            <circle cx="116" cy="70" r="2.5" fill="#F8FAFC" />
            <text x="168" y="84" fill="#FDBA74" fontSize="9" fontFamily="monospace">
              200J COMPOSITE
            </text>
          </svg>
        )}

        {category === "hand_protection" && (
          <svg viewBox="0 0 240 160" className="h-full max-h-44 w-auto" role="img" aria-label="Cut-resistant glove schematic">
            <path
              d="M84 142 V86 L64 68 c-6-5-5-14 2-18 c6-4 13-1 18 4 l10 10 V32 c0-6 10-6 10 0 v30 h4 V22 c0-6 11-6 11 0 v40 h4 V26 c0-6 11-6 11 0 v38 h4 V36 c0-6 10-6 10 0 v56 c0 20-10 34-16 50 H84 Z"
              fill="#1E293B"
              stroke="#94A3B8"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Nitrile foam palm grip zone */}
            <path
              d="M92 72 h52 v38 c0 12-7 22-12 30 H92 V72 Z"
              fill="rgba(56,189,248,0.2)"
              stroke="#38BDF8"
              strokeWidth="1.8"
              strokeDasharray="4 2"
            />
            {/* Ribbed wrist cuff */}
            <rect x="84" y="132" width="48" height="14" rx="2" fill="#F97316" opacity="0.85" />
            <text x="152" y="94" fill="#7DD3FC" fontSize="9" fontFamily="monospace">
              CUT A6 / 4X43F
            </text>
            <text x="152" y="107" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">
              13G HPPE NITRILE
            </text>
          </svg>
        )}

        {category === "protective_clothing" && (
          <svg viewBox="0 0 240 165" className="h-full max-h-44 w-auto" role="img" aria-label="FR coverall schematic">
            <path
              d="M94 18 h52 l28 18 l14 42 l-16 6 l-10-28 v34 l8 62 h-22 l-8-46 h-8 l-8 46 H94 l8-62 V56 l-10 28 l-16-6 l14-42 Z"
              fill="#1E3A5F"
              stroke="#94A3B8"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {/* FR Reflective bands */}
            <rect x="102" y="52" width="36" height="6" fill="#FACC15" />
            <rect x="77" y="58" width="14" height="5" transform="rotate(-18 77 58)" fill="#FACC15" />
            <rect x="149" y="54" width="14" height="5" transform="rotate(18 149 54)" fill="#FACC15" />
            <rect x="97" y="124" width="20" height="5" fill="#FACC15" />
            <rect x="123" y="124" width="20" height="5" fill="#FACC15" />
            {/* Storm flap center */}
            <line x1="120" y1="22" x2="120" y2="96" stroke="#F97316" strokeWidth="2.5" />
            <text x="164" y="128" fill="#FDBA74" fontSize="9" fontFamily="monospace">
              280 GSM FR
            </text>
          </svg>
        )}

        {category === "head_protection" && (
          <svg viewBox="0 0 250 150" className="h-full max-h-44 w-auto" role="img" aria-label="Class E hard hat schematic">
            {/* Helmet dome */}
            <path
              d="M54 102 C54 52 86 26 126 26 C166 26 196 52 198 102 Z"
              fill="#1E293B"
              stroke="#34D399"
              strokeWidth="2.4"
            />
            {/* Structural crown ridge */}
            <path
              d="M84 42 C104 30 144 30 166 44"
              fill="none"
              stroke="#F97316"
              strokeWidth="3"
              strokeLinecap="round"
            />
            {/* 30mm accessory slot */}
            <rect x="116" y="88" width="20" height="7" rx="2" fill="#0F172A" stroke="#94A3B8" strokeWidth="1.5" />
            {/* Front peak & brim */}
            <path d="M42 102 H214 l-10 10 H50 Z" fill="#F97316" />
            {/* 6-point ratchet harness hint */}
            <path d="M74 112 c12 12 82 12 96 0" fill="none" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4 3" />
            <text x="150" y="136" fill="#6EE7B7" fontSize="9" fontFamily="monospace">
              CLASS E · 440Vac
            </text>
          </svg>
        )}
      </div>
    </div>
  );
}
