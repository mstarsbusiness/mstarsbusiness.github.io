#!/usr/bin/env node
/* =============================================================
 * 官網課程頁產生器（2026-12-26）
 * 起因：老闆 12/26「未來會辦更多課程，看看課程類型要不要變成多頁式的，每個課程一個頁面」。
 *
 * 資料＝data/courses.json：
 *   courses＝寫好完整介紹的課（一門課一頁，同一門課再開就多一個場次）
 *   auto   ＝後台「🎓 課程活動」新開、還沒有完整介紹的課（--sync 自動寫入，先用後台填的公開資訊做一頁；同名的課共用一頁）
 *   plan   ＝「下一堂」預告的主題（同名的課一開就自動不再顯示「籌備中」）
 *   moved  ＝搬過家的網址（自動頁補寫介紹、換了網址之後，舊網址留一個跳轉頁；程式自己記，不用手寫）
 * 補寫介紹：courses 加一筆，sessions 寫 [{"id":"那一堂的編號"}]，跑 --sync（日期、費用、講師會自己補上，舊的自動頁變成跳轉）。
 *   後台的課名跟這裡的 title 不同時，把後台的課名寫進 also（改過名字的都要寫），同名再開才會放在同一頁。
 * sessions 的 id 要是後台有的課程編號；後台沒有的（更早以前辦的）加 "manual": true，否則下次同步會被拿掉。
 * 產生：courses/<slug>.html、courses.html 的清單與結構化資料、三個首頁的課程清單（最近三堂）、
 *       llms.txt 的「客戶課程」段、sitemap.xml 的課程網址。頁首頁尾直接抄 courses.html 的，不另寫一份。
 *
 * 用法：node build-courses.js           照資料檔重做
 *       node build-courses.js --sync    先讀後台（site-status?only=courses）更新資料檔再重做；讀不到＝什麼都不改
 *       node build-courses.js --check   只檢查現在的檔案是不是最新（不改檔；不是最新＝結束碼 1）
 * GitHub Actions（sync-availability.yml）跑 --sync：後台課程存檔的當下、課一上完、每天台灣 08:40、14:40、18:40 都會叫它（後台 lib/sitekick.js）。
 * 🔒 只放公開資訊：後台給的欄位在 CRM lib/coursesite.js pick() 就挑過（沒有名單與人數），這裡再只收下面 clean() 列的欄位，一律轉義。
 * ============================================================= */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = process.env.COURSES_ROOT || __dirname;
const SITE = 'https://www.morning-stars.com.tw';
const LINE_URL = 'https://line.me/R/ti/p/@mstars';
const ORG = { '@type': 'Organization', '@id': SITE + '/#brand', name: '辰星商務中心 Morning Stars', url: SITE + '/' };
const API = process.env.SITE_STATUS_URL || 'https://morning-stars-right.netlify.app/.netlify/functions/site-status?only=courses';
const NOW = () => Number(process.env.COURSES_NOW) || Date.now();
const ID_RE = /^[a-z0-9][a-z0-9_-]{1,39}$/i, SLUG_RE = /^[a-z0-9][a-z0-9_-]{1,60}$/;
const RESERVED = new Set(['index', 'meeting-room', 'virtual-office', 'light', 'dark']);   // 語言切換是看檔名決定有沒有獨立英文頁，這幾個名字不可以用
const PAST_CAP = 12;   // 後台一次最多給 12 堂辦過的（coursesite.js PAST_MAX）
const at = f => path.join(ROOT, f);
const read = f => fs.readFileSync(at(f), 'utf8').replace(/\r\n/g, '\n');   // Windows 的 git 可能把換行換成 CRLF，比對前先統一
const esc = v => String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ld = o => JSON.stringify(o).replace(/</g, '\\u003c');
const WD = '日一二三四五六';
const wd = d => WD[new Date(d + 'T12:00:00Z').getUTCDay()];
const md = d => (+d.slice(5, 7)) + '/' + (+d.slice(8, 10));
const norm = t => String(t || '').replace(/[\s《》「」『』]/g, '').toLowerCase();
const endOf = s => Date.parse(s.date + 'T' + s.end + ':00+08:00');
const byDate = (a, b) => (b.date + b.start).localeCompare(a.date + a.start);

function load() { const d = JSON.parse(read('data/courses.json')); d.courses = d.courses || []; d.auto = d.auto || []; d.moved = d.moved || {}; Object.defineProperty(d, 'was', { enumerable: false, value: {} }); d.auto.forEach(a => { d.was[a.slug] = a.sessions.map(s => s.id); }); return d; }   // was＝這次開始前每個自動頁有哪幾場（換網址時找得到搬去哪；不寫進檔）

