/* 客戶課程：總覽 courses.html 與每堂課一頁 courses/*.html 共用（2026-12-26）。
   下一堂、報名截止、新開的課由後台「🎓 課程活動」帶出（site-status?only=courses，只有公開欄位）。
   讀不到＝維持頁面上寫好的內容。外來的字一律 textContent，不組 HTML。版面跟 build-courses.js 產生的同一套，改一邊要改另一邊。
   頁面上寫好的課＝data-course（同一門課開過好幾場＝用空白隔開），後台取消「放到官網」就收起來；報名截止了（closed）＝不放報名按鈕。 */
(function(){
  var API='https://morning-stars-right.netlify.app/.netlify/functions/site-status?only=courses&m='+Math.floor(Date.now()/60000);   // m＝一分鐘換一次：後台回應有 5 分鐘快取，新頁剛上線時不可以拿到存檔前的舊清單
  var main=document.getElementById('clp'); if(!main||!window.fetch) return;
  var page=main.classList.contains('cl-page');
  function el(tag,cls,txt){ var e=document.createElement(tag); if(cls) e.className=cls; if(txt!=null) e.textContent=txt; return e; }
  function good(c){ return c&&typeof c==='object'&&/^[a-z0-9][a-z0-9_-]{1,39}$/i.test(c.id||'')&&typeof c.title==='string'&&c.title&&/^\d{4}-\d{2}-\d{2}$/.test(c.date||'')&&/^\d\d:\d\d$/.test(c.start||'')&&/^\d\d:\d\d$/.test(c.end||''); }
  function norm(t){ return String(t||'').replace(/[\s《》「」『』]/g,'').toLowerCase(); }
  function md(c){ return (+c.date.slice(5,7))+'/'+(+c.date.slice(8,10)); }
  function dateBox(c){
    var p=el('p','cl-date'),t=el('time',null,md(c));
    t.setAttribute('datetime',c.date+'T'+c.start+'+08:00'); p.appendChild(t);
    p.appendChild(el('span',null,c.date.slice(0,4)));
    if(/^[一二三四五六日]$/.test(c.wd||'')) p.appendChild(el('span',null,'星期'+c.wd));
    p.appendChild(el('span',null,c.start+'–'+c.end));
    return p;
  }
  function metaOf(c){ var m=el('p','cl-meta'); if(c.venue) m.appendChild(el('span',null,c.venue+'會議室')); if(c.fee) m.appendChild(el('span',null,c.fee)); return m.childNodes.length?m:null; }
  function lineBtn(c){ var b=el('a','btn solid','用官方 LINE 報名'); b.href='https://line.me/R/oaMessage/%40mstars/?'+encodeURIComponent('報名 '+c.title+(c.twin?' '+md(c):'')); b.target='_blank'; b.rel='noopener'; return b; }
  /* 報名那一塊：截止了只說明，沒截止才放按鈕（按下去＝開官方 LINE、報名的字已經打好） */
  function signup(c,box,more){
    if(c.closed){ box.appendChild(el('p','cl-after',more?'這一場報名已截止。':'報名已截止，下次開課會在官方 LINE 公告。')); return; }
    if(c.deadline){ var dl=el('p','cl-after'); dl.appendChild(el('span',null,'報名截止')); dl.appendChild(document.createTextNode(' ')); dl.appendChild(el('span',null,c.deadline)); box.appendChild(dl); }
    box.appendChild(lineBtn(c)); box.appendChild(el('p','cl-after','限辰星現有客戶，還有沒有名額以 LINE 回覆為準。'));
  }
  function who(c,box){ [['主辦',c.host],['講師',c.speakers]].forEach(function(x){ if(!x[1]) return; var p=el('p'); p.appendChild(el('b',null,x[0])); p.appendChild(document.createTextNode(' ')); p.appendChild(el('span',null,x[1])); box.appendChild(p); }); }
  function done(){ if(window.msI18nRefresh) window.msI18nRefresh(); }

  function lineMsg(st,txt){ st.textContent=''; var a=el('a','cl-line',txt); a.href='https://line.me/R/ti/p/@mstars'; a.target='_blank'; a.rel='noopener'; st.appendChild(a); }
  function facts(p,xs){ xs.forEach(function(x){ if(!x) return; p.appendChild(document.createTextNode(' ')); p.appendChild(el('span',null,x)); }); }
  function wk(c){ return /^[一二三四五六日]$/.test(c.wd||'')?'星期'+c.wd:''; }

  function overview(list,siteIds){
    var past=document.getElementById('pastList'),next=document.getElementById('nextList'),stat=document.getElementById('nextStatic'),def=document.getElementById('nextDefault'); if(!past||!next||!def) return;
    var pages={}; try{ pages=JSON.parse(next.getAttribute('data-pages')||'{}'); }catch(e){}
    function slugOf(c){ var s=pages['#'+c.id]||pages[norm(c.title)]; return /^[a-z0-9][a-z0-9_-]{1,60}$/.test(s||'')?s:''; }
    function item(c,isNext){
      var a=el('article','cl-item'),m=el('div','cl-main'),d=el('dl','cl-learn'),s=slugOf(c),h=el('h3'),meta=metaOf(c);
      a.setAttribute('data-course',c.id); a.setAttribute('data-date',c.date);
      a.appendChild(dateBox(c));
      if(s){ var l=el('a',null,c.title); l.href='courses/'+s+'.html'; h.appendChild(l); }else h.textContent=c.title;
      m.appendChild(h);
      if(c.topic) m.appendChild(el('p',null,c.topic));
      if(meta) m.appendChild(meta);
      if(isNext) signup(c,m,c.more);
      if(s){ var g=el('a','cl-go','看這堂課教什麼 →'); g.href='courses/'+s+'.html'; m.appendChild(g); }
      a.appendChild(m);
      if(!s) [['主辦',c.host],['講師',c.speakers],['內容',c.about]].forEach(function(x){ if(x[1]){ d.appendChild(el('dt',null,x[0])); d.appendChild(el('dd','cl-pre',x[1])); } });
      if(d.childNodes.length) a.appendChild(d);
      return a;
    }
    /* 後台只列最近 12 堂辦過的課：太舊沒列到的看 siteIds（全部有放官網的編號）；沒有 siteIds＝第 12 新的日期以前的不收（build-courses.js merge 同一套） */
    var live={}; list.forEach(function(c){ if(c.status==='upcoming') live[c.id]=1; });
    var on={},has={},i,old=list.filter(function(c){ return c.status==='past'; }).map(function(c){ return c.date; }).sort().reverse(),cut=old.length>=12?old[11]:'';
    list.forEach(function(c){ if(c.status==='past') on[c.id]=1; });   // 後台把寫好的那一堂改到未來＝以後台為準，只出現在「下一堂」
    [].slice.call(past.querySelectorAll('[data-course]')).forEach(function(a){
      var ids=a.getAttribute('data-course').split(' '); ids.forEach(function(id){ has[id]=1; });
      if(!ids.some(function(id){ return on[id]||(siteIds&&!live[id]&&siteIds.indexOf(id)>=0); })&&!a.hasAttribute('data-keep')&&!(!siteIds&&cut&&(a.getAttribute('data-date')||'')<=cut)) a.hidden=true;
    });
    list.forEach(function(c){
      var s=slugOf(c); if(c.status!=='past'||has[c.id]||(s&&past.querySelector('a[href="courses/'+s+'.html"]'))) return;   // 同一門課清單上已經有一列
      var rows=[].slice.call(past.children),at=null;
      for(i=0;i<rows.length;i++) if((rows[i].getAttribute('data-date')||'')<c.date){ at=rows[i]; break; }
      past.insertBefore(item(c,false),at);
    });
    var ph=document.querySelector('[data-photo-of]'); if(ph&&siteIds&&siteIds.indexOf(ph.getAttribute('data-photo-of'))<0) ph.hidden=true;   // 那一堂從官網拿下來＝照片一起收
    var sp=document.getElementById('past'),sn=document.getElementById('next');
    if(!past.querySelector('[data-course]:not([hidden])')) sp.hidden=true;
    var up=list.filter(function(c){ return c.status==='upcoming'; });
    if(stat) stat.hidden=true;
    if(up.length) sp.parentNode.insertBefore(sn,sp); else sp.parentNode.insertBefore(sp,sn);   // 有開課＝「下一堂」排前面
    if(up.length){ up.forEach(function(c){ next.appendChild(item(c,true)); }); next.hidden=false; def.hidden=true; }
    else def.hidden=false;
    var st=document.getElementById('clStatus'); if(!st) return;   // 開頭的現況（build-courses.js 同一套）
    if(!up.length){ lineMsg(st,'下一堂日期還沒定，開放報名時會在官方 LINE 公告 →'); return; }
    var c0=up.filter(function(c){ return !c.closed; })[0]||up[0],p0=el('p'),go=el('a','btn solid',c0.closed?'看下一堂的內容':'看下一堂的日期與報名方式'); st.textContent='';
    p0.appendChild(el('b',null,'下一堂')); facts(p0,[md(c0),wk(c0),c0.title]); go.href='#next'; st.appendChild(p0); st.appendChild(go);
  }

  function detail(list){
    var box=document.getElementById('clNext'),st=document.getElementById('clStatus'),def=document.getElementById('clNextDefault'); if(!box) return;
    var ts=(main.getAttribute('data-titles')||'').split('|').map(norm),own=(main.getAttribute('data-course')||'').split(' '),seen={};
    var up=list.filter(function(c){ seen[c.id]=c; return c.status==='upcoming'&&(ts.indexOf(norm(c.title))>=0||own.indexOf(c.id)>=0); });
    /* 頁面一天更新兩次，這裡補上中間的變動：剛上完＝改成「辦過的場次」；後台拿掉了＝收起來；還沒上的＝改用有報名按鈕的那一塊 */
    [].slice.call(main.querySelectorAll('[data-session]')).forEach(function(s){
      var c=seen[s.getAttribute('data-session')],b=s.querySelector('b'),next=b&&b.textContent!=='辦過的場次'&&!s.hasAttribute('data-done');
      if(c&&c.status==='past'){ if(next) b.textContent='辦過的場次'; } else if(c?up.indexOf(c)>=0||next:next) s.hidden=true;
    });
    if(def){ def.hidden=up.length>0; if(!up.length) def.querySelector('p').textContent='下一場的日期還沒定。開放報名時會在官方 LINE 公告，限辰星現有客戶。'; }
    var open=up.filter(function(c){ return !c.closed; });
    up.forEach(function(c){
      var d=el('div','cl-session'),p=el('p'); p.appendChild(el('b',null,'下一場')); d.appendChild(p); d.appendChild(dateBox(c)); who(c,d);
      var m=metaOf(c); if(m) d.appendChild(m);
      signup(c,d,open.length>0); box.appendChild(d);
    });
    if(!st) return;   // 開頭那一塊：最近一場還能報名的＋按鈕，不用往下滑
    if(!up.length){ lineMsg(st,'下一場日期還沒定，開放報名時會在官方 LINE 公告 →'); return; }
    var c=open[0]||up[0],line=el('p'); st.textContent=''; line.appendChild(el('b',null,'下一場'));
    facts(line,[md(c),wk(c),c.start+'–'+c.end,c.venue?c.venue+'會議室':'','限辰星現有客戶']); st.appendChild(line);
    if(c.closed) st.appendChild(el('p',null,'報名已截止，下次開課會在官方 LINE 公告。'));
    else { st.appendChild(lineBtn(c)); if(c.deadline){ var dl=el('p'); dl.appendChild(el('span',null,'報名截止')); dl.appendChild(document.createTextNode(' ')); dl.appendChild(el('span',null,c.deadline)); st.appendChild(dl); } }
  }

  var ctl=window.AbortController?new AbortController():null; if(ctl) setTimeout(function(){ ctl.abort(); },8000);
  fetch(API,ctl?{signal:ctl.signal}:{}).then(function(r){ return r.ok?r.json():null; }).then(function(j){
    if(!j||!Array.isArray(j.courses)) return;
    var list=j.courses.filter(good).sort(function(a,b){ return (a.date+a.start)<(b.date+b.start)?-1:1; }),up=list.filter(function(c){ return c.status==='upcoming'; });
    up.forEach(function(c){ c.more=up.some(function(o){ return o!==c&&!o.closed&&norm(o.title)===norm(c.title); }); c.twin=up.some(function(o){ return o!==c&&o.title===c.title; }); });   // 同一堂課開兩場：帶上日期，系統才知道報哪一場
    (page?detail:overview)(list,Array.isArray(j.siteIds)?j.siteIds:null); done();
  }).catch(function(){});
})();
