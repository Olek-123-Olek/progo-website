import { dayKey, viewStats } from "@/lib/view-counter";

export const dynamic = "force-dynamic";

function reply(data: unknown, status = 200) {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
}

async function readOrRecord(day: string, id?: string) {
  try {
    return reply(await viewStats(day, id));
  } catch {
    return reply({ today: null, month: null }, 503);
  }
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (typeof body?.id !== "string" ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(body.id)) {
    return reply({ error: "invalid_visit" }, 400);
  }
  const day = dayKey();
  if (body.day !== day) return reply({ error: "day_changed" }, 409);
  return readOrRecord(day, body.id);
}

export function GET() {
  return readOrRecord(dayKey());
}
