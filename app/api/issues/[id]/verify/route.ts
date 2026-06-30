import { NextResponse } from "next/server";
import { verifyIssue } from "@/lib/store";

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json();
  const issue = await verifyIssue(id, body.type, body.comment || "", body.image);
  return NextResponse.json(issue);
}
