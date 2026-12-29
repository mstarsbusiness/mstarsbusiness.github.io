/* =============================================================
 * 官網名額的句子（2026-12-28 老闆：借址、辦公室、座位都要跟著系統自動換字）
 *
 * 兩館 × 三項（借址 a／獨立辦公室 o／共享座位 s）＝六個狀態，每個三種：
 *   full ＝額滿，只收候補（字跟 2026-12-28 以前完全一樣）
 *   offer＝有名額釋出，但還有人在候補：候補優先
 *   open ＝候補都問過了還有空位：尚有名額
 * 代號：W＝世貿館、X＝信義館，例 Ws＝世貿館共享座位。
 *
 * 誰在用：工具_名額同步.js（頁面、英文頁、llms.txt）、build-journal.js（文章）、後台的 測試_官網名額三種狀態.js。
 *
 * 規矩
 *   ① 用到的狀態全部是 full ＝一律回原文，一字不差。
 *   ② 不寫「名額有限」、不寫剩幾個、不寫是哪一間；世貿館辦公室不提什麼時候會空。
 *   ③ 非額滿時只用下面 S() 那組固定句子，一句一個 <span>（＝翻譯引擎的一個文字節點），字典只要收這幾句。
 *      新增或改中文句子＝i18n.js 要一起加英文、日文，再跑 工具_名額同步.js --selftest 與後台那支測試。
 *   ④ 文章原稿（data/posts.json）一律寫「額滿」的版本，由這裡換；寫成別的句型會被檢查列出來。
 * ============================================================= */
'use strict';
const fs = require('fs');
const path = require('path');
const P = require('./工具_文章名額.js');                                                        // 文章的規則（後台發文前也用同一份檢查）

const { KEYS, VENUE, LEVELS, FULL, FEB_UNTIL, clock, febOn, isFull, allOpen } = P;
const FIELD = { a: 'addr', o: 'office', s: 'seat' };

/* 後台格式 {館:{addr,office,seat}} ↔ 代號；格式不對＝null */
function fromVenues(v) {
  const st = {};
  for (const k of KEYS) { const x = v && v[VENUE[k[0]]] && v[VENUE[k[0]]][FIELD[k[1]]]; if (!LEVELS.includes(x)) return null; st[k] = x; }
  return st;
}
function toVenues(st) { const o = {}; for (const k of KEYS) (o[VENUE[k[0]]] = o[VENUE[k[0]]] || {})[FIELD[k[1]]] = st[k]; return o; }
const FILE = path.join('data', 'availability.json');
/* 沒有檔＝全部額滿；檔案壞了＝丟錯，不可以默默用錯的狀態產生文章 */
function readState(root) {
  const f = path.join(root, FILE);
  if (!fs.existsSync(f)) return Object.assign({}, FULL);
  const st = fromVenues(JSON.parse(fs.readFileSync(f, 'utf8')));
  if (!st) throw new Error('data/availability.json 格式不對');
  return st;
}
const stateText = st => JSON.stringify(toVenues(st), null, 1) + '\n';

/* ── 句庫 ── */
const LABEL = { full: '開放候補・歡迎洽詢', offer: '有名額・候補優先', open: '尚有名額' };   // 價格旁的小標
const SHORT = { full: '開放候補', offer: '有名額・候補優先', open: '尚有名額' };             // 括號裡
const NOW = { full: '目前開放候補', offer: '目前有名額、候補優先', open: '目前尚有名額' };           // 接在「○○館的借址登記」後面
const LINE = { full: '開放候補登記，歡迎洽詢', offer: '有名額釋出，依候補順序優先，歡迎登記', open: '尚有名額，歡迎洽詢' };
const ITEM = { a: '借址登記', o: '獨立辦公室', s: '共享座位' };
const AV = { full: 'SoldOut', offer: 'LimitedAvailability', open: 'InStock' };
const line = (item, s) => ITEM[item] + (item === 'a' && s === 'full' ? '開放候補，歡迎洽詢' : LINE[s]) + '。';

const both = (st, i, f) => st['W' + i] === st['X' + i] ? ['兩館' + f(st['W' + i])] : ['世貿館' + f(st['W' + i]), '信義館' + f(st['X' + i])];
const S = (st, items) => [].concat(...[...items].map(i => both(st, i, s => line(i, s))));     // 兩館的句子
const V = (st, keys) => keys.map(k => VENUE[k[0]] + line(k[1], st[k]));                       // 單館的句子
const wrap = (arr, open = '<span>', close = '</span>', gap = '') => arr.map(x => open + x + close).join(gap);
const small = (st, i, attr = '', gap = '') => wrap(both(st, i, s => LABEL[s]), '<small' + attr + '>', '</small>', gap);
const mix = (st, i, name = '') => both(st, i, s => name + SHORT[s]).join('；');
const cl = (st, i) => both(st, i, s => LINE[s]).join('；');
const strip = html => html.replace(/<[^>]+>/g, '');
const tag = s => `<span class="tag-${s === 'full' ? 'no' : 'ok'}">${LABEL[s]}</span>`;
const anyOpen = (st, i) => [...i].some(x => st['W' + x] === 'open' || st['X' + x] === 'open');

/* 英文 */
const EITEM = { a: 'Registration addresses', o: 'Private offices', s: 'Dedicated desks' };
const ELINE = { full: 'waiting list open, enquiries welcome', offer: 'places have opened up and the waiting list goes first — message us to sign up', open: 'places available, enquiries welcome' };
const ESHORT = { full: 'waiting list open', offer: 'places offered to the waiting list first', open: 'places available' };
const ES = (st, items) => [].concat(...[...items].map(i => {
  const f = (where, s) => `${EITEM[i]} at ${where}: ${ELINE[s]}.`, w = st['W' + i], x = st['X' + i];
  return w === x ? [f('both branches', w)] : [f('the WTC Branch', w), f('the Xinyi Branch', x)];
})).join(' ');
/* 座位有名額、同一館的設址還要候補：接在座位那句後面（同 needWait） */
const EWAIT = st => { const v = ['W', 'X'].filter(x => st[x + 's'] !== 'full' && st[x + 'a'] !== 'open'); return v.length ? ` The registered address at ${v.length > 1 ? 'both branches' : v[0] === 'W' ? 'the WTC Branch' : 'the Xinyi Branch'} is still by waiting list.` : ''; };
const emix = (st, i) => st['W' + i] === st['X' + i] ? ESHORT[st['W' + i]] : `WTC Branch: ${ESHORT[st['W' + i]]}; Xinyi Branch: ${ESHORT[st['X' + i]]}`;

