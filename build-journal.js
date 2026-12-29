#!/usr/bin/env node
/*
 * 辰星商務中心：由 data/posts.json 產生貼文頁、Journal 與 sitemap。
 * 維護原則：Journal / posts/*.html 為輸出檔，若要改版型請改這支產生器與 assets/pages.css。
 */
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const SITE = 'https://www.morning-stars.com.tw';
const BRAND = '辰星商務中心 Morning Stars';
const DEFAULT_IMAGE = '/images/og-cover.jpg';
/* 2026-12-28 老闆：文章裡的名額也要跟著系統換字。原稿（data/posts.json）一律寫「額滿」的版本、不改它；
   產生網頁時照 data/availability.json（工具_名額同步.js 寫的）換字，全部額滿＝跟原稿一字不差。 */
const NAMES = require('./工具_名額句子.js');
const ROOM = NAMES.readState(ROOT);

const esc = value => String(value == null ? '' : value)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

const paras = value => (Array.isArray(value) ? value : String(value || '').split(/\r?\n+/))
  .map(item => String(item).trim())
  .filter(Boolean);

const stripMdLinks = value => String(value == null ? '' : value)
  .replace(/\[([^\]\n]{1,80})\]\(([^)\s]*)\)/g, '$1');

/* 2026-12-08：小標「## 」與清單「- 」的記號不進摘要與搜尋描述 */
/* 2026-12-24：**粗體** 的星號也不進（文章頁由 renderPara 轉成 <strong>） */
const stripMarks = value => String(value).replace(/^##\s+/, '').replace(/^-\s+/, '').replace(/\*\*([^*\n]+)\*\*/g, '$1');
const plainText = value => paras(value).map(stripMarks).map(stripMdLinks).join(' ').replace(/\s+/g, ' ').trim();

/* 內文段落渲染：先 esc（防 XSS）再把 Markdown 連結 [文字](網址) 轉成 <a>。
   2026-09-01 GEO 週報抓到：後台發文的內文連結一直以純文字顯示（8/24、8/28、8/31 三篇），
   內部連結權重全斷——因為這裡從來沒做過 markdown 轉換，只有 esc。
   安全邊界：只轉 http(s):// 與站內相對路徑（xxx.html / /path），其他協定（javascript: 等）原樣保留不轉。
   esc 已把引號轉成 &quot;，href 不可能被跳出屬性。外部連結自動加 target=_blank rel=noopener。 */
const renderPara = value => esc(value).replace(
  /\[([^\]\n]{1,80})\]\(([^)\s]+)\)/g,
  (m, label, href) => {
    if (!/^(https?:\/\/|\/|[a-z0-9][a-z0-9-]*\.html)/i.test(href)) return m;
    const ext = /^https?:\/\//i.test(href) && href.indexOf('morning-stars.com.tw') < 0;
    return `<a href="${href}"${ext ? ' target="_blank" rel="noopener"' : ''}>${label}</a>`;
  }).replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');

/* 2026-12-08 老闆：「人進入網站後的停留時間」——長文要好讀：一行「## 」開頭＝小標（h2），連續「- 」開頭＝清單，其餘照舊一行一段。
   每一段都還是先經過 renderPara（先 esc 再轉連結），安全邊界不變。 */
