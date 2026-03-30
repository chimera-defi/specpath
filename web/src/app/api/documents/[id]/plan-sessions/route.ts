import { NextResponse } from "next/server";

import { planSessionCreateSchema } from "@/lib/specpath/contracts";
import {
  createPlanSession,
  listPlanSessions,
} from "@/lib/specpath/plan-session";
import { getCurrentWorkspaceAccess } from "@/lib/specpath/workspace-access";
import { withErrorHandling } from "@/lib/api-error-handler";

type Params = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, { params }: Params) {
  return withErrorHandling(
    async () => {
      const { id } = await params;
      const { workspaceId } = await getCurrentWorkspaceAccess();
      const sessions = await listPlanSessions(id, workspaceId);
      return NextResponse.json({ sessions });
    },
    { action: "list plan sessions" },
  );
}

export async function POST(request: Request, { params }: Params) {
  return withErrorHandling(
    async () => {
      const { id } = await params;
      const { workspaceId } = await getCurrentWorkspaceAccess();
      const body = await request.json();
      planSessionCreateSchema.parse({ ...body, document_id: id });
      const session = await createPlanSession(id, workspaceId);
      return NextResponse.json({ session }, { status: 201 });
    },
    { action: "create plan session", resourceId: (await params).id },
  );
}
