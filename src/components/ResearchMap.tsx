import Link from "next/link";
import type { Locale } from "@/types/content";
import { lp } from "@/lib/i18n";

/**
 * 홈 "Research at a Glance" 개념도.
 * 관측(Observe) → 연결·모델링(Connect & Model) → 정보 제공(Deliver)의 흐름으로 프로젝트를 묶어 보여 줍니다.
 * 수치나 결과값은 넣지 않는 개념 그림입니다.
 */

const TXT = {
  en: {
    steps: ["Observe", "Connect & Model", "Deliver"],
    stepSub: ["Heterogeneous monitoring data", "Structure-aware data-driven models", "Information people can act on"],
    inputs: [
      { t: "Sparse grab samples", d: "National WQ network · weekly SS" },
      { t: "High-frequency sensors", d: "Automatic monitoring network (AUTO)" },
      { t: "Hydro-meteorology", d: "Rainfall · water level · forecasts" },
    ],
    legend: ["Automatic sensor", "Grab sample", "Matched pair"],
    core: "River network",
    coreSub: "links stations by upstream–downstream connectivity",
    methods: ["Station matching", "SVD", "Transfer learning", "Masking & walk-forward validation"],
    outputs: [
      { t: "Reconstructed time series", d: "Han River TP", slug: "han-river-water-quality-reconstruction" },
      { t: "Daily forecasts & dashboard", d: "Naerincheon SS", slug: "naerincheon-ss-forecasting" },
      { t: "Risk indicators & guidance", d: "Tancheon algal bloom · Yongin heavy rain", slug: "tancheon-algal-bloom-potential", slug2: "yongin-heavy-rain-route-dashboard" },
    ],
    base: "Engineering foundation",
    baseItems: [
      { t: "Wastewater process design (PN/A)", slug: "pna-livestock-wastewater-design" },
      { t: "Air pollution control design (ESP)", slug: "yeongheung-esp-design" },
      { t: "Vision-based water level (planning)", slug: "vision-water-region-segmentation" },
    ],
    aria: "Concept diagram of my research: observe, connect and model, deliver",
  },
  ko: {
    steps: ["Observe", "Connect & Model", "Deliver"],
    stepSub: ["측정 방식이 다른 관측자료", "하천 구조를 고려한 데이터 기반 모델", "활용 가능한 정보"],
    inputs: [
      { t: "저빈도 채수 자료", d: "국가수질측정망 · 주 1회 SS" },
      { t: "고빈도 자동측정", d: "수질자동측정망 (AUTO)" },
      { t: "수문·기상 자료", d: "강우 · 수위 · 예보" },
    ],
    legend: ["자동측정", "채수 지점", "대응 관계"],
    core: "하천 네트워크",
    coreSub: "상·하류 연결성으로 관측소를 연결",
    methods: ["대응 지점 매칭", "SVD", "전이학습", "마스킹·전진검증"],
    outputs: [
      { t: "수질 시계열 복원", d: "한강 총인(TP)", slug: "han-river-water-quality-reconstruction" },
      { t: "일별 예측과 대시보드", d: "내린천 부유물질(SS)", slug: "naerincheon-ss-forecasting" },
      { t: "위험 지표와 안내", d: "탄천 녹조 · 용인 호우", slug: "tancheon-algal-bloom-potential", slug2: "yongin-heavy-rain-route-dashboard" },
    ],
    base: "Engineering foundation",
    baseItems: [
      { t: "하폐수 처리 공정 설계 (PN/A)", slug: "pna-livestock-wastewater-design" },
      { t: "대기오염 방지시설 설계 (ESP)", slug: "yeongheung-esp-design" },
      { t: "영상 기반 수위 측정 (기획)", slug: "vision-water-region-segmentation" },
    ],
    aria: "연구 개념도: 관측, 연결과 모델링, 정보 제공",
  },
} as const;

const STROKE = "#2b6be6";

