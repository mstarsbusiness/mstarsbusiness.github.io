/* =============================================================
 * 官網名額同步（2026-11-19 老闆同意「官網名額單一來源＋自動同步 CRM」；2026-12-28 擴大成兩館 × 借址／辦公室／座位）
 *
 * 為什麼要有這支：名額的句子散在 20 幾個檔、一百多處（頁面文字、meta 說明、結構化資料、FAQ、導覽鈕、llms.txt、英文頁），
 * 另外有 80 幾篇文章也寫到。以前名額一變就要人工逐頁改，漏一處＝官網對外說有名額、AI 客服卻說額滿。
 *
 * 單一來源＝CRM（後台站 /.netlify/functions/site-status 的 quota，與 AI 客服、候補通知同一套）。
 * 每一項三種：full＝額滿收候補／offer＝有名額釋出、候補優先／open＝尚有名額。
 * GitHub Actions（.github/workflows/sync-availability.yml）每天固定三次，名額一變後台也會馬上叫一次。
 *
 * 分工
 *   工具_名額句子.js        每一句在哪一頁、三種狀態各寫什麼（要改字改那裡）
 *   這一支                  問 CRM → 換頁面與 llms.txt → 把狀態寫進 data/availability.json
 *   build-journal.js        照 data/availability.json 產生文章頁（文章原稿 posts.json 不動）
 *
 * 用法（在官網資料夾開 cmd／PowerShell）：
 *   node 工具_名額同步.js              只檢查：CRM 狀態 vs 官網目前寫法，不改檔
 *   node 工具_名額同步.js --apply      依 CRM 狀態改檔（之後要再跑 node build-journal.js 文章才會換）
 *   node 工具_名額同步.js --state=full,世貿館.seat=offer --apply   不問 CRM，手動指定（第一個字 full／offer／open＝六項都先設成它；沒寫的照現在）
 *   node 工具_名額同步.js --selftest   在記憶體裡來回切，確認每一處都對得上、切回全部額滿一字不差
 *
 * 安全設計
 *   ① CRM 讀不到、格式不對＝什麼都不改，而且這支以失敗結束（GitHub 會寄信）。
 *   ② 某一句對不上（有人改過那段字）＝那一句不硬改、其他照改，列出來並以失敗結束。
 *   ③ 後台還沒更新、回應沒有 quota 時＝照舊只換世貿館借址，其他維持官網現在的樣子。
 * ============================================================= */
'use strict';
const fs = require('fs');
const path = require('path');
const N = require('./工具_名額句子.js');
const ROOT = __dirname;
const API = process.env.SITE_STATUS_URL || 'https://morning-stars-right.netlify.app/.netlify/functions/site-status';
const NAME = { a: '借址', o: '辦公室', s: '座位' }, WORD = { full: '額滿', offer: '候補優先', open: '尚有名額' };
const VENUE = { W: '世貿館', X: '信義館' };

const say = st => N.KEYS.map(k => VENUE[k[0]] + NAME[k[1]] + ' ' + WORD[st[k]]).join('、');
const brief = st => N.KEYS.filter(k => st[k] !== 'full').map(k => VENUE[k[0]] + NAME[k[1]] + ' ' + WORD[st[k]]).join('、') || '全部額滿';
const twDate = () => new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 10);
const DATE = /- 資訊更新：\d{4}-\d{2}-\d{2}/;

/* 讀寫都保留原本的換行 */
const crlf = {};
function readPages() { const m = {}; for (const f of N.PAGES) { const s = fs.readFileSync(path.join(ROOT, f), 'utf8'); crlf[f] = s.includes('\r\n'); m[f] = s.replace(/\r\n/g, '\n'); } return m; }
const write = (f, s) => fs.writeFileSync(path.join(ROOT, f), crlf[f] ? s.replace(/\n/g, '\r\n') : s);

async function once() {
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 15000);
  try {
    const r = await fetch(API, { signal: ctl.signal, headers: { 'User-Agent': 'mstars-site-sync' } });
    const j = await r.json().catch(() => null);
    if (!r.ok || !j || j.ok !== true) return { err: 'HTTP ' + r.status + ' ' + String(JSON.stringify(j)).slice(0, 120) };
    return { data: j };
  } catch (e) { return { err: String(e && e.message || e) }; } finally { clearTimeout(t); }
}
/* 回傳 { st } 或 { err }；偶爾連不上＝隔幾秒再試，三次都不行才算失敗 */
async function fetchCRM(cur, wait) {
  let r;
  for (let i = 0; i < 3; i++) { if (i) await new Promise(ok => setTimeout(ok, wait)); r = await once(); if (!r.err) break; }
  if (r.err) return r;
  const j = r.data;
  if (j.quota !== undefined) { const st = N.fromVenues(j.quota); return st ? { st, updated: j.updated } : { err: 'quota 格式不對：' + String(JSON.stringify(j.quota)).slice(0, 160) }; }
  const wa = j.venues && j.venues['世貿館'] && j.venues['世貿館'].addr;                 // 後台還是舊版
  if (!/^(open|full)$/.test(wa)) return { err: '回應裡沒有名額：' + JSON.stringify(j).slice(0, 160) };
  return { st: Object.assign({}, cur, { Wa: wa }), updated: j.updated, old: true };
}

