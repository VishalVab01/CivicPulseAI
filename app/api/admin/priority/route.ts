import { NextResponse } from "next/server";
import { priorityIssues } from "@/lib/store";

export async function GET() {
  return NextResponse.json(await priorityIssues());
}
