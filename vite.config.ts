import { defineConfig, loadEnv, type PluginOption } from "vite";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";

// Never set ssr.external or resolve.external: the server bundle has no runtime
// module resolution, so the build fails.
export default defineConfig(async ({ command, mode }) => {
  const plugins: PluginOption[] = [
    tailwindcss(),
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
    tanstackStart({
      importProtection: {
        behavior: "error",
        client: {
          files: ["**/server/**"],
          specifiers: ["server-only"],
        },
      },
      // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
      // nitro/vite builds from this
      server: { entry: "server" },
    }),
    viteReact(),
  ];

  if (mode === "development") {
    const { devtools } = await import("@tanstack/devtools-vite");
    plugins.unshift(
      devtools({
        logging: false,
        eventBusConfig: { enabled: false },
        enhancedLogs: { enabled: false },
        consolePiping: { enabled: false },
        removeDevtoolsOnBuild: false,
        injectSource: { enabled: true },
      }),
    );
  }

  const deployTarget = process.env.DEPLOY_TARGET ?? "node";

  const envDefine: Record<string, string> = {};
  if (process.env.STATIC_EXPORT === "true") {
    envDefine["import.meta.env.VITE_STATIC_HOST"] = JSON.stringify("true");
  }
  const loadedEnv = loadEnv(mode, process.cwd(), "VITE_");
  for (const [key, value] of Object.entries(loadedEnv)) {
    envDefine[`import.meta.env.${key}`] = JSON.stringify(value);
  }

  if (command === "build") {
    const { nitro } = await import("nitro/vite");

    if (deployTarget === "cloudflare") {
      plugins.push(
        nitro({ preset: "cloudflare-module", output: { dir: ".output" } }),
      );
    } else {
      plugins.push(
        nitro({
          preset: "node-server",
          output: {
            dir: "dist",
            serverDir: "dist/server",
            publicDir: "dist/public",
          },
        }),
      );
    }
  }

  return {
    define: envDefine,
    css: { transformer: "lightningcss" },
    resolve: {
      alias: { "@": `${process.cwd()}/src` },
      dedupe: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
        "@tanstack/react-query",
        "@tanstack/query-core",
      ],
    },
    optimizeDeps: {
      include: [
        "react",
        "react-dom",
        "react-dom/client",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
      ],
      ignoreOutdatedRequests: true,
    },
    server: {
      host: "::",
      port: 8080,
    },
    plugins,
  };
});
