import { NextResponse } from "next/server";

import { readBacklogState } from "@/lib/specpath/backlog";
import { getRequestId, logServerEvent } from "@/lib/specpath/observability";
import {
  getPersistenceConfig,
  listDocuments,
  listWorkspaceRecords,
} from "@/lib/specpath/store";

export async function GET(request: Request) {
  const requestId = getRequestId(request.headers);
  const persistenceConfig = getPersistenceConfig();
  const [workspaces, documents, backlogState] = await Promise.all([
    listWorkspaceRecords(),
    listDocuments(),
    readBacklogState(),
  ]);

  logServerEvent("health_check", {
    request_id: requestId,
    persistence_backend: persistenceConfig.backend,
    workspaces: workspaces.length,
    documents: documents.length,
    remaining_backlog: backlogState.remainingCount,
  });

  return NextResponse.json({
    status: "ok",
    service: "specpath-web",
    request_id: requestId,
    checked_at: new Date().toISOString(),
    persistence: {
      ...persistenceConfig,
      workspaces: workspaces.length,
      documents: documents.length,
    },
    parity: {
      active_phase: backlogState.activeSection,
      remaining_count: backlogState.remainingCount,
      review_due: backlogState.reviewDue,
    },
  });
}
