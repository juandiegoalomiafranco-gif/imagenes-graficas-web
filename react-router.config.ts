import type { Config } from "@react-router/dev/config";
import { rutasPrerender } from "./app/content/rutas";

export default {
  appDirectory: "app",
  ssr: false,
  async prerender() {
    return rutasPrerender;
  },
} satisfies Config;