/* ── 頁面規則：f 檔案、n 次數（預設 1）、k 用到哪幾個狀態、pre＋full＋post＝現在的原文，to(st)＝有名額時換成什麼 ── */
const HOME = ['index.html', 'dark.html', 'light.html'];
const FEB = '信義館最快 2027 年 2 月可能有 1 間獨立辦公室釋出（視現有租約而定），歡迎預約參觀並登記候補。';
const febFor = st => st.Xo === 'full' && febOn();                                              // 2026-12-29：月份過完不再寫；規則的 feb＝到期後要從 full 拿掉的那一段
const P98 = '<p style="margin-top:6px;font-size:.98rem">';
const A = ['Wa', 'Xa'], O = ['Wo', 'Xo'], T = ['Ws', 'Xs'];
const lineOf = k => st => LINE[st[k]] + '。';
/* 座位有名額、同一館的設址還不能直接辦＝要補一句（12/29） */
const needWait = (st, v, before, after) => st[v + 's'] === 'full' || st[v + 'a'] === 'open' ? '' : before + (st[v + 'a'] === 'full' ? '需候補' : '有名額・候補優先') + after;
/* 沒分館的頁面只說設址用世貿館的名額：任一館座位有名額、世貿館借址還要候補時補一句 */
const wtcAddr = (st, w) => st.Wa === 'open' || (st.Ws === 'full' && st.Xs === 'full') ? '' : w[st.Wa];
/* 一館一項的報價：說明＋availability */
const offer = (f, k, pre, full, sep, feb) => ({ f: [f], k: [k], pre, full: full + sep + 'SoldOut', post: '"', feb, to: st => LINE[st[k]] + '。' + sep + AV[st[k]] });
const SEP = '","availability":"https://schema.org/';