/* 兩種課整理成同一個樣子 */
function all(d) {
  const a = d.courses.map(c => {
    if (!c.why || !Array.isArray(c.why.p) || !Array.isArray(c.teach) || !c.teach.length) throw new Error(`「${c.title || c.slug}」的介紹沒寫完（why、teach 都要有）`);
    (c.sessions || []).forEach(s => { if (!s.off && (!ID_RE.test(s.id || '') || !/^\d{4}-\d\d-\d\d$/.test(s.date || '') || !s.start || !s.end)) throw new Error(`「${c.title}」的場次 ${s.id || '（沒寫編號）'} 缺日期時間：後台開的課請改跑 --sync，會自己補上`); });
    return Object.assign({}, c, { full: true, sessions: (c.sessions || []).filter(s => !s.off).slice().sort(byDate) });
  });
  const own = new Set(a.reduce((x, c) => x.concat(c.sessions.map(s => s.id)), []));   // 已經寫進完整介紹的場次，自動頁就不重複放
  const b = d.auto.map(c => ({ slug: c.slug, title: c.title, topic: c.topic || '', about: c.about || '', kick: 'Client Classes', auto: true, sessions: (c.sessions || []).filter(s => !own.has(s.id)).slice().sort(byDate) }));
  const seen = new Set();
  return a.concat(b).filter(c => c.sessions.length).filter(c => {
    if (!SLUG_RE.test(c.slug) || RESERVED.has(c.slug) || seen.has(c.slug)) {   // 手寫的＝報錯請人改；後台自動帶進來的＝跳過那一堂，其他照做
      if (!c.auto) throw new Error('課程網址名稱不能用或重複：' + c.slug);
      console.log('🟡 這堂課的編號不能當網址，先不放：' + c.slug); return false;
    }
    seen.add(c.slug); return true;
  }).sort((x, y) => byDate(x.sessions[0], y.sessions[0]));
}
const pages = () => all(load()).map(c => 'courses/' + c.slug + '.html');

/* ---------- 共用片段 ---------- */
const dateBox = s => `<p class="cl-date"><time datetime="${s.date}T${s.start}+08:00">${md(s.date)}</time><span>${s.date.slice(0, 4)}</span><span>星期${wd(s.date)}</span><span>${s.start}–${s.end}</span></p>`;
const metaOf = s => { const m = [s.venue && s.venue + '會議室', s.cap && '小班 ' + s.cap + ' 位', s.fee].filter(Boolean); return m.length ? `<p class="cl-meta">${m.map(x => `<span>${esc(x)}</span>`).join('')}</p>` : ''; };
/* 誰來上：手寫的一句話，或後台填的主辦、講師 */
const byOf = s => s.by ? `<p>${esc(s.by)}</p>` : [['主辦', s.host], ['講師', s.speakers]].filter(x => x[1]).map(x => `<p><b>${x[0]}</b> <span>${esc(x[1])}</span></p>`).join('');
const byText = s => s.by || [s.host && '主辦：' + s.host, s.speakers && '講師：' + s.speakers].filter(Boolean).join('，');
/* 後台「內容介紹」拆成條列：①②③，或每行開頭 1. ・ -；都沒有＝照原本的段落放 */
function aboutParts(t) {
  const s = String(t || '').trim(), CIR = /[①②③④⑤⑥⑦⑧⑨]/, i = s.search(CIR), para = x => x.split('\n').map(y => y.trim()).filter(Boolean);
  if (i >= 0) {
    const items = s.slice(i).split(CIR).map(x => x.trim()).filter(Boolean), last = items.pop() || '', k = last.search(/[。\n]/);
    items.push(k < 0 ? last : last.slice(0, k));
    return { head: para(s.slice(0, i).trim().replace(/[—–\-：:]+$/, '')), items: items.map(x => x.replace(/\s*\n\s*/g, ' ').replace(/[；;]\s*$/, '')), tail: k < 0 ? [] : para(last.slice(k + 1)) };
  }
  const B = /^(?:\d{1,2}[.、)）](?!\d)|[・•●■*]|[-－–](?!\d))\s*/, L = para(s), f = L.findIndex(x => B.test(x));
  if (f < 0) return { head: L, items: [], tail: [] };
  let e = L.length; while (e > f && !B.test(L[e - 1])) e--;
  const items = []; L.slice(f, e).forEach(x => { if (B.test(x)) items.push(x.replace(B, '')); else items[items.length - 1] += ' ' + x; });
  return { head: L.slice(0, f), items: items.map(x => x.replace(/[；;。]\s*$/, '')), tail: L.slice(e) };
}
/* 「寫貼文：先想給誰看」拆成標題與說明；14:00 這種時間的冒號不算 */
function split2(x) { const k = x.search(/(?<!\d)[：:]|[：:](?!\d)/); return k > 0 ? { t: x.slice(0, k).trim(), d: x.slice(k + 1).trim() } : { t: x, d: '' }; }

function listItem(c) {
  const s = c.sessions[0], href = 'courses/' + c.slug + '.html';
  const learn = c.teach ? c.teach.map(t => t.t) : aboutParts(c.about).items.map(x => split2(x).t);
  const more = c.sessions.length > 1 ? `\n          <p class="cl-after"><span>開過的場次</span> ${c.sessions.map(x => x.date.slice(0, 4) + '/' + md(x.date)).join('、')}</p>` : '';
  return `      <article class="cl-item" data-course="${c.sessions.map(x => x.id).join(' ')}" data-date="${s.date}"${c.sessions.some(x => x.manual) ? ' data-keep="1"' : ''}>
        ${dateBox(s)}
        <div class="cl-main">
          ${c.type ? `<span class="cl-kind">${esc(c.type)}</span>` : ''}<h3><a href="${href}">${esc(c.title)}</a></h3>
          <p>${esc(c.short || c.topic || '')}</p>
          ${metaOf(s)}${more}
          <a class="cl-go" href="${href}">看這堂課教什麼 →</a>
        </div>
        ${learn.length ? `<dl class="cl-learn"><dt>學什麼</dt><dd><ul>${learn.map(x => `<li>${esc(x)}</li>`).join('')}</ul></dd>${c.take ? `<dt>帶走什麼</dt><dd>${esc(c.take)}</dd>` : ''}</dl>` : ''}
      </article>`.replace(/\n\s*<p><\/p>/g, '').replace(/\n\s*\n/g, '\n');
}

