# LE作品集 · 免费部署指南（GitHub Pages / Vercel / Netlify）

本网站是纯静态网站（HTML + CSS + JS + 素材），**不需要服务器、数据库和构建工具**，可以免费部署成一个固定网址，直接写进简历。

> 部署前请先在本地确认：双击 `index.html` 能正常显示作品、视频能播放。

---

## 一、三种免费方案对比

| 方案 | 难度 | 免费固定网址示例 | 免费额度（以官方最新文档为准） | 适合人群 |
| --- | --- | --- | --- | --- |
| **Netlify Drop** | ★ 最低，拖拽即可 | `https://le-portfolio.netlify.app` | 约 100GB/月带宽 | 新手、想最快上线 |
| **GitHub Pages** | ★★ 低，网页上传或 Git | `https://用户名.github.io/le-portfolio/` | 仓库建议 <1GB，单文件 ≤100MB，带宽软限制 | 长期稳定、会用 GitHub |
| **Vercel** | ★★ 低，导入仓库 | `https://le-portfolio.vercel.app` | Hobby 计划约 100GB/月带宽 | 前端 / 开发者 |
| **Cloudflare Pages** | ★★ 低，拖拽或连 Git | `https://le-portfolio.pages.dev` | 免费档带宽较宽松（合理使用） | 想换平台备选 |

> 说明：以上平台的免费额度、单文件限制可能调整，部署时以各平台官方文档为准。

---

## 二、方案 A：Netlify Drop（最简单，推荐新手）

1. 打开 **https://app.netlify.com/drop** （无需先注册也可先拖拽，之后再注册保存）。
2. 把整个 `portfolio-site` **文件夹**拖到页面虚线框中。
   - 注意：拖入的是文件夹本身，确保 `index.html` 位于部署根目录（不要多套一层文件夹）。
3. 等待几十秒，部署完成，得到形如 `https://random-name.netlify.app` 的网址。
4. （可选）点击 **Site settings → Change site name**，把站点名改成 `le-portfolio`（若未被占用），得到 `https://le-portfolio.netlify.app`。
5. **以后更新**：在 Deploys 页面重新拖入更新后的文件夹即可，网址不变；也可以连接 GitHub 仓库实现自动部署。

---

## 三、方案 B：GitHub Pages（固定网址，长期免费）

1. 注册 / 登录 GitHub（https://github.com），点击右上角 **New repository**。
2. 仓库名建议 `le-portfolio`，选择 **Public**（公开，免费 Pages 需要公开仓库），点击 **Create repository**。
3. 上传文件：
   - 在仓库页面点击 **Add file → Upload files**；
   - 把 `portfolio-site` 文件夹**里面的全部内容**（`index.html`、`styles.css`、`app.js`、`data.js`、`data.auto.js`（如有）、`assets/`、`tools/`、`README.md` 等）拖入页面；
   - 点击 **Commit changes**。
4. 开启 Pages：进入仓库 **Settings → Pages**；
   - **Source** 选择 `Deploy from a branch`；
   - **Branch** 选择 `main`（或 `master`），文件夹选择 `/root`，点击 **Save**。
5. 等待 1–2 分钟，页面顶部会显示网址：`https://你的用户名.github.io/le-portfolio/`。
6. **以后更新**：重新 `Upload files` 覆盖同名文件并 Commit，或用 `git push`；网址保持不变。

> 本项目所有路径均为相对路径，部署到 `用户名.github.io/仓库名/` 子目录也不会裂图，无需修改 `base` 路径。

---

## 四、方案 C：Vercel

1. 打开 **https://vercel.com**，用 GitHub 账号登录。
2. 点击 **Add New → Project**，导入你的 `le-portfolio` 仓库。
3. 配置保持默认即可：
   - **Framework Preset**：选 `Other`（纯静态，无需框架）；
   - **Build Command**：留空；
   - **Output Directory**：留空（根目录就是 `index.html` 所在目录）。
4. 点击 **Deploy**，完成后得到 `https://le-portfolio.vercel.app`。
5. 在 **Settings → Domains** 中可修改前缀或绑定自己的域名。
6. 之后每次 `git push` 到主分支会自动重新部署。

---

## 五、方案 D：Cloudflare Pages（备选）

1. 登录 https://dash.cloudflare.com ，进入 **Workers & Pages → Create → Pages**。
2. 选择 **Direct upload**（直接上传）拖拽文件夹，或 **Connect to Git** 连接 GitHub 仓库。
3. 构建配置：框架选 `None`，构建命令与输出目录留空，部署即可得到 `https://le-portfolio.pages.dev`。

---

## 六、自定义域名（可选）

- **GitHub Pages**：仓库 `Settings → Pages → Custom domain` 填写域名并按提示配置 DNS。
- **Netlify / Vercel / Cloudflare Pages**：在站点设置的 Domains 中添加域名，按提示到域名服务商配置解析。
- 域名需自行购买（约几十元 / 年起）。海外平台默认提供 HTTPS，无需额外配置证书。
- 中国大陆访问海外平台（GitHub Pages / Netlify / Vercel）的速度与稳定性可能波动；若访客主要在国内，见第八节建议。

---

## 七、视频清晰度、体积与大文件方案（重点）

> **素材目录与自动扫描**：摄影放 `assets/photos/`、海报放 `assets/posters/`、视频放 `assets/videos/`（均可建子文件夹，子文件夹名作为分类标签显示在卡片上）。本地运行 `python3 tools/scan_assets.py` 会同时扫描这三个目录并生成 `data.auto.js`，部署时把素材文件夹与 `data.auto.js` 一起上传即可；也可以在网页点「📁 选择素材文件夹」临时读取（仅本次浏览有效）。页面顶部只保留类型筛选（全部 / 摄影 / 视频 / 海报），不再提供分类筛选按钮。

