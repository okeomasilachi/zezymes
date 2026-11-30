import { auth } from "@/lib/auth";
import { enforceArcjet } from "@/lib/security";
import { toNextJsHandler } from "better-auth/next-js";

const handler = toNextJsHandler(auth);

export async function GET(req: Request) {
  const blocked = await enforceArcjet(req, "general");
  if (blocked) return blocked;
  return handler.GET(req);
}

export async function POST(req: Request) {
  const blocked = await enforceArcjet(req, "strict");
  if (blocked) return blocked;
  return handler.POST(req);
}