const pic = (p, n) => `images/courses/${p.src}-${n}.webp`;
function eventLd(c, s, url) {
  const o = {
    '@type': 'EducationEvent', '@id': url + '#' + s.id, name: c.title, description: String(c.lead || c.short || c.about || c.topic || c.title).replace(/\s+/g, ' ').slice(0, 300), url,
    startDate: `${s.date}T${s.start}:00+08:00`, endDate: `${s.date}T${s.end}:00+08:00`,
    eventStatus: 'https://schema.org/EventScheduled', eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    organizer: ORG, inLanguage: 'zh-Hant', audience: { '@type': 'Audience', audienceType: '辰星商務中心現有客戶' },
  };
  if (/免費/.test(s.fee || '')) o.isAccessibleForFree = true;
  if (s.cap) o.maximumAttendeeCapacity = s.cap;
  const P = { '世貿館': '基隆路一段398號4樓', '信義館': '基隆路二段145號10樓' }[s.venue];
  if (P) o.location = { '@type': 'Place', name: '辰星商務中心 ' + s.venue + '會議室', address: { '@type': 'PostalAddress', streetAddress: P, addressLocality: '信義區', addressRegion: '台北市', addressCountry: 'TW' } };
  o.image = SITE + '/' + (c.photo ? pic(c.photo, c.photo.size[0]) : (c.og || 'images/og/meeting-room.jpg'));
  return Object.assign(o, s.schema || {});   // 講師、合辦單位只掛在那一場，換人來上才不會寫錯
}