const renderBody = lines => {
  const out = []; let list = [];
  const flush = () => { if (list.length) { out.push('<ul>' + list.map(x => `<li>${renderPara(x)}</li>`).join('') + '</ul>'); list = []; } };
  lines.forEach(line => {
    if (/^-\s+/.test(line)) { list.push(line.replace(/^-\s+/, '')); return; }
    flush();
    if (/^##\s+/.test(line)) out.push(`<h2>${renderPara(line.replace(/^##\s+/, ''))}</h2>`);
    else out.push(`<p>${renderPara(line)}</p>`);
  });
  flush();
  return out.join('');
};
const BODY_CSS = '<style>.article-body h2{font-family:"Noto Serif TC",serif;font-size:1.28rem;line-height:1.5;color:#3A2E22;margin:34px 0 12px}.article-body ul{margin:0 0 22px 1.4em;list-style:disc}.article-body li{margin-bottom:8px;line-height:1.9}</style>';

const excerpt = (value, length = 118) => {
  const text = plainText(value);
  return text.length > length ? `${text.slice(0, length)}…` : text;
};

const isoDate = value => {
  const parts = String(value || '').split(/[./-]/).filter(Boolean);
  if (!parts.length) return '';
  return `${parts[0]}-${(parts[1] || '01').padStart(2, '0')}-${(parts[2] || '01').padStart(2, '0')}`;
};

const displayDate = value => String(value || '').replace(/\./g, '.');

const readingMinutes = value => {
  const count = plainText(value).length;
  return Math.max(1, Math.ceil(count / 450));
};

const localImageExists = value => {
  if (!value || /^https?:\/\//i.test(value)) return Boolean(value);
  const clean = String(value).replace(/^\/+/, '').replace(/\//g, path.sep);
  return fs.existsSync(path.join(ROOT, clean));
};

const safeImagePath = value => localImageExists(value) ? value : DEFAULT_IMAGE;

const absoluteImageUrl = value => {
  const safe = safeImagePath(value);
  return /^https?:\/\//i.test(safe) ? safe : SITE + safe;
};

const fonts = `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Noto+Serif+TC:wght@500;600&display=swap" onload="this.onload=null;this.rel='stylesheet'"><noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Noto+Serif+TC:wght@500;600&display=swap"></noscript>`;

/* 頁首頁尾＝全站同一份（2026-12-17，樣式在 assets/site-chrome.css；改這裡要跟中文子頁一起改） */
const header = (prefix, cur = '') => `<header class="top">
  <div class="wrap">
    <a class="brand" href="${prefix}index.html"><img class="blogo" src="${prefix}images/logo-192.png" alt="辰星商務中心 Morning Stars" width="42" height="42"><span class="btxt"><b>辰星商務中心</b><small>Morning Stars</small></span></a>
    <nav class="topnav" aria-label="主要導覽">
      <a class="lnk" href="${prefix}virtual-office.html"${cur==='virtual-office.html'?' aria-current="page"':''}>借址登記</a>
      <a class="lnk" href="${prefix}private-office.html"${cur==='private-office.html'?' aria-current="page"':''}>獨立辦公室</a>
      <a class="lnk" href="${prefix}meeting-room.html"${cur==='meeting-room.html'?' aria-current="page"':''}>會議室</a>
      <a class="lnk" href="${prefix}office-guide.html"${cur==='office-guide.html'?' aria-current="page"':''}>方案指南</a>
      <a class="lnk" href="${prefix}journal.html"${cur==='journal.html'?' aria-current="page"':''}>最新貼文</a>
      <a class="book" href="${prefix}index.html#contact">預約參觀</a>
      <div class="langsw"><button class="lang-btn" aria-label="Language 語言 言語" onclick="toggleLangMenu(event)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.6 2.6 3.9 5.7 3.9 9s-1.3 6.4-3.9 9c-2.6-2.6-3.9-5.7-3.9-9S9.4 5.6 12 3z"/></svg></button><div class="lang-menu" id="langMenu"><a data-l="zh" onclick="setLang('zh')">中文</a><a data-l="en" onclick="setLang('en')">English</a><a data-l="ja" onclick="setLang('ja')">日本語</a></div></div>
    </nav>
  </div>
</header>`;

const footer = prefix => `<footer class="sf">
  <div class="sf-wrap">
    <div class="sf-grid">
      <div class="sf-col sf-brand">
        <a class="sf-logo" href="${prefix}index.html"><img src="${prefix}images/logo-192.png" alt="辰星商務中心 Morning Stars" width="44" height="44" loading="lazy"><span><b>辰星商務中心</b><small>Morning Stars</small></span></a>
        <p>位於台北信義區黃金地段的小坪數共享辦公空間，為您的事業提供彈性、優質的工作場域。</p>
      </div>
      <div class="sf-col">
        <h5>Contact</h5>
        <a href="tel:0903368856">0903-368-856</a>
        <a href="mailto:mstars.business@gmail.com">mstars.business@gmail.com</a>
        <a href="https://line.me/R/ti/p/@mstars" target="_blank" rel="noopener">LINE @mstars</a>
        <div class="sf-soc"><a href="https://www.facebook.com/mstarscowork/" target="_blank" rel="noopener" title="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>Facebook</a><a href="https://www.instagram.com/mstarsoffice/" target="_blank" rel="noopener" title="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>Instagram</a></div>
      </div>
      <div class="sf-col">
        <h5>Locations</h5>
        <a href="${prefix}xinyi.html">信義館｜基隆路二段 145 號 10 樓</a>
        <a href="${prefix}wtc.html">世貿館｜基隆路一段 398 號 4 樓</a>
        <span>服務時間｜平日 10:00–17:00</span>
      </div>
      <div class="sf-col">
        <h5>Services</h5>
        <a href="${prefix}virtual-office.html">借址登記・虛擬辦公室</a>
        <a href="${prefix}private-office.html">獨立辦公室</a>
        <a href="${prefix}meeting-room.html">會議室租借</a>
        <a href="${prefix}office-guide.html">辦公方案選擇指南</a>
        <a href="${prefix}company-setup.html">公司設立一站式說明</a>
        <a href="${prefix}journal.html">最新貼文</a>
        <a href="${prefix}courses.html">客戶課程</a>
      </div>
    </div>
    <div class="sf-bot">
      <span>© 2026 辰星商務中心 Morning Stars Ltd. All rights reserved.</span>
      <nav><a href="${prefix}mail-handling.html">信件代收說明</a><a href="${prefix}meeting-room-price.html">會議室費用說明</a><a href="${prefix}taipei-registered-address-prices.html">借址登記價格比較</a><a href="${prefix}video.html">影片導覽</a><a href="${prefix}privacy-policy.html">隱私權政策</a><a href="${prefix}terms.html">服務條款</a></nav>
    </div>
  </div>
</footer>`;

const mobileContactBar = prefix => `<div class="mobile-contact-bar" aria-label="快速聯絡">
  <a href="tel:0903368856">電話</a>
  <a class="primary" href="https://line.me/R/ti/p/@mstars" target="_blank" rel="noopener">LINE</a>
  <a href="${prefix}index.html#contact">預約</a>
</div>`;

/* 2026-11-15 T12：搜尋描述優先用 post.description（後台／CMS「搜尋描述」欄），沒填才自動截內文 155 字
   （原本 74 頁有 70 頁描述剛好 156 字，看起來像量產）。 */
const postDescription = post => {
  const own = String(post.description || '').replace(/\s+/g, ' ').trim();
  return own ? own.slice(0, 160) : excerpt(post.body, 155);
};

/* 2026-11-15 T10：已整併（有 canonical）的文章改成「立即跳轉」極簡頁。
   主力是 .htaccess 的 301（主機層）；這頁是備援——萬一主機規則沒生效，瀏覽器與 Google 也會被帶到主題頁。 */
const isMerged = post => /^https:\/\/www\.morning-stars\.com\.tw\//.test(String(post.canonical || ''));
function redirectStub(post) {
  const target = post.canonical;
  return `<!doctype html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<title>${esc(post.title)}｜辰星商務中心 Journal</title>
<meta name="robots" content="noindex,follow">
<link rel="canonical" href="${esc(target)}">
<meta http-equiv="refresh" content="0; url=${esc(target)}">
</head>
<body>
<p>這篇文章已整併到新的說明頁：<a href="${esc(target)}">${esc(post.canonicalText || post.title)} →</a></p>
</body>
</html>`;
}

/* 2026-12-24：文章依主題導流。以前每一篇（含會議室、辦公室的文章）側欄與文末都推借址登記，
   而且「延伸閱讀」固定放最新 3 篇＝大部分文章只有 Journal 列表一個連結連進來。
   主題由標題判斷；要指定就在 posts.json 該篇加 "topic"（addr／meeting／office／about）。 */
const topicOf = post => {
  if (post.topic) return post.topic;
  const t = String(post.title);
  if (/會議室|面試場地/.test(t) && !/共享辦公室/.test(t)) return 'meeting';
  if (/^租辦公室/.test(t)) return 'office';
  if (/借址|虛擬辦公室|成立公司|登記地址/.test(t)) return 'addr';
  if (/辦公室|座位/.test(t) && !/聖誕|入夏/.test(t)) return 'office';
  if (/兩館位置|客戶怎麼說|為什麼設立|午餐|端午|聖誕|入夏|老闆們/.test(t)) return 'about';
  return 'addr';
};
const TOPIC = {
  addr: {
    aside: ['Registered Address', '需要台北的公司登記地址？', '辰星世貿館提供借址登記，含郵件包裹代收與 LINE 到件通知。', 'virtual-office.html', '看台北借址登記方案'],
    cta: ['需要台北信義區的公司登記地址嗎？', '辰星世貿館提供借址登記（公司登記地址），年繳制、含郵件包裹代收與 LINE 到件通知，公司設立可由 Simpany 簡單開公司或配合的會計師承辦。'],
    links: [['virtual-office.html', '台北借址登記方案 →'], ['taipei-registered-address-prices.html', '借址登記價格比較'], NAMES.waitLink(ROOM, 'a')]
  },
  meeting: {
    aside: ['Meeting Room', '需要按小時租的會議室？', '信義館、世貿館各有一間 6–8 人會議室，每小時 400 元、離峰 300 元。', 'meeting-room.html', '看會議室空檔與線上預約'],
    cta: ['需要台北信義區的會議室嗎？', '世貿館每天 09:00–21:00 都能預約，週末和國定假日整天是離峰價每小時 300 元；信義館開放上班日 10:00–18:00。'],
    links: [['meeting-room.html', '會議室租借與線上預約 →'], ['meeting-room-price.html', '會議室價格表'], ['wtc.html', '世貿館（近台北 101／世貿站）']]
  },
  office: {
    aside: ['Private Office', '想找信義區的辦公室？', '1–8 人獨立辦公室，月租已包含公司登記地址。', 'private-office.html', '看獨立辦公室與費用'],
    cta: ['需要台北信義區的辦公室嗎？', '獨立辦公室月租信義館 11,000 元起、世貿館 18,000 元起，押金兩個月，月租包含公司登記地址。' + NAMES.officeLine(ROOM)],
    links: [['private-office.html', '獨立辦公室出租 →'], ['office-guide.html', '比較辦公方案'], NAMES.waitLink(ROOM, 'o')]
  },
  about: {
    aside: ['Morning Stars', '想知道哪個方案適合您？', '借址登記、辦公室、座位與會議室，一頁看完差別。', 'office-guide.html', '看方案比較'],
    cta: ['想先看看兩館的環境嗎？', '信義館近捷運六張犁站，世貿館近捷運台北 101／世貿站，兩館的照片和影片都可以先看。'],
    links: [['wtc.html', '世貿館（近台北 101／世貿站）'], ['xinyi.html', '信義館（近六張犁站）'], ['video.html', '兩館影片導覽']]
  }
};
/* 延伸閱讀 3 篇：2 篇標題最像的＋1 篇同主題輪流（輪流那篇保證每一篇至少有一篇文章連進來） */
const grams = t => { const c = String(t).replace(/[^\u4e00-\u9fffA-Za-z0-9]/g, ''), g = new Set(); for (let i = 0; i < c.length - 1; i++) g.add(c.slice(i, i + 2)); return g; };
function relatedOf(post, allPosts) {
  const same = allPosts.filter(item => !isMerged(item) && topicOf(item) === topicOf(post));
  const at = same.findIndex(item => item.id === post.id), next = same.length > 1 ? same[(at + 1) % same.length] : null, mine = grams(post.title);
  const near = same.filter(item => item.id !== post.id && item !== next).map((item, i) => {
    const g = grams(item.title); let n = 0; g.forEach(x => { if (mine.has(x)) n++; });
    return { item, score: n / Math.sqrt((g.size || 1) * (mine.size || 1)), i };
  }).sort((a, b) => b.score - a.score || a.i - b.i).slice(0, 2).map(x => x.item);
  return near.concat(next || []);
}

function postPage(post, allPosts) {
  if (isMerged(post)) return redirectStub(post);
  const text = paras(post.body);
  const description = postDescription(post);
  const url = `${SITE}/posts/${post.id}.html`;
  /* 2026-10-24 舊文整併：post.canonical（完整網址）＝本篇的主題已由另一頁完整涵蓋，canonical 指過去、sitemap 不列；post.canonicalText＝導讀連結文字
     2026-11-15 起有 canonical 的文章在上面就改輸出跳轉頁，走到這裡的 canonicalUrl 一律等於自己。 */
  const canonicalUrl = isMerged(post) ? post.canonical : url;
  const displayImage = safeImagePath(post.img);
  const image = absoluteImageUrl(post.img);
  const relatedPosts = relatedOf(post, allPosts);
  const topic = TOPIC[topicOf(post)] || TOPIC.addr;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description,
    image,
    datePublished: isoDate(post.date),
    dateModified: isoDate(post.updated || post.date),
    inLanguage: 'zh-Hant',
    mainEntityOfPage: canonicalUrl,
    /* 2026-12-06 老闆：文章與報告以「辰星商務中心營運長 沈傳堯」署名（取代 10/28「作者寫公司名」）；作者頁＝/author.html */
    author: { '@type': 'Person', '@id': `${SITE}/author.html#shen`, name: '沈傳堯', jobTitle: '營運長', url: `${SITE}/author.html`, worksFor: { '@id': `${SITE}/#brand` } },
    publisher: { '@type': 'Organization', name: BRAND, logo: { '@type': 'ImageObject', url: `${SITE}/images/logo-dark.png` } }
  };

  const crumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [['首頁', `${SITE}/`], ['最新貼文', `${SITE}/journal.html`], [post.title, url]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item }))
  };

  return `<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(post.title)}｜辰星商務中心 Journal</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${esc(canonicalUrl)}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
<meta name="author" content="沈傳堯（辰星商務中心營運長）">
<meta property="og:type" content="article">
<meta property="og:title" content="${esc(post.title)}｜辰星商務中心 Journal">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(canonicalUrl)}">
<meta property="og:image" content="${esc(image)}">
<meta property="og:site_name" content="${BRAND}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../favicon.svg">
${fonts}
<link rel="stylesheet" href="../assets/pages.css?v=20261024b">
<link rel="stylesheet" href="../assets/site-chrome.css?v=2026122503">
${BODY_CSS}
<script type="application/ld+json">${JSON.stringify(schema)}</script>
<script type="application/ld+json">${JSON.stringify(crumbs)}</script>
</head>
<body>
${header('../')}
<main class="journal-shell">
  <div class="wrap">
    <nav class="crumb" aria-label="麵包屑"><a href="../index.html">首頁</a> ／ <a href="../journal.html">最新貼文</a> ／ ${esc(post.title)}</nav>
    <article class="article-layout">
      <aside class="article-aside">
        <a class="back-link" href="../journal.html">← 返回 Journal</a>
        <div class="aside-card">
          <span>${topic.aside[0]}</span>
          <b>${topic.aside[1]}</b>
          <p>${topic.aside[2]}</p>
          <a href="../${topic.aside[3]}">${topic.aside[4]}</a>
        </div>
      </aside>
      <article class="article-card">
        <div class="article-kicker">${esc(post.tag || '最新消息')}</div>
        <h1>${esc(post.title)}</h1>
        <div class="article-meta">
          <span>${esc(displayDate(post.date))}</span>
          ${post.updated ? `<span>更新 ${esc(displayDate(post.updated))}</span>` : ''}
          <span>${readingMinutes(post.body)} 分鐘閱讀</span>
          <span><a href="../author.html">文／辰星商務中心營運長 沈傳堯</a></span>
        </div>
        <p class="article-summary">${esc(description)}</p>
        ${canonicalUrl !== url ? `<p class="article-summary">📌 這個主題的完整、最新說明：<a href="${esc(canonicalUrl)}">${esc(post.canonicalText || '前往完整說明')} →</a></p>` : ''}
        <div class="post-hero-img"><img src="${esc(displayImage)}" alt="${esc(post.title)}" loading="eager" fetchpriority="high" decoding="async"></div>
        <div class="article-body">${renderBody(text)}</div>
        ${post.link ? `<p class="article-action"><a class="btn solid" href="${esc(post.link)}" target="_blank" rel="noopener">${esc(post.linkText || '查看更多')}</a></p>` : ''}
        <div class="article-cta">
          <span>下一步</span>
          <h2>${topic.cta[0]}</h2>
          <p>${topic.cta[1]}</p>
          <div class="related">
            ${topic.links.map(([href, label]) => `<a href="../${href}">${label}</a>`).join('\n            ')}
          </div>
        </div>
      </article>
    </article>
    ${relatedPosts.length ? `<section class="more-posts"><div class="section-head"><span>More Stories</span><h2>延伸閱讀</h2></div><div class="post-grid compact">${relatedPosts.map(post => card(post, { prefix: '../' })).join('')}</div></section>` : ''}
  </div>
</main>
${footer('../')}
${mobileContactBar('../')}
<script src="../i18n-boot.js?v=2026122901" data-full="../i18n.js?v=2026122901"></script>
<script src="../assets/ms-track.js?v=20261221" defer></script>
<script src="/assets/contrast-guard.js?v=20261024" defer></script>
</body>
</html>`;
}

