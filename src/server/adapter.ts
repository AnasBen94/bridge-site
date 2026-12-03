// Fait tourner les fonctions de l’ancien site (api/chat.js, api/contact.js, style Vercel Node
// « (req, res) ») derrière les routes de Next.js, sans modifier leur logique.

type LegacyRes = {
  setHeader: (key: string, value: string) => LegacyRes;
  status: (code: number) => { json: (payload: unknown) => LegacyRes };
};
type LegacyHandler = (req: unknown, res: LegacyRes) => unknown;

export async function runLegacy(handler: LegacyHandler, request: Request): Promise<Response> {
  const headers: Record<string, string> = {};
  request.headers.forEach((value, key) => {
    headers[key.toLowerCase()] = value;
  });

  const body = request.method === "POST" ? await request.text() : "";
  const req = { method: request.method, headers, body, socket: {} };

  let status = 200;
  let payload: unknown = null;
  const outHeaders = new Headers();
  const res: LegacyRes = {
    setHeader(key, value) {
      outHeaders.set(key, String(value));
      return res;
    },
    status(code) {
      status = code;
      return {
        json(p) {
          payload = p;
          return res;
        },
      };
    },
  };

  await handler(req, res);

  if (!outHeaders.has("Content-Type")) outHeaders.set("Content-Type", "application/json; charset=utf-8");
  return new Response(JSON.stringify(payload), { status, headers: outHeaders });
}
