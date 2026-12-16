# OSS 移动端兼容媒体迁移设计

## 目标

在不修改作品顺序、款号、曝光 UV、销售额、文案和原始视频的前提下，解决国内网络访问慢、部分手机不支持 HEVC/4K 视频、OSS 默认域名强制下载以及简历 PDF 无法打开的问题。

## 已确认方案

- 保留 GitHub Pages 托管网站页面与海报等轻量资源。
- 原始视频保持不变；另行使用已经验收的 H.264 High、yuv420p、最高 1080×1920、AAC、faststart 兼容版。
- 媒体文件与简历 PDF 存放在阿里云 OSS。
- 杭州 Bucket 仅作为备份；由于中国内地 OSS 自定义域名要求 ICP 备案，正式播放源改为中国香港 Bucket。
- 将 `media.yanghangjian.top` 直接绑定至香港 Bucket，配置 CNAME 与 HTTPS 后供网页使用。
- 网站只替换媒体 URL，不修改作品数组的排序、数据字段或显示内容。

## 数据流

1. 用户访问 `https://yanghangjian.top/`，HTML、CSS、JavaScript 与海报仍由 GitHub Pages 提供。
2. 作品视频和简历 PDF 通过 `https://media.yanghangjian.top/<文件名>` 加载。
3. OSS 返回正确的 `video/mp4` 或 `application/pdf`，并支持 Range 请求，视频可在移动端按需播放。

## 失败保护

- 只有在 33 个 OSS 对象全部上传成功、公共读取正常、CNAME 与 HTTPS 生效后才切换网站 URL。
- 发布前逐项检查所有公开媒体 URL、Range 响应、PDF、桌面端和手机窄屏。
- 若 OSS 自定义域名或 HTTPS 未完成，线上网站继续使用现有来源，不提前切换。

## 验收标准

- 32 条视频全部为 H.264/yuv420p，最高 1080×1920；原始文件未被覆盖。
- 33 个对象上传成功且无失败记录。
- `media.yanghangjian.top` 使用 HTTPS，可在线播放 MP4，不返回强制下载头。
- 简历 PDF 可预览和下载。
- 网站数据、作品顺序、款号、UV、销售额与现网一致。
- 桌面端与手机端代表性作品均能加载播放。
