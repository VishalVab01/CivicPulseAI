import type { CivicUser, IssueReport, IssueCategory, IssueStatus, Severity } from "@/lib/types";
import { calculateTrustScore } from "@/lib/utils";

const categories: IssueCategory[] = ["Pothole", "Water Leakage", "Garbage Overflow", "Broken Streetlight", "Blocked Drain", "Damaged Road"];
const departments = {
  Pothole: "Public Works Department",
  "Water Leakage": "Water Supply Board",
  "Garbage Overflow": "Sanitation Department",
  "Broken Streetlight": "Electrical Maintenance Cell",
  "Blocked Drain": "Drainage and Stormwater Department",
  "Damaged Road": "Road Maintenance Department",
  Other: "Municipal Helpdesk"
};
const locations = [
  [28.6139, 77.209, "Connaught Place Inner Circle"],
  [28.6265, 77.2181, "Minto Road near bus stop"],
  [28.6096, 77.232, "India Gate service lane"],
  [28.6328, 77.2197, "Karol Bagh market road"],
  [28.6507, 77.2334, "Civil Lines metro approach"],
  [28.5355, 77.391, "Sector 18 market, Noida"],
  [28.4595, 77.0266, "MG Road, Gurugram"],
  [28.7041, 77.1025, "Rohini Sector 7 park road"]
] as const;

const summaries = {
  Pothole: "Large road cavity causing vehicle swerves and pedestrian risk.",
  "Water Leakage": "Continuous water leakage creating slippery pavement and wastage.",
  "Garbage Overflow": "Overflowing community bin attracting pests near residences.",
  "Broken Streetlight": "Streetlight outage reducing visibility after sunset.",
  "Blocked Drain": "Drain blocked with debris causing stagnant water buildup.",
  "Damaged Road": "Road surface damaged with loose gravel and exposed edges.",
  Other: "Civic issue requires municipal inspection."
};

export const demoUsers: CivicUser[] = [
  { _id: "citizen-demo", name: "Aarav Citizen", email: "citizen@demo.local", role: "citizen", credibilityScore: 84, reportsSubmitted: 6, validReports: 5 },
  { _id: "admin-demo", name: "Maya Admin", email: "admin@demo.local", role: "admin", credibilityScore: 98, reportsSubmitted: 0, validReports: 0 }
];

export function makeDemoReports(count = 42): IssueReport[] {
  const statuses: IssueStatus[] = ["Reported", "Verified", "Assigned", "In Progress", "Resolved"];
  const severities: Severity[] = ["Low", "Medium", "High", "Critical"];
  return Array.from({ length: count }, (_, index) => {
    const category = categories[index % categories.length];
    const loc = locations[index % locations.length];
    const severity = severities[(index + Math.floor(index / 5)) % severities.length];
    const status = statuses[(index + Math.floor(index / 7)) % statuses.length];
    const created = new Date(Date.now() - (index + 2) * 3.2 * 36e5).toISOString();
    const confirmations = (index * 3) % 9;
    const rejections = index % 11 === 0 ? 2 : index % 7 === 0 ? 1 : 0;
    const mergedEvidence = index % 6 === 0 ? [{ reporterName: "Nearby resident", comment: "Same issue seen from the adjacent lane.", at: created }] : [];
    const confidence = 76 + (index % 20);
    const issue: IssueReport = {
      _id: `demo-${index + 1}`,
      title: `${category} at ${loc[2].split(",")[0]}`,
      description: `${summaries[category]} Reported by residents during daily commute.`,
      category,
      severity,
      publicRisk: severity === "Critical" || severity === "High" ? "High public risk near pedestrian and vehicle movement" : "Moderate public inconvenience with localized risk",
      suggestedDepartment: departments[category],
      summary: summaries[category],
      confidence,
      urgencyScore: severity === "Critical" ? 95 : severity === "High" ? 84 : severity === "Medium" ? 62 : 38,
      recommendedAction: severity === "Critical" || severity === "High" ? "Inspect and repair within 48 hours" : "Schedule inspection in the next maintenance cycle",
      status,
      location: { lat: loc[0] + (index % 5) * 0.0012, lng: loc[1] - (index % 4) * 0.0011, address: loc[2] },
      images: [],
      reporterId: "citizen-demo",
      reporterName: index % 2 ? "Community Reporter" : "Aarav Citizen",
      trustScore: 0,
      confirmations,
      rejections,
      fixedMarks: status === "Resolved" ? 3 : 0,
      mergedEvidence,
      timeline: [
        { label: "Report submitted", description: "Citizen report entered the CivicPulse queue.", at: created },
        { label: "AI analyzed", description: `${confidence}% confidence classification as ${category}.`, at: new Date(new Date(created).getTime() + 9e5).toISOString() },
        { label: "Duplicate checked", description: mergedEvidence.length ? "Nearby matching issue merged as supporting evidence." : "No unresolved nearby duplicate was found.", at: new Date(new Date(created).getTime() + 18e5).toISOString() }
      ],
      createdAt: created,
      updatedAt: created,
      resolvedAt: status === "Resolved" ? new Date(new Date(created).getTime() + 46 * 36e5).toISOString() : undefined
    };
    issue.trustScore = calculateTrustScore(issue);
    if (status !== "Reported") issue.timeline.push({ label: "Community verified", description: `${confirmations} residents confirmed the issue.`, at: new Date(new Date(created).getTime() + 6 * 36e5).toISOString() });
    if (status === "Assigned" || status === "In Progress" || status === "Resolved") issue.timeline.push({ label: "Assigned to department", description: `${issue.suggestedDepartment} received the case.`, at: new Date(new Date(created).getTime() + 14 * 36e5).toISOString() });
    if (status === "In Progress" || status === "Resolved") issue.timeline.push({ label: "Work in progress", description: "Field team update recorded.", at: new Date(new Date(created).getTime() + 26 * 36e5).toISOString() });
    if (status === "Resolved") issue.timeline.push({ label: "Resolved with proof", description: "Resolution proof uploaded and case closed.", at: issue.resolvedAt! });
    return issue;
  });
}
