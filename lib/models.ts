import mongoose, { Schema } from "mongoose";

const timelineSchema = new Schema(
  {
    label: String,
    description: String,
    at: String
  },
  { _id: false }
);

const evidenceSchema = new Schema(
  {
    reporterName: String,
    comment: String,
    image: String,
    at: String
  },
  { _id: false }
);

const locationSchema = new Schema(
  {
    lat: Number,
    lng: Number,
    address: String
  },
  { _id: false }
);

const userSchema = new Schema(
  {
    name: String,
    email: String,
    role: { type: String, enum: ["citizen", "admin"], default: "citizen" },
    credibilityScore: { type: Number, default: 76 },
    reportsSubmitted: { type: Number, default: 0 },
    validReports: { type: Number, default: 0 }
  },
  { timestamps: true }
);

const issueReportSchema = new Schema(
  {
    title: String,
    description: String,
    category: String,
    severity: String,
    publicRisk: String,
    suggestedDepartment: String,
    summary: String,
    confidence: Number,
    urgencyScore: Number,
    recommendedAction: String,
    status: { type: String, default: "Reported" },
    location: locationSchema,
    images: [String],
    reporterId: String,
    reporterName: String,
    trustScore: Number,
    confirmations: { type: Number, default: 0 },
    rejections: { type: Number, default: 0 },
    fixedMarks: { type: Number, default: 0 },
    duplicateOf: String,
    mergedEvidence: [evidenceSchema],
    timeline: [timelineSchema],
    internalNote: String,
    resolutionProof: String,
    resolvedAt: String
  },
  { timestamps: true }
);

const verificationSchema = new Schema(
  {
    issueId: String,
    userId: String,
    type: { type: String, enum: ["confirm", "reject", "fixed"] },
    comment: String,
    image: String
  },
  { timestamps: true }
);

export const UserModel = mongoose.models.User || mongoose.model("User", userSchema);
export const IssueReportModel = mongoose.models.IssueReport || mongoose.model("IssueReport", issueReportSchema);
export const VerificationModel = mongoose.models.Verification || mongoose.model("Verification", verificationSchema);
