export type UserRole = "citizen" | "admin";
export type IssueCategory = "Pothole" | "Water Leakage" | "Garbage Overflow" | "Broken Streetlight" | "Blocked Drain" | "Damaged Road" | "Other";
export type Severity = "Low" | "Medium" | "High" | "Critical";
export type IssueStatus = "Reported" | "Verified" | "Assigned" | "In Progress" | "Resolved";
export type VerificationType = "confirm" | "reject" | "fixed";

export type CivicUser = {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  credibilityScore: number;
  reportsSubmitted: number;
  validReports: number;
};

export type TimelineEvent = {
  label: string;
  description: string;
  at: string;
};

export type CivicLocation = {
  lat: number;
  lng: number;
  address: string;
};

export type MergedEvidence = {
  reporterName: string;
  comment: string;
  image?: string;
  at: string;
};

export type IssueReport = {
  _id: string;
  title: string;
  description: string;
  category: IssueCategory;
  severity: Severity;
  publicRisk: string;
  suggestedDepartment: string;
  summary: string;
  confidence: number;
  urgencyScore: number;
  recommendedAction: string;
  status: IssueStatus;
  location: CivicLocation;
  images: string[];
  reporterId: string;
  reporterName: string;
  trustScore: number;
  confirmations: number;
  rejections: number;
  fixedMarks: number;
  duplicateOf?: string;
  mergedEvidence: MergedEvidence[];
  timeline: TimelineEvent[];
  internalNote?: string;
  resolutionProof?: string;
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string;
};

export type Verification = {
  _id: string;
  issueId: string;
  userId: string;
  type: VerificationType;
  comment: string;
  image?: string;
  createdAt: string;
};

export type AiAnalysis = {
  category: IssueCategory;
  severity: Severity;
  publicRisk: string;
  suggestedDepartment: string;
  summary: string;
  confidence: number;
  urgencyScore: number;
  recommendedAction: string;
};

export type DuplicateCandidate = {
  issue: IssueReport;
  distanceMeters: number;
};
