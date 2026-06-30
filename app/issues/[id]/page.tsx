import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { SeverityBadge, StatCard, StatusBadge } from "@/components/ui";
import { getIssue } from "@/lib/store";

export default async function IssueDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const issue = await getIssue(id);
  if (!issue) notFound();
  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      <Link href="/map" className="inline-flex items-center gap-2 text-sm font-black text-slate-600 hover:text-blue-700"><ArrowLeft size={16} /> Back to map</Link>
      <div className="mt-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-4xl font-black text-slate-950">{issue.title}</h1>
            <p className="mt-3 max-w-3xl leading-7 text-slate-600">{issue.summary}</p>
          </div>
          <div className="flex gap-2"><SeverityBadge severity={issue.severity} /><StatusBadge status={issue.status} /></div>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          <StatCard label="Civic Trust Score" value={`${issue.trustScore}/100`} />
          <StatCard label="AI confidence" value={`${issue.confidence}%`} />
          <StatCard label="Confirmations" value={issue.confirmations} />
          <StatCard label="Merged evidence" value={issue.mergedEvidence.length} />
        </div>
        <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_320px]">
          <section>
            <h2 className="text-xl font-black text-slate-950">Public timeline</h2>
            <div className="mt-4 space-y-4">
              {issue.timeline.map((event, index) => (
                <div key={`${event.label}-${index}`} className="relative border-l-2 border-blue-200 pl-5">
                  <span className="absolute -left-[9px] top-1 h-4 w-4 rounded-full border-2 border-white bg-blue-600" />
                  <p className="font-black text-slate-950">{event.label}</p>
                  <p className="text-sm text-slate-600">{event.description}</p>
                  <p className="mt-1 text-xs font-bold text-slate-400">{new Date(event.at).toLocaleString()}</p>
                </div>
              ))}
            </div>
          </section>
          <aside className="space-y-4">
            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="text-sm font-black text-slate-500">Department</p>
              <p className="mt-1 font-black text-slate-950">{issue.suggestedDepartment}</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="text-sm font-black text-slate-500">Public risk</p>
              <p className="mt-1 text-sm leading-6 text-slate-700">{issue.publicRisk}</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="text-sm font-black text-slate-500">Recommended action</p>
              <p className="mt-1 text-sm leading-6 text-slate-700">{issue.recommendedAction}</p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
