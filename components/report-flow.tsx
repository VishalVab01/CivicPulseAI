"use client";

import { useRouter } from "next/navigation";
import { Camera, CheckCircle2, Loader2, MapPin, Sparkles, UploadCloud } from "lucide-react";
import { useState } from "react";
import type { AiAnalysis, DuplicateCandidate, IssueCategory } from "@/lib/types";
import { SeverityBadge } from "@/components/ui";

const categories: IssueCategory[] = ["Pothole", "Water Leakage", "Garbage Overflow", "Broken Streetlight", "Blocked Drain", "Damaged Road", "Other"];

export function ReportFlow() {
  const router = useRouter();
  const [image, setImage] = useState<string>();
  const [description, setDescription] = useState("Large pothole near the school gate causing vehicles to swerve during morning traffic.");
  const [category, setCategory] = useState<IssueCategory | "">("");
  const [address, setAddress] = useState("Connaught Place Inner Circle, New Delhi");
  const [lat, setLat] = useState(28.6139);
  const [lng, setLng] = useState(77.209);
  const [analysis, setAnalysis] = useState<AiAnalysis>();
  const [duplicate, setDuplicate] = useState<DuplicateCandidate>();
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function fileToDataUrl(file: File) {
    return new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.readAsDataURL(file);
    });
  }

  async function analyze() {
    setLoading(true);
    const res = await fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ image, description, location: { address, lat, lng } })
    });
    const data = (await res.json()) as AiAnalysis;
    setAnalysis(data);
    if (!category) setCategory(data.category);
    setLoading(false);
  }

  async function submit(forceCreate = false, mergeInto?: string) {
    if (!analysis) return;
    setSubmitting(true);
    const payload = {
      ...analysis,
      category: category || analysis.category,
      title: `${category || analysis.category} at ${address.split(",")[0]}`,
      description,
      location: { lat, lng, address },
      images: image ? [image] : [],
      forceCreate,
      mergeInto
    };
    const res = await fetch("/api/issues", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (res.status === 409) {
      const data = await res.json();
      setDuplicate(data.duplicate);
      setSubmitting(false);
      return;
    }
    const data = await res.json();
    const id = data.issue?._id || data.issue?.duplicateOf || mergeInto;
    router.push(`/issues/${id}`);
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-12">
      <div className="mb-8">
        <p className="text-sm font-black uppercase tracking-widest text-blue-600">Citizen Report</p>
        <h1 className="mt-2 text-4xl font-black text-slate-950">Create an AI-ready civic case</h1>
        <p className="mt-3 max-w-2xl text-slate-600">Upload a photo or describe the issue, then let Gemini structure it into a verified civic workflow.</p>
      </div>
      <div className="grid gap-5 lg:grid-cols-[1fr_420px]">
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <label className="block text-sm font-black text-slate-800">Upload image</label>
          <label className="mt-3 flex min-h-52 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 text-center transition hover:border-blue-300 hover:bg-blue-50/40">
            {image ? <img src={image} alt="Uploaded issue" className="max-h-64 rounded-2xl object-contain" /> : <><UploadCloud className="text-blue-500" /><span className="mt-2 font-bold text-slate-600">Add a photo of the issue</span></>}
            <input type="file" accept="image/*" className="hidden" onChange={async (event) => event.target.files?.[0] && setImage(await fileToDataUrl(event.target.files[0]))} />
          </label>
          <label className="mt-5 block text-sm font-black text-slate-800">Issue description</label>
          <textarea value={description} onChange={(event) => setDescription(event.target.value)} rows={5} className="mt-2 w-full rounded-2xl border border-slate-200 p-4 text-sm outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100" />
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <div className="md:col-span-3">
              <label className="text-sm font-black text-slate-800">Location</label>
              <div className="mt-2 flex items-center gap-2 rounded-2xl border border-slate-200 px-3 py-2">
                <MapPin size={18} className="text-slate-400" />
                <input value={address} onChange={(event) => setAddress(event.target.value)} className="w-full outline-none" />
              </div>
            </div>
            <input type="number" value={lat} onChange={(event) => setLat(Number(event.target.value))} className="rounded-2xl border border-slate-200 px-3 py-2" />
            <input type="number" value={lng} onChange={(event) => setLng(Number(event.target.value))} className="rounded-2xl border border-slate-200 px-3 py-2" />
            <select value={category} onChange={(event) => setCategory(event.target.value as IssueCategory)} className="rounded-2xl border border-slate-200 px-3 py-2">
              <option value="">AI decides category</option>
              {categories.map((item) => <option key={item}>{item}</option>)}
            </select>
          </div>
          <button onClick={analyze} disabled={loading || !description} className="mt-6 inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 font-black text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 disabled:opacity-60">
            {loading ? <Loader2 className="animate-spin" size={18} /> : <Sparkles size={18} />}
            Analyze with AI
          </button>
        </section>
        <aside className="space-y-4">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2">
              <Camera className="text-blue-600" />
              <h2 className="text-xl font-black text-slate-950">AI Analysis Card</h2>
            </div>
            {!analysis && <p className="mt-4 text-sm leading-7 text-slate-600">Upload or describe an issue, then run Gemini analysis. If no API key is configured, CivicPulse uses a realistic mock response.</p>}
            {analysis && (
              <div className="mt-4 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-500">{analysis.category}</span>
                  <SeverityBadge severity={analysis.severity} />
                </div>
                <p className="text-lg font-black text-slate-950">{analysis.summary}</p>
                <div className="grid grid-cols-2 gap-3">
                  <Metric label="Confidence" value={`${analysis.confidence}%`} />
                  <Metric label="Urgency" value={`${analysis.urgencyScore}/100`} />
                </div>
                <p className="text-sm text-slate-600"><b>Risk:</b> {analysis.publicRisk}</p>
                <p className="text-sm text-slate-600"><b>Department:</b> {analysis.suggestedDepartment}</p>
                <p className="text-sm text-slate-600"><b>Recommended action:</b> {analysis.recommendedAction}</p>
                <button onClick={() => submit(false)} disabled={submitting} className="flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-4 py-3 font-black text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 disabled:opacity-60">
                  {submitting ? <Loader2 className="animate-spin" size={18} /> : <CheckCircle2 size={18} />}
                  Submit Civic Case
                </button>
              </div>
            )}
          </div>
          {duplicate && (
            <div className="rounded-3xl border border-amber-200 bg-amber-50 p-5 shadow-sm">
              <h3 className="font-black text-amber-950">Possible duplicate found {Math.round(duplicate.distanceMeters)}m away.</h3>
              <p className="mt-2 text-sm text-amber-900">{duplicate.issue.title}</p>
              <div className="mt-4 grid gap-2">
                <button onClick={() => submit(true)} className="rounded-full bg-slate-950 px-4 py-3 font-black text-white">Create new issue</button>
                <button onClick={() => submit(false, duplicate.issue._id)} className="rounded-full bg-amber-500 px-4 py-3 font-black text-white">Merge as evidence</button>
              </div>
            </div>
          )}
        </aside>
      </div>
    </main>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-slate-50 p-4">
      <p className="text-xs font-bold text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-black text-slate-950">{value}</p>
    </div>
  );
}
