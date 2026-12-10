# 7.md 隐去真实域名

日期：2026-12-10

## 需求

用户指出 `/art/learning/coding/7.html#初步判断`（Vue DevServer 代理 POST 超时排查记）暴露了真实域名，要求脱敏。

## 替换表

| 原内容 | 替换为 |
| :--- | :--- |
| `testzft.kuaidimao.com` | `api-test.vendor.example.com` |
| `zft.kuaidimao.com` | `api.vendor.example.com` |
| `crmeb-test.store.lcbcity.com` | `api-test.other-vendor.example.com` |
| `（直付通服务）` | `（第三方支付服务）` |
| `/zft` 路径前缀 | `/pay` |
| `[Proxy-ZFT]` 日志标签 | `[Proxy-PAY]` |

注意替换顺序：必须先替换 `testzft...` 再替换 `zft...`，否则会误伤成 `testapi.vendor...`。同时修正了 ASCII 架构图缩进。

## 验证

`grep kuaidimao|lcbcity|crmeb|zft|ZFT|直付通` 已无残留，仅剩 example.com 占位域名。

## 注意

- 仅改内容，未构建/推送；用户此前未要求部署