function parseState(arg, cur) {
  const st = Object.assign({}, cur);
  for (const part of arg.split(',').map(x => x.trim()).filter(Boolean)) {
    if (N.LEVELS.includes(part)) { N.KEYS.forEach(k => { st[k] = part; }); continue; }
    const m = part.match(/^(世貿館|信義館)\.(addr|office|seat)=(full|offer|open)$/);
    if (!m) throw new Error('看不懂的狀態：' + part);
    st[(m[1] === '世貿館' ? 'W' : 'X') + { addr: 'a', office: 'o', seat: 's' }[m[2]]] = m[3];
  }
  return st;
}

const ghOut = (k, v) => { if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, k + '=' + v + '\n'); };
let failed = false;
function problem(msg) { failed = true; console.log((process.env.GITHUB_ACTIONS ? '::error::' : '❌ ') + msg); }

function selftest() {
  const full = N.applyPages(readPages(), N.FULL); let n = 0;
  full.bad.forEach(b => problem('對不上：' + b));
  let cur = full.files;
  for (const st of N.combos(N.KEYS).filter((x, i) => i % 7 === 0 || N.KEYS.filter(k => x[k] !== 'full').length < 2)) {
    const a = N.applyPages(cur, st), again = N.applyPages(a.files, st), back = N.applyPages(a.files, N.FULL); n++;
    if (a.bad.length || again.changes || N.PAGES.some(f => back.files[f] !== full.files[f])) problem('切到「' + brief(st) + '」對不上或還原不了 ' + a.bad.slice(0, 3).join('｜'));
    cur = a.files;                                                                       // 下一個從這個狀態直接切過去，不先回到全滿
  }
  console.log((failed ? '❌' : '✅') + ' selftest：切換 ' + n + ' 種狀態，規則 ' + N.RULES.length + ' 條、' + N.PAGES.length + ' 個檔');
}

async function main() {
  const args = process.argv.slice(2), APPLY = args.includes('--apply');
  if (args.includes('--selftest')) return selftest();
  const forced = args.find(a => a.startsWith('--state='));
  const cur = N.readState(ROOT);
  let st;
  if (forced) st = parseState(forced.slice(8), cur);
  else {
    const r = await fetchCRM(cur, Number(process.env.SITE_STATUS_RETRY_MS) || 5000);
    if (r.err) { problem('讀不到 CRM 名額（' + r.err + '）——官網維持原樣，什麼都沒改'); ghOut('changed', 'false'); return; }
    st = r.st; console.log('CRM（' + (r.updated || '') + '）：' + say(st) + (r.old ? '（後台是舊版，只換世貿館借址）' : ''));
  }
  const files = readPages(), r = N.applyPages(files, st), changed = N.PAGES.filter(f => r.files[f] !== files[f]);
  if (changed.includes('llms.txt')) r.files['llms.txt'] = r.files['llms.txt'].replace(DATE, '- 資訊更新：' + twDate());
  r.bad.forEach(b => problem('文字對不上、這一句沒有換（請更新 工具_名額句子.js）：' + b));
  const stateFile = path.join(ROOT, N.FILE), stateNew = N.stateText(st);
  if (!fs.existsSync(stateFile) || fs.readFileSync(stateFile, 'utf8').replace(/\r\n/g, '\n') !== stateNew) changed.push(N.FILE);
  /* 文章：規則不認得的名額句，換狀態時不會跟著換＝列出來。名額剛變、又有名額的那一次算失敗（寄信請人去改），之後只提醒——
     2026-12-29：以前一句沒改就每天三次都失敗，別的地方真的壞了反而看不出來 */
  const posts = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'posts.json'), 'utf8')).posts, left = N.leftovers(posts), hasRoom = brief(st) !== '全部額滿' && changed.includes(N.FILE);
  for (const x of left) { const t = '文章 ' + x.id + ' 有一句名額不會自動換：' + x.text.slice(0, 120); if (hasRoom) problem(t); else console.log((process.env.GITHUB_ACTIONS ? '::warning::' : '⚠️ ') + t); }

  console.log(changed.length ? (APPLY ? '已改檔' : '（只檢查）要改') + '：換 ' + r.changes + ' 處，' + changed.join('、') : '官網已經是這個狀態，不用改');
  if (APPLY) for (const f of changed) if (f === N.FILE) fs.writeFileSync(stateFile, stateNew); else write(f, r.files[f]);
  ghOut('changed', APPLY && changed.length ? 'true' : 'false');
  ghOut('target', brief(st));
}
main().catch(e => { problem('名額同步失敗：' + (e && e.message || e)); ghOut('changed', 'false'); }).finally(() => { process.exitCode = failed ? 1 : 0; });