/* ---------- 每堂課一頁 ---------- */
function detail(c, list, base) {
  const now = NOW(), s = c.sessions[0], up = c.sessions.filter(x => now < endOf(x)).reverse(), done = c.sessions.filter(x => now >= endOf(x)), url = `${SITE}/courses/${c.slug}.html`;
  const title = c.metaTitle || `${c.title}｜客戶課程｜辰星商務中心`;
  const plain = String(c.about || c.topic || c.title).replace(/\s+/g, ' ');
  const desc = c.metaDesc || (plain.length > 110 ? plain.slice(0, 108) + '…' : plain) + '（辰星商務中心客戶限定的小班課）';
  const og = c.og || 'images/og/meeting-room.jpg', others = list.filter(x => x !== c).slice(0, 4), ab = c.full ? null : aboutParts(c.about);
  const lead = c.lead || c.topic || '';
  const P = [];
  P.push(`<main id="clp" class="cl-page" data-course="${c.sessions.filter(x => x.src !== 'api').map(x => x.id).join(' ')}" data-titles="${esc([c.title].concat(c.also || []).join('|'))}">
  <section class="hero2"><div class="wrap">
    <div class="kick">${esc(c.kick || 'Client Classes')}</div>
    <h1>${esc(c.title)}</h1>${lead ? `\n    <p class="sub">${esc(lead)}</p>` : ''}
    <div class="cl-status" id="clStatus">${up.length
    ? `<p><b>下一場</b> <span>${md(up[0].date)}</span> <span>星期${wd(up[0].date)}</span> <span>${up[0].start}–${up[0].end}</span>${up[0].venue ? ` <span>${up[0].venue}會議室</span>` : ''} <span>限辰星現有客戶</span></p><a class="btn solid" href="#info">看上課資訊與報名方式</a>`
    : `<a class="cl-line" href="${LINE_URL}" target="_blank" rel="noopener">下一場日期還沒定，開放報名時會在官方 LINE 公告 →</a>`}</div>
  </div></section>
  <div class="wrap"><div class="crumb"><a href="../index.html">首頁</a> ／ <a href="../courses.html">客戶課程</a> ／ <span>${esc(c.title)}</span></div></div>`);
  if (c.why) P.push(`  <section id="why"><div class="wrap cl-split">
    <div class="cl-head"><span class="en">Why this class</span><h2 class="sec">為什麼開這堂課</h2></div>
    <div class="cl-text">
      <p class="cl-say">${esc(c.why.say)}</p>
${c.why.p.map(x => `      <p>${esc(x)}</p>`).join('\n')}
    </div>
  </div></section>`);
  if (c.photo) P.push(`  <section class="cl-photo-row"><div class="wrap">
    <figure class="cl-class"><img src="../${pic(c.photo, c.photo.w[1] || c.photo.w[0])}" srcset="${c.photo.w.map(n => `../${pic(c.photo, n)} ${n}w`).join(', ')}" sizes="(max-width:760px) 92vw, 1040px" width="${c.photo.size[0]}" height="${c.photo.size[1]}" alt="${esc(c.photo.alt)}" loading="lazy"><figcaption>${esc(c.photo.cap)}</figcaption></figure>
  </div></section>`);
  const teach = c.teach || ab.items.map(split2);
  if (teach.length || (ab && ab.head.length)) P.push(`  <section id="teach" class="cl-paper"><div class="wrap cl-split">
    <div class="cl-head"><span class="en">What it covers</span><h2 class="sec">教什麼</h2></div>
    <div class="cl-text">${ab ? ab.head.map(x => `\n      <p class="cl-lead">${esc(x)}</p>`).join('') : ''}${teach.length ? `
      <ol class="cl-teach${c.steps ? ' cl-steps' : ''}">
${teach.map(t => `        <li><h3>${esc(t.t)}</h3>${t.d ? `<p>${esc(t.d)}</p>` : ''}</li>`).join('\n')}
      </ol>` : ''}${ab ? ab.tail.map(x => `\n      <p class="cl-take">${esc(x)}</p>`).join('') : ''}${c.take ? `\n      <p class="cl-take"><b>帶走什麼</b><span>${esc(c.take)}</span></p>` : ''}
    </div>
  </div></section>`);
  if (c.use) P.push(`  <section id="use"><div class="wrap cl-split">
    <div class="cl-head"><span class="en">Before you start</span><h2 class="sec">${esc(c.use.h)}</h2></div>
    <div class="cl-text">
      <p class="cl-lead">${esc(c.use.note)}</p>
      <ul class="cl-use">
${c.use.items.map(x => `        <li>${esc(x)}</li>`).join('\n')}
      </ul>
    </div>
  </div></section>`);
  const rows = [['適合誰', esc(c.who)], ['要準備', esc(c.prep)], ['上課方式', '小班制，不只是聽課。隨時可以提問，也歡迎把自己遇到的狀況帶來，大家一起想辦法。']].filter(r => r[1]);
  const one = (x, label) => `      <div class="cl-session" data-session="${x.id}"${now < endOf(x) ? '' : ' data-done="1"'}>
        <p><b>${label}</b></p>
        ${dateBox(x)}${byOf(x) ? `\n        ${byOf(x)}` : ''}
        ${metaOf(x)}${x.after ? `\n        <p>${esc(x.after)}</p>` : ''}
      </div>`;
  P.push(`  <section id="info" class="cl-next"><div class="wrap cl-split">
    <div class="cl-head"><span class="en">Class details</span><h2 class="sec">上課資訊</h2></div>
    <div class="cl-text">
      <dl class="cl-info">
${rows.map(r => `        <dt>${r[0]}</dt><dd>${r[1]}</dd>`).join('\n')}
      </dl>
${up.map(x => one(x, '下一場') + '\n').join('')}      <div id="clNext"></div>
      <div id="clNextDefault" class="cl-session"><p>${up.length ? '報名方式會在官方 LINE 公告，限辰星現有客戶。' : '下一場的日期還沒定。開放報名時會在官方 LINE 公告，限辰星現有客戶。'}</p><p><a class="cl-line" href="${LINE_URL}" target="_blank" rel="noopener">加官方 LINE @mstars →</a></p></div>
${done.map(x => one(x, '辦過的場次')).join('\n')}
    </div>
  </div></section>`);
  P.push(`  <section id="more"><div class="wrap cl-split">
    <div class="cl-head"><span class="en">More</span><h2 class="sec">${c.links ? '延伸閱讀' : '其他課程'}</h2></div>
    <div class="cl-text">${c.links ? `
      <ul class="cl-links">
${c.links.map(l => `        <li><a href="../${esc(l[0])}">${esc(l[1])}</a></li>`).join('\n')}
      </ul>` : ''}
      ${c.links ? '<h3 class="cl-sub">其他課程</h3>\n      ' : ''}<ul class="cl-links">
${others.map(o => `        <li><a href="${o.slug}.html"><span>${esc(o.title)}</span>${o.short || o.topic ? `<span class="cl-sub-line">${esc(o.short || o.topic)}</span>` : ''}</a></li>`).join('\n')}
        <li><a href="../courses.html">看全部的課程與報名方式</a></li>
      </ul>
    </div>
  </div></section>
</main>`);
  const graph = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', '@id': url + '#webpage', url, name: title, description: desc, inLanguage: 'zh-Hant', isPartOf: { '@id': SITE + '/courses.html#webpage' }, about: ORG, primaryImageOfPage: SITE + '/' + og, mainEntity: { '@id': url + '#' + s.id } },
    { '@type': 'BreadcrumbList', itemListElement: [['首頁', SITE + '/'], ['客戶課程', SITE + '/courses.html'], [c.title, url]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
  ].concat(c.sessions.map(x => eventLd(c, x, url))) };
  return `<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="llms" type="text/plain" href="${SITE}/llms.txt">
<link rel="canonical" href="${url}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">
<meta name="author" content="辰星商務中心 Morning Stars">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(lead || desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:site_name" content="辰星商務中心 Morning Stars">
<meta property="og:locale" content="zh_TW">
<meta name="twitter:card" content="summary_large_image">
${base.head}
<script type="application/ld+json">${ld(graph)}</script>
${base.css}
</head>
<body class="lux">
${base.header}
${P.join('\n\n')}
${base.cta}
${base.footer}
${base.tail}
</body>
</html>
`;
}

