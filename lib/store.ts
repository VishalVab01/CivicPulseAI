import { makeDemoReports, demoUsers } from "@/lib/demo-data";
import { IssueReportModel, UserModel, VerificationModel } from "@/lib/models";
import { connectMongo } from "@/lib/mongodb";
import type { CivicUser, DuplicateCandidate, IssueReport, Verification, VerificationType } from "@/lib/types";
import { calculateTrustScore, metersBetween, nowIso, severityRank } from "@/lib/utils";

const memory = global as typeof globalThis & {
  civicUsers?: CivicUser[];
  civicIssues?: IssueReport[];
  civicVerifications?: Verification[];
};

function ensureMemory() {
  memory.civicUsers ||= [...demoUsers];
  memory.civicIssues ||= makeDemoReports(8);
  memory.civicVerifications ||= [];
}

type MongoLikeDoc = Record<string, unknown> & {
  _id: unknown;
  createdAt?: string | Date;
  updatedAt?: string | Date;
  toObject?: () => Record<string, unknown> & { _id: unknown; createdAt?: string | Date; updatedAt?: string | Date };
};

function serializeDoc<T>(doc: MongoLikeDoc): T {
  const obj = doc.toObject ? doc.toObject() : doc;
  return {
    ...obj,
    _id: String(obj._id),
    createdAt: obj.createdAt instanceof Date ? obj.createdAt.toISOString() : obj.createdAt,
    updatedAt: obj.updatedAt instanceof Date ? obj.updatedAt.toISOString() : obj.updatedAt
  } as T;
}

export async function getUsers() {
  const db = await connectMongo();
  if (db) {
    const count = await UserModel.countDocuments();
    if (!count) await UserModel.insertMany(demoUsers);
    return (await UserModel.find().lean()).map((u) => ({ ...u, _id: String(u._id) })) as unknown as CivicUser[];
  }
  ensureMemory();
  return memory.civicUsers!;
}

export async function getIssues() {
  const db = await connectMongo();
  if (db) {
    const count = await IssueReportModel.countDocuments();
    if (!count) await IssueReportModel.insertMany(makeDemoReports(8));
    const docs = await IssueReportModel.find().sort({ createdAt: -1 });
    return docs.map((doc) => serializeDoc<IssueReport>(doc));
  }
  ensureMemory();
  return [...memory.civicIssues!].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
}

export async function seedDemoCity() {
  const issues = makeDemoReports(42);
  const db = await connectMongo();
  if (db) {
    await UserModel.deleteMany({});
    await IssueReportModel.deleteMany({});
    await VerificationModel.deleteMany({});
    await UserModel.insertMany(demoUsers);
    await IssueReportModel.insertMany(issues);
    return issues;
  }
  memory.civicUsers = [...demoUsers];
  memory.civicIssues = issues;
  memory.civicVerifications = [];
  return issues;
}

export async function getIssue(id: string) {
  const db = await connectMongo();
  if (db) {
    const doc = await IssueReportModel.findById(id);
    return doc ? serializeDoc<IssueReport>(doc) : null;
  }
  ensureMemory();
  return memory.civicIssues!.find((issue) => issue._id === id) || null;
}

export async function findDuplicates(category: string, location: { lat: number; lng: number }, radius = 150): Promise<DuplicateCandidate[]> {
  const issues = await getIssues();
  return issues
    .filter((issue) => issue.category === category && issue.status !== "Resolved")
    .map((issue) => ({ issue, distanceMeters: metersBetween(location, issue.location) }))
    .filter((item) => item.distanceMeters <= radius)
    .sort((a, b) => a.distanceMeters - b.distanceMeters)
    .slice(0, 3);
}

export async function createIssue(input: Omit<IssueReport, "_id" | "trustScore" | "confirmations" | "rejections" | "fixedMarks" | "mergedEvidence" | "timeline" | "createdAt" | "updatedAt">) {
  const createdAt = nowIso();
  const issue: IssueReport = {
    ...input,
    _id: `issue-${Date.now()}`,
    trustScore: 0,
    confirmations: 0,
    rejections: 0,
    fixedMarks: 0,
    mergedEvidence: [],
    timeline: [
      { label: "Report submitted", description: "Citizen submitted a new civic issue.", at: createdAt },
      { label: "AI analyzed", description: `${input.confidence}% confidence classification as ${input.category}.`, at: createdAt },
      { label: "Duplicate checked", description: "Nearby unresolved issues were checked before case creation.", at: createdAt }
    ],
    createdAt,
    updatedAt: createdAt
  };
  issue.trustScore = calculateTrustScore(issue);

  const db = await connectMongo();
  if (db) return serializeDoc<IssueReport>(await IssueReportModel.create(issue));
  ensureMemory();
  memory.civicIssues!.unshift(issue);
  return issue;
}

