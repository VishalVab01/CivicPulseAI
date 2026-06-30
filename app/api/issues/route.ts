import { NextResponse } from "next/server";
import { createIssue, findDuplicates, getIssues, mergeEvidence } from "@/lib/store";

export async function GET() {
  return NextResponse.json(await getIssues());
}

export async function POST(request: Request) {
  const body = await request.json();
  if (body.mergeInto) {
    const issue = await mergeEvidence(body.mergeInto, {
      reporterName: body.reporterName || "Citizen Reporter",
      comment: body.description || "Additional report submitted nearby.",
      image: body.images?.[0]
    });
    return NextResponse.json({ merged: true, issue });
  }

  const duplicateCandidates = await findDuplicates(body.category, body.location);
  if (!body.forceCreate && duplicateCandidates.length) {
    return NextResponse.json({ duplicate: duplicateCandidates[0] }, { status: 409 });
  }

  const issue = await createIssue({
    title: body.title,
    description: body.description,
    category: body.category,
    severity: body.severity,
    publicRisk: body.publicRisk,
    suggestedDepartment: body.suggestedDepartment,
    summary: body.summary,
    confidence: body.confidence,
    urgencyScore: body.urgencyScore,
    recommendedAction: body.recommendedAction,
    status: "Reported",
    location: body.location,
    images: body.images || [],
    reporterId: "citizen-demo",
    reporterName: body.reporterName || "Aarav Citizen"
  });
  return NextResponse.json({ issue });
}
