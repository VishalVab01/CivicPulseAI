import { NextResponse } from "next/server";
import { generateDepartmentNote } from "@/lib/gemini";
import { getIssue } from "@/lib/store";

export async function POST(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const issue = await getIssue(id);
  if (!issue) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ note: await generateDepartmentNote(issue) });
}
