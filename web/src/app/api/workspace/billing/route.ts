import { NextResponse } from "next/server";

import { getBillingProvider } from "@/lib/specpath/billing";
import { getCurrentWorkspaceAccess } from "@/lib/specpath/workspace-access";
import { loadWorkspaceBillingSummary } from "@/lib/specpath/workspace-summary";

export async function GET() {
  const { workspaceId } = await getCurrentWorkspaceAccess();
  const [summary, subscription] = await Promise.all([
    loadWorkspaceBillingSummary(workspaceId),
    getBillingProvider().getSubscription(workspaceId),
  ]);

  return NextResponse.json({
    ...summary,
    subscription,
  });
}
