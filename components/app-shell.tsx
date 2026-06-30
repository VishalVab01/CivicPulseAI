"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ClipboardList, Home, Map, ShieldCheck, Sparkles, UserCog } from "lucide-react";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/", label: "Home", icon: Home },
  { href: "/#features", label: "Features", icon: ClipboardList },
  { href: "/map", label: "Live Map", icon: Map },
  { href: "/admin", label: "Dashboard", icon: UserCog },
  { href: "/#about", label: "About", icon: ShieldCheck }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <header className="sticky top-3 z-40 px-3">
        <div data-animate="nav" className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-slate-200 bg-white/90 px-4 py-3 shadow-lg shadow-slate-200/60 backdrop-blur">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg shadow-blue-600/20">
              <Sparkles size={20} />
            </span>
            <span>
              <span className="block text-sm font-black tracking-wide text-slate-950">CivicPulse AI</span>
              <span className="hidden text-xs text-slate-500 sm:block">Verified civic action</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-950",
                    active && "bg-slate-100 text-slate-950"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/report" className="hidden rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 sm:inline-flex">Report</Link>
            <Link href="/admin" className="rounded-full bg-blue-600 px-4 py-2 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700">Launch Demo</Link>
          </div>
        </div>
      </header>
      {children}
    </div>
  );
}
