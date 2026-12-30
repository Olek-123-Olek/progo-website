import { getKvClient, kvKey } from "@/lib/kv";
import { promises as fs } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";

const DATA_FILE = path.join(process.cwd(), "data", "pageviews.json");
const calendar = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Warsaw" });

export function dayKey() {
  return calendar.format(new Date());
}

type StoredData = {
  days: Record<string, number>;
  months: Record<string, number>;
  visits?: { day: string; ids: Record<string, boolean> };
};

// Redis serializes scripts. Validate before writing: an error inside a script
// does not roll back earlier commands. Keep the existing aggregate keys.
const countOnce = `
local function total(key)
  local value = redis.call('GET', key) or '0'
  if not string.match(value, '^%d+$') then error('Invalid counter') end
  return tonumber(value)
end
local today = total(KEYS[1])
local month = total(KEYS[2])
if redis.call('EXISTS', KEYS[3]) == 0 then
  today = today + 1
  month = month + 1
  redis.call('MSET', KEYS[1], string.format("%.0f", today), KEYS[2], string.format("%.0f", month), KEYS[3], 1)
  redis.call('EXPIRE', KEYS[3], 93600)
end
return {today, month}
`;

function stats(day: string, today: number, month: number) {
  if (!Number.isSafeInteger(today) || !Number.isSafeInteger(month) || today < 0 || month < 0) {
    throw new Error("Invalid view totals");
  }
  return { day, today, month };
}

async function localStats(day: string, id?: string) {
  let data: StoredData;
  try {
    data = JSON.parse(await fs.readFile(DATA_FILE, "utf8"));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    data = { days: {}, months: {} };
  }
  const month = day.slice(0, 7);
  const current = stats(day, data.days[day] ?? 0, data.months[month] ?? 0);
  if (!id) return current;
  if (data.visits?.day !== day) data.visits = { day, ids: {} };
  if (data.visits.ids[id]) return current;
  data.visits.ids[id] = true;
  data.days[day] = current.today + 1;
  data.months[month] = current.month + 1;
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  const temp = DATA_FILE + "." + randomUUID() + ".tmp";
  await fs.writeFile(temp, JSON.stringify(data, null, 2));
  await fs.rename(temp, DATA_FILE);
  return stats(day, data.days[day], data.months[month]);
}

// Serialize read-modify-write for the single local development server.
let localQueue = Promise.resolve();
export async function viewStats(day: string, id?: string) {
  const kv = getKvClient();
  if (!kv) {
    if (process.env.VERCEL || process.env.VERCEL_ENV === "preview") throw new Error("KV unavailable");
    const result = localQueue.then(() => localStats(day, id));
    localQueue = result.then(() => undefined, () => undefined);
    return result;
  }
  const keys = [kvKey("views:day:" + day), kvKey("views:month:" + day.slice(0, 7))];
  if (id) {
    const [today, month] = await kv.eval<[], [number, number]>(countOnce, [
      ...keys, kvKey("views:seen:" + day + ":" + id),
    ], []);
    return stats(day, today, month);
  }
  const [today, month] = await kv.mget<[number | null, number | null]>(...keys);
  return stats(day, today ?? 0, month ?? 0);
}