export async function mergeEvidence(issueId: string, evidence: { reporterName: string; comment: string; image?: string }) {
  const issue = await getIssue(issueId);
  if (!issue) throw new Error("Issue not found");
  const item = { ...evidence, at: nowIso() };
  issue.mergedEvidence.push(item);
  issue.timeline.push({ label: "Duplicate merged", description: "Nearby report was merged as supporting evidence.", at: item.at });
  issue.trustScore = calculateTrustScore(issue);
  issue.updatedAt = item.at;

  const db = await connectMongo();
  if (db) {
    const doc = await IssueReportModel.findByIdAndUpdate(issueId, issue, { new: true });
    return serializeDoc<IssueReport>(doc);
  }
  ensureMemory();
  memory.civicIssues = memory.civicIssues!.map((row) => (row._id === issueId ? issue : row));
  return issue;
}

export async function verifyIssue(issueId: string, type: VerificationType, comment: string, image?: string) {
  const issue = await getIssue(issueId);
  if (!issue) throw new Error("Issue not found");
  if (type === "confirm") issue.confirmations += 1;
  if (type === "reject") issue.rejections += 1;
  if (type === "fixed") issue.fixedMarks += 1;
  if (issue.confirmations >= 2 && issue.status === "Reported") issue.status = "Verified";
  issue.trustScore = calculateTrustScore(issue);
  const at = nowIso();
  issue.timeline.push({ label: type === "confirm" ? "Community verified" : type === "reject" ? "Community rejection logged" : "Marked already fixed", description: comment || "Citizen feedback added.", at });
  issue.updatedAt = at;
  const verification: Verification = { _id: `ver-${Date.now()}`, issueId, userId: "citizen-demo", type, comment, image, createdAt: at };

  const db = await connectMongo();
  if (db) {
    await VerificationModel.create(verification);
    const doc = await IssueReportModel.findByIdAndUpdate(issueId, issue, { new: true });
    return serializeDoc<IssueReport>(doc);
  }
  ensureMemory();
  memory.civicVerifications!.push(verification);
  memory.civicIssues = memory.civicIssues!.map((row) => (row._id === issueId ? issue : row));
  return issue;
}

export async function updateIssueStatus(issueId: string, update: { status?: IssueReport["status"]; suggestedDepartment?: string; internalNote?: string; resolutionProof?: string }) {
  const issue = await getIssue(issueId);
  if (!issue) throw new Error("Issue not found");
  const at = nowIso();
  Object.assign(issue, update);
  if (update.status) {
    issue.timeline.push({ label: update.status === "Resolved" ? "Resolved with proof" : update.status, description: `Status changed to ${update.status}.`, at });
    if (update.status === "Resolved") issue.resolvedAt = at;
  }
  if (update.internalNote) issue.timeline.push({ label: "Admin note added", description: update.internalNote, at });
  issue.updatedAt = at;

  const db = await connectMongo();
  if (db) {
    const doc = await IssueReportModel.findByIdAndUpdate(issueId, issue, { new: true });
    return serializeDoc<IssueReport>(doc);
  }
  ensureMemory();
  memory.civicIssues = memory.civicIssues!.map((row) => (row._id === issueId ? issue : row));
  return issue;
}

export async function priorityIssues() {
  const issues = await getIssues();
  return issues
    .filter((issue) => issue.status !== "Resolved")
    .sort((a, b) => {
      const ageA = Date.now() - new Date(a.createdAt).getTime();
      const ageB = Date.now() - new Date(b.createdAt).getTime();
      return severityRank(b.severity) * 100 + b.urgencyScore + b.trustScore + ageB / 36e5 - (severityRank(a.severity) * 100 + a.urgencyScore + a.trustScore + ageA / 36e5);
    });
}
