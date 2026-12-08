"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

type CapacitorBridge = {
  isNativePlatform?: () => boolean;
  Plugins?: {
    StatusBar?: {
      setStyle?: (options: { style: "LIGHT" | "DARK" }) => Promise<void>;
      setBackgroundColor?: (options: { color: string }) => Promise<void>;
    };
    SplashScreen?: {
      hide?: (options?: { fadeOutDuration?: number }) => Promise<void>;
    };
    App?: {
      addListener?: {
        (
          event: "backButton",
          cb: (info: { canGoBack: boolean }) => void,
        ): Promise<{ remove: () => Promise<void> }>;
        (
          event: "appUrlOpen",
          cb: (info: { url: string }) => void,
        ): Promise<{ remove: () => Promise<void> }>;
      };
      getLaunchUrl?: () => Promise<{ url?: string } | undefined>;
      exitApp?: () => Promise<void>;
    };
  };
};

/**
 * Capacitor 네이티브 앱(iOS/Android) 안에서 열릴 때 상태바·스플래시·안드로이드 뒤로가기·딥링크를 연동합니다.
 * 일반 웹 브라우저에서는 아무 동작도 하지 않습니다.
 */
export default function AppBridge() {
  const router = useRouter();

  useEffect(() => {
    const cap = (window as unknown as { Capacitor?: CapacitorBridge }).Capacitor;
    if (!cap?.isNativePlatform?.()) return;

    document.documentElement.dataset.nativeApp = "true";

    void cap.Plugins?.StatusBar?.setStyle?.({ style: "LIGHT" }).catch(() => {});
    void cap.Plugins?.StatusBar?.setBackgroundColor?.({ color: "#ffffff" }).catch(() => {});
    const hideSplash = () => void cap.Plugins?.SplashScreen?.hide?.({ fadeOutDuration: 220 }).catch(() => {});
    hideSplash();
    const fallbackTimer = window.setTimeout(hideSplash, 1500);

    const navigateDeepLink = (rawUrl?: string) => {
      if (!rawUrl) return;
      try {
        const parsed = new URL(rawUrl);
        if (parsed.hostname !== "tangle.kr" && parsed.hostname !== "www.tangle.kr") return;
        const target = `${parsed.pathname}${parsed.search}${parsed.hash}`;
        const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
        if (target && target !== current) {
          router.push(target);
        }
      } catch {
        // ignore malformed deep links
      }
    };

    let handle: { remove: () => Promise<void> } | null = null;
    let urlHandle: { remove: () => Promise<void> } | null = null;
    void cap.Plugins?.App?.addListener?.("backButton", ({ canGoBack }) => {
      if (document.querySelector('[role="dialog"]')) {
        window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
        return;
      }
      if (canGoBack && window.location.pathname !== "/") {
        window.history.back();
      } else {
        void cap.Plugins?.App?.exitApp?.();
      }
    }).then((listener) => {
      handle = listener;
    }).catch(() => {});

    void cap.Plugins?.App?.addListener?.("appUrlOpen", ({ url }) => {
      navigateDeepLink(url);
    }).then((listener) => {
      urlHandle = listener;
    }).catch(() => {});

    void cap.Plugins?.App?.getLaunchUrl?.().then((launch) => {
      const url = launch?.url;
      if (!url) return;
      try {
        if (window.sessionStorage.getItem("tangle_launch_url_handled") === url) return;
        window.sessionStorage.setItem("tangle_launch_url_handled", url);
      } catch {
        // ignore sessionStorage failure
      }
      navigateDeepLink(url);
    }).catch(() => {});

    return () => {
      window.clearTimeout(fallbackTimer);
      void handle?.remove?.().catch(() => {});
      void urlHandle?.remove?.().catch(() => {});
    };
  }, [router]);

  return null;
}
