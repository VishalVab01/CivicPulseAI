import Link from "next/link";
import type { IssueReport, Severity } from "@/lib/types";
import { cn, formatAge, severityTone, statusTone } from "@/lib/utils";

export function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold ring-1", className)}>{children}</span>;
}

export function SeverityBadge({ severity }: { severity: Severity }) {
  return <Badge className={severityTone(severity)}>{severity}</Badge>;
}

export function StatusBadge({ status }: { status: IssueReport["status"] }) {
  return <Badge className={statusTone(status)}>{status}</Badge>;
}

export function StatCard({ label, value, hint }: { label: string; value: string | number; hint?: string }) {
  return (
    <div data-animate="card" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-200">
      <p className="text-sm font-semibold text-slate-500">{label}</p>
      <p data-count={String(value)} className="mt-2 text-3xl font-black text-slate-950">{value}</p>
      {hint && <p className="mt-1 text-sm text-slate-500">{hint}</p>}
    </div>
  );
}

export function IssueCard({ issue, compact = false }: { issue: IssueReport; compact?: boolean }) {
  return (
    <Link data-animate="card" href={`/issues/${issue._id}`} className="block rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-blue-200">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-black text-slate-950">{issue.title}</h3>
          <p className={cn("mt-1 text-sm text-slate-600", compact && "line-clamp-2")}>{issue.summary}</p>
        </div>
        <span className="rounded-lg bg-blue-50 px-2 py-1 text-xs font-black text-blue-700 ring-1 ring-blue-200">{issue.trustScore}</span>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <SeverityBadge severity={issue.severity} />
        <StatusBadge status={issue.status} />
        <Badge className="bg-white text-slate-600 ring-slate-200">{issue.category}</Badge>
      </div>
      <div className="mt-3 flex items-center justify-between text-xs font-semibold text-slate-500">
        <span>{issue.location.address}</span>
        <span>{formatAge(issue.createdAt)}</span>
      </div>
    </Link>
  );
}

export function SkeletonBlock({ className }: { className?: string }) {
  return <div className={cn("skeleton relative overflow-hidden rounded-lg bg-slate-200 after:absolute after:inset-y-0 after:left-0 after:w-1/2 after:-translate-x-full after:bg-gradient-to-r after:from-transparent after:via-white/60 after:to-transparent", className)} />;
}
