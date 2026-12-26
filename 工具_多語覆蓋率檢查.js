/* =============================================================
 * 官網多語覆蓋率檢查（2026-08-07）
 *
 * 為什麼要有這支：官網的英/日版是「前端翻譯」——把中文字句對照 i18n.js 的字典換掉。
 * 只要有人新增中文內容而沒同步加進字典，該句就會維持中文 → 英/日版變成中英夾雜。
 * 這種劣化是「無聲」的（畫面不會報錯），所以需要主動檢查。
 *
 * 用法（在本資料夾開 cmd 或 PowerShell）：
 *     node 工具_多語覆蓋率檢查.js
 *
 * 輸出：每頁的覆蓋率，以及尚未收錄的中文句子清單（複製給 Claude 補字典即可）。
 * 專有名詞（人名、客戶公司名、Google 評論內容）本來就不該翻譯，已列入忽略清單。
 * ============================================================= */
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
function coursePages() { try { return JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'courses.json'), 'utf8')).courses.map(c => 'courses/' + c.slug + '.html'); } catch (e) { return []; } }
const PAGES = [
  'index.html', 'virtual-office.html', 'private-office.html', 'meeting-room.html',
  'office-guide.html', 'registration-check.html', 'crm.html',
  'terms.html', 'privacy-policy.html', 'privacy.html', '404.html',
  'journal.html', 'dark.html', 'light.html',
  '辰星場館相簿-信義館.html', '辰星場館相簿-世貿館.html',
  // 2026-11-03 補：這五頁原本沒列入，日文覆蓋率只有三成都沒被發現
  'wtc.html', 'xinyi.html', 'meeting-room-price.html', 'mail-handling.html', 'company-setup.html',
  'waitlist.html',   // 2026-11-23 候補登記頁
  'taipei-registered-address-prices.html', 'author.html',   // 2026-12-06 價格比較固定頁、作者介紹
  'courses.html',   // 2026-12-25 客戶課程
  ...coursePages(),   // 2026-12-26 寫好完整介紹的課，一門課一頁（後台剛開、還沒翻譯的不列＝跟貼文一樣先中文）
];

/* 不需要翻譯的：專有名詞與使用者原文 */
const IGNORE_PATTERNS = [
  /* 2026-12-26 起短字也要檢查（原本 4 個字以內一律跳過，課程頁的短標籤漏翻不會被發現），只放過真的不翻的： */
  /^(中文|日本語)$/,                          // 語言選單
  /^(許項涵|張靜文|陳小佩|蔡小鶴|林祈亨|函恩|李昕哲|陳炳勳|斯皮爾|張品泱|[許張小陳蔡林函李斯])$/,   // 首頁評論者的名字與頭像單字（新增評論要加在這裡）
  /^(全部|空間介紹|創業知識|最新消息|場館動態|公告|商圈情報|講座活動|精選文章|所有貼文)$/,   // journal 的分類（貼文本身是中文）
  /有限公司|股份有限公司|事務所|工程行|企業社/, // 客戶公司名
  /^(信義館|世貿館)[・·]/,                    // 「世貿館・1週前」評論標記
  /👍|🏼|😊|📍/,                              // 含表情符號的評論多為使用者原文
  /^©/,                                      // 版權宣告
  /^(辦公室環境|服務人員|交通方便)/,          // Google 評論原文（使用者所寫，維持原文）
  /^(服務非常貼心|整體服務佳|人員親切|台北市商務中心很多|非常舒適及方便)/, // 2026-09-04 新增評論原文
  /^(辰星商務中心整體服務|服務人員細心|最近因為工作室設立|超級超級讚|剛去辰星商務中心|環境乾淨舒適|老闆親切用心|服務一流)/, // 2026-10-11 新增評論原文
  /^(小艾倫愛吃Arron Hsiao|Hung小虎)$/,       // 2026-10-30 評論者名稱（人名不翻）
  /document\.referrer|window\.close/,        // 相簿頁的 inline JS 片段（非可見文字）
];

function shouldIgnore(text) {
  return IGNORE_PATTERNS.some((re) => re.test(text));
}

