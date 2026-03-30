import { NextResponse } from "next/server";

import { readBacklogState } from "@/lib/specpath/backlog";

export async function GET() {
  return NextResponse.json(await readBacklogState());
}
