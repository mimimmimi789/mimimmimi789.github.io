"use client";

/** 브라우저 인쇄 대화상자 열기 (PDF로 저장 가능) */
export default function PrintButton({ className = "btn-secondary" }: { className?: string }) {
  return (
    <button type="button" onClick={() => window.print()} className={`no-print ${className}`}>
      Print / Save as PDF
    </button>
  );
}
