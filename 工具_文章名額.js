/* =============================================================
 * 官網文章的名額句子（2026-12-29 從 工具_名額句子.js 拆出來）
 *
 * 原稿（data/posts.json）一律寫「額滿」的版本，產生網頁時照現在的名額換字；全部額滿＝一字不差。
 * 後台「官網發文」在發布前用同一份檢查，所以這支有兩份，要一模一樣：
 *   官網 工具_文章名額.js ↔ 後台 netlify/lib/postquota.js（測試_官網名額三種狀態.js 會比）。
 *
 * 規矩：先看清楚這一句講的是借址、辦公室還是座位、哪一館，看不出來＝不換、列出來請人改寫（不猜）。
 *   以前沒寫清楚的一律當成借址：「共享座位目前額滿」在借址有名額時會被改成「目前尚有名額」。
 * ============================================================= */
'use strict';
const KEYS = ['Wa', 'Wo', 'Ws', 'Xa', 'Xo', 'Xs'];
const VENUE = { W: '世貿館', X: '信義館' };
const LEVELS = ['full', 'offer', 'open'];
const FULL = Object.freeze(KEYS.reduce((m, k) => (m[k] = 'full', m), {}));
const isFull = (keys, st) => keys.every(k => st[k] === 'full');
const allOpen = (st, i) => [...i].every(x => st['W' + x] === 'open' && st['X' + x] === 'open');

/* 「信義館最快 2027 年 2 月可能有 1 間」過了這一天就不可以再寫（以前只要還額滿就一直留著）。
   跟後台 AI 同一天到期（netlify/lib/quotatalk.js MAYBE，測試會比）；頁面與文章都看這裡 */
const FEB_UNTIL = '2027-02-28';
let today = process.env.SITE_TODAY || new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 10);
const febOn = () => today <= FEB_UNTIL;
const clock = d => { if (d) today = d; return today; };                                       // 測試用：指定今天是哪一天

const SITE = 'https://www.morning-stars.com.tw/';
const LK = '(?:\\[登記候補\\]\\([^)\\s]+\\)|登記候補)';
const CAN = '(?:，|、)(?:可以先|可先|可以|可|歡迎先|歡迎|請先)' + LK;
const LATER = '(?:，(?=[^，。；\\u0001]*(?:名額|空[位缺]|依|會))[^，。；\\u0001]{0,16}通知[您你]?(?=[，。；）\\n]|$)(?:，到時再約時間到館看環境)?)?';
const PSHORT = { full: '開放候補', offer: '有名額釋出、依候補順序優先', open: '尚有名額' };
const PNAME = { a: '借址', o: '獨立辦公室', s: '共享座位' };
/* 兩館借址尚有名額／世貿館借址尚有名額，信義館開放候補 */
const say = (st, i, name = PNAME[i]) => st['W' + i] === st['X' + i] ? `兩館${name}${PSHORT[st['W' + i]]}` : `世貿館${name}${PSHORT[st['W' + i]]}，信義館${PSHORT[st['X' + i]]}`;
/* 接著請人做什麼：有「尚有名額」＝預約參觀，還有候補的＝登記候補；原稿有放連結才放連結 */
function ask(levels, link) {
  const l = [], md = (t, u) => link ? `[${t}](${SITE}${u})` : t;
  if (levels.includes('open')) l.push(md('預約參觀', 'index.html#contact'));
  if (levels.some(s => s !== 'open')) l.push(md('登記候補', 'waitlist.html'));
  return '，歡迎' + l.join('或');
}
const levels = (st, items) => [...items].flatMap(i => [st['W' + i], st['X' + i]]);
const list = (st, items) => [...items].map(i => say(st, i)).join('；');

/* ── 這一句講的是哪一項、哪一館：先看自己這個小句，沒寫再看分號、整句 ── */
const CUTS = [/[，；：。！？\n（(]/, /[；。！\n]/, /[。！\n]/];
const WHAT = /(借址|虛擬辦公室|(?<!含)設址)|((?<!虛擬)辦公室)|(座位)/g;
const FULLW = '(?:額滿|滿租|客滿|開放候補(?:登記)?|開放登記候補)';
const MAYBE = /如果|若|萬一|要是|遇到|一旦|即使|就算|還沒|沒有/;                                 // 「如果兩館都額滿」不是在講現在
/* 回 'a'、'so' 這樣的代號；同一句寫了兩種又不是並列（座位…，辦公室…）＝看不出來 */
function itemsOf(before) {
  for (const cut of CUTS) {
    const s = before.split(cut).pop(), hit = [...s.matchAll(WHAT)].map(m => ({ i: m[1] ? 'a' : m[2] ? 'o' : 's', at: m.index, end: m.index + m[0].length }));
    if (!hit.length) continue;
    const kinds = [...new Set(hit.map(h => h.i))];
    const listed = hit.every((h, n) => !n || h.i === hit[n - 1].i || /^(?:登記)?[\]）)」]*(?:、|與|和|及|跟|以及|或)[\[「]?(?:共享|獨立|固定)?$/.test(s.slice(hit[n - 1].end, h.at)));
    return kinds.length === 1 || listed ? kinds.join('') : '';
  }
  return '';
}
/* 'W'／'X'／'WX'（兩館）；看不出來＝'' */
function venueOf(before, title) {
  const find = s => [...new Set(s.match(/世貿館|信義館|兩館/g) || [])], code = l => l.length > 1 ? '' : l[0] === '世貿館' ? 'W' : l[0] === '信義館' ? 'X' : 'WX';
  for (const cut of CUTS) { const l = find(before.split(cut).pop()); if (l.length) return code(l); }
  return find(before.split('\n').pop() + title).every(x => x === '兩館') ? 'WX' : '';
}
/* 2026-12-28 以前的舊文有幾句沒寫是哪一項，逐篇看過：預設＝借址，這兩篇還講到別的。新文章沒寫清楚＝不換 */
const OLD = {};
'23719e88 bd536690 17895fc4 f693c381 3c88a057 f54f8629 3c50d6a9 329c9f4c afc1b824 3b328087 104510d6 87977a3f ea985636 4cf5aec5'.split(' ').forEach(id => { OLD[id] = 'a'; });
Object.assign(OLD, { 'a678ce0a': 'as', '2c0a1c6c': 'aos' });

