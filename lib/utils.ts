import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { IssueReport, Severity } from "@/lib/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function nowIso() {
  return new Date().toISOString();
}

export function severityRank(severity: Severity) {
  return { Low: 1, Medium: 2, High: 3, Critical: 4 }[severity];
}

export function statusTone(status: IssueReport["status"]) {
  return {
    Reported: "bg-slate-100 text-slate-700 ring-slate-200",
    Verified: "bg-blue-50 text-blue-700 ring-blue-200",
    Assigned: "bg-indigo-50 text-indigo-700 ring-indigo-200",
    "In Progress": "bg-purple-50 text-purple-700 ring-purple-200",
    Resolved: "bg-emerald-50 text-emerald-700 ring-emerald-200"
  }[status];
}

export function severityTone(severity: Severity) {
  return {
    Low: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    Medium: "bg-amber-50 text-amber-700 ring-amber-200",
    High: "bg-red-50 text-red-700 ring-red-200",
    Critical: "bg-red-100 text-red-800 ring-red-300"
  }[severity];
}

export function metersBetween(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const earth = 6371000;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const lat1 = (a.lat * Math.PI) / 180;
  const lat2 = (b.lat * Math.PI) / 180;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * earth * Math.asin(Math.sqrt(h));
}

export function calculateTrustScore(issue: Pick<IssueReport, "confidence" | "confirmations" | "rejections" | "mergedEvidence"> & { reporterCredibility?: number }) {
  const base = issue.confidence * 0.45;
  const community = Math.min(30, issue.confirmations * 7);
  const reporter = (issue.reporterCredibility ?? 76) * 0.15;
  const evidence = Math.min(12, issue.mergedEvidence.length * 6);
  const penalty = Math.min(35, issue.rejections * 10);
  return Math.max(0, Math.min(100, Math.round(base + community + reporter + evidence - penalty)));
}

export function formatAge(iso: string) {
  const hours = Math.max(1, Math.round((Date.now() - new Date(iso).getTime()) / 36e5));
  if (hours < 24) return `${hours}h ago`;
  return `${Math.round(hours / 24)}d ago`;
}
