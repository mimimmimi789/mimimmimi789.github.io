import type { ProjectStatus } from "@/types/content";
import { STATUS_LABEL } from "@/lib/status";

const STYLE: Record<ProjectStatus, string> = {
  completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  "results-obtained": "bg-brand-50 text-brand-700 border-brand-200",
  "in-progress": "bg-sky-50 text-sky-700 border-sky-200",
  planning: "bg-slate-50 text-slate-600 border-slate-200",
};

export default function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${STYLE[status]}`}>
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-current" />
      {STATUS_LABEL[status].ko}
    </span>
  );
}
