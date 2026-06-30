"use client";

import { Bot, ClipboardCheck, Loader2, Save } from "lucide-react";
import { useMemo, useState } from "react";
import type { IssueReport } from "@/lib/types";
import { IssueCard, StatCard } from "@/components/ui";
import dynamic from "next/dynamic";

const CivicMap = dynamic(() => import("@/components/civic-map").then((m) => m.CivicMap), { ssr: false });
const statuses: IssueReport["status"][] = ["Reported", "Verified", "Assigned", "In Progress", "Resolved"];

export function AdminDashboard({ issues: initialIssues, priority }: { issues: IssueReport[]; priority: IssueReport[] }) {
  const [issues, setIssues] = useState(initialIssues);
  const [selectedId, setSelectedId] = useState(priority[0]?._id || initialIssues[0]?._id);
  const [note, setNote] = useState("");
  const [loadingNote, setLoadingNote] = useState(false);
  const selected = issues.find((issue) => issue._id === selectedId) || issues[0];
  const departmentData = useMemo(() => {
    const counts = new Map<string, number>();
    issues.forEach((issue) => counts.set(issue.suggestedDepartment, (counts.get(issue.suggestedDepartment) || 0) + 1));
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]).slice(0, 5);
  }, [issues]);

  async function patch(update: Partial<IssueReport>) {
    if (!selected) return;
    const res = await fetch(`/api/issues/${selected._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(update)
    });
    const updated = await res.json();
    setIssues((rows) => rows.map((issue) => (issue._id === updated._id ? updated : issue)));
  }

  async function generateNote() {
    if (!selected) return;
    setLoadingNote(true);
    const res = await fetch(`/api/issues/${selected._id}/note`, { method: "POST" });
    const data = await res.json();
    setNote(data.note);
    setLoadingNote(false);
  }

  if (!selected) return <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center font-bold text-slate-500">No reports yet. Load demo data from the landing page.</div>;

  return (
    <div className="space-y-5">
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Total reports" value={issues.length} />
        <StatCard label="Unresolved" value={issues.filter((issue) => issue.status !== "Resolved").length} />
        <StatCard label="High risk" value={issues.filter((issue) => ["High", "Critical"].includes(issue.severity) && issue.status !== "Resolved").length} />
        <StatCard label="Avg trust" value={Math.round(issues.reduce((sum, issue) => sum + issue.trustScore, 0) / Math.max(1, issues.length))} />
      </div>
      <div className="grid gap-5 lg:grid-cols-[370px_1fr]">
        <aside className="space-y-3">
          <h2 className="text-xl font-black text-slate-950">Priority Queue</h2>
          {priority.map((issue) => (
            <button key={issue._id} onClick={() => setSelectedId(issue._id)} className="w-full text-left">
              <IssueCard issue={issues.find((row) => row._id === issue._id) || issue} compact />
            </button>
          ))}
        </aside>
        <section className="space-y-5">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="grid gap-5 lg:grid-cols-[1fr_330px]">
              <div>
                <h2 className="text-2xl font-black text-slate-950">{selected.title}</h2>
                <p className="mt-2 text-slate-600">{selected.summary}</p>
                <div className="mt-4 h-[320px] overflow-hidden rounded-2xl border border-slate-200">
                  <CivicMap issues={[selected]} activeId={selected._id} />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-sm font-black text-slate-700">Status management</label>
                <select value={selected.status} onChange={(event) => patch({ status: event.target.value as IssueReport["status"] })} className="w-full rounded-2xl border border-slate-200 px-3 py-2 font-semibold">
                  {statuses.map((status) => <option key={status}>{status}</option>)}
                </select>
                <label className="text-sm font-black text-slate-700">Assign department</label>
                <input value={selected.suggestedDepartment} onChange={(event) => patch({ suggestedDepartment: event.target.value })} className="w-full rounded-2xl border border-slate-200 px-3 py-2" />
                <button onClick={generateNote} className="flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-4 py-3 font-black text-white shadow-lg shadow-blue-600/20">
                  {loadingNote ? <Loader2 className="animate-spin" size={18} /> : <Bot size={18} />}
                  Generate Department Note
                </button>
                <textarea value={note} onChange={(event) => setNote(event.target.value)} rows={6} className="w-full rounded-2xl border border-slate-200 p-3 text-sm" placeholder="Internal note..." />
                <button onClick={() => patch({ internalNote: note })} className="flex w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-4 py-3 font-black text-white"><Save size={18} /> Save note</button>
                <button onClick={() => patch({ status: "Resolved", resolutionProof: "Resolution proof uploaded by field team." })} className="flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-4 py-3 font-black text-white"><ClipboardCheck size={18} /> Mark resolved</button>
              </div>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="font-black text-slate-950">Department-wise reports</h3>
              <div className="mt-4 space-y-3">
                {departmentData.map(([dept, count]) => (
                  <div key={dept}>
                    <div className="flex justify-between text-sm font-bold text-slate-600"><span>{dept}</span><span>{count}</span></div>
                    <div className="mt-1 h-2 rounded-full bg-slate-100"><div className="h-2 rounded-full bg-blue-600" style={{ width: `${(count / issues.length) * 100}%` }} /></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="font-black text-slate-950">Recent reports</h3>
              <div className="mt-4 space-y-3">
                {issues.slice(0, 5).map((issue) => <IssueCard key={issue._id} issue={issue} compact />)}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
