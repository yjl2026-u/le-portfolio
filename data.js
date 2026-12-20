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

    /* ===== 照片示例（占位图，替换成你自己的照片） ===== */
    {
      type: "photo",
      title: "示例摄影 1",
      description: "这是占位图。把你的摄影作品放进 assets/photos/，并把 src 改成对应路径即可。",
      src: "assets/placeholders/photo-placeholder-1.svg",
      category: "摄影",
      date: "2026-12"
    },
    {
      type: "photo",
      title: "示例摄影 2",
      description: "建议摄影图片压缩到 1MB 以内（可用 tinypng.com 免费压缩），网站打开更快。",
      src: "assets/placeholders/photo-placeholder-2.svg",
      category: "摄影",
      date: "2026-12"
    },
    {
      type: "photo",
      title: "示例摄影 3",
      description: "文件名建议用英文或数字，例如 travel-01.jpg，避免中文和空格。",
      src: "assets/placeholders/photo-placeholder-3.svg",
      category: "摄影",
      date: "2026-12"
    },

    /* ===== 视频示例（本地占位视频，可直接播放，原样清晰度） ===== */
    {
      type: "video",
      title: "示例视频 · 本地文件",
      description: "占位视频（4 秒测试画面）。把你的 mp4 放进 assets/videos/，把 src 改成对应路径；网站用原生播放器原样播放，不转码、不压缩清晰度。",
      src: "assets/placeholders/sample-video.mp4",
      poster: "assets/placeholders/video-poster.svg",
      category: "视频",
      duration: "00:04",
      date: "2026-12"
    },

    /* ===== 海报原创设计示例（占位图，替换成你自己的海报） ===== */
    {
      type: "poster",
      title: "示例海报 · 主视觉 1",
      description: "海报以图片形式展示，点击可在灯箱放大查看。把海报图片放进 assets/posters/（可建子文件夹分类），并把 src 改成对应路径。",
      src: "assets/posters/poster-placeholder-1.svg",
      category: "海报",
      date: "2026-12"
    },
    {
      type: "poster",
      title: "示例海报 · 活动视觉 2",
      description: "海报支持竖版比例，卡片会完整居中显示、不裁切；简介同样受顶部 showDescription 开关控制。",
      src: "assets/posters/poster-placeholder-2.svg",
      category: "海报",
      date: "2026-12"
    },

    /* ===== 策划示例（三种形式，按需要保留或删除） ===== */
    {
      type: "planning",
      title: "示例策划 · 活动方案封面",
      description: "策划图片/封面：把方案封面或关键视觉放进 assets/planning/，点击后可放大查看。",
      src: "assets/placeholders/poster-placeholder-1.svg",
      category: "活动策划",
      date: "2026-12"
    },
    {
      type: "planning",
      title: "示例策划 · PDF 方案",
      description: "策划文档：把 PDF 放进 assets/planning/，在 src 或 file 中填写路径；点击卡片会尝试在页面内打开，也可下载。",
      src: "assets/planning/sample-plan.pdf",
      category: "方案文档",
      date: "2026-12"
    },
    {
      type: "planning",
      title: "示例策划 · 在线文档",
      description: "外部链接：填写飞书文档、腾讯文档、网盘或网页地址，点击卡片会在新窗口打开。",
      link: "https://example.com/your-plan",
      category: "在线方案",
      date: "2026-12"
    }

    /* ===== 外链 / 嵌入视频模板（默认注释，取消注释并替换为你的地址） =====
    {
      type: "video",
      title: "B站视频（嵌入播放，国内加载快）",
      description: "把 B站视频的嵌入地址填到 embed，访客点击后在弹窗内直接播放，不占用网站空间。",
      embed: "https://player.bilibili.com/player.html?bvid=你的BV号&page=1",
      category: "短片",
      date: "2026-12"
    },
    {
      type: "video",
      title: "MP4 直链（外链，可放对象存储 / CDN）",
      description: "src 直接填 https 开头的 mp4 地址，浏览器原生播放；适合较大的视频。",
      src: "https://example.com/your-video.mp4",
      category: "短片",
      date: "2026-12"
    },
    {
      type: "video",
      title: "跳转外部页面（如 B站视频页）",
      description: "没有可嵌入播放器时，用 link 让访客点击后在新窗口打开原视频页面。",
      link: "https://www.bilibili.com/video/BV你的视频号",
      category: "短片",
      date: "2026-12"
    }
    */
  ]
};
