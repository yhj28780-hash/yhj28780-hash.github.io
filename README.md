# 杨航健个人简历与作品集

面向 AI 内容公司与服装电商品牌的个人作品集，重点展示项目统筹、AI 真人复刻和批量视频交付能力。

## 本地预览

```powershell
python -m http.server 4173
```

打开 `http://localhost:4173/`。

## 自动检查

```powershell
npm test
```

## 公开地址

部署后访问：`https://yhj28780-hash.github.io/`

页面定位、简历表达、项目说明、联系区域与响应式交互已经定稿。后续只更新两类真实素材，不改页面结构。

- 作品区预置三类共 36 个展示位，每类默认展示 6 个，可展开至 12 个。

## 两次内容更新

1. 抖音数据：在 `site-content.js` 中填写 `DOUYIN_METRICS`。
2. 作品视频：将入选封面与视频放入 `assets/works/`，并更新 `PORTFOLIO_WORKS` 中的 `poster` 与 `video`。

视频较大时优先使用适合国内访问的独立视频存储；页面始终按点击加载，避免首页一次性请求全部媒体。

网站使用纯 HTML、CSS 和 JavaScript，不需要构建步骤。推送到仓库 `main` 分支后由 GitHub Pages 直接发布。
