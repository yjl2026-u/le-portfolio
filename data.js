/* ============================================================
   LE作品集 · 网站配置文件（最常修改的文件）
   ------------------------------------------------------------
   改完保存后：
   - 本地预览：刷新浏览器即可（双击 index.html 也能打开）
   - 已部署：重新上传 / 推送文件，等待 1~2 分钟生效
   所有路径都用“相对路径”，不要以 / 开头（例如 assets/photos/a.jpg），
   这样部署到 GitHub Pages 子目录（用户名.github.io/仓库名/）也不会裂图。
   ============================================================ */
window.PORTFOLIO_DATA = {

  /* ---------- 作品简介总开关 ----------
     true  = 显示每条作品的简介（卡片、图片灯箱、视频弹窗），默认
     false = 全局隐藏所有作品简介（标题 / 分类 / 日期仍显示；数据保留，
             随时把 false 改回 true 即可恢复）
     想彻底删除简介区块的方法见 README.md「如何隐藏 / 删除作品简介」。 */
  showDescription: true,

  /* ---------- 站点信息 ---------- */
  site: {
    title: "LE作品集",            // 浏览器标签标题、页头、页脚（建议保持 LE作品集）
    author: "LE",                  // 首页大标题里的名字
    tagline: "摄影 · 影像 · 记录",  // 首页副标题（小字）
    avatar: "assets/placeholders/avatar-placeholder.svg", // 头像，可换成 assets/photos 里的图片
    bio: "这里是 LE 的摄影、海报与视频作品集。\n点击摄影或海报即可放大查看，点击视频可直接播放。",

    // 「关于我」板块已在当前版本移除（导航与页内锚点同步删除，无死链）。
    // 以下 about / tags 字段保留在数据中但不再渲染，可忽略或删除。
    about: [
      "你好，我是 LE，喜欢用摄影、海报设计和影像记录旅行、日常与瞬间。",
      "这是一个纯静态作品集网站，不需要服务器和数据库；摄影、海报与视频都放在网站文件夹里，可免费部署到 GitHub Pages、Vercel 或 Netlify，得到一个固定网址写进简历。"
    ],
    tags: ["旅行摄影", "短视频", "人像", "日常记录"]

    // 说明：本网站不放联系方式（邮箱、电话、社交链接请写进简历），
    // 因此这里不再配置 email / social 字段。
  },

  /* ---------- 分类标签（数据保留，当前界面不做分类筛选） ----------
     当前版本页面保留「全部 / 摄影 / 视频 / 海报 / 策划」类型筛选；
     category 仅作为卡片底部的分类标签显示（来自每条作品的 category 字段，
     或扫描脚本按子文件夹名生成）。此 categories 数组是早期分类筛选的排序配置，
     现已不被界面使用，保留仅为兼容，可删除。详见 README.md 第四节。 */
  categories: ["摄影", "海报", "视频", "策划", "旅行", "短片"],

  /* ---------- 作品列表 ----------
     每条作品字段说明：
     type        类型："photo" 摄影 / "poster" 海报 / "video" 视频 / "planning" 策划
     title       作品标题（必填，会显示在卡片、灯箱、视频弹窗、文档弹窗）
     description 作品简介（可选；受顶部 showDescription 开关控制）
     category    分类标签（可选，显示在卡片底部，例如 "旅行"、"短片"、"人像"、"活动策划"）
     date        日期（可选，例如 "2026-12"）
     src         摄影/海报/策划图片：图片路径；视频：视频文件路径或 mp4 直链；策划文档：PDF 等文件路径
     thumb       照片/策划图片卡片缩略图（可选，不填则用 src）
     poster      视频封面图（可选，不填则自动取视频首帧）
     duration    视频时长（可选，仅展示用，例如 "00:12"）
     embed       嵌入播放器地址（B站 / YouTube 等，与 src 二选一）
     link        外部跳转链接（仅当没有 src / embed 时使用，点击新窗口打开）
     file        策划文档地址（可选，PDF / Word / PPT 等；有 src 时也可直接作为文档打开）
  ------------------------------------------------------------ */
  works: [
{
  type: "photo",
  title: "风光作品 01",
  src: "assets/photos/landscape/001.jpg",
  category: "风光",
  date: "2026-12"
},
{
  type: "photo",
  title: "风光作品 02",
  src: "assets/photos/landscape/002.jpg",
  category: "风光",
  date: "2026-12"
},
{
  type: "photo",
  title: "风光作品 03",
  src: "assets/photos/landscape/003.jpg",
  category: "风光",
  date: "2026-12"
},
{
  type: "photo",
  title: "风光作品 04",
  src: "assets/photos/landscape/004.jpg",
  category: "风光",
  date: "2026-12"
},
{
  type: "photo",
  title: "风光作品 05",
  src: "assets/photos/landscape/005.jpg",
  category: "风光",
  date: "2026-12"
},
{
  type: "photo",
  title: "风光作品 06",
  src: "assets/photos/landscape/006.jpg",
  category: "风光",
  date: "2026-12"
},
{
  type: "photo",
  title: "风光作品 07",
  src: "assets/photos/landscape/007.jpg",
  category: "风光",
  date: "2026-12"
},
{
  type: "photo",
  title: "风光作品 08",
  src: "assets/photos/landscape/008.jpg",
  category: "风光",
  date: "2026-12"
},
{
  type: "photo",
  title: "风光作品 09",
  src: "assets/photos/landscape/009.jpg",
  category: "风光",
  date: "2026-12"
},
{
  type: "photo",
  title: "风光作品 10",
  src: "assets/photos/landscape/010.jpg",
  category: "风光",
  date: "2026-12"
},
{
  type: "photo",
  title: "风光作品 11",
  src: "assets/photos/landscape/011.jpg",
  category: "风光",
  date: "2026-12"
},
{
  type: "photo",
  title: "风光作品 12",
  src: "assets/photos/landscape/012.jpg",
  category: "风光",
  date: "2026-12"
},
{
  type: "photo",
  title: "风光作品 13",
  src: "assets/photos/landscape/013.jpg",
  category: "风光",
  date: "2026-12"
},
{
  type: "photo",
  title: "风光作品 14",
  src: "assets/photos/landscape/014.jpg",
  category: "风光",
  date: "2026-12"
},
{
  type: "photo",
  title: "风光作品 15",
  src: "assets/photos/landscape/015.jpg",
  category: "风光",
  date: "2026-12"
}
    
  ]
};
