"use client";

import { useEffect } from "react";

/** 운영 환경에서만 서비스 워커를 등록합니다(오프라인 안내 화면). */
export default function ServiceWorker() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch(() => { /* 등록 실패해도 사이트는 그대로 동작합니다. */ });
  }, []);
  return null;
}
