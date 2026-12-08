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

真实作品、简历和微信二维码尚未加入，目前页面会明确显示待补充状态，不使用虚构资料。

## 内容替换位置

- 作品标题、分类、角色和数据：`site-content.js`
- 首屏视觉：`assets/hero/hero-portal.webp`
- 微信二维码：建议保存为 `assets/contact/wechat-qr.webp`，再替换 `index.html` 中的二维码占位区
- 作品封面与视频：建议分别放在 `assets/works/posters/` 与 `assets/works/videos/`；视频较大时优先使用独立视频存储
- 工作经历和个人介绍：`index.html` 的 `#about` 区域

网站使用纯 HTML、CSS 和 JavaScript，不需要构建步骤。推送到仓库 `main` 分支后由 GitHub Pages 直接发布。
