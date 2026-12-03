import profile from "@/content/profile/profile.json";

/** 확인이 필요한 항목 표시. profile.json 의 site.showTodoNotes 로 일괄 숨김 가능 */
export default function TodoNote({ children }: { children: React.ReactNode }) {
  if (!profile.site.showTodoNotes) return null;
  return (
    <p className="rounded-lg border-l-4 border-amber-400 bg-amber-50 px-3 py-1.5 text-sm text-amber-900">
      <strong className="font-semibold">TODO:</strong> {children}
    </p>
  );
}
