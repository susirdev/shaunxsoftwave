# Shaun Software 官网

命运之旅（DestinyFlight）的官方网站，基于 Astroship 模板重做：Astro 7 + Tailwind CSS 4。

- 公司主体：Shaun Software（大小写固定）
- 产品：命运之旅 DestinyFlight（iOS，版本 1.0.0，即将上架 App Store）
- 支持邮箱：support@shaunx.me
- 开发者：Shaun He、Gloridust（Ethan Zou，endpage.net）

## 页面

| 路径 | 内容 |
| --- | --- |
| `/` | 首页：揭晓流程、功能、截图、数据说明、联系入口 |
| `/support` | 支持与联系：常见问题、开发者与出品方信息 |
| `/privacy` | 隐私政策（正文来自 `PRIVACY.md`，已补充主体与邮箱） |
| `/data` | 数据来源与许可（正文来自 `DATA.md`） |
| `/about` `/pricing` `/contact` `/blog` | 旧模板页面，重定向到上面四页 |

`PRIVACY.md`、`DATA.md` 是 App 工程里的源文档副本；两页网站文案随它们更新。生效日期目前写的是 2026-12-16，上架前如需调整请同步改 `src/pages/privacy.astro` 以及 App 内 `PrivacyPolicyView`。

## 开发

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # 静态产物在 dist/
```

## 部署

纯静态站点。`astro.config.mjs` 里 `site: "https://shaunx.me"`，sitemap 与 canonical 都按根路径生成；如果部署在子路径（例如 `shaunx.me/destinyflight`），需要同时给 `site` 加路径并设置 `base`，再调整站内绝对链接。

## 素材

- `public/logo-black.png` / `logo-white.png`：由 `loog.png` 裁掉空白生成，黑白像素字标
- `public/shots/`：App 截图（GIF）与示意，来自 DestinyFlight 工程 `docs/` 目录
- `public/og.jpg`：分享卡片图；`public/favicon-32.png` 等来自 App 图标
