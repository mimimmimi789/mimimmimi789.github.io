"use client";

import { useEffect } from "react";

/** 한국어 페이지에서 <html lang>을 바꿔 줍니다 (정적 내보내기라 루트 레이아웃은 하나). */
export default function HtmlLang({ lang }: { lang: string }) {
  useEffect(() => {
    const prev = document.documentElement.lang;
    document.documentElement.lang = lang;
    return () => { document.documentElement.lang = prev; };
  }, [lang]);
  return null;
}
