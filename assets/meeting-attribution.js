/* 會議室預約頁專用：只提取有限的活動代碼與來源網域，不送完整網址。 */
(function () {
  'use strict';
  var key = 'ms_meeting_entry_v1';
  function code(v, max) { return v && v.length <= max && /^[a-z0-9_-]+$/i.test(v) ? v : ''; }
  try {
    var qs = new URLSearchParams(window.location.search);
    var ref = document.referrer ? new URL(document.referrer) : null;
    var entry = window.location.pathname;
    var host = ref && ref.origin !== window.location.origin
      && /(^|\.)(?:google\.com(?:\.tw)?|chatgpt\.com|chat\.openai\.com|claude\.ai|perplexity\.ai|copilot\.microsoft\.com|bing\.com|facebook\.com|instagram\.com|line\.me|lin\.ee|pro360\.com\.tw|maps\.apple\.com|wezoo\.com)$/.test(ref.hostname) ? ref.hostname : '';
    var source = code(qs.get('utm_source'), 30);
    var context = source || host ? { source: source, medium: code(qs.get('utm_medium'), 20), campaign: code(qs.get('utm_campaign'), 40), referrer: host, entry: entry } : null;
    try {
      if (entry === '/en/meeting-room.html') {
        if (context) sessionStorage.setItem(key, JSON.stringify(context));
        else sessionStorage.removeItem(key);
      } else if (!context && ref && ref.origin === window.location.origin && ref.pathname === '/en/meeting-room.html') {
        context = JSON.parse(sessionStorage.getItem(key) || 'null');
      }
    } catch (_) { /* tracking must never stop booking */ }
    // 2026-12-21：不是直接落在預約頁的訪客（先看首頁、文章、價格頁再來訂），改用 ms-track.js 記下的第一次進站來源
    if (!context) {
      try {
        var ft = JSON.parse(sessionStorage.getItem('ms_first_touch_v1') || 'null');
        if (ft && (ft.source || ft.referrer)) context = ft;
      } catch (_) { /* tracking must never stop booking */ }
    }
    window.msMeetingAttribution = context;
  } catch (_) { /* optional tracking */ }
})();
