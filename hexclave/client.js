// Shared Hexclave client for every page. Loaded with:
//   <script type="module" src="/hexclave/client.js"></script>
// Pinned version so a new SDK release cannot break the site unexpectedly.
import { HexclaveClientApp } from "https://esm.sh/@hexclave/js@1.0.139";
import { hexclaveEnv } from "./env.js";

const { projectId, publishableClientKey, apiUrl } = hexclaveEnv;

export const hexclaveClientApp = projectId
  ? new HexclaveClientApp({
      projectId,
      ...(publishableClientKey ? { publishableClientKey } : {}),
      ...(apiUrl ? { baseUrl: apiUrl } : {}),
      tokenStore: "cookie",
      urls: { default: { type: "hosted" } },
    })
  : null;

if (hexclaveClientApp) {
  globalThis.hexclaveClientApp = hexclaveClientApp;
  // Page views, clicks, clickmaps and session replays.
  hexclaveClientApp.initAnalytics();
} else {
  console.info("Hexclave: no project ID set in /hexclave/env.js, so analytics and sign-in are off.");
}
