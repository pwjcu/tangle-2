/** 서버 인스턴스 단위의 호출 제한. 신뢰 가능한 프록시 헤더 우선으로 IP당 횟수를 셉니다. */
const hits = new Map<string, number[]>();

function clientIp(req: Request) {
  const vercelIp = req.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim();
  if (vercelIp) return vercelIp;
  const realIp = req.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    const parts = forwarded.split(",").map((s) => s.trim()).filter(Boolean);
    if (parts.length > 0) return parts[parts.length - 1];
  }
  return "local";
}

function pruneExpired(now: number, windowMs: number) {
  for (const [k, times] of hits) {
    const active = times.filter((time) => now - time < windowMs);
    if (active.length === 0) hits.delete(k);
    else hits.set(k, active);
  }
  if (hits.size > 5_000) {
    let drop = Math.ceil(hits.size * 0.25);
    for (const k of hits.keys()) {
      hits.delete(k);
      if (--drop <= 0) break;
    }
  }
}

export function rateLimited(req: Request, key: string, limit: number, windowMs = 60_000) {
  const ip = clientIp(req);
  const id = `${key}:${ip}`;
  const now = Date.now();
  const recent = (hits.get(id) ?? []).filter((time) => now - time < windowMs);
  recent.push(now);
  hits.set(id, recent);
  if (hits.size > 5_000) pruneExpired(now, windowMs);
  return recent.length > limit;
}
