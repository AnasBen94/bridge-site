// Milo : logique inchangée dans src/server/chat.js (clé Anthropic côté serveur uniquement).
import { runLegacy } from "@/server/adapter";
const handler = require("@/server/chat.js");

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

export async function POST(request: Request) {
  return runLegacy(handler, request);
}

export async function GET(request: Request) {
  return runLegacy(handler, request);
}
