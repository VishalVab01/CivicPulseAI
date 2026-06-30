import { ImpactDashboard } from "@/components/impact-dashboard";
import { getIssues } from "@/lib/store";

export default async function ImpactPage() {
  const issues = await getIssues();
  return (
    <main className="mx-auto max-w-7xl px-4 py-12">
      <div className="mb-6">
        <p className="text-sm font-black uppercase tracking-widest text-blue-600">Impact Dashboard</p>
        <h1 className="mt-2 text-4xl font-black text-slate-950">Measure civic accountability</h1>
        <p className="mt-3 max-w-2xl text-slate-600">Track verification, resolution, affected areas, and department workload with demo city analytics.</p>
      </div>
      <ImpactDashboard issues={issues} />
    </main>
  );
}
