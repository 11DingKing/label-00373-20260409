import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { resolve } from "path";

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      "@": resolve(__dirname, "src"),
      "@hooks": resolve(__dirname, "src/hooks"),
      "@components": resolve(__dirname, "src/components"),
      "@utils": resolve(__dirname, "src/utils"),
      "@stores": resolve(__dirname, "src/stores"),
      "@views": resolve(__dirname, "src/views"),
      // 业务组件库别名
      "@scm/business-components": resolve(
        __dirname,
        "src/lib/scm-business-components",
      ),
    },
  },
  test: {
    globals: true,
    environment: "jsdom",
  },
});