const ITN = '(?:\\[(?:借址登記|虛擬辦公室|獨立辦公室|共享座位)\\]\\([^)\\s]+\\)|借址登記|借址|虛擬辦公室|(?:獨立)?辦公室|(?:共享|獨立|固定)?座位)';
const ITS = `${ITN}(?:(?:、|與|和|及)${ITN})*`;
const TAIL = `(${CAN}${LATER}|[、，](?:只)?開放候補(?:登記)?|，歡迎洽詢|(?=[。；！？）\\n]|$))`;

/* 每條：[寫法, 用到哪幾項（null＝看句子）, 換成什麼(比對結果, st, 項目, 館別), 額滿也要換（月份過了）] */
const POST_RULES = [
  ['兩館獨立辦公室目前滿租(?:、開放候補)?；((?:\\[信義館\\]\\([^)\\s]+\\)|信義館)最快 2027 年 2 月可能有 1 間獨立辦公室釋出（[^）]*）)，歡迎預約參觀並(' + LK + ')', 'o',
    (m, st) => say(st, 'o') + (st.Xo === 'full' && febOn() ? '；' + m[1] : '') + '，歡迎預約參觀' + (allOpen(st, 'o') ? '' : '並' + m[2]), true],
  ['名額提醒（2026 年 11 月更新）：目前兩館共享座位與獨立辦公室皆額滿' + CAN + LATER + '；只需要公司登記地址的話，借址登記目前兩館也都額滿，同樣可以登記候補', 'aos',
    (m, st) => `名額提醒：目前${list(st, 'so')}${ask(levels(st, 'so'), true)}；只需要公司登記地址的話，${say(st, 'a')}${ask(levels(st, 'a'), false)}`],
  ['目前獨立座位、借址登記與獨立辦公室皆額滿' + CAN + LATER, 'aos', (m, st) => '目前' + list(st, 'sao') + ask(levels(st, 'aos'), true)],
  ['目前皆已滿租' + CAN, 'os', (m, st) => list(st, 'os') + ask(levels(st, 'os'), false)],
  ['目前兩館座位與辦公室都額滿' + CAN, 'os', (m, st) => '目前' + list(st, 'so') + ask(levels(st, 'os'), false)],
  ['(要獨立空間是「獨立辦公室」)，目前兩館都額滿' + CAN, 'os', (m, st) => m[1] + '；目前' + list(st, 'so') + ask(levels(st, 'os'), false)],
  ['借址登記請先登記候補', 'a', (m, st) => say(st, 'a') + (allOpen(st, 'a') ? '' : ask(levels(st, 'a'), false))],
  /* 寫明日期的那一句是當時的事實，留著；後半改成請人看現在的 */
  ['(到 2026 年 12 月，兩館的借址登記、獨立辦公室和共享座位都已額滿)' + CAN, 'aos', m => m[1] + `；現在的名額請看[方案指南](${SITE}office-guide.html)`],
  /* 目前兩館借址皆額滿，可先登記候補…（借址、辦公室、座位，各種語序） */
  [`(${ITS})?(目前|現在)?(?:辰星)?兩館的?(${ITS})?(?:的?名額)?(目前|現在)?也?(?:皆|都|均)?(?:已經|已)?${FULLW}${TAIL}`, null,
    (m, st, items) => {
      const link = /\]\(/.test(m[5]), one = items.length === 1;
      return (one && m[1] || '') + (m[2] || m[4] ? '目前' : '') + (one ? say(st, items, m[1] ? '' : m[3]) : list(st, items)) + ask(levels(st, items), link);
    }],
  /* 世貿館…，目前額滿、可先登記候補；信義館…，同樣額滿、開放候補（沒寫館別＝兩館） */
  [`((?:世貿館|信義館)的?)?(${ITS})?(?:的?名額)?(目前|同樣|現在)?也?(?:皆|都|均)?(?:已經|已)?${FULLW}${TAIL}`, null,
    (m, st, items, v) => {
      const lv = [...items].flatMap(i => [...v].map(x => st[x + i])), go = ask(lv, /\]\(/.test(m[4])), now = m[3] ? '目前' : '';
      if (lv.every(s => s === 'full')) return m[3] === '同樣' ? m[0].replace('同樣', '目前') : m[0];
      if (items.length > 1) return now + (v === 'WX' ? list(st, items) : [...items].map(i => VENUE[v] + PNAME[i] + PSHORT[st[v + i]]).join('；')) + go;
      if (v === 'WX') return (m[2] || '') + now + say(st, items, m[2] ? '' : undefined) + go;
      return (m[1] || '') + (m[2] || '') + (lv[0] === 'open' ? '目前尚有名額' : '有名額釋出、依候補順序優先') + go;
    }],
  ['(或直接|想先排隊可以)\\[登記候補\\]\\([^)\\s]+\\)', 'o', (m, st) => allOpen(st, 'o') ? (m[1] === '或直接' ? m[1] : '想看現場可以') + `[預約參觀](${SITE}index.html#contact)` : m[0]],
  ['名額釋出後，外地朋友', 'a', () => '外地朋友'],
].map(([src, items, to, feb]) => ({ re: new RegExp(src, 'g'), items, to, feb }));

