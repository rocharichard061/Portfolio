import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => {
  const configuredUrl = loadEnv(mode, process.cwd()).VITE_SITE_URL;
  const site =
    configuredUrl && URL.canParse(configuredUrl)
      ? new URL(configuredUrl)
      : undefined;

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: "absolute-social-image",
        transformIndexHtml(html) {
          if (!site) return html;
          const image = new URL("/images/og-richard.png", site);
          return html.replace(
            'content="/images/og-richard.png"',
            `content="${image.href}"`,
          );
        },
      },
    ],
  };
});
