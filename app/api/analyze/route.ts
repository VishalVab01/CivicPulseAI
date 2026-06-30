import { NextResponse } from "next/server";
import { analyzeIssue } from "@/lib/gemini";

export async function POST(request: Request) {
  const body = await request.json();
  const analysis = await analyzeIssue(body.image, body.description || "", body.location?.address);
  return NextResponse.json(analysis);
}