function card(post, options = {}) {
  const displayImage = safeImagePath(post.img);
  const href = `${options.prefix || ''}posts/${esc(post.id)}.html`;
  return `<a class="post-card ${options.featured ? 'featured' : ''}" data-tag="${esc(post.tag || '最新消息')}" href="${href}">
    <div class="thumb"><img src="${esc(displayImage)}" alt="${esc(post.title)}" loading="lazy" decoding="async"></div>
    <div class="pb">
      <span class="post-tag">${esc(post.tag || '最新消息')}</span>
      <h3>${esc(post.title)}</h3>
      <p>${esc(excerpt(post.body, options.featured ? 140 : 82))}</p>
      <span class="date">${esc(displayDate(post.date))} ・ ${readingMinutes(post.body)} 分鐘閱讀</span>
    </div>
  </a>`;
}

function journalPage(posts) {
  const [featured, ...rest] = posts;
  const categories = [...new Set(posts.map(post => post.tag).filter(Boolean))];
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: '辰星商務中心 Journal',
    description: '辰星商務中心最新消息、信義區商圈情報、創業與辦公空間知識。',
    url: `${SITE}/journal.html`,
    inLanguage: 'zh-Hant',
    publisher: { '@type': 'Organization', name: BRAND, url: `${SITE}/` }
  };

  return `<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>最新貼文 Journal｜辰星商務中心・信義區辦公空間與創業資訊</title>
<meta name="description" content="辰星商務中心 Journal：整理台北借址登記、公司設立、稅籍與營業登記、國稅局查核、信件代收等創業實務問答，以及信義區世貿館、信義館的場館動態與商圈情報。每篇開頭先給答案，再說明費用、流程與注意事項，幫助創業者快速做決定。">
<link rel="canonical" href="${SITE}/journal.html">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
<meta name="author" content="${BRAND}">
<meta property="og:type" content="website">
<meta property="og:title" content="最新貼文 Journal｜辰星商務中心">
<meta property="og:description" content="場館動態、信義區商圈情報與辦公空間知識。">
<meta property="og:url" content="${SITE}/journal.html">
<meta property="og:image" content="${SITE}/images/og-cover.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="favicon.svg">
${fonts}
<link rel="stylesheet" href="assets/pages.css?v=20261024b">
<link rel="stylesheet" href="assets/site-chrome.css?v=2026122503">
<script type="application/ld+json">${JSON.stringify(schema)}</script>
</head>
<body>
${header('', 'journal.html')}
<section class="journal-hero">
  <div class="wrap">
    <div class="hero-copy">
      <div class="kick">Journal</div>
      <h1>辰星最新貼文與辦公靈感</h1>
      <p class="sub">場館動態、信義區商圈情報，以及借址登記與辦公空間的選擇知識——在辰星，找辦公室這件事可以更清楚、更省心。</p>
      <div class="hero-pills" id="tagPills"><button type="button" class="tag-pill is-on" data-t="__all">全部</button>${categories.map(item => `<button type="button" class="tag-pill" data-t="${esc(item)}">${esc(item)}</button>`).join('')}</div>
    </div>
    <div class="hero-panel">
      <span>Quick Answer</span>
      <p>如果你正在找台北信義區辦公空間，可先閱讀方案指南，再依需求選擇借址登記、獨立辦公室或會議室租借。</p>
      <a href="office-guide.html">查看辦公方案指南 →</a>
    </div>
  </div>
</section>
<main>
  ${featured ? `<section class="featured-post"><div class="wrap"><div class="section-head"><span>Featured</span><h2>精選文章</h2></div>${card(featured, { featured: true })}</div></section>` : ''}
  <section>
    <div class="wrap">
      <div class="section-head"><span>All Posts</span><h2 id="allPostsTitle">所有貼文</h2></div>
      <div class="post-grid" id="postGrid">${rest.map(post => card(post)).join('')}</div>
      <p id="noPost" style="display:none;text-align:center;color:#9a8c66;padding:26px 0">這個分類目前沒有其他文章，換一個分類看看吧 😊</p>
    </div>
  </section>
  <section class="journal-guide">
    <div class="wrap guide-strip">
      <div>
        <span>Choose smarter</span>
        <h2>不知道該選借址、辦公室還是會議室？</h2>
        <p>我們把常見需求整理成一頁比較表，方便您快速判斷適合哪一種方案。</p>
      </div>
      <a class="btn solid" href="office-guide.html">看方案指南</a>
    </div>
  </section>
</main>
<style>
.hero-pills .tag-pill{font:inherit;font-size:.86rem;letter-spacing:.04em;color:#C9A24B;background:transparent;border:1px solid rgba(201,162,75,.42);border-radius:999px;padding:7px 16px;cursor:pointer;transition:.18s}
.hero-pills .tag-pill:hover{background:rgba(201,162,75,.14)}
.hero-pills .tag-pill.is-on{background:#C9A24B;color:#241B10;border-color:#C9A24B;font-weight:600}
</style>
<script>
(function(){
  var pills=document.getElementById('tagPills'), grid=document.getElementById('postGrid'),
      none=document.getElementById('noPost'), ttl=document.getElementById('allPostsTitle'),
      feat=document.querySelector('.featured-post');
  if(!pills||!grid) return;
  function apply(t){
    var cards=grid.querySelectorAll('.post-card'), n=0;
    cards.forEach(function(c){
      var ok=(t==='__all')||(c.getAttribute('data-tag')===t);
      c.style.display=ok?'':'none'; if(ok)n++;
    });
    if(ttl) ttl.textContent=(t==='__all')?'所有貼文':t;
    if(none) none.style.display=n?'none':'block';
    if(feat) feat.style.display=(t==='__all')?'':'none';
    pills.querySelectorAll('.tag-pill').forEach(function(b){ b.classList.toggle('is-on', b.getAttribute('data-t')===t); });
    try{ history.replaceState(null,'',(t==='__all')?location.pathname:(location.pathname+'?tag='+encodeURIComponent(t))); }catch(e){}
  }
  pills.addEventListener('click',function(e){
    var b=e.target.closest('.tag-pill'); if(!b) return;
    apply(b.getAttribute('data-t'));
    var head=document.querySelector('#allPostsTitle'); if(head) head.scrollIntoView({behavior:'smooth',block:'start'});
  });
  var q=new URLSearchParams(location.search).get('tag');
  if(q) apply(q);
})();
</script>
${footer('')}
${mobileContactBar('')}
<script src="i18n-boot.js?v=2026122901" data-full="i18n.js?v=2026122901"></script>
<script src="assets/ms-track.js?v=20261221" defer></script>
<script src="/assets/contrast-guard.js?v=20261024" defer></script>
</body>
</html>`;
}