const RULES = [
  /* 首頁三種版型 */
  { f: HOME, k: ['Wa'], pre: '含稅，', full: '開放候補，歡迎洽詢', post: ' LINE @mstars）、獨立辦公室', to: st => st.Wa === 'open' ? '目前尚有名額，歡迎洽詢' : '有名額釋出、候補優先，歡迎洽詢' },
  { f: HOME, k: A, pre: '年繳NT$18,000起（', full: '開放候補', post: '）"', to: st => mix(st, 'a') },
  { f: HOME, k: O, pre: '世貿館NT$18,000起；', full: '兩館開放候補登記，歡迎洽詢', post: '",', to: st => cl(st, 'o') },
  { f: HOME, k: T, pre: '每月贈20小時免費會議室；', full: '兩館開放候補登記，歡迎洽詢', post: '。年繳49,500', to: st => cl(st, 's') },
  { f: HOME, k: ['Wa'].concat(T), pre: '設址部分可使用世貿館借址名額', full: '', post: '"', to: st => wtcAddr(st, { full: '（世貿館借址目前開放候補）', offer: '（世貿館借址目前有名額、候補優先）' }) },
  { f: HOME, k: A, pre: '年繳 18,000 元起（', full: '開放候補', post: '）。"', to: st => mix(st, 'a') },
  { f: HOME.concat('virtual-office.html'), k: A, pre: '平均每月 1,500 元起</small>', full: '<small class="avail">兩館開放候補・歡迎洽詢</small>', post: '</div>', to: st => small(st, 'a', ' class="avail"'),
    mid: { 'virtual-office.html': '<small>首期＝年費 18,000＋押金 1,500＝19,500 元（含稅）</small>' } },
  { f: HOME.concat('private-office.html'), k: O, pre: '<small>月租，視空間大小而定</small>', full: '<small>開放候補・歡迎洽詢</small>', post: '</div>', to: st => small(st, 'o') },
  { f: ['index.html'], k: O, pre: '世貿館 月 18,000 起<br>', full: '<small>開放候補・歡迎洽詢</small>', post: '</span></li>', to: st => small(st, 'o', '', '<br>') },
  { f: ['index.html'], k: O, pre: '獨立辦公室｜月租信義館 NT$11,000 起、世貿館 NT$18,000 起', full: '（開放候補）→', post: '</strong>', to: st => `<span>（${mix(st, 'o')}）</span>→` },
  { f: ['index.html'], k: ['Wa'], pre: '借址登記｜世貿館年繳 NT$18,000 起', full: '（開放候補）→', post: '</strong>', to: st => `（${SHORT[st.Wa]}）→` },

  /* 方案指南 */
  { f: ['office-guide.html'], k: T.concat(O), pre: '世貿館 18,000 元起（', full: '座位與辦公室開放候補，歡迎洽詢', post: '）。台北信義區', to: st => mix(st, 's', '座位') + '；' + mix(st, 'o', '辦公室') },
  { f: ['office-guide.html'], k: KEYS, pre: '<div class="avail-bar"><p>', full: '目前名額：會議室兩館皆可直接預約；借址登記、獨立辦公室與共享座位開放候補登記，歡迎洽詢。', post: '</p>', to: st => '目前名額：會議室兩館皆可直接預約。' + wrap(S(st, 'aos')) },
  { f: ['office-guide.html'], k: A, pre: '年繳 NT$18,000 起<br>', full: '<small class="avail">兩館開放候補・歡迎洽詢</small>', post: '</td>', to: st => small(st, 'a', ' class="avail"', '<br>') },
  { f: ['office-guide.html'], k: O, pre: '世貿館月租 NT$18,000 起<br>', full: '<small>開放候補・歡迎洽詢</small>', post: '</td>', to: st => small(st, 'o', '', '<br>') },
  { f: ['office-guide.html'], k: T, pre: '月租 NT$4,500 起（押金兩個月）<br>', full: '<small>開放候補・歡迎洽詢</small>', post: '</td>', to: st => small(st, 's', '', '<br>') },
  { f: ['office-guide.html'], k: T.concat(A), pre: '<td>年繳內含／月繳可加購', full: '', post: '</td>', to: st => ['W', 'X'].map(v => needWait(st, v, '<br><small>' + VENUE[v] + '設址', '</small>')).join('') },
  { f: ['office-guide.html'], k: O, pre: '坪數與空房狀況報價。', full: '目前兩館滿租，可登記候補。', post: '"', to: st => S(st, 'o').join('') },
  { f: ['office-guide.html'], k: O, pre: '坪數與空房狀況報價。', full: '<span>目前兩館滿租，可登記候補。</span>', post: '</div>', to: st => wrap(S(st, 'o')) },

  /* 借址登記頁 */
  { f: ['virtual-office.html'], k: ['Wa'], pre: '首期合計 19,500 元。', full: '開放候補登記，歡迎洽詢。', post: '",', to: lineOf('Wa') },
  { f: ['virtual-office.html'], k: ['Xa'], pre: '首期合計 23,400 元。', full: '開放候補登記，歡迎洽詢。', post: '",', to: lineOf('Xa') },
  ...['W', 'X'].map(v => ({ f: ['virtual-office.html'], k: [v + 'a'], pre: '"availability": "https://schema.org/', full: 'SoldOut', post: '",\n          "availableAtOrFrom": { "@type": "Place", "name": "辰星商務中心 ' + VENUE[v] + '"', to: st => AV[st[v + 'a']] })),
  { f: ['virtual-office.html'], n: 2, k: A, pre: '。', full: '兩館目前額滿，依候補順序通知', post: '" }', to: st => S(st, 'a').join('') },
  { f: ['virtual-office.html'], n: 2, k: A, pre: '。', full: '<b class="avail">兩館目前額滿，依候補順序通知</b>', post: '</div>', to: st => wrap(S(st, 'a'), '<b class="avail">', '</b>') },
  { f: ['virtual-office.html'], k: A, pre: '<div class="avail-bar"><p>', full: '目前名額：兩館借址登記開放候補，歡迎洽詢釋出時間。名額釋出時，候補名單優先通知。', post: '</p>', to: st => '<span>目前名額：</span>' + wrap(S(st, 'a')) },
  { f: ['virtual-office.html'], k: T.concat(O), pre: '世貿館 18,000 元起）。', full: '<span>共享座位與獨立辦公室兩館開放候補登記，歡迎洽詢。</span>', post: '</p>', to: st => wrap(S(st, 'so')) },
  { f: ['virtual-office.html'], k: A, pre: '<h3 class="locmap-title">交通位置', full: '', post: '</h3>', to: st => allOpen(st, 'a') ? '・歡迎蒞臨參觀' : '' },
  { f: ['virtual-office.html', 'registration-check.html'], k: A, pre: '想確認貴公司的個案狀況，', full: '或登記借址候補？', post: '<br>', to: st => allOpen(st, 'a') ? '或預約參觀兩館？' : anyOpen(st, 'a') ? '或預約參觀？' : '或登記借址候補？' },
  /* 導覽鈕與手機底列：借址任一館「尚有名額」才改成預約參觀（候補優先的時候照舊請人登記候補） */
  { f: ['virtual-office.html', 'registration-check.html', 'taipei-registered-address-prices.html', 'mail-handling.html', 'author.html'], k: A, pre: '<a class="book" href="', full: 'waitlist.html">登記候補', post: '</a>', to: st => anyOpen(st, 'a') ? 'index.html#contact">預約參觀' : 'waitlist.html">登記候補' },
  { f: ['virtual-office.html', 'taipei-registered-address-prices.html', 'author.html'], k: A, pre: '<a href="', full: 'waitlist.html">候補', post: '</a>', to: st => anyOpen(st, 'a') ? 'index.html#contact">預約' : 'waitlist.html">候補' },

  /* 獨立辦公室頁 */
  { f: ['private-office.html'], k: O, pre: '世貿館 NT$18,000 元起（', full: '開放候補、歡迎洽詢', post: '），近捷運', to: st => mix(st, 'o') },
  { f: ['private-office.html'], k: O, pre: '世貿館 NT$18,000 元起；', full: '開放候補、歡迎洽詢', post: '。">', to: st => mix(st, 'o') },
  { f: ['private-office.html'], k: O, pre: '世貿館 NT$18,000 元起。', full: '兩館開放候補登記，歡迎洽詢。', post: '" }', to: st => S(st, 'o').join('') },
  { f: ['private-office.html'], k: O, pre: '世貿館 NT$18,000 元起。', full: '<span>兩館開放候補登記，歡迎洽詢。</span>', post: '</div>', to: st => wrap(S(st, 'o')) },
  { f: ['private-office.html'], k: O, pre: '坪數及空房狀況報價。', full: '<span>兩館開放候補登記，歡迎洽詢。</span>', post: '</p>', to: st => wrap(S(st, 'o')) },
  { f: ['private-office.html'], k: O, pre: '有對外窗的 20,000 元起。', full: '目前兩館滿租，可登記候補。', post: '" }', to: st => S(st, 'o').join('') },
  { f: ['private-office.html'], k: O, pre: '有對外窗的 20,000 元起。</span>', full: '<span>目前兩館滿租，可登記候補。</span>', post: '</div>', to: st => wrap(S(st, 'o')) },
  { f: ['private-office.html'], k: T.concat(O), pre: '<div class="avail-bar"><p>', full: '目前名額：兩館獨立辦公室與共享座位開放候補登記；名額釋出時，候補名單優先通知。<br>' + FEB, post: '</p>', feb: '<br>' + FEB,
    to: st => '<span>目前名額：</span>' + wrap(S(st, 'os')) + (febFor(st) ? '<br>' + FEB : '') },
  { f: ['private-office.html'], k: T.concat(O), pre: '</p><a class="primary" href="https://line.me/R/ti/p/@mstars" target="_blank" rel="noopener">', full: '加入候補（LINE）', post: '</a>', to: st => anyOpen(st, 'os') ? 'LINE 立即詢問' : '加入候補（LINE）' },
  { f: ['private-office.html'], k: O, pre: '<a class="btn solid" href="https://line.me/R/ti/p/@mstars" target="_blank" rel="noopener">', full: '加入候補（LINE）', post: '</a>', to: st => anyOpen(st, 'o') ? 'LINE 立即詢問' : '加入候補（LINE）' },
  { f: ['private-office.html'], k: T, pre: '月租 NT$4,500 元起<small>押金兩個月</small>', full: '<small>開放候補・歡迎洽詢</small>', post: '</div>', to: st => small(st, 's') },
  { f: ['private-office.html'], k: O, pre: '另收押金兩個月（NT$9,000）。</p>\n    ', full: P98 + '兩館獨立辦公室開放候補登記，歡迎來電 0903-368-856 或加 LINE @mstars 詢問釋出時間。</p>\n    ' + P98 + FEB, post: '</p>\n    <p style="margin-top:12px;font-size:.9rem', feb: '</p>\n    ' + P98 + FEB,
    to: st => P98 + wrap(S(st, 'o')) + '<span>可以來電 0903-368-856 或加 LINE @mstars 詢問。</span>' + (febFor(st) ? '</p>\n    ' + P98 + FEB : '') },

  /* 公司設立頁 */
  { f: ['company-setup.html'], k: A, pre: '信義館首期 23,400；', full: '兩館開放候補、歡迎洽詢', post: '），公司設立', to: st => mix(st, 'a') },
  { f: ['company-setup.html'], k: ['Wa'], pre: '世貿館首期 19,500 含稅起，', full: '開放候補', post: '）→ Simpany', to: st => SHORT[st.Wa] },
  ...[['Wa', '19,500'], ['Xa', '23,400']].map(([k, p]) => ({ f: ['company-setup.html'], k: [k], pre: '首期合計 ' + p + ' 元；', full: '開放候補登記，歡迎洽詢）' + SEP + 'SoldOut', post: '"', to: st => LINE[st[k]] + '）' + SEP + AV[st[k]] })),
  { f: ['company-setup.html'], k: A, pre: '＝首期 23,400；<b>', full: '兩館借址登記開放候補，歡迎洽詢', post: '</b>', to: st => mix(st, 'a') },
  { f: ['company-setup.html'], k: A, pre: '退租時依約返還）。<b>', full: '兩館登記地址目前皆額滿，開放候補登記</b>，有名額會依登記順序以 LINE 通知。', post: '設立所需的房屋稅單', to: st => mix(st, 'a') + '</b>。' },
  { f: ['company-setup.html'], k: A, pre: '23,400 元（皆含稅）<br>', full: '<b>兩館開放候補・歡迎洽詢</b>', post: '</td>', to: st => wrap(both(st, 'a', s => LABEL[s]), '<b>', '</b>', '<br>') },
  { f: ['company-setup.html'], k: T.concat(O), pre: '世貿館 18,000 元起', full: '<span>（兩館開放候補登記，歡迎洽詢）</span>', post: '</li>', to: st => '<br>' + wrap(S(st, 'so')) },
  { f: ['company-setup.html'], k: A, pre: '或直接加 LINE ', full: '由專員為您說明。', post: '</p>', to: st => anyOpen(st, 'a') ? '預約參觀。' : '由專員為您說明。' },

  /* 世貿館頁 */
  { f: ['wtc.html'], k: ['Wa'], pre: '含稅，', full: '開放候補，歡迎洽詢', post: ' LINE @mstars；24 小時', to: st => st.Wa === 'open' ? '目前尚有名額，歡迎洽詢' : '有名額釋出、候補優先，歡迎洽詢' },
  { f: ['wtc.html'], k: ['Wa'], pre: '24 小時門禁。借址登記', full: '開放候補，歡迎洽詢。', post: '">', to: lineOf('Wa') },
  offer('wtc.html', 'Wa', '每月贈 6 小時會議室。', '開放候補登記，歡迎洽詢。', SEP),
  offer('wtc.html', 'Ws', '世貿館座位', '開放候補登記，歡迎洽詢。', SEP),
  offer('wtc.html', 'Wo', '世貿館月租 18,000 元起，押金兩個月，月租含公司登記地址。', '開放候補登記，歡迎洽詢。', SEP),
  ...[['"text":"', '"}}', strip], ['<p>', '</p>', x => x]].map(([pre, post, out]) => ({ f: ['wtc.html'], k: A, pre,
    full: '目前沒有。世貿館的借址登記目前已額滿（年費 18,000＋押金 1,500＝首期 19,500 含稅），可來電 0903-368-856 或加 LINE @mstars 登記候補，有名額會依登記順序通知。信義館的借址名額目前也已額滿。', post,
    to: st => out(({ full: '目前沒有。世貿館的借址登記目前已額滿（年費 18,000＋押金 1,500＝首期 19,500 含稅），可來電 0903-368-856 或加 LINE @mstars 登記候補，有名額會依登記順序通知。',
      offer: '有。世貿館的借址登記有名額釋出（年費 18,000＋押金 1,500＝首期 19,500 含稅），依候補順序優先，歡迎來電 0903-368-856 或加 LINE @mstars 登記。',
      open: '有。世貿館的借址登記目前尚有名額（年費 18,000＋押金 1,500＝首期 19,500 含稅），歡迎來電 0903-368-856 或加 LINE @mstars 預約參觀辦理。' })[st.Wa] + wrap(V(st, ['Xa']))) })),
  { f: ['wtc.html'], n: 2, k: ['Xa'], pre: '僅能登記信義館（目前', full: '開放候補', post: '）。', to: st => SHORT[st.Xa] },
  { f: ['wtc.html'], k: ['Wa', 'Wo', 'Ws'], pre: '承租人與借址客戶皆可自由進出。', full: '<b>借址登記開放候補，歡迎洽詢</b>；獨立辦公室開放候補登記，歡迎洽詢。', post: '</p>', to: st => wrap(V(st, ['Wa', 'Ws', 'Wo'])) },
  { f: ['wtc.html'], k: ['Wa'], pre: '次年起僅繳 18,000</td><td>', full: tag('full'), post: '</td>', to: st => tag(st.Wa) },
  /* 2026-12-29：座位有名額、設址還要候補時要寫清楚，免得以為現在付 49,500 就連地址一起辦好（座位還額滿＝照舊不寫） */
  { f: ['wtc.html'], k: ['Wa', 'Ws'], pre: '（繳 11 送 1，含設址', full: '', post: '）</td>', to: st => needWait(st, 'W', '；世貿館設址', '') },
  { f: ['wtc.html'], k: ['Wa', 'Ws'], pre: '；年繳 49,500 已含設址', full: '', post: '，', to: st => needWait(st, 'W', '（世貿館設址', '）') },
  { f: ['wtc.html'], k: ['Ws'], pre: '）</td><td>', full: tag('full'), post: '</td></tr>\n      <tr><td><b>獨立辦公室</b>', to: st => tag(st.Ws) },
  { f: ['wtc.html'], k: ['Wo'], pre: '有對外窗的 20,000 起</span></td><td>', full: tag('full'), post: '</td>', to: st => tag(st.Wo) },
  { f: ['wtc.html'], k: ['Wa'], pre: '實際走一趟最清楚。', full: '借址登記開放候補、暫不安排借址參觀，可先登記候補，有名額會依序通知。', post: '</p>', to: st => st.Wa === 'open' ? '借址登記目前尚有名額，看過現場即可辦理。' : '借址登記有名額釋出，依候補順序優先，歡迎登記。' },

  /* 信義館頁 */
  { f: ['xinyi.html'], k: ['Xs', 'Xo'], pre: '獨立辦公室月租 NT$11,000 起（', full: '開放候補、歡迎洽詢', post: '）。會議室', to: st => st.Xs === st.Xo ? SHORT[st.Xs] : `座位${SHORT[st.Xs]}；辦公室${SHORT[st.Xo]}` },
  offer('xinyi.html', 'Xs', '信義館座位', '開放候補登記，歡迎洽詢。', SEP),
  offer('xinyi.html', 'Xo', '月租 11,000 元起，押金兩個月，月租含公司登記地址。', '目前開放候補，最快 2027 年 2 月可能有 1 間釋出（視現有租約而定），可登記候補。', SEP, '，最快 2027 年 2 月可能有 1 間釋出（視現有租約而定）'),
  offer('xinyi.html', 'Xa', '23,400 元含稅。信義館', '開放候補登記，歡迎洽詢。', SEP),
  ...[['', '"}}', strip], ['<b>', '</p>', x => x]].map(([b, post, out]) => ({ f: ['xinyi.html'], k: ['Xo'], pre: '月租 11,000 元起、押金兩個月。',
    full: b + '目前開放候補登記' + b.replace('<', '</') + '，歡迎來電 0903-368-856 登記候補，一有空缺會立即通知。', post,
    to: st => out(st.Xo === 'open' ? '<b>目前尚有名額</b>，歡迎來電 0903-368-856 預約參觀。' : '<b>有名額釋出，依候補順序優先</b>，歡迎來電 0903-368-856 登記。') })),
  ...[['"text":"', '"}}', strip], ['<p>', '</p>', x => x]].map(([pre, post, out]) => ({ f: ['xinyi.html'], k: A, pre,
    full: '信義館的借址登記名額目前已額滿（年繳 21,600＋押金 1,800＝首期 23,400 含稅，平均每月約 1,800），可登記候補，有空缺會依序通知。世貿館的借址登記目前也已額滿（年費 18,000＋押金 1,500＝首期 19,500 含稅），一樣可登記候補。歡迎來電 0903-368-856 或加 LINE @mstars 洽詢。', post,
    to: st => out(({ full: '信義館的借址登記名額目前已額滿（年繳 21,600＋押金 1,800＝首期 23,400 含稅，平均每月約 1,800），可登記候補，有空缺會依序通知。',
      offer: '可以。信義館的借址登記有名額釋出（年繳 21,600＋押金 1,800＝首期 23,400 含稅，平均每月約 1,800），依候補順序優先，歡迎登記。',
      open: '可以。信義館的借址登記目前尚有名額（年繳 21,600＋押金 1,800＝首期 23,400 含稅，平均每月約 1,800），歡迎預約參觀。' })[st.Xa] + wrap(V(st, ['Wa'])) + '<span>歡迎來電 0903-368-856 或加 LINE @mstars 洽詢。</span>') })),
  { f: ['xinyi.html'], k: ['Xa', 'Xo', 'Xs'], pre: '（月租 4,500 元起，押金兩個月）。', full: '<b>目前獨立辦公室與借址登記開放候補</b>（年繳 21,600，平均每月約 1,800，另收押金 1,800＝首期 23,400 含稅），皆可登記候補。', post: '</p>', to: st => wrap(V(st, ['Xo', 'Xs', 'Xa'])) + '<span>借址登記年繳 21,600（平均每月約 1,800），另收押金 1,800，首期 23,400 含稅。</span>' },
  { f: ['xinyi.html'], k: A, pre: '<span style="line-height:1.9;font-size:.96rem">', full: '信義館的設址名額<b>目前開放候補</b>（年繳 21,600，平均每月約 1,800，另收押金 1,800＝首期 23,400 含稅），可登記候補，有空缺會依序通知。', post: '<b>世貿館</b>', to: st => (st.Xa === 'full' ? '信義館的設址名額' : '信義館的借址登記') + '<b>' + NOW[st.Xa] + '</b>（年繳 21,600，平均每月約 1,800，另收押金 1,800＝首期 23,400 含稅）。' },
  { f: ['xinyi.html'], k: A, pre: '的借址登記<b>', full: '同樣開放候補</b>（首期 19,500 含稅），一樣可登記候補。', post: '<a href="wtc.html">', to: st => NOW[st.Wa] + '</b>（首期 19,500 含稅）。' },
  { f: ['xinyi.html'], k: A, pre: '<b>只需要一個登記地址</b>', full: '：信義館借址開放候補；<a href="wtc.html">世貿館</a>同樣開放候補，歡迎洽詢。', post: '</li>', to: st => '：' + wrap(V(st, ['Xa', 'Wa'])) + '<a href="wtc.html"><b>看世貿館 →</b></a>' },
  { f: ['xinyi.html'], k: ['Xo'], pre: '世貿館則是每日 09:00–21:00。</li>', full: '\n      <li><b>需要立即進駐獨立辦公室</b>：目前需先候補，歡迎洽詢釋出時間。</li>', post: '\n      <li><b>行業本身不適合借址登記</b>', to: st => st.Xo === 'open' ? '' : '\n      <li><b>需要立即進駐獨立辦公室</b>：有名額釋出時，依候補順序優先。</li>' },
  { f: ['xinyi.html'], k: ['Xo'], pre: '<b>11,000</b> 起＋押金兩個月</td><td>', full: tag('full') + '<br><span class="tsub">最快 2027 年 2 月可能釋出 1 間</span>', post: '</td>', feb: '<br><span class="tsub">最快 2027 年 2 月可能釋出 1 間</span>', to: st => tag(st.Xo) },
  { f: ['xinyi.html'], k: ['Xa'], pre: '（繳 11 送 1，含設址', full: '；信義館設址需候補', post: '）</td>', to: st => st.Xa === 'open' ? '' : '；信義館設址有名額・候補優先' },
  { f: ['xinyi.html'], k: ['Xs'], pre: '）</td><td>', full: tag('full'), post: '</td></tr>\n      <tr><td><b>借址登記</b>', to: st => tag(st.Xs) },
  { f: ['xinyi.html'], k: ['Xa'], pre: '（平均每月約 1,800）＋押金 <b>1,800</b></td><td>', full: tag('full'), post: '</td>', to: st => tag(st.Xa) },
  { f: ['xinyi.html'], k: ['Xa'], pre: '年繳 49,500 含設址', full: '（信義館設址需候補）', post: '，', to: st => st.Xa === 'open' ? '' : '（信義館設址有名額・候補優先）' },
  { f: ['xinyi.html'], k: ['Xo'], pre: '平日 10:00–17:00 歡迎預約參觀。獨立辦公室', full: '開放候補登記，最快 2027 年 2 月可能有 1 間釋出（視現有租約而定），先登記候補比較不會錯過。', post: '</p>', feb: '，最快 2027 年 2 月可能有 1 間釋出（視現有租約而定）', to: lineOf('Xo') },

  /* 候補登記頁 */
  { f: ['waitlist.html'], k: O, pre: '<li>', full: '獨立辦公室：兩館開放候補。信義館最快 2027 年 2 月可能有 1 間辦公室釋出，視現有租約而定，尚未確定。', post: ' <a class="wl-go"', feb: '信義館最快 2027 年 2 月可能有 1 間辦公室釋出，視現有租約而定，尚未確定。', to: st => wrap(S(st, 'o').concat(febFor(st) ? ['信義館最快 2027 年 2 月可能有 1 間辦公室釋出，視現有租約而定，尚未確定。'] : [])) },
  { f: ['waitlist.html'], k: T, pre: '<li>', full: '共享座位：兩館開放候補。', post: ' <a class="wl-go"', to: st => wrap(S(st, 's')) },
  { f: ['waitlist.html'], k: A, pre: '<li>', full: '借址登記：兩館目前額滿，可登記候補。', post: ' <a class="wl-go"', to: st => wrap(S(st, 'a')) },
  /* 那一項有哪一館可以直接租了，按鈕改成詢問（帶的字不可以是「我想登記候補」，不然會被記成候補）。
     2026-12-29：只有一館可以直接租＝兩顆都放、字裡寫明館別，要候補另一館的人才有得按 */
  ...['o', 's', 'a'].map(i => { const url = (w, v = '兩館都可以') => '%40mstars/?' + encodeURIComponent(`${w}：${ITEM[i]}，${v}`) + '" target="_blank" rel="noopener">', two = (a, b) => url('我想詢問', VENUE[a]) + 'LINE 立即詢問</a> <a class="wl-go" href="https://line.me/R/oaMessage/' + url('我想登記候補', VENUE[b]) + '登記候補'; return { f: ['waitlist.html'], k: ['W' + i, 'X' + i], pre: '<a class="wl-go" href="https://line.me/R/oaMessage/', full: url('我想登記候補') + '登記候補', post: '</a>', to: st => allOpen(st, i) ? url('我想詢問') + 'LINE 立即詢問' : st['W' + i] === 'open' ? two('W', 'X') : st['X' + i] === 'open' ? two('X', 'W') : url('我想登記候補') + '登記候補' }; }),
  ...[['"text": "', '"', strip], ['<div class="ans">', '</div>', x => x]].map(([pre, post, out]) => ({ f: ['waitlist.html'], k: A, pre, full: '會議室兩館都可以直接線上預約，按小時計費；借址登記可以先用 LINE 登記候補。', post, to: st => out('會議室兩館都可以直接線上預約，按小時計費。' + wrap(S(st, 'a'))) })),

  /* 行業檢核、價格比較 */
  { f: ['registration-check.html'], k: A, pre: '信件與包裹代收及到件通知。', full: '兩館目前皆額滿、可登記候補。', post: '"}}', to: st => S(st, 'a').join('') },
  ...[['Wa', '19,500'], ['Xa', '23,400']].map(([k, p]) => ({ f: ['taipei-registered-address-prices.html'], n: 2, k: [k], pre: '元，首期 ' + p + ' 元；', full: '開放候補登記，歡迎洽詢', post: '', to: st => LINE[st[k]] })),
  { f: ['taipei-registered-address-prices.html'], k: A, pre: '元，首期 23,400 元', full: '；兩館目前額滿，可登記候補。', post: '</p>', to: st => '。' + wrap(S(st, 'a')) },
  { f: ['taipei-registered-address-prices.html'], k: A, pre: '<h2>想了解辰星的借址登記方案？</h2><p>', full: '兩館開放候補登記，歡迎洽詢；費用與服務內容請看方案頁。', post: '</p>', to: st => wrap(S(st, 'a')) + '<span>費用與服務內容請看方案頁。</span>' },
  { f: ['taipei-registered-address-prices.html'], k: A, pre: '<a class="btn" href="', full: 'waitlist.html">登記候補', post: '</a>', to: st => anyOpen(st, 'a') ? 'index.html#contact">預約參觀' : 'waitlist.html">登記候補' },

  /* llms.txt（AI 讀的摘要） */
  { f: ['llms.txt'], k: ['Xo', 'Wa', 'Xa', 'Xs'], pre: '- 目前狀態：**獨立辦公室', full: '開放候補（最快 2027 年 2 月可能有 1 間釋出，視現有租約而定，尚未確定）；借址登記：信義館開放候補（年繳 21,600＋押金 1,800＝首期 23,400，平均每月約 1,800）；世貿館開放候補；共享座位（獨立座位）開放候補；', post: '月租4,500', feb: '（最快 2027 年 2 月可能有 1 間釋出，視現有租約而定，尚未確定）',
    to: st => `${SHORT[st.Xo]}${febFor(st) ? '（最快 2027 年 2 月可能有 1 間釋出，視現有租約而定，尚未確定）' : ''}；借址登記：信義館${SHORT[st.Xa]}（年繳 21,600＋押金 1,800＝首期 23,400，平均每月約 1,800）；世貿館${SHORT[st.Wa]}；共享座位（獨立座位）${SHORT[st.Xs]}；` },
  { f: ['llms.txt'], k: ['Wa', 'Wo', 'Ws'], pre: '- 目前狀態：**借址登記', full: '開放候補（平均每月 1,500；年繳 18,000＋押金 1,500＝首期 19,500 含稅）**；獨立辦公室開放候補；共享座位（獨立座位）開放候補', post: '\n', to: st => `${SHORT[st.Wa]}（平均每月 1,500；年繳 18,000＋押金 1,500＝首期 19,500 含稅）**；獨立辦公室${SHORT[st.Wo]}；共享座位（獨立座位）${SHORT[st.Ws]}` },
  { f: ['llms.txt'], k: ['Wa'], pre: '- 借址登記：世貿館', full: '開放候補登記，歡迎洽詢', post: '（平均每月 1,500；', to: st => LINE[st.Wa] },
  { f: ['llms.txt'], k: KEYS, pre: '- ', full: '額滿方案（兩館借址、兩館獨立辦公室、兩館共享座位）可加 LINE @mstars 登記候補，名額釋出時依候補順序優先通知。', post: '\n',
    to: st => '辦公空間與借址名額：' + S(st, 'aos').join('') + (KEYS.every(k => st[k] === 'open') ? '' : '開放候補的可加 LINE @mstars 登記，名額釋出時依候補順序優先通知。') },
  { f: ['llms.txt'], k: A, pre: '（平均每月約 1,800），', full: '兩館開放候補', post: '（見「目前狀態」）', to: st => mix(st, 'a') },
  { f: ['llms.txt'], k: T, pre: '**目前名額：共享座位', full: '兩館開放候補登記', post: '**', to: st => mix(st, 's') },
  { f: ['llms.txt'], k: ['Wa'].concat(T), pre: 'the address part uses the WTC Branch registration quota', full: '', post: ')', to: st => wtcAddr(st, { full: '; registration addresses there are currently open for waiting-list sign-up only', offer: '; registration addresses there are currently offered to the waiting list first' }) },
  { f: ['llms.txt'], k: O, pre: '世貿館 18,000 元起（**', full: '兩館開放候補、歡迎洽詢', post: '**', to: st => mix(st, 'o') },
  { f: ['llms.txt'], k: A, pre: 'Availability: ', full: 'registration addresses at both branches are open for waiting-list sign-up', post: ' (Xinyi Branch NT$21,600/yr', to: st => ES(st, 'a').replace(/\.$/, '') },
  { f: ['llms.txt'], k: O, pre: 'includes a registered company address. ', full: 'Waiting list open, enquiries welcome. One office at the Xinyi Branch may become available in February 2027 at the earliest (not yet confirmed).', post: '\n', feb: ' One office at the Xinyi Branch may become available in February 2027 at the earliest (not yet confirmed).', to: st => ES(st, 'o') + (febFor(st) ? ' One office at the Xinyi Branch may become available in February 2027 at the earliest (not yet confirmed).' : '') },

  /* 英文頁 */
  { f: ['en/index.html'], n: 2, k: A, pre: '(≈NT$1,500/month, tax incl.; ', full: 'waiting list open, enquiries welcome', post: '), LINE mail alerts.', to: st => emix(st, 'a') },
  ...[['refunded as agreed when you move out. ', '"}}'], ['The deposit is charged only once. ', '</p>']].map(([pre, post]) => ({ f: ['en/index.html'], k: A, pre, full: 'Registration addresses at both branches are currently full, with a waiting list open.', post, to: st => ES(st, 'a') })),
  { f: ['en/index.html'], k: A, pre: 'notified through LINE. ', full: 'Registration addresses: waiting list open at both branches, enquiries welcome.', post: ' ', to: st => ES(st, 'a') },
  ...[['en/index.html', ' ', ' English assistance is available.'], ['en/index.html', 'at the branch where your desk is. ', ' Private offices'], ['en/index.html', 'or NT$1,800. ', '</td>'],
    ['en/virtual-office.html', '(at the branch where your desk is). ', ' Private offices', 2], ['en/virtual-office.html', 'or NT$1,800. ', '</td>'], ['llms.txt', 'Availability: ', '\n'],
  ].map(([f, pre, post, n]) => { const addr = /desk is|1,800/.test(pre); return { f: [f], n, k: addr ? T.concat(A) : T, pre, full: 'Dedicated desks: waiting list open at both branches, enquiries welcome.', post, to: st => ES(st, 's') + (addr ? EWAIT(st) : '') }; }),
  { f: ['en/index.html'], k: A, pre: 'From NT$18,000 / year · ', full: 'waiting list open', post: '</span>', to: st => emix(st, 'a') },
  { f: ['en/index.html'], k: O, pre: ' ', full: 'Private offices: waiting list open.', post: '</p>', to: st => ES(st, 'o') },
  { f: ['en/index.html', 'en/virtual-office.html'], k: A, pre: '<em>', full: 'Waiting list open at both branches — ask us on LINE @mstars.', post: '</em>', to: st => ES(st, 'a') },
  { f: ['en/virtual-office.html'], n: 2, k: ['Wa'], pre: 'at the WTC Branch (', full: 'waiting list open, enquiries welcome', post: '). Mail', to: st => ESHORT[st.Wa] },
  { f: ['en/virtual-office.html'], k: A, pre: 'about NT$1,800 per month; ', full: 'waiting list open at both branches', post: ').","priceSpecification"', to: st => emix(st, 'a') },
  { f: ['en/virtual-office.html'], k: ['Wa'], pre: '"valueAddedTaxIncluded":true},"availability":"https://schema.org/', full: 'SoldOut', post: '"', to: st => AV[st.Wa] },   // 那一筆報價是世貿館的 18,000
  ...[['All prices include tax. ', '"}}'], ['(NT$23,400 first payment). ', ' All prices']].map(([pre, post]) => ({ f: ['en/virtual-office.html'], k: A, pre, full: 'Both branches are currently full, with a waiting list open.', post, to: st => ES(st, 'a') })),
  ...[['1 to 8', '.'], ['1–8', ' — ask us.']].map(([who, end]) => ({ f: ['en/virtual-office.html'], k: O, pre: `Private offices for ${who} people start at NT$11,000 per month at the Xinyi Branch and NT$18,000 per month at the WTC Branch, plus a two-month deposit`, full: ' with a waiting list open' + end, post: ' Meeting rooms', to: st => '. ' + ES(st, 'o') })),
  { f: ['en/virtual-office.html'], k: A, pre: '<a class="book" href="', full: 'https://line.me/R/ti/p/@mstars">Join the Waiting List', post: '</a>', to: st => anyOpen(st, 'a') ? 'index.html#contact">Book a Tour' : 'https://line.me/R/ti/p/@mstars">Join the Waiting List' },
  { f: ['en/virtual-office.html'], k: A, pre: '<p>Availability: ', full: 'registration addresses at both branches are open for waiting-list sign-up. We notify the waiting list first when a place becomes available.', post: '</p>', to: st => ES(st, 'a') },
  { f: ['en/virtual-office.html'], k: T.concat(O), pre: 'NT$18,000 per month at the WTC Branch. ', full: 'Both are open for waiting-list sign-up at both branches.', post: ' <a href="../private-office.html">', to: st => ES(st, 'so') },
  { f: ['en/virtual-office.html'], k: O, pre: 'from NT$20,000</small><br><small>', full: 'Waiting list open · ask us', post: '</small>', to: st => emix(st, 'o').replace(/^./, c => c.toUpperCase()) },
  { f: ['en/virtual-office.html'], k: O, pre: 'unlimited meeting room use. <em>', full: 'Waiting list open; one office at the Xinyi Branch may become available in February 2027 at the earliest (not yet confirmed).', post: '</em>', feb: '; one office at the Xinyi Branch may become available in February 2027 at the earliest (not yet confirmed)', to: st => ES(st, 'o') + (febFor(st) ? ' One office at the Xinyi Branch may become available in February 2027 at the earliest (not yet confirmed).' : '') },
  { f: ['en/virtual-office.html'], k: A, pre: 'Can I visit before signing?</summary><div class="ans">', full: 'The registered-address service is currently full at both branches, so we are not arranging visits for it at the moment. Join the waiting list on LINE @mstars or call 0903-368-856, and we will arrange a visit when a place opens up.', post: '</div>',
    to: st => { const go = 'Message us on LINE @mstars or call 0903-368-856 to choose a time.', one = (a, b, s) => `Yes, at the ${a} Branch. Viewings there are available on weekdays, 10:00–17:00, by appointment. ${s === 'full' ? `The ${b} Branch is currently full, so please join its waiting list first and we will arrange a visit when a place opens up.` : `At the ${b} Branch places have opened up and the waiting list goes first, so we will arrange a visit there when it is your turn.`} ${go}`;
      return allOpen(st, 'a') ? 'Yes. Viewings are available on weekdays, 10:00–17:00, by appointment. ' + go : st.Wa === 'open' ? one('WTC', 'Xinyi', st.Xa) : st.Xa === 'open' ? one('Xinyi', 'WTC', st.Wa) : 'Places for the registered-address service have opened up and the waiting list goes first. Sign up on LINE @mstars or call 0903-368-856, and we will arrange a visit when it is your turn.'; } },
];