/* ---------- 작은 그림(glyph) ---------- */
function GlyphSparse() {
  return (
    <svg viewBox="0 0 120 36" className="h-9 w-full" aria-hidden>
      <line x1="2" y1="30" x2="118" y2="30" stroke="#dbe4f3" strokeWidth="1.5" />
      {[[10, 20], [42, 14], [74, 22], [106, 12]].map(([x, y]) => (
        <g key={x}>
          <line x1={x} y1={30} x2={x} y2={y} stroke="#c7d7f5" strokeWidth="1" strokeDasharray="2 2" />
          <circle cx={x} cy={y} r="3.5" fill="#fff" stroke={STROKE} strokeWidth="2" />
        </g>
      ))}
    </svg>
  );
}
function GlyphDense() {
  return (
    <svg viewBox="0 0 120 36" className="h-9 w-full" aria-hidden>
      <path d="M2 22 L8 18 L14 21 L20 15 L26 19 L32 13 L38 17 L44 12 L50 18 L56 20 L62 14 L68 19 L74 23 L80 17 L86 21 L92 14 L98 16 L104 11 L110 15 L118 13" fill="none" stroke={STROKE} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M2 28 L10 26 L18 29 L26 25 L34 27 L42 24 L50 27 L58 25 L66 28 L74 26 L82 29 L90 25 L98 27 L106 24 L118 26" fill="none" stroke="#8cb4f8" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}
function GlyphHydro() {
  return (
    <svg viewBox="0 0 120 36" className="h-9 w-full" aria-hidden>
      {[6, 18, 30, 42, 54, 66, 78, 90, 102, 114].map((x, i) => (
        <rect key={x} x={x - 3} y={2} width="6" height={[4, 9, 16, 11, 5, 2, 7, 13, 6, 3][i]} rx="1.5" fill="#8cb4f8" />
      ))}
      <path d="M2 31 C 20 31, 30 30, 42 26 S 60 20, 72 24 S 96 31, 118 30" fill="none" stroke={STROKE} strokeWidth="1.8" />
    </svg>
  );
}
function GlyphRecon() {
  return (
    <svg viewBox="0 0 120 36" className="h-9 w-full" aria-hidden>
      <path d="M2 24 C 14 18, 22 14, 32 16 S 50 26, 62 22 S 84 10, 96 14 S 112 20, 118 18" fill="none" stroke={STROKE} strokeWidth="2" />
      {[[12, 19.5], [52, 23.6], [96, 14]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="3.5" fill="#fff" stroke="#1b45a0" strokeWidth="2" />
      ))}
    </svg>
  );
}
function GlyphForecast() {
  return (
    <svg viewBox="0 0 120 36" className="h-9 w-full" aria-hidden>
      <path d="M78 18 L118 8 L118 30 L78 22 Z" fill="#dce8fe" />
      <path d="M2 26 L14 24 L26 25 L38 20 L50 22 L62 17 L78 20" fill="none" stroke={STROKE} strokeWidth="2" strokeLinejoin="round" />
      <path d="M78 20 L98 17 L118 19" fill="none" stroke={STROKE} strokeWidth="2" strokeDasharray="4 3" />
      <line x1="78" y1="4" x2="78" y2="33" stroke="#bcd3fc" strokeWidth="1" />
    </svg>
  );
}
function GlyphRisk() {
  return (
    <svg viewBox="0 0 120 36" className="h-9 w-full" aria-hidden>
      <path d="M4 30 C 24 26, 30 12, 52 14 S 84 30, 116 22" fill="none" stroke="#c7d7f5" strokeWidth="5" strokeLinecap="round" />
      <path d="M4 30 C 24 26, 30 12, 52 14" fill="none" stroke={STROKE} strokeWidth="2" />
      <g transform="translate(60 4)">
        <path d="M10 0 L20 18 L0 18 Z" fill="#d97a1f" />
        <rect x="9" y="5" width="2" height="7" rx="1" fill="#fff" />
        <circle cx="10" cy="14.5" r="1.2" fill="#fff" />
      </g>
      <circle cx="98" cy="25" r="4" fill={STROKE} />
    </svg>
  );
}

function RiverNetwork() {
  // 지류가 본류로 합쳐지는 하천망 + 관측소(원)
  return (
    <svg viewBox="0 0 220 150" className="mx-auto h-auto w-full max-w-[260px]" aria-hidden>
      <defs>
        <linearGradient id="rm-river" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8cb4f8" />
          <stop offset="1" stopColor="#2b6be6" />
        </linearGradient>
      </defs>
      {/* 본류: 좌상 → 우하, 지류 두 개가 합류 */}
      <path d="M14 18 C 50 34, 70 46, 96 60 S 150 96, 210 138" fill="none" stroke="url(#rm-river)" strokeWidth="6" strokeLinecap="round" />
      <path d="M200 12 C 182 36, 160 54, 128 78" fill="none" stroke="url(#rm-river)" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M22 128 C 40 108, 56 84, 72 50" fill="none" stroke="url(#rm-river)" strokeWidth="3" strokeLinecap="round" />
      {/* 대응 관계(점선) */}
      <path d="M40 30 Q 70 22 72 50" fill="none" stroke="#d97a1f" strokeWidth="1.8" strokeDasharray="3 3" />
      <path d="M162 112 Q 196 108 196 128" fill="none" stroke="#d97a1f" strokeWidth="1.8" strokeDasharray="3 3" />
      {/* 관측소: 채운 원 = 고빈도 자동측정, 빈 원 = 저빈도 채수 */}
      {[[40, 30, 1], [72, 50, 0], [176, 40, 0], [36, 110, 1], [128, 78, 1], [162, 112, 0], [196, 128, 1]].map(([x, y, f], i) => (
        <circle key={i} cx={x} cy={y} r="6" fill={f ? "#2b6be6" : "#fff"} stroke="#1b45a0" strokeWidth="2" />
      ))}
    </svg>
  );
}

const INPUT_GLYPHS = [GlyphSparse, GlyphDense, GlyphHydro];
const OUTPUT_GLYPHS = [GlyphRecon, GlyphForecast, GlyphRisk];

function StepHead({ n, title, sub }: { n: number; title: string; sub: string }) {
  return (
    <div className="mb-4 flex items-baseline gap-3">
      <span className="text-xs font-medium text-brand-500">{String(n).padStart(2, "0")}</span>
      <div>
        <p className="text-lg font-semibold tracking-tight text-ink">{title}</p>
        <p className="text-xs text-slate-500">{sub}</p>
      </div>
    </div>
  );
}

function Arrow() {
  return (
    <div aria-hidden className="flex items-center justify-center text-brand-300">
      <svg viewBox="0 0 24 24" className="h-7 w-7 rotate-90 lg:rotate-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 12h15M13 6l6 6-6 6" />
      </svg>
    </div>
  );
}

export default function ResearchMap({ locale }: { locale: Locale }) {
  const T = TXT[locale];
  const href = (slug: string) => lp(locale, `/research/${slug}/`);

  return (
    <figure aria-label={T.aria} className="panel relative overflow-hidden p-5 sm:p-8">
      <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[radial-gradient(closest-side,rgb(140_180_248_/_0.35),transparent)]" />
      <div className="relative grid gap-4 lg:grid-cols-[1fr_auto_1.05fr_auto_1fr] lg:items-stretch">
        {/* 01 Observe */}
        <div>
          <StepHead n={1} title={T.steps[0]} sub={T.stepSub[0]} />
          <ul className="space-y-3">
            {T.inputs.map((x, i) => {
              const G = INPUT_GLYPHS[i];
              return (
                <li key={x.t} className="glass px-4 py-3">
                  <G />
                  <p className="mt-1.5 text-sm font-medium text-ink">{x.t}</p>
                  <p className="text-xs text-slate-500">{x.d}</p>
                </li>
              );
            })}
          </ul>
        </div>

        <Arrow />

        {/* 02 Connect & Model */}
        <div className="flex flex-col">
          <StepHead n={2} title={T.steps[1]} sub={T.stepSub[1]} />
          <div className="glass flex flex-1 flex-col justify-between gap-4 px-4 py-5">
            <div>
              <RiverNetwork />
              <p className="mt-2 text-center text-sm font-medium text-ink">{T.core}</p>
              <p className="text-center text-xs text-slate-500">{T.coreSub}</p>
              <ul aria-hidden className="mt-2 flex flex-wrap justify-center gap-x-3 gap-y-1 text-[11px] text-slate-500">
                <li className="flex items-center gap-1"><span className="inline-block h-2.5 w-2.5 rounded-full border-2 border-brand-700 bg-brand-500" />{T.legend[0]}</li>
                <li className="flex items-center gap-1"><span className="inline-block h-2.5 w-2.5 rounded-full border-2 border-brand-700 bg-white" />{T.legend[1]}</li>
                <li className="flex items-center gap-1"><span className="inline-block w-4 border-t-2 border-dashed border-[#d97a1f]" />{T.legend[2]}</li>
              </ul>
            </div>
            <ul className="flex flex-wrap justify-center gap-1.5">
              {T.methods.map((m) => (
                <li key={m} className="rounded-full border border-brand-100 bg-brand-50/80 px-2.5 py-1 text-xs font-medium text-brand-700">{m}</li>
              ))}
            </ul>
          </div>
        </div>

        <Arrow />

        {/* 03 Deliver */}
        <div>
          <StepHead n={3} title={T.steps[2]} sub={T.stepSub[2]} />
          <ul className="space-y-3">
            {T.outputs.map((x, i) => {
              const G = OUTPUT_GLYPHS[i];
              return (
                <li key={x.t} className="glass group relative px-4 py-3 transition-shadow hover:shadow-[0_14px_40px_-14px_rgb(43_107_230_/_0.45)]">
                  <G />
                  <p className="mt-1.5 text-sm font-medium text-ink">
                    <Link href={href(x.slug)} className="after:absolute after:inset-0 group-hover:text-brand-600">{x.t}</Link>
                  </p>
                  <p className="text-xs text-slate-500">{x.d} <span className="text-brand-500">→</span></p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Foundation */}
      <div className="relative mt-6 flex flex-col gap-3 border-t border-brand-100 pt-5 sm:flex-row sm:items-center">
        <p className="shrink-0 text-xs font-medium uppercase tracking-[0.2em] text-brand-600">{T.base}</p>
        <ul className="flex flex-wrap gap-2">
          {T.baseItems.map((b) => (
            <li key={b.slug}>
              <Link href={href(b.slug)} className="keyword !px-2.5 !py-1 hover:border-brand-200 hover:text-brand-700">{b.t}</Link>
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}
