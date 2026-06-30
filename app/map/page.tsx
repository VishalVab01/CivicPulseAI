import { MapShell } from "@/components/map-shell";
import { getIssues } from "@/lib/store";

export default async function MapPage() {
  const issues = await getIssues();
  return (
    <main className="mx-auto max-w-7xl px-4 py-12">
      <div className="mb-6">
        <p className="text-sm font-black uppercase tracking-widest text-blue-600">Live Civic Map</p>
        <h1 className="mt-2 text-4xl font-black text-slate-950">Hyperlocal issue intelligence</h1>
        <p className="mt-3 max-w-2xl text-slate-600">Filter real civic reports by category, severity, status, and public trust signal.</p>
      </div>
      <MapShell issues={issues} />
    </main>
  );
}
