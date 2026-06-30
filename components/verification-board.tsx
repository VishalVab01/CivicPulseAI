"use client";

import { CheckCircle2, ImagePlus, ThumbsDown, Wrench } from "lucide-react";
import { useState } from "react";
import { IssueCard } from "@/components/ui";
import type { IssueReport, VerificationType } from "@/lib/types";

export function VerificationBoard({ initialIssues }: { initialIssues: IssueReport[] }) {
  const [issues, setIssues] = useState(initialIssues);
  const [comment, setComment] = useState("Confirmed by nearby resident.");

  async function verify(id: string, type: VerificationType) {
    const res = await fetch(`/api/issues/${id}/verify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, comment })
    });
    const updated = await res.json();
    setIssues((rows) => rows.map((issue) => (issue._id === id ? updated : issue)));
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[360px_1fr]">
      <aside className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-xl font-black text-slate-950">Verification action</h2>
        <textarea value={comment} onChange={(event) => setComment(event.target.value)} rows={5} className="mt-4 w-full rounded-2xl border border-slate-200 p-3 text-sm outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-100" />
        <div className="mt-4 flex items-center gap-2 rounded-2xl bg-slate-50 p-3 text-sm font-semibold text-slate-600">
          <ImagePlus size={18} />
          Supporting photo upload can be attached from report flow or future mobile capture.
        </div>
      </aside>
      <section className="grid gap-4 md:grid-cols-2">
        {issues.map((issue) => (
          <div key={issue._id} className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
            <IssueCard issue={issue} compact />
            <div className="mt-4 grid grid-cols-3 gap-2">
              <button onClick={() => verify(issue._id, "confirm")} className="flex items-center justify-center gap-2 rounded-full bg-blue-600 px-3 py-2 text-sm font-black text-white"><CheckCircle2 size={16} /> Exists</button>
              <button onClick={() => verify(issue._id, "reject")} className="flex items-center justify-center gap-2 rounded-full bg-red-500 px-3 py-2 text-sm font-black text-white"><ThumbsDown size={16} /> Fake</button>
              <button onClick={() => verify(issue._id, "fixed")} className="flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-3 py-2 text-sm font-black text-white"><Wrench size={16} /> Fixed</button>
            </div>
            <div className="mt-4 grid grid-cols-4 gap-2 text-center">
              <Mini label="Trust" value={issue.trustScore} />
              <Mini label="AI" value={issue.confidence} />
              <Mini label="Yes" value={issue.confirmations} />
              <Mini label="Fake" value={issue.rejections} />
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

function Mini({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl bg-slate-50 p-2">
      <p className="text-xs font-bold text-slate-500">{label}</p>
      <p className="text-lg font-black text-slate-950">{value}</p>
    </div>
  );
}