/* 頁首、頁尾、字型、樣式與程式的版本號都抄 courses.html，資料夾深一層＝連結前面加 ../ */
function baseOf(h) {
  const cut = (a, b) => { const i = h.indexOf(a), j = h.indexOf(b, i); if (i < 0 || j < 0) throw new Error('courses.html 找不到 ' + a); return h.slice(i, j + b.length); };
  const deep = t => t.replace(/\b(href|src|data-full)="(?!https?:|\/|#|mailto:|tel:|\.\.\/)([^"]+)"/g, '$1="../$2"');
  const css = (h.match(/<link rel="stylesheet" href="assets\/[^"]+">/g) || []);
  return {
    head: deep(h.slice(h.indexOf('<link rel="icon"'), h.indexOf(css[0])).trim() + '\n' + css[0]),
    css: deep(css.slice(1).join('\n')), header: deep(cut('<header class="top">', '</header>')), cta: deep(cut('<section class="cta">', '</section>')),
    footer: deep(cut('<footer class="sf">', '</footer>')), tail: deep(h.slice(h.indexOf('<div class="mobile-contact-bar"'), h.indexOf('</body>')).trim()),
  };
}
function between(h, name, body) {
  const a = `<!-- ${name}：開始（build-courses.js 產生，不要手改） -->`, b = `<!-- ${name}：結束 -->`, i = h.indexOf(a), j = h.indexOf(b);
  if (i < 0 || j < i) throw new Error('找不到產生區塊：' + name);
  return h.slice(0, i + a.length) + '\n' + body + '\n' + h.slice(j);
}

/* 算出所有檔案應該長什麼樣子（不寫檔） */
function render(d) {
  const out = {}, list = all(d), now = NOW(), live = list.filter(c => c.sessions.some(s => now >= endOf(s))), coming = [];
  list.forEach(c => c.sessions.forEach(s => { if (now < endOf(s)) coming.push([c, s]); })); coming.sort((a, b) => byDate(b[1], a[1]));
  let h = read('courses.html');
  h = between(h, '課程清單', live.map(c => Object.assign({}, c, { sessions: c.sessions.filter(s => now >= endOf(s)) })).sort((x, y) => byDate(x.sessions[0], y.sessions[0])).map(listItem).join('\n'));
  /* 總覽用課名找到課程頁；寫好介紹的場次另外記編號（#編號），後台改了課名也對得到。後台帶進來的場次只認課名：改成別的課就不會連錯 */
  const map = {}; list.forEach(c => { [c.title].concat(c.also || []).forEach(t => { map[norm(t)] = c.slug; }); if (c.full) c.sessions.forEach(s => { if (s.src !== 'api') map['#' + s.id] = c.slug; }); });
  const plan = d.plan && d.plan.title && !list.some(c => norm(c.title).includes(norm(d.plan.title))) ? d.plan : null;   // 預告的主題已經開過課＝不再寫「籌備中」
  h = between(h, '下一堂', `      <div id="nextDefault"${coming.length ? ' hidden' : ''}>
        <p class="cl-say">${plan ? '籌備中：' + esc(plan.title) : '下一堂的日期還沒定'}</p>
        <p>${plan ? esc(plan.note) : '開放報名時會用官方 LINE 通知客戶。'}</p>
        <p><a class="cl-line" href="${LINE_URL}" target="_blank" rel="noopener">加官方 LINE @mstars →</a></p>
      </div>
      <div id="nextStatic" class="cl-nextlist"${coming.length ? '' : ' hidden'}>${coming.map(([c, s]) => `
        <article class="cl-item">${dateBox(s)}<div class="cl-main"><h3><a href="courses/${c.slug}.html">${esc(c.title)}</a></h3>${metaOf(s)}<a class="cl-go" href="courses/${c.slug}.html">看這堂課教什麼 →</a></div></article>`).join('')}</div>
      <div id="nextList" class="cl-nextlist" data-pages="${esc(JSON.stringify(map))}" hidden></div>`);
  /* 開頭的現況（assets/courses.js overview 同一套） */
  h = h.replace(/<div class="cl-status" id="clStatus">[\s\S]*?<\/div>/, () => `<div class="cl-status" id="clStatus">${coming.length
    ? `<p><b>下一堂</b> <span>${md(coming[0][1].date)}</span> <span>星期${wd(coming[0][1].date)}</span> <span>${esc(coming[0][0].title)}</span></p><a class="btn solid" href="#next">看下一堂的日期與報名方式</a>`
    : `<a class="cl-line" href="${LINE_URL}" target="_blank" rel="noopener">下一堂日期還沒定，開放報名時會在官方 LINE 公告 →</a>`}</div>`);
  /* 有還沒上的課＝「下一堂」排在「辦過的課」前面 */
  const sec = id => { const m = h.match(new RegExp(`  <section id="${id}"[\\s\\S]*?</section>\\n\\n?`)); if (!m) throw new Error('courses.html 找不到 #' + id); return m[0]; };
  const sPast = sec('past'), sNext = sec('next');
  h = h.replace(sPast, '').replace(sNext, '').replace('  <section id="join"', () => (coming.length ? sNext + sPast : sPast + sNext) + '  <section id="join"');
  const url = SITE + '/courses.html', meta = n => { const m = h.match(new RegExp(`<meta ${n} content="([^"]*)"`)); return m ? m[1].replace(/&amp;/g, '&') : ''; }, name = (h.match(/<title>([^<]*)<\/title>/) || [])[1];
  h = h.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, () => `<script type="application/ld+json">${ld({ '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', '@id': url + '#webpage', url, name, description: meta('name="description"'), inLanguage: 'zh-Hant', about: ORG, primaryImageOfPage: meta('property="og:image"'), mainEntity: { '@id': url + '#classes' } },
    { '@type': 'BreadcrumbList', itemListElement: [['首頁', SITE + '/'], ['客戶課程', url]].map(([n, item], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item })) },
    { '@type': 'ItemList', '@id': url + '#classes', name: '客戶課程', itemListElement: list.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.title, url: `${SITE}/courses/${c.slug}.html` })) },
  ] })}</script>`);
  /* 上課照片跟著那一堂走：那一堂後台取消「放到官網」＝總覽與三個首頁的照片一起收起來（圖檔與分享圖要另外刪） */
  const shown = new Set([].concat(...list.map(c => c.sessions.map(s => s.id))));
  const photo = t => t.replace(/<(figure|a)( [^>]*?data-photo-of="([^"]+)"[^>]*)>/g, (m, tag, a, id) => { const off = !shown.has(id); if (off) console.log('🟡 上課照片（' + id + '）已從頁面收起來；圖檔還在 images/courses，要完全刪掉請另外處理'); return '<' + tag + a.replace(/ hidden(?=$| )/, '') + (off ? ' hidden' : '') + '>'; });
  h = photo(h);
  out['courses.html'] = h;
  const base = baseOf(h);
  list.forEach(c => { out['courses/' + c.slug + '.html'] = detail(c, list, base); });
  /* 首頁三個版本：最近三堂 */
  const recent = []; list.forEach(c => c.sessions.forEach(s => recent.push([c, s]))); recent.sort((a, b) => byDate(a[1], b[1]));
  const front = coming.concat(recent.filter(x => now >= endOf(x[1]))).slice(0, 3);   // 還沒上的由近到遠，再接辦過的由新到舊
  const ul = `<ul class="cls-list reveal">${front.map(([c, s]) => `<li><b>${md(s.date)}</b><a href="courses/${c.slug}.html">${esc(c.title)}</a>${now < endOf(s) ? '<span class="cls-tag on">即將開課</span>' : '<span class="cls-tag">已辦過</span>'}</li>`).join('')}</ul>`;
  for (const f of ['index.html', 'dark.html', 'light.html']) { const t = read(f); if (!/<ul class="cls-list reveal">[\s\S]*?<\/ul>/.test(t)) throw new Error(f + ' 找不到課程清單'); out[f] = photo(t.replace(/<ul class="cls-list reveal">[\s\S]*?<\/ul>/, () => ul)); }
  /* llms.txt：## 客戶課程 到下一個 ## 之間 */
  const L = read('llms.txt'), i = L.indexOf('## 客戶課程'), j = L.indexOf('\n## ', i + 5); if (i < 0 || j < 0) throw new Error('llms.txt 找不到「## 客戶課程」');
  const row = ([c, s]) => `- [${c.title.replace(/[\[\]]/g, '')}](${SITE}/courses/${c.slug}.html)：${[`${s.date}（星期${wd(s.date)}）${s.start}–${s.end}`, s.venue && s.venue + '會議室', s.cap && '小班 ' + s.cap + ' 位', s.fee].filter(Boolean).join('，')}。${byText(s) ? byText(s) + '。' : ''}${c.short || c.topic || ''}`;
  const doneRows = recent.filter(x => now >= endOf(x[1]));
  out['llms.txt'] = L.slice(0, i) + `## 客戶課程

辰星替中小微企業客戶開小班課，希望大家在創業路上多一點知識、少走冤枉路。小班制，上課可以隨時提問、互相討論，一起想辦法解決遇到的困難。只開給辰星現有的客戶。
${coming.length ? `
### 即將開課

