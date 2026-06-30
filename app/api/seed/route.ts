import { NextResponse } from "next/server";
import { seedDemoCity } from "@/lib/store";

export async function POST() {
  return NextResponse.json({ issues: await seedDemoCity() });
}
