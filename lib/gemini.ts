import { GoogleGenerativeAI, type Part } from "@google/generative-ai";
import type { AiAnalysis, IssueReport } from "@/lib/types";

function parseJson<T>(text: string): T | null {
  const cleaned = text.replace(/```json|```/g, "").trim();
  const match = cleaned.match(/\{[\s\S]*\}/);
  if (!match) return null;
  try {
    return JSON.parse(match[0]) as T;
  } catch {
    return null;
  }
}

function mockAnalysis(description: string): AiAnalysis {
  const lower = description.toLowerCase();
  const category = lower.includes("water")
    ? "Water Leakage"
    : lower.includes("garbage") || lower.includes("trash")
      ? "Garbage Overflow"
      : lower.includes("light")
        ? "Broken Streetlight"
        : lower.includes("drain")
          ? "Blocked Drain"
          : lower.includes("road")
            ? "Damaged Road"
            : "Pothole";
  const high = /school|hospital|main|danger|accident|large|deep|night|traffic/.test(lower);
  return {
    category,
    severity: high ? "High" : "Medium",
    publicRisk: high ? "High risk near pedestrian and vehicle movement" : "Moderate risk affecting local access and safety",
    suggestedDepartment:
      category === "Water Leakage"
        ? "Water Supply Board"
        : category === "Garbage Overflow"
          ? "Sanitation Department"
          : category === "Broken Streetlight"
            ? "Electrical Maintenance Cell"
            : category === "Blocked Drain"
              ? "Drainage and Stormwater Department"
              : "Public Works Department",
    summary: `${category} reported with visible civic impact and community safety concern.`,
    confidence: high ? 92 : 86,
    urgencyScore: high ? 88 : 66,
    recommendedAction: high ? "Inspect and repair within 48 hours" : "Schedule inspection within 5 working days"
  };
}

export async function analyzeIssue(image: string | undefined, description: string, location?: string): Promise<AiAnalysis> {
  if (!process.env.GEMINI_API_KEY) return mockAnalysis(description);

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
  const prompt = `Analyze this civic issue report and return strict JSON only.
Description: ${description}
Location: ${location || "Unknown"}
Schema:
{"category":"Pothole|Water Leakage|Garbage Overflow|Broken Streetlight|Blocked Drain|Damaged Road|Other","severity":"Low|Medium|High|Critical","publicRisk":"string","suggestedDepartment":"string","summary":"string","confidence":0-100,"urgencyScore":0-100,"recommendedAction":"string"}`;

  const parts: Part[] = [{ text: prompt }];
  if (image?.startsWith("data:image")) {
    const [meta, data] = image.split(",");
    const mimeType = meta.match(/data:(.*);base64/)?.[1] || "image/jpeg";
    parts.push({ inlineData: { mimeType, data } });
  }
  const result = await model.generateContent(parts);
  const parsed = parseJson<AiAnalysis>(result.response.text());
  return parsed || mockAnalysis(description);
}

export async function generateDepartmentNote(issue: IssueReport) {
  const fallback = `${issue.suggestedDepartment} should inspect and resolve the reported ${issue.category.toLowerCase()} at ${issue.location.address} within the recommended window because the case has ${issue.severity.toLowerCase()} severity, ${issue.trustScore}/100 trust score, and ${issue.urgencyScore}/100 urgency.`;
  if (!process.env.GEMINI_API_KEY) return fallback;

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
  const result = await model.generateContent(`Write one concise professional department note for this civic issue:
${JSON.stringify(issue, null, 2)}`);
  return result.response.text().trim() || fallback;
}

export async function summarizeIssue(issue: IssueReport) {
  return `${issue.category}: ${issue.summary} Status: ${issue.status}. Trust Score: ${issue.trustScore}/100.`;
}

export async function detectSpamOrFake(report: { description: string }) {
  const suspicious = report.description.trim().length < 12 || /(asdf|fake|test only)/i.test(report.description);
  return { suspicious, confidence: suspicious ? 78 : 18 };
}
