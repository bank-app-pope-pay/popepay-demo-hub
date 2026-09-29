// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  vite: { plugins: [VitePWA({ registerType: "autoUpdate", injectRegister: null, devOptions: { enabled: false }, manifest: false, filename: "sw.js", workbox: { navigateFallback: "/", navigateFallbackDenylist: [/^\/~oauth/], runtimeCaching: [{ urlPattern: ({request}) => request.mode === "navigate", handler: "NetworkFirst", options: { cacheName: "popepay-pages", networkTimeoutSeconds: 3 } }, { urlPattern: ({url}) => url.origin === self.location.origin && /\/assets\/.*[a-zA-Z0-9_-]{8,}\.(js|css|png|svg|webp)$/.test(url.pathname), handler: "CacheFirst", options: { cacheName: "popepay-assets" } }] } })] },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
