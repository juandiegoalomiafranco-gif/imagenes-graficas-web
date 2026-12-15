import { defineConfig } from "@playwright/test";

// E2E_PORT permite correr varias copias en paralelo (una por worktree) sin
// reutilizar por error el servidor de otra copia.
const port = Number(process.env.E2E_PORT ?? 5173);

export default defineConfig({
  testDir: "tests/e2e",
  use: { baseURL: `http://localhost:${port}`, trace: "off" },
  webServer: {
    command: `npx react-router dev --port ${port} --strictPort`,
    url: `http://localhost:${port}`,
    reuseExistingServer: true,
  },
  projects: [
    { name: "phone", use: { viewport: { width: 390, height: 844 } } },
    { name: "tablet", use: { viewport: { width: 768, height: 1024 } } },
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
  ],
});
