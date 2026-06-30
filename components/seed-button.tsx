"use client";

import { useRouter } from "next/navigation";
import { DatabaseZap } from "lucide-react";
import { useState } from "react";

export function SeedButton() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  async function seed() {
    setLoading(true);
    await fetch("/api/seed", { method: "POST" });
    setLoading(false);
    router.refresh();
  }
  return (
    <button onClick={seed} disabled={loading} className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-black text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 disabled:opacity-60">
      <DatabaseZap size={18} />
      {loading ? "Loading Demo City..." : "Load Demo City Data"}
    </button>
  );
}
