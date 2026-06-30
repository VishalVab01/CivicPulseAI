import { VerificationBoard } from "@/components/verification-board";
import { getIssues } from "@/lib/store";

export default async function VerifyPage() {
  const issues = (await getIssues()).filter((issue) => issue.status !== "Resolved").slice(0, 12);
  return (
    <main className="mx-auto max-w-7xl px-4 py-12">
      <div className="mb-6">
        <p className="text-sm font-black uppercase tracking-widest text-blue-600">Community Verification</p>
        <h1 className="mt-2 text-4xl font-black text-slate-950">Raise the signal together</h1>
        <p className="mt-3 max-w-2xl text-slate-600">Confirm real issues, flag bad reports, and help the trust score prioritize public work.</p>
      </div>
      <VerificationBoard initialIssues={issues} />
    </main>
  );
}