${coming.map(row).join('\n')}
` : ''}
### 辦過的課

${doneRows.map(row).join('\n')}

下一堂的日期、報名截止時間以[客戶課程頁](${SITE}/courses.html)為準；開放報名時會用官方 LINE 通知客戶。
` + L.slice(j);
  /* sitemap.xml：課程網址放在 courses.html 後面（build-journal.js 重生 sitemap 時也會照 pages() 列） */
  let sm = read('sitemap.xml').replace(/<url><loc>[^<]*\/courses\/[^<]*<\/loc>[\s\S]*?<\/url>/g, '');
  const mark = sm.match(/<url><loc>[^<]*\/courses\.html<\/loc>[\s\S]*?<\/url>/);
  const day = new Date(now + 8 * 3600000).toISOString().slice(0, 10), old = read('sitemap.xml');
  if (mark) sm = sm.replace(mark[0], () => mark[0] + list.map(c => {
    const loc = `${SITE}/courses/${c.slug}.html`, m = old.match(new RegExp('<loc>' + loc.replace(/[.\/]/g, '\\$&') + '</loc><lastmod>([^<]+)</lastmod>')), f = 'courses/' + c.slug + '.html';
    const same = m && fs.existsSync(at(f)) && read(f) === out[f];
    return `<url><loc>${loc}</loc><lastmod>${same ? m[1] : day}</lastmod><changefreq>monthly</changefreq><priority>.7</priority></url>`;
  }).join(''));
  out['sitemap.xml'] = sm;
  /* 搬過家的網址＝跳轉頁（寫法同 build-journal.js 的整併文；不進 sitemap） */
  for (const k of Object.keys(d.moved)) { const c = list.find(x => x.slug === d.moved[k]); if (c && !out['courses/' + k + '.html']) out['courses/' + k + '.html'] = jump(c); }
  return out;
}

