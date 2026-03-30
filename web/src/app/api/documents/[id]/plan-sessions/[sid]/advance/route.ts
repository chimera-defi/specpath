import { NextResponse } from "next/server";

import { planStageAdvanceSchema } from "@/lib/specpath/contracts";
import { advancePlanSession } from "@/lib/specpath/plan-session";
import { getCurrentWorkspaceAccess } from "@/lib/specpath/workspace-access";
import { withErrorHandling } from "@/lib/api-error-handler";

type Params = {
  params: Promise<{ id: string; sid: string }>;
};

export async function POST(request: Request, { params }: Params) {
  return withErrorHandling(
    async () => {
      const { sid } = await params;
      const { workspaceId } = await getCurrentWorkspaceAccess();
      const body = await request.json();
      const input = planStageAdvanceSchema.parse(body);
      const { session, patchId } = await advancePlanSession(sid, input, workspaceId);
      return NextResponse.json({ session, patchId }, { status: 200 });
    },
    { action: "advance plan session stage" },
  );
}