/* 2026-11-10：靜態頁 lastmod 改用 git 最後提交日（原本一律寫產生當天，AI 能見度實測指出
   「每頁日期都是當天」會讓搜尋引擎不信任 lastmod）。需要 git 歷史：build-journal.yml 的
   checkout 已設 fetch-depth: 0；拿不到（本機淺複製等）就退回當天日期。 */
let _execSync = null;
try { _execSync = require('child_process').execSync; } catch (e) {}
const gitLastMod = file => {
  if (!_execSync) return '';
  try {
    const d = _execSync(`git log -1 --format=%cs -- "${file}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : '';
  } catch (e) { return ''; }
};

/* 課程頁清單讀 data/courses.json；讀不到不擋貼文重生 */
function coursePages() { try { return require('./build-courses.js').pages().filter(f => fs.existsSync(path.join(ROOT, f))); } catch (e) { console.log('課程頁清單讀不到：' + e.message); return []; } }

function sitemap(posts) {
  const today = new Date().toISOString().slice(0, 10);
  const pages = [
    ['/', '1.0', 'weekly'],
    /* 兩館獨立據點頁（2026-08-29 新增，SPEC-GEO P1）
       在此之前兩館只是首頁的錨點區塊，導致：每館掛不了自己的 LocalBusiness schema、
       兩個 Google 商家檔案沒有各自的到達頁、「六張犁 辦公室」與「世貿站 辦公室」
       兩組完全不同的搜尋意圖擠在同一頁互相競爭。優先級僅次於首頁。 */
    ['/wtc.html', '.9', 'monthly'],
    ['/xinyi.html', '.9', 'monthly'],
    ['/virtual-office.html', '.9', 'monthly'],
    ['/private-office.html', '.9', 'monthly'],
    ['/meeting-room.html', '.9', 'monthly'],
    ['/office-guide.html', '.9', 'monthly'],
    ['/registration-check.html', '.8', 'monthly'],
    ['/meeting-room-price.html', '.8', 'monthly'],   // AI 事實頁（2026-08-22 新增）
    ['/mail-handling.html', '.8', 'monthly'],        // AI 事實頁（2026-08-22 新增）
    ['/company-setup.html', '.8', 'monthly'],       // 公司設立一站式（2026-08-26 新增）
    ['/waitlist.html', '.7', 'monthly'],            // 候補登記（2026-11-23 新增；名額額滿期間接住流量）
    ['/taipei-registered-address-prices.html', '.8', 'monthly'],   // 2026-12-06 台北借址登記 12 家價格比較（固定網址、每月重查；09.11 舊文併入）
    ['/author.html', '.5', 'yearly'],               // 2026-12-06 作者介紹（營運長 沈傳堯）
    ['/en/index.html', '.9', 'monthly'],             // 英文首頁（2026-08-22 新增）
    ['/en/virtual-office.html', '.8', 'monthly'],   // 英文版（2026-08-07 新增，供英文搜尋流量）
    ['/en/meeting-room.html', '.8', 'monthly'],
    ['/en/registration-address-for-foreign-founders.html', '.7', 'monthly'],   // 2026-10-19 外國創業者指南
    ['/en/restricted-businesses.html', '.7', 'monthly'],                      // 2026-10-19 不可借址行業（英文）
    ['/journal.html', '.7', 'weekly'],
    // ['/crm.html', '.6', 'monthly'],   // 2026-11-02：CRM 說明頁改 noindex,follow 並移出 sitemap（頁面仍公開，供 OAuth／隱私說明）
    ['/courses.html', '.7', 'monthly'],   // 客戶課程（2026-12-25 新增：替現有客戶開的課）
    ...coursePages().map(f => ['/' + f, '.7', 'monthly']),   // 每堂課一頁（2026-12-26；由 build-courses.js 產生）
    ['/video.html', '.7', 'monthly'],   // 影片導覽（2026-09-19 重啟：8/25 曾因檔案未上傳致 GSC 404 而註解，這次 video.html 要與本檔同批上傳）
    [`/${encodeURIComponent('辰星場館相簿-信義館.html')}`, '.7', 'monthly'],
    [`/${encodeURIComponent('辰星場館相簿-世貿館.html')}`, '.7', 'monthly'],
    ['/privacy-policy.html', '.3', 'yearly'],
    ['/terms.html', '.3', 'yearly']
  ];
  const urls = pages.map(([url, priority, frequency]) => {
    const file = url === '/' ? 'index.html' : decodeURIComponent(url.replace(/^\//, ''));
    const mod = gitLastMod(file) || today;
    return `<url><loc>${SITE}${url}</loc><lastmod>${mod}</lastmod><changefreq>${frequency}</changefreq><priority>${priority}</priority></url>`;
  });
  posts.filter(post => !isMerged(post)).forEach(post => {
    urls.push(`<url><loc>${SITE}/posts/${esc(post.id)}.html</loc><lastmod>${isoDate(post.updated || post.date) || today}</lastmod><changefreq>monthly</changefreq><priority>.6</priority></url>`);
  });
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`;
}

const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'posts.json'), 'utf8'));
const posts = (Array.isArray(data) ? data : data.posts || []).filter(post => post && post.id).map(post => NAMES.postFor(post, ROOM));
/* 規則不認得的名額句不會跟著換＝列出來（工具_名額同步.js 每天也會查） */
NAMES.leftovers(Array.isArray(data) ? data : data.posts || []).forEach(x => console.log(`::warning::文章 ${x.id} 有一句名額不會自動換，請改成 工具_名額句子.js 認得的句型：${x.text.slice(0, 120)}`));
const output = path.join(ROOT, 'posts');

fs.mkdirSync(output, { recursive: true });
posts.forEach(post => fs.writeFileSync(path.join(output, `${post.id}.html`), postPage(post, posts)));
/* 2026-11-15 T10：已整併的文章不再列進 Journal（它們已 301 到主題頁） */
fs.writeFileSync(path.join(ROOT, 'journal.html'), journalPage(posts.filter(post => !isMerged(post))));
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemap(posts));