/* 換過的先收起來再換下一條，免得換好的句子又被別條比到 */
function convert(text, st, post) {
  const kept = [], orig = [], old = OLD[String(post.id).slice(0, 8)];
  let out = String(text == null ? '' : text);
  for (const r of POST_RULES) out = out.replace(r.re, function () {
    const args = [].slice.call(arguments), at = args.findIndex((x, i) => i && typeof x === 'number'), m = args.slice(0, at);
    let items = r.items, v = 'WX';
    if (!items) {
      const before = (args[at + 1].slice(0, args[at]) + m[0].slice(0, m[0].search(new RegExp(FULLW)))).replace(/\u0001(\d+)\u0002/g, (x, i) => orig[i]).replace(/\]\([^)\s]*\)/g, ']');
      if (MAYBE.test(before.split(CUTS[0]).pop())) return m[0];
      items = itemsOf(before) || old;
      if (!/兩館/.test(m[0])) v = venueOf(before, String(post.title || '')) || (old ? (before.lastIndexOf('信義館') > before.lastIndexOf('世貿館') ? 'X' : 'W') : '');
      if (!items || !v) return m[0];                                                          // 看不出來＝不換，下面的 leftovers 會列出來
    }
    orig.push(m[0]);
    kept.push(isFull([...items].flatMap(i => ['W' + i, 'X' + i]), st) && !(r.feb && !febOn()) ? m[0] : r.to(m, st, items, v));
    return '\u0001' + (kept.length - 1) + '\u0002';
  });
  return { rest: out, text: out.replace(/\u0001(\d+)\u0002/g, (m, i) => kept[i]) };
}
/* 文章每一個寫得到名額的欄位都換；全部額滿（而且月份還沒過）＝原樣傳回 */
function postFor(post, st) {
  if (isFull(KEYS, st) && febOn()) return post;
  const body = Array.isArray(post.body) ? post.body.map(p => convert(p, st, post).text) : convert(post.body, st, post).text;
  return Object.assign({}, post, { body }, post.description ? { description: convert(post.description, st, post).text } : {});
}
/* 有寫到名額狀態、卻沒有規則會換的句子（新文章請寫成上面認得的句型；要不然在這裡加一條規則） */
const STATUS = /額滿|滿租|客滿|(登記|開放)候補|[尚還仍]有(名額|空位|空房)|名額有限|立即進駐|最快[^，。]{0,14}月[^，。]{0,14}釋出/;
const GENERAL = [/名額說實話/, /額滿不是拿來宣傳/, /(如果|若|萬一|要是|遇到|一旦)((?!目前)[^，。])*(額滿|滿租|客滿)/];   // 講的是做法、不是現在有沒有名額，不用換
function leftovers(posts) {
  const out = [];
  for (const p of posts) {
    if (/^https:\/\/www\.morning-stars\.com\.tw\//.test(String(p.canonical || ''))) continue;   // 已整併的只輸出跳轉頁
    for (const field of ['title', 'description', 'body', 'linkText']) {
      const src = Array.isArray(p[field]) ? p[field].join('\n') : p[field];
      for (const s of convert(src, FULL, p).rest.split(/\r?\n|(?<=[。！？])/)) if (STATUS.test(s) && !GENERAL.some(g => g.test(s.trim()))) out.push({ id: p.id, text: s.trim().replace(/\u0001\d+\u0002/g, '…') });
    }
  }
  return out;
}

module.exports = { KEYS, VENUE, LEVELS, FULL, FEB_UNTIL, clock, febOn, isFull, allOpen, postFor, leftovers };