### 1. 网站如何播放视频

- 网站使用浏览器原生 `<video controls>`，`src` 指向你的原始视频文件，**不转码、不压缩**，因此播放清晰度等于文件本身的清晰度。
- 卡片封面只加载视频首帧（`preload="metadata"`），**点击播放时才加载完整视频**，节省首屏流量。
- 本地双击 `index.html` 或本地服务器预览时，视频按原文件播放，没有托管大小限制。

### 2. 免费托管的限制（以官方最新文档为准）

| 平台 | 单文件 / 仓库限制 | 免费月流量（参考） | 建议 |
| --- | --- | --- | --- |
| GitHub Pages | 单文件 ≤100MB；仓库建议 <1GB | 约 100GB/月（软限制，超限可能限流） | 摄影 / 海报 + 小体积视频 |
| Netlify | 静态文件单文件建议 <100MB | 约 100GB/月 | 拖拽部署、中小视频 |
| Vercel Hobby | 大文件建议外链 | 约 100GB/月 | 中小视频 |
| Cloudflare Pages | 单文件有平台限制 | 免费档带宽较宽松（合理使用） | 中小视频 |

视频越大，首次加载越慢、越耗流量；简历作品集建议把单个视频控制在几十 MB 内，或使用外链 / 嵌入。

### 3. 推荐工作流

**① 小视频（建议 50–100MB 以内，H.264 MP4）**
直接放进 `assets/videos/`，在 `data.js` 用 `src: "assets/videos/xxx.mp4"`，原样部署，保持原清晰度。

**② 大视频：压缩 / 转码（保留清晰度的前提下减小体积）**
- 剪映：导出时选 **1080p、H.264**，码率约 4–8 Mbps；
- HandBrake（免费）：预设选 `Fast 1080p30`，视频编码 H.264，RF 约 20–23（数值越小画质越高、体积越大）；
- 尽量保持原分辨率，不要盲目降到 720p；高码率转码可接近原画质，但转码本身有轻微损失。

**③ 大视频：外链嵌入 / 直链（不占托管空间）**
- **B站（国内推荐）**：上传视频后复制嵌入代码（形如 `https://player.bilibili.com/player.html?bvid=...`），填入 `data.js` 的 `embed` 字段，访客在弹窗内直接播放，国内加载快、免费。
- **YouTube（海外访客友好）**：使用 `https://www.youtube.com/embed/视频ID` 填入 `embed`。
- **MP4 直链**：上传到 Cloudflare R2（免费额度约 10GB 存储、每月 10GB 出口流量，需信用卡验证但不扣费，价格以官方为准）、腾讯云 COS / 阿里云 OSS（新用户有免费额度）等对象存储，得到 `https://...mp4` 直链，填入 `src` 字段，原生播放器播放。
- **普通网盘（百度网盘 / 阿里云盘 / 夸克网盘）**：分享链接是网页转存 / 下载页，**不能直接作为 `<video>` 的 `src` 播放**；要在网页内直接播放，需要支持直链或嵌入播放器的平台。

### 4. 格式兼容性

- **MP4（H.264 视频 + AAC 音频）**：电脑、手机浏览器兼容性最好，首选。
- **WebM（VP9）**：体积更小，但旧版 Safari 可能不支持。
- **MOV / HEVC(H.265)**：部分浏览器（尤其旧版 Chrome / Safari 组合）无法播放，建议先转成 MP4。

---

## 八、简历使用与国内访问建议

- **固定网址写进简历**：部署成功后，把网址（如 `https://le-portfolio.netlify.app`）放在简历“作品集 / 个人网站”一栏；建议同时生成二维码（可用免费二维码工具），方便招聘方扫码。
- **上线前自检**：
  1. 用手机 4G / WiFi 打开网址，检查布局、图片加载、视频播放；
  2. 确认 `data.js` 里的姓名、简介、作品标题无误；
  3. 确认没有残留占位图 / 示例视频（替换或删除 `assets/placeholders/` 与示例条目）。
- **国内访问稳定性（诚实说明）**：GitHub Pages、Netlify、Vercel 的服务器在海外，中国大陆访问速度与稳定性可能波动。若招聘方主要在国内、且视频较多：
  - 视频优先用 **B站嵌入**（国内加载快）；
  - 图片压缩到 1MB 以内、使用懒加载（本项目已内置）；
  - 可考虑国内静态托管：Gitee Pages（需实名与审核）、腾讯云 CloudBase 静态网站托管、阿里云 OSS + CDN（通常需要备案域名）。
- **更新内容**：修改 `data.js` 或替换素材后，重新上传 / 推送即可，**网址不变**，简历链接无需更换。

---

## 九、常见部署问题

- **打开网址显示 404 / 空白**：确认 `index.html` 在部署根目录，没有多套一层 `portfolio-site` 文件夹；GitHub Pages 确认 Branch 选了 `/root`。
- **图片 / 视频裂图**：检查路径大小写、文件名是否含中文或空格、是否误加了开头的 `/`（本项目已用相对路径）。
- **视频无法播放**：确认是 MP4(H.264)、文件未超过平台限制、`src` 路径正确；外链视频确认直链可直接访问（不是网盘分享页）。
- **自定义域名不生效**：DNS 解析生效可能需要数分钟到数小时；确认平台侧已添加域名并按提示配置。
- **部署后改动没生效**：CDN / 浏览器缓存可能延迟，可强制刷新（Ctrl/Cmd + Shift + R），或等待 1–2 分钟。
