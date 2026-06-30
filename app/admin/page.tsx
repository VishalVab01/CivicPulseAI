import { AdminDashboard } from "@/components/admin-dashboard";
import { getIssues, priorityIssues } from "@/lib/store";

export default async function AdminPage() {
  const issues = await getIssues();
  const priority = await priorityIssues();
  return (
    <main className="mx-auto max-w-7xl px-4 py-12">
      <div className="mb-6">
        <p className="text-sm font-black uppercase tracking-widest text-blue-600">Admin Dashboard</p>
        <h1 className="mt-2 text-4xl font-black text-slate-950">Prioritize, assign, resolve</h1>
        <p className="mt-3 max-w-2xl text-slate-600">A clean operations workspace for severity sorting, department routing, AI notes, and status updates.</p>
      </div>
      <AdminDashboard issues={issues} priority={priority.slice(0, 10)} />
    </main>
  );
}
