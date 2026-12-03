// 간단한 선형 아이콘 (장식용, aria-hidden)
const PATHS: Record<string, string> = {
  drop: "M12 3.5c-3 4-6 7.2-6 10.5a6 6 0 0 0 12 0c0-3.3-3-6.5-6-10.5Z",
  chart: "M4 19h16M7 16v-5M12 16V7M17 16v-8",
  wave: "M3 9c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 15c2-2 4-2 6 0s4 2 6 0 4-2 6 0",
  network: "M6 6h.01M18 6h.01M12 18h.01M6 6l6 12 6-12M6 6h12",
  layers: "m12 4 8 4-8 4-8-4 8-4Zm-8 8 8 4 8-4M4 16l8 4 8-4",
  clock: "M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  doc: "M7 3h7l5 5v13H7V3Zm7 0v5h5M10 13h6M10 17h6",
  code: "m9 8-4 4 4 4m6-8 4 4-4 4",
  map: "M9 4 4 6v14l5-2 6 2 5-2V4l-5 2-6-2Zm0 0v14m6-12v14",
  eye: "M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Zm9.5 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  award: "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12Zm-3.5-1.2L7 21l5-2.5 5 2.5-1.5-7.2",
  spark: "M12 3v4m0 10v4M3 12h4m10 0h4M6 6l2.5 2.5m7 7L18 18M6 18l2.5-2.5m7-7L18 6",
  mail: "M4 6h16v12H4V6Zm0 0 8 7 8-7",
  arrow: "M5 12h14m-5-5 5 5-5 5",
};

export default function Icon({ name, className = "h-4.5 w-4.5" }: { name: keyof typeof PATHS | string; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d={PATHS[name] ?? PATHS.doc} />
    </svg>
  );
}
