import type { Config } from "@react-router/dev/config";

export default {
  appDirectory: "app",
  ssr: false,
  // Las rutas se amplían en tareas posteriores (líneas, blog, etc.).
  async prerender() {
    return ["/"];
  },
} satisfies Config;
