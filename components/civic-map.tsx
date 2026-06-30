"use client";

import L from "leaflet";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import type { IssueReport } from "@/lib/types";
import { SeverityBadge, StatusBadge } from "@/components/ui";

function markerColor(issue: IssueReport) {
  if (issue.status === "Resolved") return "#10b981";
  if (issue.mergedEvidence.length) return "#7c3aed";
  if (issue.severity === "Critical" || issue.severity === "High") return "#e11d48";
  if (issue.status === "Verified") return "#0284c7";
  return "#f59e0b";
}

function icon(issue: IssueReport) {
  return L.divIcon({
    className: "",
    html: `<div class="civic-marker" style="background:${markerColor(issue)};width:20px;height:20px"></div>`,
    iconSize: [20, 20],
    iconAnchor: [10, 10]
  });
}

export function CivicMap({ issues, activeId }: { issues: IssueReport[]; activeId?: string }) {
  const center = issues[0]?.location || { lat: 28.6139, lng: 77.209 };
  return (
    <MapContainer center={[center.lat, center.lng]} zoom={12} scrollWheelZoom className="h-full min-h-[520px] rounded-lg">
      <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {issues.map((issue) => (
        <Marker key={issue._id} position={[issue.location.lat, issue.location.lng]} icon={icon(issue)}>
          <Popup>
            <div className="w-64 space-y-2">
              <div className="font-black text-slate-950">{issue.title}</div>
              <p className="text-sm text-slate-600">{issue.summary}</p>
              <div className="flex flex-wrap gap-2">
                <SeverityBadge severity={issue.severity} />
                <StatusBadge status={issue.status} />
              </div>
              <div className="text-sm font-bold text-slate-700">Trust Score: {issue.trustScore}/100</div>
              {activeId === issue._id && <div className="text-xs font-bold text-emerald-700">Selected in side panel</div>}
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
