import type { CapacitorConfig } from "@capacitor/cli";

const appUrl = (process.env.TANGLE_APP_URL || "https://tangle.kr").replace(/\/+$/, "");
const appHost = new URL(appUrl).hostname;

const config: CapacitorConfig = {
  appId: "kr.tangle.app",
  appName: "탱글",
  webDir: "www",
  backgroundColor: "#f8f5f0",
  server: {
    url: `${appUrl}/?source=app`,
    cleartext: false,
    allowNavigation: [appHost, `*.${appHost}`],
    errorPath: "index.html",
  },
  ios: {
    contentInset: "automatic",
    preferredContentMode: "mobile",
    backgroundColor: "#f8f5f0",
    allowsLinkPreview: false,
    limitsNavigationsToAppBoundDomains: false,
  },
  android: {
    backgroundColor: "#f8f5f0",
    allowMixedContent: false,
    captureInput: true,
    webContentsDebuggingEnabled: false,
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1200,
      launchAutoHide: true,
      backgroundColor: "#f8f5f0",
      androidScaleType: "CENTER_CROP",
      showSpinner: false,
      splashFullScreen: false,
      splashImmersive: false,
    },
    StatusBar: {
      style: "LIGHT",
      backgroundColor: "#f8f5f0",
      overlaysWebView: false,
    },
  },
};

export default config;
