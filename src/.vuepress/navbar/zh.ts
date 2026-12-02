import { navbar } from "vuepress-theme-hope";

export const zhNavbar = navbar([
  "/",
  {
    text: "文章",
    icon: "pen-to-square",
    prefix: "/art/",
    children: [
      {
        text: "编程学习",
        icon: "pen-to-square",
        link: "learning/coding/",
      },
      {
        text: "大数据",
        icon: "database",
        link: "learning/bigdata/",
      },
      {
        text: "考研相关",
        icon: "flask",
        link: "learning/master/",
      },
      {
        text: "杂项",
        icon: "ellipsis",
        link: "other/",
      },
    ],
  },
  {
    text: "专业课",
    icon: "book",
    prefix: "/art/learning/master/major/",
    children: [
      {
        text: "数据结构",
        icon: "database",
        link: "DataStructure/",
      },
      {
        text: "计算机网络",
        icon: "earth-americas",
        link: "ComputerNetworks/",
      },
      {
        text: "操作系统",
        icon: "gears",
        link: "OperatingSystem/",
      },
    ],
  },
  "/intro",
]);
