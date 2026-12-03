// Formulaire de contact : logique inchangée dans src/server/contact.js (n8n, HubSpot, Resend).
import { runLegacy } from "@/server/adapter";
const handler = require("@/server/contact.js");

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 15;

export async function POST(request: Request) {
  return runLegacy(handler, request);
}

export async function GET(request: Request) {
  return runLegacy(handler, request);
}