/* ── 套用與檢查 ── */
const textOf = (r, st) => !isFull(r.k, st) ? r.to(st) : r.feb && !febOn() ? r.full.replace(r.feb, () => '') : r.full;
function combos(keys) { return keys.reduce((list, k) => [].concat(...list.map(m => LEVELS.map(v => Object.assign({}, m, { [k]: v })))), [{}]); }
/* 同一條規則會寫出的每一種文字，長的先比 */
function variants(r) {
  if (r._v) return r._v;
  const now = clock(), all = [FEB_UNTIL, '9999-12-31'].flatMap(d => { clock(d); return combos(r.k).map(st => textOf(r, Object.assign({}, FULL, st))); });
  clock(now); return (r._v = [...new Set(all)].sort((a, b) => b.length - a.length));             // 月份到期前、到期後的寫法都要認得，才換得過去
}
const preOf = (r, f) => r.pre + (r.mid && r.mid[f] || '');
/* 這條規則在這個檔現在寫在哪裡 [{at,len}] */
function places(r, f, src) {
  const pre = preOf(r, f), out = [];
  for (let i = src.indexOf(pre); i >= 0; i = src.indexOf(pre, i + 1)) {
    const at = i + pre.length, v = variants(r).find(x => src.startsWith(x + r.post, at));
    if (v !== undefined) out.push({ at, len: v.length });
  }
  return out;
}
const PAGES = [...new Set(RULES.flatMap(r => r.f))];
/* files＝{檔名:內容（換行一律 \n）}；回傳新的內容、改了幾處、對不上的規則（有人改過那段字＝不硬改，列出來） */
function applyPages(files, st) {
  const out = Object.assign({}, files), bad = []; let changes = 0;
  for (const r of RULES) for (const f of r.f) {
    const ps = places(r, f, out[f]), n = r.n || 1;
    if (ps.length !== n) { bad.push(`${f}：「${(preOf(r, f) + r.full).replace(/\s+/g, ' ').slice(-60)}」找到 ${ps.length} 處，應該 ${n} 處`); continue; }
    const t = textOf(r, st);
    for (const p of ps.reverse()) { const old = out[f].slice(p.at, p.at + p.len); if (old !== t) { out[f] = out[f].slice(0, p.at) + t + out[f].slice(p.at + p.len); changes++; } }
  }
  return { files: out, changes, bad };
}

/* 文章頁尾的固定文字 */
const officeLine = st => isFull(O, st) ? '兩館開放候補，有空位時依登記順序通知。' : wrap(S(st, 'o'));
const waitLink = (st, i) => anyOpen(st, i) ? ['index.html#contact', '預約參觀'] : ['waitlist.html', '登記候補'];

module.exports = { KEYS, LEVELS, FULL, FILE, FEB_UNTIL, clock, fromVenues, toVenues, readState, stateText, RULES, PAGES, variants, textOf, combos, applyPages, postFor: P.postFor, leftovers: P.leftovers, officeLine, waitLink };
