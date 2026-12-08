"use client";

import { useEffect } from "react";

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
      addListener?: (
        event: "backButton",
        cb: (info: { canGoBack: boolean }) => void,
      ) => Promise<{ remove: () => Promise<void> }>;
      exitApp?: () => Promise<void>;
    };
  };
};

/**
 * Capacitor 네이티브 앱(iOS/Android) 안에서 열릴 때 상태바·스플래시·안드로이드 뒤로가기 버튼을 연동합니다.
 * 일반 웹 브라우저에서는 아무 동작도 하지 않습니다.
 */
export default function AppBridge() {
  useEffect(() => {
    const cap = (window as unknown as { Capacitor?: CapacitorBridge }).Capacitor;
    if (!cap?.isNativePlatform?.()) return;

    document.documentElement.dataset.nativeApp = "true";

    void cap.Plugins?.StatusBar?.setStyle?.({ style: "LIGHT" }).catch(() => {});
    void cap.Plugins?.StatusBar?.setBackgroundColor?.({ color: "#ffffff" }).catch(() => {});
    const hideSplash = () => void cap.Plugins?.SplashScreen?.hide?.({ fadeOutDuration: 220 }).catch(() => {});
    hideSplash();
    const fallbackTimer = window.setTimeout(hideSplash, 1500);

    let handle: { remove: () => Promise<void> } | null = null;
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

    return () => {
      window.clearTimeout(fallbackTimer);
      void handle?.remove?.().catch(() => {});
    };
  }, []);

  return null;
}
