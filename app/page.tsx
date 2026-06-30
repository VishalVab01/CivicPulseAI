import Link from "next/link";
import { AlertTriangle, ArrowRight, BarChart3, Bot, CheckCircle2, CircleDot, Clock3, GitMerge, ImagePlus, LineChart, MapPinned, ShieldCheck, Sparkles, UsersRound, type LucideIcon } from "lucide-react";
import { SeedButton } from "@/components/seed-button";
import { getIssues } from "@/lib/store";

const features = [
  { title: "AI Issue Detection", text: "Gemini classifies category, severity, risk, department, urgency, and next action.", icon: Bot },
  { title: "Image-Based Reporting", text: "Citizens submit photos and descriptions that become structured civic cases.", icon: ImagePlus },
  { title: "Duplicate Detection", text: "Nearby unresolved reports are detected so evidence can be merged intelligently.", icon: GitMerge },
  { title: "Civic Trust Score", text: "AI confidence, community confirmations, credibility, and evidence become one score.", icon: ShieldCheck },
  { title: "Admin Priority Queue", text: "Teams sort by severity, urgency, trust, and age instead of raw complaint order.", icon: AlertTriangle },
  { title: "Public Resolution Timeline", text: "Every case keeps a transparent timeline from report to verified resolution.", icon: Clock3 }
];

const previewTabs = [
  ["Citizen Report Flow", "Upload image, describe the issue, and receive Gemini analysis before submission."],
  ["Live Civic Map", "Track verified reports, severity, status, trust score, and duplicate evidence by location."],
  ["Community Verification", "Residents confirm, reject, or mark issues fixed to improve public signal quality."],
  ["Admin Dashboard", "Prioritize high-risk work, route departments, generate notes, and close cases."],
  ["Impact Analytics", "Measure verified reports, resolution time, affected areas, and participation."]
];

const faq = [
  ["How does AI classify reports?", "Gemini analyzes the description and optional image, then returns structured JSON with category, severity, risk, department, summary, confidence, urgency, and recommended action."],
  ["How does Civic Trust Score work?", "It combines AI confidence, community confirmations, reporter credibility, duplicate evidence, and fake-report penalties into a 0-100 score."],
  ["Can duplicate reports be merged?", "Yes. CivicPulse checks nearby unresolved reports in the same category and lets citizens merge supporting evidence instead of creating noise."],
  ["How do admins resolve issues?", "Admins can assign departments, add notes, generate AI department messages, update status, upload proof, and close the public timeline."],
  ["Is this ready for Google Cloud deployment?", "Yes. The project includes a Dockerfile, environment example, Gemini integration, and Google Cloud Run deployment notes."]
];

