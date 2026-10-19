import { getDirname, path } from "vuepress/utils";
import { defineUserConfig } from "vuepress";

import theme from "./theme.js";

const __dirname = getDirname(import.meta.url);

export default defineUserConfig({
  // ★ 部署到子路径时用环境变量覆盖（如 main_web_ui 主站下的 /blog/）。
  //   默认仍是 "/"，所以现有 GitHub Pages（md.kurimula-airi.top）的构建完全不受影响。
  base: process.env.DOCS_BASE || "/",
  lang: "zh-CN",
  locales: {
    "/": {
      lang: "zh-CN",
      title: "博客与资料库",
      description: "KurimulaAiri",
    },
    "/en/": {
      lang: "en-US",
      title: "KurimulaAiri's Blog",
      description: "Notes on programming and postgraduate entrance examinations",
    },
  },

  theme,

  shouldPrefetch: false,

  alias: {
    // 你可以在这里将别名定向到自己的组件
    // 比如这里我们将主题的主页组件改为用户 .vuepress/components 下的 HomePage.vue
    "@theme-hope/components/sidebar/Sidebar": path.resolve(
      __dirname,
      "./components/MySidebar.vue",
    ),
  },
  // Enable it with pwa
  // shouldPrefetch: false,
});