/* 從 i18n.js 取出字典收錄的中文 key */
function loadDictKeys() {
  const src = fs.readFileSync(path.join(ROOT, 'i18n.js'), 'utf8');
  const keys = new Set();
  const patterns = [/"([^"]*[一-鿿][^"]*)"\s*:\s*\[/g, /'([^']*[一-鿿][^']*)'\s*:\s*\[/g];
  for (const re of patterns) {
    let m;
    while ((m = re.exec(src)) !== null) keys.add(m[1]);
  }
  return keys;
}

/* 取出頁面上「使用者看得到」的中文字句 */
function visibleChinese(file) {
  const html = fs.readFileSync(path.join(ROOT, file), 'utf8');
  let body = html.slice(html.indexOf('<body'));
  body = body.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '');
  // journal 的貼文卡片（標題/摘要/日期）是「內容」——由 build-journal 自動產生、每發文就變，
  // 不透過字典翻譯（中文部落格維持中文為合理設計），故剝除不檢查。
  if (file === 'journal.html') {
    body = body.replace(/<a class="post-card[\s\S]*?<\/a>/g, '');
  }
  // ⚠️ 必須與 i18n.js 引擎的判讀方式一致：
  //    引擎走訪的是「文字節點」＝兩個標籤之間的整段文字，只做首尾 trim，
  //    段落中間的換行與空白會保留在 key 裡。
  //    （早期版本用 \n 切段，導致跨行的句子被切成兩半、字典 key 對不上而「補了也沒生效」。）
  const nodes = [];
  const re = />([^<]+)</g;
  let m;
  while ((m = re.exec(body)) !== null) {
    const raw = m[1];
    const key = raw.trim();
    if (key && /[一-鿿]/.test(key)) nodes.push(key);
  }
  // 屬性值（placeholder / aria-label / title / alt）引擎也會翻譯
  const attrRe = /(?:placeholder|aria-label|title|alt)="([^"]*[一-鿿][^"]*)"/g;
  while ((m = attrRe.exec(body)) !== null) nodes.push(m[1].trim());
  return nodes;
}

const dict = loadDictKeys();
console.log('字典收錄：' + dict.size + ' 句\n');

let totalMissing = 0;
const allMissing = new Map();

for (const page of PAGES) {
  if (!fs.existsSync(path.join(ROOT, page))) continue;
  const lines = visibleChinese(page);
  const missing = lines.filter((l) => !dict.has(l) && !shouldIgnore(l));
  const pct = lines.length ? Math.round(((lines.length - missing.length) / lines.length) * 100) : 100;
  const mark = missing.length === 0 ? '✅' : (pct >= 95 ? '🟡' : '🔴');
  console.log(`${mark} ${page.padEnd(26)} 覆蓋率 ${String(pct).padStart(3)}%　未收錄 ${missing.length} 句`);
  missing.forEach((m) => {
    if (!allMissing.has(m)) allMissing.set(m, []);
    allMissing.get(m).push(page);
  });
  totalMissing += missing.length;
}

console.log('\n========================================');
if (allMissing.size === 0) {
  console.log('✅ 全部頁面的中文字句都已收錄，英／日版不會出現中文。');
} else {
  console.log(`🔴 共 ${allMissing.size} 句尚未收錄（英／日版會顯示中文）：\n`);
  let i = 1;
  for (const [text, pages] of allMissing) {
    console.log(`${String(i++).padStart(3)}. ${text}`);
    console.log(`     ↳ ${pages.join(', ')}`);
  }
  console.log('\n把上面清單交給 Claude，會補進 i18n.js 的字典。');
}
console.log('========================================');

/* ---- 字典載入檢查（2026-11-03）：實際執行 i18n.js，確認每一句在「開頁當下」就生效 ----
 * 上面的覆蓋率只看字典「有沒有這句」。但 9/2～10/28 新增的 111 句被誤放進 watch() 函式裡，
 * 開頁翻譯時還沒載入 → 回訪的英／日訪客看到中文，覆蓋率卻顯示 100%。這段用假 DOM 真的跑一次引擎。 */
(function runtimeCheck() {
  const vm = require('vm');
  const src = fs.readFileSync(path.join(ROOT, 'i18n.js'), 'utf8');
  const keys = [...dict];
  function run(lang) {
    const nodes = keys.map((k) => ({ nodeValue: k, parentNode: { closest: () => null } }));
    let i = 0;
    const el = () => ({ appendChild() {}, setAttribute() {}, classList: { add() {}, remove() {}, toggle() {} } });
    const ctx = {
      document: { readyState: 'complete', body: {}, documentElement: el(), head: el(), createElement: el,
        createTreeWalker: () => ({ nextNode: () => nodes[i++] || null }),
        querySelectorAll: () => [], getElementById: () => null, addEventListener() {} },
      NodeFilter: { SHOW_TEXT: 4 }, localStorage: { getItem: () => lang, setItem() {} },
      location: { pathname: '/wtc.html', href: '', replace() {} },
      MutationObserver: class { observe() {} }, WeakSet, WeakMap, setTimeout, clearTimeout, console,
    };
    ctx.window = ctx;
    try { vm.runInNewContext(src, ctx); } catch (e) { return { err: e.message }; }
    return { left: new Set(nodes.filter((n) => dict.has(n.nodeValue)).map((n) => n.nodeValue)) };
  }
  const en = run('en'), ja = run('ja');
  console.log('\n【字典載入檢查】實際執行 i18n.js');
  if (en.err || ja.err) { console.log('🔴 i18n.js 執行失敗：' + (en.err || ja.err)); return; }
  const bad = [...en.left].filter((k) => ja.left.has(k));
  if (!bad.length) { console.log('✅ ' + keys.length + ' 句在開頁當下全部生效'); return; }
  console.log('🔴 ' + bad.length + ' 句在字典裡、但開頁時沒有生效（多半是 Object.assign(T,…) 被放進函式裡）：');
  bad.slice(0, 10).forEach((k) => console.log('   - ' + k.slice(0, 60)));
})();

/* ---- 快取檢查：改完 i18n.js 一定要 bump 版本號，否則訪客瀏覽器會一直用舊字典 ---- */
const htmls = fs.readdirSync(ROOT).filter((f) => f.endsWith('.html'));
const vers = new Set();
let noVer = [], noBoot = [];
for (const f of htmls) {
  const src = fs.readFileSync(path.join(ROOT, f), 'utf8');
  /* 2026-11-23 起頁面載 i18n-boot.js（data-full 指向 i18n.js）；兩個版本號都要有、且一致 */
  const m = src.match(/(?:src|data-full)="(?:\.\.\/|\/)?i18n\.js(\?v=(\d+))?"/);
  if (!m) continue;
  if (!m[2]) noVer.push(f); else vers.add(m[2]);
  const b = src.match(/src="(?:\.\.\/|\/)?i18n-boot\.js(\?v=(\d+))?"/);
  if (!b) noBoot.push(f); else if (!b[2]) noVer.push(f + '（i18n-boot.js）'); else vers.add(b[2]);
}
console.log('\n【快取檢查】i18n.js 版本參數');
if (noBoot.length) { console.log('🔴 下列頁面直接載入 i18n.js（中文訪客也會下載整包字典），請改成 i18n-boot.js＋data-full：'); noBoot.forEach((f) => console.log('   - ' + f)); }
if (noVer.length) {
  console.log('🔴 下列頁面引用 i18n.js 沒有 ?v= 版本號，訪客會讀到舊字典：');
  noVer.forEach((f) => console.log('   - ' + f));
} else if (vers.size > 1) {
  console.log('🟡 版本號不一致：' + [...vers].join(' / ') + '（建議全站統一）');
} else {
  console.log('✅ 全站統一為 ?v=' + [...vers][0]);
  console.log('   ⚠️ 每次修改 i18n.js 後，請把所有頁面的 ?v= 換成當天日期（例 ?v=20260808），');
  console.log('      否則回訪的訪客瀏覽器會沿用快取中的舊字典，新翻譯不會生效。');
}
console.log('========================================');