export default async function Home() {
  const issues = await getIssues();
  const verified = issues.filter((issue) => issue.trustScore >= 75).length;
  const resolved = issues.filter((issue) => issue.status === "Resolved").length;
  const avgTrust = Math.round(issues.reduce((sum, issue) => sum + issue.trustScore, 0) / Math.max(1, issues.length));
  const highRisk = issues.filter((issue) => ["High", "Critical"].includes(issue.severity) && issue.status !== "Resolved").length;

  return (
    <main className="overflow-hidden">
      <section className="soft-grid px-4 pb-16 pt-20">
        <div className="mx-auto max-w-6xl text-center">
          <div data-animate="hero-pill" className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-bold text-blue-700 shadow-sm">
            <Sparkles size={16} />
            AI-Powered Civic Issue Resolution
          </div>
          <h1 data-animate="hero-title" className="mx-auto mt-7 max-w-4xl text-5xl font-black leading-tight tracking-normal text-slate-950 md:text-7xl">
            Turn Local Issues Into Verified Civic Action
          </h1>
          <p data-animate="hero-copy" className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            CivicPulse AI helps citizens report local problems, verifies them through community trust, and helps admins prioritize resolution with Gemini-powered intelligence.
          </p>
          <div data-animate="hero-actions" className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/report" className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-black text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700">
              Report Issue <ArrowRight size={18} />
            </Link>
            <Link href="/map" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 font-black text-slate-800 shadow-sm transition hover:border-blue-200 hover:text-blue-700">
              View Live Map
            </Link>
          </div>
        </div>

        <DashboardPreview total={issues.length} verified={verified} resolved={resolved} avgTrust={avgTrust} highRisk={highRisk} />
      </section>

      <section data-animate="section" className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid gap-3 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-5">
          {["Powered by Gemini AI", "Google Cloud Ready", "Community Verified", "Smart City Friendly", "Transparent Tracking"].map((item) => (
            <div data-animate="card" key={item} className="flex items-center justify-center gap-2 rounded-2xl bg-slate-50 px-3 py-3 text-sm font-bold text-slate-600">
              <CheckCircle2 size={16} className="text-blue-600" />
              {item}
            </div>
          ))}
        </div>
      </section>

      <section data-animate="section" id="features" className="mx-auto max-w-6xl px-4 py-16">
        <SectionHeader eyebrow="Features" title="Everything a civic team needs to move from complaint to action" text="Clean reporting, trusted verification, priority routing, and transparent resolution in one light SaaS workspace." />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div data-animate="card" key={feature.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-200">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <Icon size={22} />
                </div>
                <h3 className="mt-5 text-xl font-black text-slate-950">{feature.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{feature.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section data-animate="section" className="mx-auto max-w-6xl px-4 py-16">
        <SectionHeader eyebrow="How it works" title="A simple verified resolution loop" text="The demo flow stays visible across the app, from citizen report to public timeline." />
        <div className="mt-10 grid gap-5 md:grid-cols-4">
          {["Report with image", "Gemini analyzes issue", "Community verifies", "Admin resolves transparently"].map((step, index) => (
            <div data-animate="card" key={step} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-sm font-black text-white">0{index + 1}</span>
              <h3 className="mt-5 font-black text-slate-950">{step}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">Citizen reports issue → Gemini analyzes → duplicate check → verification → priority routing → transparent resolution.</p>
            </div>
          ))}
        </div>
      </section>

      <section data-animate="section" className="mx-auto max-w-6xl px-4 py-16">
        <SectionHeader eyebrow="Product preview" title="A complete light SaaS workspace" text="Each module is card-based, responsive, and connected to the same live civic workflow." />
        <div className="mt-10 grid gap-5 lg:grid-cols-[.85fr_1.15fr]">
          <div className="space-y-3">
            {previewTabs.map(([title, text], index) => (
              <div data-animate="card" key={title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-sm font-black text-blue-600">0{index + 1}</p>
                <h3 className="mt-1 font-black text-slate-950">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
          <div data-animate="card" className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/70">
            <div className="rounded-2xl bg-slate-50 p-5">
              <div className="grid gap-4 md:grid-cols-2">
                <MiniPreview title="Citizen Report Flow" value="AI analysis ready" icon={ImagePlus} />
                <MiniPreview title="Live Civic Map" value={`${issues.length} reports`} icon={MapPinned} />
                <MiniPreview title="Community Verification" value={`${verified} verified`} icon={UsersRound} />
                <MiniPreview title="Impact Analytics" value={`${resolved} resolved`} icon={BarChart3} />
              </div>
              <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="font-black text-slate-950">Resolution workflow</p>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200">Live demo</span>
                </div>
                <div className="mt-5 grid grid-cols-5 gap-2">
                  {["Report", "Analyze", "Verify", "Prioritize", "Resolve"].map((item) => (
                    <div key={item} className="rounded-xl bg-blue-50 px-2 py-3 text-center text-xs font-black text-blue-700">{item}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section data-animate="section" className="mx-auto max-w-6xl px-4 py-16">
        <div className="rounded-[2rem] border border-blue-100 bg-blue-600 p-8 text-white shadow-xl shadow-blue-600/20 md:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="font-bold text-blue-100">Demo City Mode</p>
              <h2 className="mt-3 text-4xl font-black">Explore a fully seeded demo city</h2>
              <p className="mt-4 max-w-2xl leading-8 text-blue-50">Demo City Mode seeds realistic civic reports so judges can explore a live map, analytics, verification data, and admin workflows without waiting for real users.</p>
            </div>
            <SeedButton />
          </div>
        </div>
      </section>

      <section data-animate="section" id="about" className="mx-auto max-w-6xl px-4 py-16">
        <SectionHeader eyebrow="FAQ" title="Built for a hackathon demo, shaped like a real product" text="The interface is light and minimal, but the civic workflow is functional end to end." />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {faq.map(([question, answer]) => (
            <div data-animate="card" key={question} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="font-black text-slate-950">{question}</h3>
              <p className="mt-3 leading-7 text-slate-600">{answer}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white px-4 py-10">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 md:flex-row">
          <div>
            <p className="text-lg font-black text-slate-950">CivicPulse AI</p>
            <p className="mt-1 text-sm text-slate-500">Problem Statement: Community Hero</p>
          </div>
          <p className="text-sm text-slate-500">Built with Next.js, Gemini, MongoDB, Leaflet, Recharts, and Google Cloud readiness.</p>
        </div>
      </footer>
    </main>
  );
}

function SectionHeader({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-sm font-black uppercase tracking-widest text-blue-600">{eyebrow}</p>
      <h2 className="mt-3 text-4xl font-black tracking-normal text-slate-950 md:text-5xl">{title}</h2>
      <p className="mt-4 text-lg leading-8 text-slate-600">{text}</p>
    </div>
  );
}

function DashboardPreview({ total, verified, resolved, avgTrust, highRisk }: { total: number; verified: number; resolved: number; avgTrust: number; highRisk: number }) {
  return (
    <div data-animate="dashboard-preview" data-parallax="dashboard" className="mx-auto mt-14 max-w-6xl rounded-[2rem] border border-slate-200 bg-white p-3 shadow-2xl shadow-slate-200/80">
      <div className="grid min-h-[580px] gap-4 rounded-[1.6rem] bg-slate-50 p-4 lg:grid-cols-[220px_1fr]">
        <aside data-parallax-layer className="hidden rounded-3xl border border-slate-200 bg-white p-5 lg:block">
          <div className="flex items-center gap-2 font-black text-slate-950"><CircleDot size={18} className="text-blue-600" /> CivicPulse AI</div>
          <div className="mt-8 space-y-2 text-sm font-bold text-slate-500">
            {["Overview", "Reports", "Live Map", "Verification", "Admin Queue", "Analytics"].map((item, index) => (
              <div key={item} className={`rounded-2xl px-3 py-3 ${index === 0 ? "bg-blue-50 text-blue-700" : "hover:bg-slate-50"}`}>{item}</div>
            ))}
          </div>
        </aside>
        <section className="space-y-4">
          <div data-parallax-layer className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-slate-200 bg-white p-5">
            <div>
              <p className="text-sm font-bold text-slate-500">Civic analytics preview</p>
              <h3 className="text-2xl font-black text-slate-950">Demo city command dashboard</h3>
            </div>
            <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-black text-blue-700 ring-1 ring-blue-200">Gemini intelligence active</span>
          </div>
          <div className="grid gap-4 md:grid-cols-4">
            <PreviewStat label="Total Reports" value={total} />
            <PreviewStat label="Verified Issues" value={verified} />
            <PreviewStat label="Avg Trust Score" value={`${avgTrust}%`} />
            <PreviewStat label="Resolved Cases" value={resolved} />
          </div>
          <div className="grid gap-4 lg:grid-cols-[1.4fr_.8fr]">
            <div data-parallax-layer className="rounded-3xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <p className="font-black text-slate-950">Reports Over Time</p>
                <LineChart size={18} className="text-blue-600" />
              </div>
              <div data-bar-chart className="mt-8 flex h-44 items-end gap-3">
                {[42, 66, 54, 78, 90, 72, 96, 112].map((height, index) => (
                  <div key={index} className="flex flex-1 flex-col items-center gap-2">
                    <div data-chart-bar className="w-full rounded-t-xl bg-blue-500/80" style={{ height }} />
                    <span className="text-xs font-bold text-slate-400">{index + 1}</span>
                  </div>
                ))}
              </div>
            </div>
            <div data-parallax-layer className="rounded-3xl border border-slate-200 bg-white p-5">
              <p className="font-black text-slate-950">Civic Trust Score</p>
              <div className="mt-7 flex items-center justify-center">
                <div className="flex h-36 w-36 items-center justify-center rounded-full border-[14px] border-blue-100 bg-white text-4xl font-black text-blue-700 shadow-inner">{avgTrust}</div>
              </div>
              <p className="mt-5 text-center text-sm font-semibold text-slate-500">AI confidence + community signal</p>
            </div>
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            <div data-parallax-layer className="rounded-3xl border border-slate-200 bg-white p-5">
              <p className="font-black text-slate-950">High-risk unresolved issues</p>
              <div className="mt-4 space-y-3">
                {["Pothole near school", "Blocked drain", "Broken streetlight"].map((item) => (
                  <div key={item} className="flex items-center justify-between rounded-2xl bg-red-50 px-3 py-3 text-sm font-bold text-red-700">
                    {item}<span>{highRisk}</span>
                  </div>
                ))}
              </div>
            </div>
            <div data-parallax-layer className="rounded-3xl border border-slate-200 bg-white p-5">
              <p className="font-black text-slate-950">Map preview</p>
              <div className="relative mt-4 h-36 overflow-hidden rounded-2xl bg-blue-50">
                <div data-animate="pulse" className="absolute left-8 top-8 h-4 w-4 rounded-full bg-red-500 ring-4 ring-white" />
                <div data-animate="pulse" className="absolute right-12 top-14 h-4 w-4 rounded-full bg-blue-500 ring-4 ring-white" />
                <div data-animate="pulse" className="absolute bottom-8 left-1/2 h-4 w-4 rounded-full bg-emerald-500 ring-4 ring-white" />
              </div>
            </div>
            <div data-parallax-layer className="rounded-3xl border border-slate-200 bg-white p-5">
              <p className="font-black text-slate-950">Status breakdown</p>
              <div className="mt-5 space-y-3">
                <Progress label="Verified" value={72} />
                <Progress label="In Progress" value={44} />
                <Progress label="Resolved" value={58} />
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function PreviewStat({ label, value }: { label: string; value: string | number }) {
  return (
    <div data-parallax-layer className="rounded-3xl border border-slate-200 bg-white p-5">
      <p className="text-sm font-semibold text-slate-500">{label}</p>
      <p data-count={String(value)} className="mt-2 text-3xl font-black text-slate-950">{value}</p>
    </div>
  );
}

function Progress({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="flex justify-between text-sm font-bold text-slate-600"><span>{label}</span><span>{value}%</span></div>
      <div className="mt-2 h-2 rounded-full bg-slate-100"><div className="h-2 rounded-full bg-blue-600" style={{ width: `${value}%` }} /></div>
    </div>
  );
}

function MiniPreview({ title, value, icon: Icon }: { title: string; value: string; icon: LucideIcon }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <Icon size={20} className="text-blue-600" />
      <p className="mt-4 font-black text-slate-950">{title}</p>
      <p className="mt-1 text-sm font-semibold text-slate-500">{value}</p>
    </div>
  );
}