function jump(c) {
  const to = `${SITE}/courses/${c.slug}.html`, t = esc(c.title + '｜客戶課程｜辰星商務中心');
  return `<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${t}</title>
<meta name="description" content="這堂課的介紹搬到新的網址。">
<meta name="robots" content="noindex,follow">
<link rel="canonical" href="${to}">
<meta http-equiv="refresh" content="0; url=${c.slug}.html">
</head>
<body>
<h1>${esc(c.title)}</h1>
<p>這堂課的介紹搬到新的網址：<a href="${c.slug}.html">${esc(c.title)} →</a></p>
</body>
</html>
`;
}
/* 網頁還在、但清單裡沒有這個網址了：同一個場次搬到別頁＝記下來做跳轉；真的拿掉的才刪 */
function track(d) {
  const list = all(d), cur = new Set(list.map(c => c.slug)), dir = at('courses');
  if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir)) {
    const k = f.replace(/\.html$/, ''); if (k === f || cur.has(k) || d.moved[k]) continue;
    const mine = d.was[k] || [], to = list.find(c => c.sessions.some(s => s.id.toLowerCase() === k)) || list.find(c => c.sessions.some(s => mine.includes(s.id))); if (to) d.moved[k] = to.slug;
  }
  for (const k of Object.keys(d.moved)) { if (!cur.has(d.moved[k]) && d.moved[d.moved[k]]) d.moved[k] = d.moved[d.moved[k]]; if (cur.has(k)) delete d.moved[k]; }   // 搬去的那一頁暫時不在（後台先拿下）＝記著，放回來時跳轉也回來
}

/* ---------- 讀後台，更新資料檔 ---------- */
const line = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u001F\u007F]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
const text = (v, n) => String(v == null ? '' : v).replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000B-\u001F\u007F]+/g, ' ').replace(/ *\n[ \n]*/g, '\n').replace(/ {2,}/g, ' ').trim().slice(0, n);   // 內容介紹要保留換行（一行一點）
function clean(c) {
  if (!c || typeof c !== 'object' || !ID_RE.test(c.id || '') || !line(c.title, 60)) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(c.date || '') || !/^\d\d:\d\d$/.test(c.start || '') || !/^\d\d:\d\d$/.test(c.end || '') || isNaN(Date.parse(c.date))) return null;
  return { id: c.id, title: line(c.title, 60), topic: line(c.topic, 80), date: c.date, start: c.start, end: c.end, venue: ['信義館', '世貿館'].includes(c.venue) ? c.venue : '', host: line(c.host, 80), speakers: line(c.speakers, 200), fee: line(c.fee, 60), about: text(c.about, 1000) };
}
function merge(d, apiList, siteIds) {
  const list = (apiList || []).map(clean).filter(Boolean); if (!list.length) return false;   // 空的＝當成讀不到，不動（寧可晚一點拿掉，也不要一次清空）
  const before = JSON.stringify(d), now = NOW(), got = new Map(list.map(c => [c.id, c])), used = new Set();
  /* 後台不再放到官網的＝拿掉。辦過的課後台一次只列最近 12 堂，太舊沒列到的看 siteIds（全部有放官網的編號）；
     沒有 siteIds（舊版後台）＝第 12 新的日期以前的當成太舊、留著（assets/courses.js 同一套） */
  const on = Array.isArray(siteIds) ? new Set(siteIds) : null;
  const past = list.filter(c => now >= endOf(c)).map(c => c.date).sort().reverse(), cut = past.length >= PAST_CAP ? past[PAST_CAP - 1] : '';
  const gone = s => !got.has(s.id) && !s.manual && !(on ? on.has(s.id) : cut && s.date <= cut);
  const isOf = (x, t) => [x.title].concat(x.also || []).some(y => norm(y) === norm(t));
  const sess = c => ({ id: c.id, date: c.date, start: c.start, end: c.end, venue: c.venue, fee: c.fee, host: c.host, speakers: c.speakers });
  d.courses.forEach(x => {
    x.sessions = (x.sessions || []).filter(s => {
      const c = got.get(s.id);
      if (s.src === 'api') {   // 後台帶進來的場次：每次整份照後台；改成別的課名＝移出去另開一頁
        if (c && isOf(x, c.title)) { Object.keys(s).forEach(k => { delete s[k]; }); Object.assign(s, sess(c), { src: 'api' }); used.add(s.id); return true; }
        return !c && !gone(s);
      }
      if (c) { Object.assign(s, { date: c.date, start: c.start, end: c.end }); if (c.venue) s.venue = c.venue; delete s.off; used.add(s.id);   // 手寫的場次：費用、講師以寫好的為準，沒寫的才用後台的
        if (s.fee == null) s.fee = c.fee; if (!s.by) { if (s.host == null) s.host = c.host; if (s.speakers == null) s.speakers = c.speakers; }
        if (!isOf(x, c.title)) console.log(`🟡 後台把「${x.title}」${c.date} 這一場叫做「${c.title}」：是同一門課的話，請加進 data/courses.json 的 also`); }
      else if (gone(s) && !s.off) { s.off = true; console.log(`🟡 後台沒有「${x.title}」${s.date} 這一場，先從官網收起來（資料還在 data/courses.json）`); }
      return true;
    });
  });
  list.filter(c => !used.has(c.id)).forEach(c => { const x = d.courses.find(y => isOf(y, c.title)); if (x) { x.sessions.push(Object.assign(sess(c), { src: 'api' })); used.add(c.id); } });
  /* 其餘＝自動頁：同名的併成一頁，網址用第一次出現的那個編號、之後不變 */
  const slugOf = {}, G = new Map(), put = (title, x) => { const k = norm(title); if (!G.has(k)) G.set(k, { title, topic: '', about: '', sessions: [], top: '' }); const y = G.get(k); y.sessions.push(...x); return y; };
  d.auto.forEach(a => { a.sessions.forEach(s => { slugOf[s.id] = a.slug; }); const keep = a.sessions.filter(s => !got.has(s.id) && !gone(s)); if (!keep.length) return;
    const x = d.courses.find(y => isOf(y, a.title)); if (x) { keep.forEach(s => { if (!x.sessions.some(z => z.id === s.id)) x.sessions.push(Object.assign({}, s, { src: 'api' })); }); return; }   // 這門課補寫過介紹了＝舊場次也併過去
    Object.assign(put(a.title, keep), { topic: a.topic, about: a.about }); });
  list.filter(c => !used.has(c.id)).forEach(c => { const y = put(c.title, [sess(c)]); if (c.date > y.top) Object.assign(y, { title: c.title, topic: c.topic, about: c.about, top: c.date }); });
  const taken = new Set(d.courses.filter(x => x.sessions.some(s => !s.off)).map(x => x.slug)), free = id => { let s = id, n = 2; while (taken.has(s)) s = id + '-' + n++; return s; };
  d.auto = [...G.values()].map(y => { y.sessions.sort((a, b) => byDate(b, a)); return y; }).sort((a, b) => byDate(b.sessions[0], a.sessions[0])).map(y => {
    const slug = y.sessions.map(s => slugOf[s.id]).find(x => x && !taken.has(x)) || free(y.sessions[0].id.toLowerCase()); taken.add(slug);
    return { slug, title: y.title, topic: y.topic, about: y.about, sessions: y.sessions };
  });
  return JSON.stringify(d) !== before;
}
/* 存檔當下就靠這一次：讀不到隔 5 秒、15 秒再試，三次都不行就丟錯（工作標成失敗、GitHub 寄信），不改任何檔 */
async function fetchList() {
  const gap = [0, 5000, 15000].map(x => process.env.COURSES_RETRY_MS ? Math.min(x, +process.env.COURSES_RETRY_MS) : x);
  for (const ms of gap) { if (ms) await new Promise(r => setTimeout(r, ms)); const j = await fetchOnce(); if (j) return j; console.log('::warning::後台課程這次讀不到'); }
  throw new Error('後台課程連續三次讀不到，這次不改任何檔');
}
async function fetchOnce() {
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 20000);
  try { const r = await fetch(API + (API.includes('?') ? '&' : '?') + 't=' + Date.now(), { signal: ctl.signal, headers: { accept: 'application/json' } }); if (!r.ok) return null; const j = await r.json(); return j && j.ok && Array.isArray(j.courses) ? j : null; }
  catch (e) { return null; } finally { clearTimeout(t); }
}

