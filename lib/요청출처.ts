const CANONICAL_ORIGINS = new Set<string>([
  "https://tangle.kr",
  "https://www.tangle.kr",
  ...(process.env.NEXT_PUBLIC_SITE_URL ? [process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "")] : []),
]);

/**
 * 다른 사이트의 브라우저가 탱글 API(특히 AI 비용이 드는 API)를 대신 호출하지 못하게 막습니다.
 * - Sec-Fetch-Site: cross-site 요청을 차단합니다.
 * - Origin 헤더가 있으면 요청 호스트 또는 공식 탱글 오리진과 일치하는지 검증합니다.
 */
export function isCrossSite(request: Request) {
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite === "cross-site") return true;

  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    const requestOrigin = new URL(request.url).origin;
    if (origin === requestOrigin) return false;
    return !CANONICAL_ORIGINS.has(origin);
  } catch {
    return true;
  }
}
