import { NextResponse } from "next/server";

import { getCurrentWorkspaceAccess } from "@/lib/specpath/workspace-access";
import { loadWorkspaceEntitlements } from "@/lib/specpath/workspace-summary";

export async function GET() {
  const { workspaceId } = await getCurrentWorkspaceAccess();
  return NextResponse.json(await loadWorkspaceEntitlements(workspaceId));
}
