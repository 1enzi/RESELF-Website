import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  const address = loadEnv(mode, process.cwd(), "SITE_").SITE_URL;
  const site = address ? new URL(address.replace(/\/?$/, "/")) : null;
  if (site && site.protocol !== "https:")
    throw new Error("SITE_URL must be HTTPS");
  return {
    base: "./",
    plugins: [
      react(),
      {
        name: "social-preview",
        transformIndexHtml() {
          if (!site) return [];
          const content = new URL("og-cover.png", site).href;
          return [
            { tag: "link", attrs: { rel: "canonical", href: site.href } },
            { tag: "meta", attrs: { property: "og:url", content: site.href } },
            { tag: "meta", attrs: { property: "og:image", content } },
            { tag: "meta", attrs: { name: "twitter:image", content } },
          ];
        },
      },
    ],
  };
});
