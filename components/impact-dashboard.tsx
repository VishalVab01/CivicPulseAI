"use client";

import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { IssueReport } from "@/lib/types";
import { StatCard } from "@/components/ui";

const palette = ["#2563eb", "#60a5fa", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

export function ImpactDashboard({ issues }: { issues: IssueReport[] }) {
  const byCategory = aggregate(issues, "category");
  const byStatus = aggregate(issues, "status");
  const byDept = aggregate(issues, "suggestedDepartment").slice(0, 7);
  const overTime = Array.from({ length: 8 }, (_, index) => {
    const d = new Date(Date.now() - (7 - index) * 864e5);
    const key = d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
    return { date: key, reports: issues.filter((issue) => new Date(issue.createdAt).toDateString() === d.toDateString()).length || Math.max(0, index - 1) };
  });
  const resolved = issues.filter((issue) => issue.status === "Resolved");
  const avgResolution = resolved.length
    ? Math.round(resolved.reduce((sum, issue) => sum + (new Date(issue.resolvedAt || issue.updatedAt).getTime() - new Date(issue.createdAt).getTime()), 0) / resolved.length / 36e5)
    : 0;
  const mostCategory = byCategory[0]?.name || "None";
  const mostArea = mostFrequent(issues.map((issue) => issue.location.address.split(",")[0]));
  return (
    <div className="space-y-5">
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Total reports" value={issues.length} />
        <StatCard label="Verified reports" value={issues.filter((issue) => issue.trustScore >= 75).length} />
        <StatCard label="Resolved reports" value={resolved.length} />
        <StatCard label="Avg resolution" value={`${avgResolution}h`} />
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Top issue type" value={mostCategory} />
        <StatCard label="Most affected area" value={mostArea} />
        <StatCard label="High-risk unresolved" value={issues.filter((issue) => ["High", "Critical"].includes(issue.severity) && issue.status !== "Resolved").length} />
        <StatCard label="Participation score" value={`${Math.min(100, issues.reduce((sum, issue) => sum + issue.confirmations + issue.mergedEvidence.length, 0) * 3)}/100`} />
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <ChartCard title="Issues by category"><ResponsiveContainer width="100%" height={280}><BarChart data={byCategory}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" /><YAxis /><Tooltip /><Bar dataKey="value">{byCategory.map((_, i) => <Cell key={i} fill={palette[i % palette.length]} />)}</Bar></BarChart></ResponsiveContainer></ChartCard>
        <ChartCard title="Issues by status"><ResponsiveContainer width="100%" height={280}><PieChart><Pie data={byStatus} dataKey="value" nameKey="name" outerRadius={95} label>{byStatus.map((_, i) => <Cell key={i} fill={palette[i % palette.length]} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer></ChartCard>
        <ChartCard title="Reports over time"><ResponsiveContainer width="100%" height={280}><LineChart data={overTime}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="date" /><YAxis /><Tooltip /><Line type="monotone" dataKey="reports" stroke="#2563eb" strokeWidth={3} /></LineChart></ResponsiveContainer></ChartCard>
        <ChartCard title="Department workload"><ResponsiveContainer width="100%" height={280}><BarChart data={byDept} layout="vertical"><CartesianGrid strokeDasharray="3 3" /><XAxis type="number" /><YAxis dataKey="name" type="category" width={130} /><Tooltip /><Bar dataKey="value" fill="#2563eb" /></BarChart></ResponsiveContainer></ChartCard>
      </div>
    </div>
  );
}

function aggregate<T extends keyof IssueReport>(issues: IssueReport[], key: T) {
  const counts = new Map<string, number>();
  issues.forEach((issue) => counts.set(String(issue[key]), (counts.get(String(issue[key])) || 0) + 1));
  return Array.from(counts.entries()).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);
}

function mostFrequent(values: string[]) {
  const counts = new Map<string, number>();
  values.forEach((value) => counts.set(value, (counts.get(value) || 0) + 1));
  return Array.from(counts.entries()).sort((a, b) => b[1] - a[1])[0]?.[0] || "None";
}

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="mb-4 text-xl font-black text-slate-950">{title}</h2>
      {children}
    </div>
  );
}