function write(out) {
  const changed = [];
  for (const f of Object.keys(out)) { const p = at(f); if (fs.existsSync(p) && read(f) === out[f]) continue; fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, out[f]); changed.push(f); }
  const dir = at('courses'); if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir)) if (f.endsWith('.html') && !out['courses/' + f]) { fs.unlinkSync(path.join(dir, f)); changed.push('刪除 courses/' + f); }
  return changed;
}

async function main() {
  const args = process.argv.slice(2), d = load(), was = JSON.stringify(d);
  if (args.includes('--check')) { track(d); const o = render(d), bad = Object.keys(o).filter(f => f !== 'sitemap.xml' && (!fs.existsSync(at(f)) || read(f) !== o[f])); if (JSON.stringify(d) !== was) bad.push('data/courses.json'); console.log(bad.length ? '🔴 不是最新，請跑 node build-courses.js：' + bad.join('、') : '✅ 課程頁都是最新'); process.exit(bad.length ? 1 : 0); }
  if (args.includes('--sync')) {
    const list = await fetchList();
    merge(d, list.courses, list.siteIds);
  }
  track(d);
  const files = render(d), touched = JSON.stringify(d) !== was;   // 先全部算好，沒有問題才開始寫檔（中途出錯＝一個檔都不動）
  if (touched) fs.writeFileSync(at('data/courses.json'), JSON.stringify(d, null, 2) + '\n');
  const changed = write(files); console.log(changed.length ? '已更新：' + changed.join('、') : '沒有要改的');
  output(touched || changed.length > 0);
}
function output(v) { if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, 'changed=' + v + '\n'); }

if (require.main === module) main().catch(e => { console.error('課程頁沒有產生：' + (e && e.message || e)); process.exitCode = 1; });   // 不用 exit(1)：連線還沒收完就結束，Windows 會當掉
module.exports = { pages, merge, render, all, clean, aboutParts, split2, load };
