/* ============================================================
   LE作品集 · 交互逻辑（原生 JS，无任何依赖）
   功能：作品渲染 / 类型筛选 / 图片灯箱（摄影·海报）/ 视频弹窗 /
        作品简介总开关 / 深色模式 / 移动端菜单 / 回到顶部
   数据来源：data.js 的 window.PORTFOLIO_DATA
            （可选）data.auto.js 的 window.AUTO_WORKS（扫描脚本生成）
   ============================================================ */
(function () {
  'use strict';

  /* ---------- 小工具 ---------- */
  function $(id) { return document.getElementById(id); }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function isVideoSrc(src) {
    return /\.(mp4|webm|mov|m4v|ogv|ogg)(\?|#|$)/i.test(String(src || ''));
  }

  function isImageSrc(src) {
    return /\.(jpg|jpeg|png|webp|gif|svg|avif)(\?|#|$)/i.test(String(src || ''));
  }

  function isDocumentSrc(src) {
    return /\.(pdf|doc|docx|ppt|pptx|xls|xlsx|txt|md)(\?|#|$)/i.test(String(src || ''));
  }

  function planningFile(item) {
    return item.file || (item.type === 'planning' && !isImageSrc(item.src) ? item.src : '');
  }

  // 给视频地址追加 #t=0.5，让卡片封面直接显示第 0.5 秒画面
  function withTimeFragment(url) {
    url = String(url || '');
    if (!url || url.indexOf('#') !== -1) return url;
    return url + '#t=0.5';
  }

  function isValidWork(w) {
    if (!w || typeof w !== 'object') return false;
    if (w.type === 'photo' || w.type === 'poster') return !!w.src;
    if (w.type === 'video') return !!(w.src || w.embed || w.link);
    if (w.type === 'planning') return !!(w.src || w.file || w.link);
    return false;
  }

  /* ---------- 数据 ---------- */
  var DATA = window.PORTFOLIO_DATA || {};
  var AUTO = Array.isArray(window.AUTO_WORKS) ? window.AUTO_WORKS : [];

  // 归一化路径用于去重：统一反斜杠、小写、去掉 query/hash
  function normPath(p) {
    return String(p || '').replace(/\\/g, '/').split('?')[0].split('#')[0].toLowerCase();
  }
  // 同一作品的稳定标识：类型 + 相对路径（选择文件夹时用 webkitRelativePath）
  function workKey(w) {
    var path = w._rel ? normPath(w._rel) : normPath(w.src);
    if (!path || path.indexOf('blob:') === 0) path = normPath(w._fileName || w.title);
    return (w.type || '') + '|' + path;
  }
  // 按 workKey 去重，保留首次出现的条目（避免 data.js 示例与自动清单 / 文件夹读取重复）
  function dedupeWorks(list) {
    var seen = {};
    var out = [];
    (list || []).forEach(function (w) {
      if (!w || !isValidWork(w)) return;
      var k = workKey(w);
      if (seen[k]) return;
      seen[k] = true;
      out.push(w);
    });
    return out;
  }

  // 手动作品（data.js）+ 扫描清单（data.auto.js），先去重
  var baseWorks = dedupeWorks((Array.isArray(DATA.works) ? DATA.works : []).concat(AUTO));
  var pickedWorks = [];
  var works = dedupeWorks(baseWorks.concat(pickedWorks));

  // 作品简介总开关：data.js 中 showDescription !== false 时显示（默认显示）
  var SHOW_DESC = DATA.showDescription !== false;

  var state = { type: 'all', filtered: [], lbList: [], lbIndex: 0 };

  // 重新汇总并渲染（选择文件夹 / 切换数据后调用）
  function rebuildWorks() {
    works = dedupeWorks(baseWorks.concat(pickedWorks));
    renderGrid();
  }

  /* ---------- 站点信息渲染 ---------- */
  function setAvatar(img, src) {
    if (!img) return;
    if (src) { img.src = src; img.style.display = ''; }
    else { img.style.display = 'none'; }
  }

  function renderSite() {
    var site = DATA.site || {};

    if (site.title) {
      document.title = site.title; // 浏览器标签页标题固定为「LE作品集」
      $('brand').textContent = site.title;
      $('footerName').textContent = site.title;
    }
    if (site.author) $('heroName').textContent = site.author;
    if (site.tagline) $('heroEyebrow').textContent = site.tagline;
    if (site.bio) {
      var heroBio = $('heroBio');
      heroBio.textContent = site.bio;
      heroBio.style.whiteSpace = 'pre-line';
    }
    if (site.avatar) {
      setAvatar($('heroAvatar'), site.avatar);
    }

    // 本网站不放联系方式（邮箱 / 社交链接请写进简历），因此不渲染联系板块。
    $('year').textContent = new Date().getFullYear();
  }

  /* ---------- 作品卡片 ---------- */
  function playIconSVG() {
    return '<span class="play-overlay"><span class="play-circle">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span></span>';
  }

  function cardHTML(item, idx) {
    var isImage = item.type === 'photo' || item.type === 'poster' || (item.type === 'planning' && isImageSrc(item.src));
    var docSrc = planningFile(item);
    var action = isImage ? 'open-photo' : (item.type === 'planning' && docSrc ? 'open-document' : (item.embed || item.src ? 'open-video' : 'open-link'));
    var media = '';

    if (isImage) {
      var pSrc = item.thumb || item.src;
      var badgeText = item.type === 'poster' ? '海报' : (item.type === 'planning' ? '策划' : '摄影');
      var badgeCls = item.type === 'poster' ? 'card-badge--poster' : (item.type === 'planning' ? 'card-badge--planning' : 'card-badge--photo');
      var altText = item.title || (item.type === 'poster' ? '海报作品' : (item.type === 'planning' ? '策划作品' : '摄影作品'));
      media = '<span class="card-media' + (item.type === 'poster' ? ' card-media--poster' : '') + '">' +
        '<img src="' + escapeHtml(pSrc) + '" alt="' + escapeHtml(altText) + '" loading="lazy">' +
        '<span class="card-badge ' + badgeCls + '">' + badgeText + '</span></span>';
    } else if (item.type === 'planning') {
      var docName = docSrc ? String(docSrc).split('/').pop() : '在线策划';
      media = '<span class="card-media card-media--document">' +
        '<span class="document-icon" aria-hidden="true">📄</span>' +
        '<span class="document-name">' + escapeHtml(docName) + '</span>' +
        '<span class="card-badge card-badge--planning">策划</span></span>';
    } else {
      var inner = '';
      if (item.poster) {
        inner = '<img src="' + escapeHtml(item.poster) + '" alt="" loading="lazy">';
      } else if (item.src && isVideoSrc(item.src)) {
        inner = '<video muted preload="metadata" playsinline src="' + escapeHtml(withTimeFragment(item.src)) + '"></video>';
      } else {
        inner = '<span style="width:100%;height:100%;display:block;background:linear-gradient(135deg,#1e293b,#475569);"></span>';
      }
      media = '<span class="card-media">' + inner + playIconSVG() +
        '<span class="card-badge card-badge--video">视频</span>' +
        (item.duration ? '<span class="duration-badge">' + escapeHtml(item.duration) + '</span>' : '') +
        '</span>';
    }

    var meta = '<span class="card-meta">' +
      (item.category ? '<span class="card-cat">' + escapeHtml(item.category) + '</span>' : '<span></span>') +
      (item.date ? '<span>' + escapeHtml(item.date) + '</span>' : '') +
      '</span>';

    // 简介受全局开关 SHOW_DESC 控制；单条没有 description 也不显示（海报同样生效）
    var desc = (SHOW_DESC && item.description)
      ? '<span class="card-desc">' + escapeHtml(item.description) + '</span>'
      : '';

    return '<button type="button" class="card" data-action="' + action + '" data-index="' + idx + '">' +
      media +
      '<span class="card-body">' +
      '<span class="card-title">' + escapeHtml(item.title || '未命名作品') + '</span>' +
      desc +
      meta +
      '</span></button>';
  }

  function renderGrid() {
    state.filtered = works.filter(function (w) {
      return state.type === 'all' || w.type === state.type;
    });
    var grid = $('galleryGrid');
    grid.innerHTML = state.filtered.map(cardHTML).join('');
    $('emptyState').hidden = state.filtered.length > 0;
  }

  /* ---------- 弹窗通用 ---------- */
  function openModal(id) {
    $(id).classList.add('open');
    document.body.classList.add('modal-open');
  }

  function closeModal(id) {
    $(id).classList.remove('open');
    if (!document.querySelector('.modal.open')) document.body.classList.remove('modal-open');
    if (id === 'videoModal') $('videoFrame').innerHTML = '';
    if (id === 'documentModal') $('documentFrame').innerHTML = '';
    if (id === 'lightbox') $('lbImg').removeAttribute('src');
  }

  function closeTopModal() {
    if ($('videoModal').classList.contains('open')) { closeModal('videoModal'); return; }
    if ($('lightbox').classList.contains('open')) { closeModal('lightbox'); }
  }

  /* ---------- 图片灯箱（摄影 / 海报共用） ---------- */
  function openLightbox(filteredIndex) {
    var photo = state.filtered[filteredIndex];
    if (!photo || !(photo.type === 'photo' || photo.type === 'poster' || (photo.type === 'planning' && isImageSrc(photo.src)))) return;
    state.lbList = state.filtered.filter(function (w) {
      return w.type === 'photo' || w.type === 'poster' || (w.type === 'planning' && isImageSrc(w.src));
    });
    state.lbIndex = state.lbList.indexOf(photo);
    if (state.lbIndex < 0) state.lbIndex = 0;
    renderLightbox();
    openModal('lightbox');
  }

  function renderLightbox() {
    var item = state.lbList[state.lbIndex];
    if (!item) return;
    $('lbImg').src = item.src;
    $('lbImg').alt = item.title || (item.type === 'poster' ? '海报作品' : (item.type === 'planning' ? '策划作品' : '摄影作品'));
    $('lbTitle').textContent = item.title || '';
    var descEl = $('lbDesc');
    if (SHOW_DESC && item.description) {
      descEl.textContent = item.description;
      descEl.style.display = '';
    } else {
      descEl.style.display = 'none';
    }
    $('lbCount').textContent = (state.lbIndex + 1) + ' / ' + state.lbList.length;
  }

  function lbStep(delta) {
    if (!state.lbList.length) return;
    state.lbIndex = (state.lbIndex + delta + state.lbList.length) % state.lbList.length;
    renderLightbox();
  }

  /* ---------- 策划文档弹窗（PDF 等可在浏览器内预览，其他格式提供下载/打开） ---------- */
  function openDocument(item) {
    var src = planningFile(item);
    if (!src) return;
    var frame = $('documentFrame');
    frame.innerHTML = '';

    if (isDocumentSrc(src) && /\.pdf(\?|#|$)/i.test(src)) {
      var iframe = document.createElement('iframe');
      iframe.src = src;
      iframe.title = item.title || '策划文档';
      iframe.loading = 'lazy';
      frame.appendChild(iframe);
    } else {
      var fallback = document.createElement('div');
      fallback.className = 'document-fallback';
      fallback.innerHTML = '<span>📄</span><p>该文件可能需要下载后查看</p>';
      frame.appendChild(fallback);
    }

    $('dmTitle').textContent = item.title || '策划文档';
    var dmDesc = $('dmDesc');
    if (SHOW_DESC && item.description) {
      dmDesc.textContent = item.description;
      dmDesc.style.display = '';
    } else {
      dmDesc.style.display = 'none';
    }
    var openLink = $('dmOpenLink');
    openLink.href = src;
    openLink.textContent = /\.pdf(\?|#|$)/i.test(src) ? '在新窗口打开 / 下载 PDF' : '打开 / 下载文件';
    openModal('documentModal');
  }

  /* ---------- 视频弹窗（原生 video，原样播放，不压缩清晰度） ---------- */
  function openVideo(item) {
    var frame = $('videoFrame');
    frame.innerHTML = '';
    if (item.embed) {
      var url = String(item.embed);
      if (!/autoplay=1/i.test(url)) {
        url += (url.indexOf('?') !== -1 ? '&' : '?') + 'autoplay=1';
      }
      var iframe = document.createElement('iframe');
      iframe.src = url;
      iframe.setAttribute('allow', 'autoplay; fullscreen; encrypted-media; picture-in-picture');
      iframe.setAttribute('allowfullscreen', '');
      iframe.loading = 'lazy';
      iframe.title = item.title || '视频播放';
      frame.appendChild(iframe);
    } else if (item.src) {
      // 直接使用原始文件地址：浏览器按原文件播放，网站不转码、不压缩
      var video = document.createElement('video');
      video.src = item.src;
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      video.setAttribute('controls', '');
      frame.appendChild(video);
    }
    $('vmTitle').textContent = item.title || '';
    var vmDesc = $('vmDesc');
    if (SHOW_DESC && item.description) {
      vmDesc.textContent = item.description;
      vmDesc.style.display = '';
    } else {
      vmDesc.style.display = 'none';
    }
    openModal('videoModal');
  }

  /* ---------- 选择本地素材文件夹（零安装、零命令） ---------- */
  var PHOTO_EXT = /\.(jpg|jpeg|png|webp|gif|svg|avif)$/i;
  var VIDEO_EXT = /\.(mp4|webm|mov|m4v|ogv|ogg)$/i;
  var DOCUMENT_EXT = /\.(pdf|doc|docx|ppt|pptx|xls|xlsx|txt|md)$/i;

  function titleFromName(name) {
    var base = String(name || '').replace(/\.[^.]+$/, '');
    return base.replace(/[_-]+/g, ' ').trim() || name;
  }

  // 从 File 对象的 webkitRelativePath 解析分类：
  // 期望结构：.../photos/旅行/海边.jpg、.../posters/活动海报.png、.../videos/旅行/海边.mp4、.../planning/方案.pdf
  function parsePickedFile(file) {
    var rel = file.webkitRelativePath || file.name;
    var parts = rel.split('/');
    var nameNoExt = String(file.name || '').replace(/\.[^.]+$/, '').toLowerCase();
    var kind = null;
    if (PHOTO_EXT.test(file.name)) kind = 'photo';
    else if (VIDEO_EXT.test(file.name)) kind = 'video';
    else if (DOCUMENT_EXT.test(file.name)) kind = 'planning';
    if (!kind) return null;

    // 排除网站自带的占位图 / 图标 / 封面，避免被误当成用户作品（favicon、头像、占位图、视频封面等）
    var segLower = parts.map(function (p) { return p.toLowerCase(); });
    var inPlaceholder = segLower.indexOf('placeholders') !== -1;
    var isSystemAsset = /^(favicon|avatar|transparent|video-poster|og[-_]?image|placeholder)/.test(nameNoExt);
    if (inPlaceholder || isSystemAsset) return null;

    // 找到 photos / posters / videos / planning 这一层目录；图片在 posters 层归为海报
    var idx = -1;
    for (var i = 0; i < parts.length - 1; i++) {
      var p = parts[i].toLowerCase();
      if (p === 'posters' || p === 'poster') { if (kind === 'photo') kind = 'poster'; idx = i; break; }
      if (p === 'photos' || p === 'photo') { idx = i; break; }
      if (p === 'videos' || p === 'video') { idx = i; break; }
      if (p === 'planning' || p === 'plan' || p === 'plans') { idx = i; break; }
    }

    var defaultCat = kind === 'poster' ? '海报' : (kind === 'video' ? '视频' : (kind === 'planning' ? '策划' : '摄影'));
    var category = defaultCat;
    if (idx !== -1 && parts.length - 1 > idx + 1) {
      // 目录层之后的第一级子文件夹作为分类（如 posters/活动/主视觉.png -> 分类「活动」）
      category = parts[idx + 1];
    }
    var item = {
      type: kind,
      title: titleFromName(file.name),
      src: URL.createObjectURL(file),
      category: category,
      _objectUrl: true,
      _rel: rel,
      _fileName: file.name
    };
    if (kind === 'planning' && DOCUMENT_EXT.test(file.name)) item.file = item.src;
    return item;
  }

  function bindFolderPicker() {
    var btn = $('pickFolderBtn');
    var input = $('folderInput');
    var hint = $('folderHint');
    if (!btn || !input) return;

    btn.addEventListener('click', function () { input.click(); });

    input.addEventListener('change', function () {
      var files = Array.prototype.slice.call(input.files || []);
      var picked = [];
      files.forEach(function (f) {
        var item = parsePickedFile(f);
        if (item) picked.push(item);
      });
      // 释放上一批 ObjectURL，避免内存占用
      pickedWorks.forEach(function (w) {
        if (w._objectUrl && w.src) { try { URL.revokeObjectURL(w.src); } catch (e) {} }
      });
      pickedWorks = picked;
      if (hint) {
        if (picked.length) {
          var photos = picked.filter(function (w) { return w.type === 'photo'; }).length;
          var posters = picked.filter(function (w) { return w.type === 'poster'; }).length;
          var videos = picked.filter(function (w) { return w.type === 'video'; }).length;
          var planning = picked.filter(function (w) { return w.type === 'planning'; }).length;
          hint.textContent = '已读取 ' + photos + ' 张摄影、' + posters + ' 张海报、' + videos + ' 个视频、' + planning + ' 个策划文件（仅本次浏览有效，刷新需重新选择）';
        } else {
          hint.textContent = '该文件夹里没有识别到摄影 / 海报 / 视频 / 策划，请选择包含 photos、posters、videos 或 planning 的文件夹';
        }
      }
      rebuildWorks();
      input.value = '';
    });
  }

  /* ---------- 事件绑定 ---------- */
  function bindEvents() {
    bindFolderPicker();
    // 类型筛选
    $('typeFilters').addEventListener('click', function (e) {
      var btn = e.target.closest('.chip');
      if (!btn) return;
      state.type = btn.dataset.type;
      $('typeFilters').querySelectorAll('.chip').forEach(function (c) {
        c.classList.toggle('is-active', c === btn);
      });
      renderGrid();
    });

    // 卡片点击（事件委托）
    $('galleryGrid').addEventListener('click', function (e) {
      var card = e.target.closest('.card');
      if (!card) return;
      var idx = Number(card.dataset.index);
      var item = state.filtered[idx];
      if (!item) return;
      if (card.dataset.action === 'open-photo') openLightbox(idx);
      else if (card.dataset.action === 'open-document') openDocument(item);
      else if (card.dataset.action === 'open-video') openVideo(item);
      else if (card.dataset.action === 'open-link' && item.link) {
        window.open(item.link, '_blank', 'noopener');
      }
    });

    // 灯箱切换
    $('lbPrev').addEventListener('click', function () { lbStep(-1); });
    $('lbNext').addEventListener('click', function () { lbStep(1); });

    // 关闭按钮 / 遮罩点击
    document.addEventListener('click', function (e) {
      var closeBtn = e.target.closest('[data-close]');
      if (closeBtn) { closeModal(closeBtn.dataset.close); return; }
      if (e.target.classList && e.target.classList.contains('modal')) {
        closeModal(e.target.id);
      }
    });

    // 键盘：ESC 关闭、灯箱左右切换
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeTopModal(); return; }
      if ($('lightbox').classList.contains('open')) {
        if (e.key === 'ArrowLeft') lbStep(-1);
        if (e.key === 'ArrowRight') lbStep(1);
      }
    });

    // 移动端菜单
    var navToggle = $('navToggle');
    var siteNav = $('siteNav');
    navToggle.addEventListener('click', function () {
      var open = siteNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
    });
    siteNav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        siteNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });

    // 主题切换
    var themeToggle = $('themeToggle');
    var SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>';
    var MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    function renderThemeIcon() {
      var dark = document.documentElement.getAttribute('data-theme') === 'dark';
      themeToggle.innerHTML = dark ? SUN : MOON;
      themeToggle.setAttribute('aria-label', dark ? '切换为浅色模式' : '切换为深色模式');
    }
    themeToggle.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('pf-theme', next); } catch (err) {}
      renderThemeIcon();
    });
    renderThemeIcon();

    // 回到顶部
    var backTop = $('backTop');
    window.addEventListener('scroll', function () {
      backTop.classList.toggle('show', window.scrollY > 480);
    }, { passive: true });
    backTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- 启动 ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    renderSite();
    renderGrid();
    bindEvents();
  });
})();
