"use client";

import dynamic from "next/dynamic";
import { Filter } from "lucide-react";
import { useMemo, useState } from "react";
import { IssueCard } from "@/components/ui";
import type { IssueReport } from "@/lib/types";

const CivicMap = dynamic(() => import("@/components/civic-map").then((m) => m.CivicMap), {
  ssr: false,
  loading: () => <div className="flex h-[520px] items-center justify-center rounded-3xl bg-slate-100 text-sm font-bold text-slate-500">Loading live map...</div>
});

export function MapShell({ issues }: { issues: IssueReport[] }) {
  const [category, setCategory] = useState("All");
  const [severity, setSeverity] = useState("All");
  const [status, setStatus] = useState("All");
  const [verified, setVerified] = useState("All");
  const filtered = useMemo(
    () =>
      issues.filter((issue) => {
        if (category !== "All" && issue.category !== category) return false;
        if (severity !== "All" && issue.severity !== severity) return false;
        if (status !== "All" && issue.status !== status) return false;
        if (verified === "Verified" && issue.trustScore < 75) return false;
        if (verified === "Unverified" && issue.trustScore >= 75) return false;
        return true;
      }),
    [issues, category, severity, status, verified]
  );
  const categories = ["All", ...Array.from(new Set(issues.map((issue) => issue.category)))];
  const selectClass = "rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm";
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_390px]">
      <section className="rounded-3xl border border-slate-200 bg-white p-3 shadow-sm">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-2 text-sm font-black text-slate-800">
            <Filter size={16} />
            Filters
          </span>
          <select value={category} onChange={(event) => setCategory(event.target.value)} className={selectClass}>
            {categories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
          <select value={severity} onChange={(event) => setSeverity(event.target.value)} className={selectClass}>
            {["All", "Low", "Medium", "High", "Critical"].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
          <select value={status} onChange={(event) => setStatus(event.target.value)} className={selectClass}>
            {["All", "Reported", "Verified", "Assigned", "In Progress", "Resolved"].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
          <select value={verified} onChange={(event) => setVerified(event.target.value)} className={selectClass}>
            {["All", "Verified", "Unverified"].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>
        <CivicMap issues={filtered} />
      </section>
      <aside className="space-y-3">
        <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm font-semibold text-slate-500">Visible issues</p>
          <p className="text-3xl font-black text-slate-950">{filtered.length}</p>
        </div>
        <div className="max-h-[590px] space-y-3 overflow-y-auto pr-1">
          {filtered.map((issue) => (
            <IssueCard key={issue._id} issue={issue} compact />
          ))}
        </div>
      </aside>
    </div>
  );
}
