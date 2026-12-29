/* 辰星商務中心 — 共用多語系引擎 (中 / EN / 日)
   所有頁面共用這一支：以後改翻譯只改這個檔。
   用法（2026-11-23 起）：頁面不直接載入本檔，改載小檔 i18n-boot.js（data-full 指向本檔）——中文訪客不下載這份字典，
   選了英／日文才由 i18n-boot.js 載入本檔。舊用法：<script src="i18n.js"></script>（posts/ 子目錄用 ../i18n.js），
   並在導覽列放一個地球切換鈕：
   <div class="langsw"><button class="lang-btn" aria-label="Language" onclick="toggleLangMenu(event)"><svg ...globe...></svg></button>
     <div class="lang-menu" id="langMenu"><a data-l="zh" onclick="setLang('zh')">中文</a><a data-l="en" onclick="setLang('en')">English</a><a data-l="ja" onclick="setLang('ja')">日本語</a></div></div>
*/
(function(){
  /* ---- 注入樣式（地球鈕＋下拉＋主視覺多語換行）---- */
  var CSS = `
  .langsw{position:relative;display:inline-flex;align-items:center;flex-shrink:0}
  .lang-btn{display:flex;align-items:center;justify-content:center;width:34px;height:34px;border:0;background:none;color:#C8A24A;cursor:pointer;opacity:.9;transition:.2s;padding:0}
  .lang-btn:hover{opacity:1;color:#E0BE72}
  .lang-btn svg{width:21px;height:21px}
  .lang-menu{position:absolute;right:0;top:calc(100% + 10px);min-width:132px;background:var(--navbg,#1A1712);border:1px solid rgba(183,154,106,.3);border-radius:10px;padding:6px;flex-direction:column;gap:2px;display:none;box-shadow:0 12px 30px rgba(0,0,0,.32);z-index:140}
  .lang-menu.open{display:flex}
  .lang-menu a{cursor:pointer;font-size:.82rem;letter-spacing:.04em;padding:9px 14px;border-radius:7px;color:#D8D2C4;text-decoration:none;white-space:nowrap;transition:.2s}
  .lang-menu a:hover{background:rgba(255,255,255,.08);color:#fff}
  .lang-menu a.cur{color:#D4AE72;background:rgba(169,128,63,.18)}
  html[lang="en"] .hero h1 span,html[lang="ja"] .hero h1 span{white-space:normal!important}
  html[lang="en"] .hero h1,html[lang="ja"] .hero h1{font-size:clamp(2rem,5.2vw,4.2rem)!important;letter-spacing:.02em!important}
  .nav>.menu{margin-left:auto}
  .nav>.langsw{margin-left:14px}
  `;
  if(!document.getElementById('ms-i18n-css')){   // 2026-11-23：頁面先載 i18n-boot.js（已注入同一份樣式）時不重複注入
    var st=document.createElement('style'); st.id='ms-i18n-css'; st.textContent=CSS;
    (document.head||document.documentElement).appendChild(st);
  }

  /* ---- 字典 zh -> [en, ja] ---- */
  var T={
  "關於辰星":["About Us","辰星について"],
  "場館":["Venues","拠点"],
  "服務":["Services","サービス"],
  "一站式":["One-Stop","ワンストップ"],
  "費用方案":["Pricing","料金プラン"],
  "用戶評價":["Reviews","お客様の声"],
  "會議室":["Meeting Rooms","会議室"],
  "最新貼文":["Journal","お知らせ"],
  "合作夥伴":["Partners","パートナー"],
  "常見問題":["FAQ","よくあるご質問"],
  "預約參觀":["Book a Tour","見学予約"],
  "登記候補":["Join the Waiting List","キャンセル待ち登録"],
  /* 2026-11-30：行業檢核工具查詢結果底下那句提示（程式動態插入，原本沒收錄＝英／日版會露出中文）。key＝文字節點去頭尾空白後的字；頭尾的空白引擎會保留，譯文不要再加 */
  "想確認貴公司的個案狀況，或登記借址候補？":["Want to check your own case, or join the registered-address waiting list?","個別のケースのご確認、または住所登記のキャンセル待ち登録をご希望ですか？"],
  "加 LINE":["Add us on LINE","LINE追加"],
  "·　電":["· Call","·　電話"],
  "·　由專員為您說明。":["· Our staff will be glad to help.","·　スタッフがご説明します。"],
  "台北信義":["Taipei Xinyi","台北・信義"],
  "黃金地段":["Prime Location","一等地"],
  "小坪數":["Compact ","コンパクト"],
  "共享辦公空間":["Shared Office Space","シェアオフィス"],
  "探索兩處據點":["Explore Our Venues","拠点を見る"],
  "或預約參觀 ↓":["or Book a Tour ↓","または見学予約 ↓"],
  "LINE 立即詢問":["Ask on LINE","LINEで問い合わせ"],
  "來電 0903-368-856":["Call 0903-368-856","電話 0903-368-856"],
  "LINE 詢問":["LINE","LINE相談"],
  "或加 LINE @mstars 直接問":["or ask us on LINE @mstars","またはLINE @mstars で直接お問い合わせ"],
  "給您一個位於市區黃金地段的小坪數辦公方案。":["A compact office solution in the heart of the city.","都心の一等地にある、小規模オフィスのご提案。"],
  "辰星的使命，是成為您事業的夥伴。我們以共享經濟為核心概念，配置貼心優質的全新設施，營造舒適、自由有效率，又像第二個家般溫馨的工作空間。":["Morning Stars’ mission is to be your business partner. Built on the sharing economy, we provide thoughtfully designed, brand-new facilities and a workspace that is comfortable, free, efficient, and as warm as a second home.","辰星の使命は、お客様の事業のパートナーとなることです。シェアリングエコノミーを核に、行き届いた新しい設備を備え、快適で自由かつ効率的、そして第二の我が家のような温かい仕事空間をご提供します。"],
  "無論您是個人自由業者、初創企業，或八人以下的團隊，這裡都能滿足您短中長期或臨時專案期間的多元工作樣貌——私人辦公、客戶會晤、開放共享、會議活動與虛擬辦公室。":["Whether you are a freelancer, a startup, or a team of eight or fewer, we meet your needs across short-, mid-, and long-term or temporary projects — private offices, client meetings, open co-working, meetings and events, and virtual offices.","フリーランス、スタートアップ、8名以下のチームまで。短期・中長期・スポットのプロジェクトまで多様な働き方に対応します——個室オフィス、来客対応、オープンなコワーキング、会議・イベント、バーチャルオフィス。"],
  "兩處據點":["Our Venues","2つの拠点"],
  "信義館":["Xinyi Branch","信義館"],
  "世貿館":["WTC Branch","世貿館"],
  "基隆路二段 145 號 10 樓．近捷運六張犁站":["10F, No.145, Sec.2, Keelung Rd. · Near Liuzhangli MRT","基隆路二段145号10階・MRT六張犁駅近く"],
  "基隆路一段 398 號 4 樓．近捷運台北 101／世貿站":["4F, No.398, Sec.1, Keelung Rd. · Near Taipei 101 / WTC MRT","基隆路一段398号4階・MRT台北101／世貿駅近く"],
  "🏢 信義館完整介紹 →":["🏢 About Xinyi Branch →","🏢 信義館の詳細 →"],
  "🏢 世貿館完整介紹 →":["🏢 About WTC Branch →","🏢 世貿館の詳細 →"],
  "進入信義館專頁 →":["Xinyi Branch page →","信義館のページ →"],
  "進入世貿館專頁 →":["WTC Branch page →","世貿館のページ →"],
  "📷 實景相簿":["📷 Photo gallery","📷 実景アルバム"],
  "進入場館 →":["Enter →","館内を見る →"],
  "📍 導航前往":["📍 Directions","📍 ナビで行く"],
  "服務項目":["Our Services","サービス内容"],
  "收發服務":["Mail Handling","郵便・荷物受付"],
  "茶水空間":["Pantry","給湯スペース"],
  "清潔服務":["Cleaning","清掃サービス"],
  "其他設備":["Facilities","その他設備"],
  "代收郵件、包裹或快遞，並透過 Line 即時通知處理情形，為您分擔繁瑣庶務。":["We receive your mail, parcels and couriers and notify you in real time via LINE, handling the everyday details for you.","郵便・荷物・宅配を代理受領し、LINEでリアルタイムにご連絡。煩雑な雑務を代行します。"],
  "飲水機、電冰箱、微波爐等設備，備有免費咖啡茶包，休憩或招待訪客都輕鬆。":["Water dispenser, refrigerator, microwave and more, with complimentary coffee and tea — ideal for a break or hosting guests.","ウォーターサーバー・冷蔵庫・電子レンジ等を完備し、無料のコーヒー・お茶もご用意。休憩や来客対応も快適です。"],
  "每日公共環境打掃、垃圾清理及不定期消毒，隨時保持辦公環境清新舒適。":["Daily cleaning of common areas, waste removal and periodic disinfection keep the workspace fresh and comfortable.","共用部の毎日清掃、ゴミ回収、不定期の消毒で、いつも清潔で快適なオフィス環境を保ちます。"],
  "24 小時獨立冷氣、多功能事務機與高速 Wi-Fi，確保高效率的工作環境。":["24-hour independent air conditioning, multifunction printers and high-speed Wi-Fi ensure an efficient work environment.","24時間個別空調、複合機、高速Wi-Fiを備え、効率的な仕事環境を実現します。"],
  "選擇辰星，還有更多":["More Than a Desk","デスク以上の価値"],
  "人脈與社群":["Network & Community","人脈とコミュニティ"],
  "記帳與登記協助":["Accounting & Registration","記帳・登記サポート"],
  "跨館彈性使用":["Cross-Venue Access","拠点間の相互利用"],
  "進駐多元的專業夥伴，從會計、工程到企業顧問，自然形成可互相引薦的商務聚落。":["A diverse community of professionals — from accounting and engineering to business consulting — forms a network where referrals come naturally.","会計から工事、経営コンサルまで多様な専門家が集い、互いに紹介し合えるビジネスコミュニティが自然に生まれます。"],
  "公司登記可由 Simpany 簡單開公司或配合的會計師承辦，記帳可洽 Simpany，讓初創事業少走冤枉路。":["Company registration can be handled by Simpany or our partner accountant, and Simpany can take care of bookkeeping — helping startups avoid costly detours.", "会社登記は Simpany（簡單開公司）または提携会計士が担当し、記帳は Simpany にご相談いただけます。スタートアップの遠回りを防ぎます。"],
  "信義館與世貿館皆設有會議室，客戶可跨館預約使用，依需求自由調度，空間隨事業一起成長。":["Both the Xinyi and World Trade Center branches have meeting rooms, and members can book either one as needed — space that grows with your business.","信義館・世貿館のどちらにも会議室があり、拠点を越えてご予約いただけます。必要に応じて自由に使い分け、事業とともに成長できます。"],
  "辰星自 2021 年於信義館創立，初期由辰星管理顧問有限公司（2021 年設立）經營；辰星商務中心有限公司於 2023 年設立後接手信義館營運。2025 年 12 月開設世貿館，由辰星管理顧問有限公司營運。":["Morning Stars was founded in 2021 at the Xinyi Branch, initially run by Morning Stars Ltd. (established 2021); Morning Stars Business Center Co., Ltd., established in 2023, then took over the Xinyi Branch. The World Trade Center Branch opened in December 2025 and is operated by Morning Stars Ltd.","辰星は2021年に信義館で創業し、当初は辰星管理顧問有限公司（2021年設立）が運営、2023年設立の辰星商務中心有限公司が信義館の運営を引き継ぎました。2025年12月に世貿館を開設し、辰星管理顧問有限公司が運営しています。"],
  "公司設立一站式服務":["One-Stop Company Setup","会社設立ワンストップ"],
  "在辰星，一個窗口辦到好。從公司設立到日常營運，核心服務由辰星自營，專業項目由 Simpany 簡單開公司及長期配合的會計師、地政士承接，全程由辰星統一窗口為您安排。":["At Morning Stars, one window handles it all. From company formation to daily operations, core services are run by us while specialized matters are handled by Simpany and our long-term partner accountants and land agents — all coordinated through a single point of contact.", "辰星なら、一つの窓口ですべて完結。会社設立から日常運営まで、コアサービスは辰星が自社運営し、専門領域は Simpany（簡單開公司）と長年提携する会計士・土地家屋調査士が担当。すべて辰星の統一窓口で手配します。"],
  "設立前 · 諮詢評估":["Before · Consulting","設立前・相談評価"],
  "設立中 · 設立登記":["During · Registration","設立中・登記"],
  "設立後 · 營運必要":["After · Operations","設立後・運営必須"],
  "持續營運 · 加值變更":["Ongoing · Add-ons & Changes","継続運営・追加変更"],
  "公司型態諮詢":["Entity Type Consulting","会社形態の相談"],
  "公司命名與核名":["Naming & Name Check","商号の決定・確認"],
  "資本額・營業項目規劃":["Capital & Scope Planning","資本金・事業目的の設計"],
  "公司設立登記全代辦":["Full Incorporation Service","会社設立登記の全代行"],
  "公司設址登記":["Registered Address","本店所在地登記"],
  "稅籍（營業）登記":["Tax Registration","税籍（営業）登記"],
  "遷址代辦":["Address Change Service","本店移転代行"],
  "記帳與報稅":["Bookkeeping & Tax Filing","記帳・税務申告"],
  "營業稅・營所稅申報":["VAT & Income Tax Filing","営業税・法人税の申告"],
  "電子發票字軌申請":["E-Invoice Track Application","電子インボイス番号の申請"],
  "大小章・商標・簽證":["Seals, Trademark & Attestation","印鑑・商標・証明"],
  "小型辦公室出租":["Small Office Rental","小規模オフィス賃貸"],
  "會議室租借":["Meeting Room Rental","会議室レンタル"],
  "變更登記代辦":["Change Registration Service","変更登記代行"],
  "公司形象官網製作":["Corporate Website Design","コーポレートサイト制作"],
  "歇業 / 補助諮詢":["Closure / Subsidy Consulting","廃業・補助金相談"],
  "免費":["Free","無料"],
  "請洽專員":["By Quote","お見積り"],
  "$8,500 起":["From $8,500","$8,500〜"],
  "世貿館 年 18,000＋押金 1,500":["WTC: $18,000/yr + $1,500 deposit","世貿館：年18,000＋保証金1,500"],
  "世貿館年繳 NT$18,000 元起":["WTC: from NT$18,000 / year","世貿館：年額NT$18,000〜"],
  "年 18,000＋押金 1,500":["$18,000/yr + $1,500 deposit","年18,000＋保証金1,500"],
  "$2,000 起":["From $2,000","$2,000〜"],
  "每小時 400":["$400 / hour","1時間400"],
  "月租 11,000 起":["From $11,000/mo","月額11,000〜"],
  "登記享優惠":["Discount for Members","登記者は優待"],
  "立即諮詢 / 預約參觀":["Inquire / Book a Tour","今すぐ相談・見学予約"],
  "借址登記":["Virtual Office","バーチャルオフィス"],
  "獨立辦公室":["Private Office","個室オフィス"],
  "共享座位":["Co-working Seat","コワーキング席"],
  "因應公司行號成立、營運上無需實體辦公室，僅需借址做工商登記之用。辰星地址符合專業形象，記帳報稅可洽 Simpany 簡單開公司。":["For businesses that need a registered address for company registration without a physical office. Our address conveys a professional image, and Simpany can handle your bookkeeping and tax filing.", "実オフィスは不要で、会社登記のための住所のみが必要な方に。辰星の住所はプロフェッショナルな印象を与え、記帳・税務申告は Simpany（簡單開公司）にご相談いただけます。"],
  "年繳 NT$18,000 元起":["From NT$18,000 / year","年額NT$18,000〜"],
  "平均每月 1,500 元起":["About NT$1,500 / month","月あたり約1,500〜"],
  "適合一人到八人使用，採光美、可塑度高，能依需求自由佈置。租用夥伴可另外使用共享空間與各項免費設備。":["Ideal for 1–8 people, with great natural light and high flexibility to arrange as you like. Members may also use the shared spaces and complimentary facilities.","1〜8名向け。採光が良く自由度が高く、ニーズに合わせて自由にレイアウト可能。共用スペースや各種無料設備もご利用いただけます。"],
  "月租 NT$11,000 元起":["From NT$11,000 / month","月額NT$11,000〜"],
  "視空間大小而定":["Depending on size","広さにより異なります"],
  "臨時辦公、會議、與客戶面談，或短期專案、出差同事的彈性需求。以座位為單位，依使用時間計費。":["For ad-hoc work, meetings, client visits, short-term projects or visiting colleagues. Priced per seat by time used.","スポット利用、会議、来客対応、短期プロジェクトや出張者の柔軟なニーズに。席単位・利用時間に応じた料金です。"],
  "月租 NT$4,500 元起":["From NT$4,500 / month","月額NT$4,500〜"],
  "了解借址登記 →":["Learn about Virtual Office →","詳しく見る →"],
  "了解獨立辦公室 →":["Learn about Private Office →","詳しく見る →"],
  "看會議室租借 →":["Meeting Room Rental →","会議室レンタル →"],
  "會議室線上預約":["Reserve a Meeting Room","会議室オンライン予約"],
  "信義館與世貿館會議室皆可線上預約：進入預約頁後，選擇館別與日期、查看即時空檔並送出預約即可。如需協助，歡迎來電 0903-368-856 或加 LINE @mstars。":["Both the Xinyi and WTC meeting rooms can be booked online: open the booking page, choose a venue and date, view real-time availability, and submit. For help, call 0903-368-856 or add LINE @mstars.","信義館・世貿館の会議室はオンライン予約が可能です。予約ページで拠点と日付を選び、空き状況を確認して送信するだけ。サポートが必要な場合は 0903-368-856 またはLINE @mstars までご連絡ください。"],
  "前往會議室線上預約 →":["Go to Online Booking →","オンライン予約へ →"],
  "查看更多文章 →":["View All Posts →","記事一覧へ →"],
  "會計・稅務顧問":["Accounting & Tax Advisory","会計・税務顧問"],
  "空間工程・裝修":["Construction & Fit-out","内装・工事"],
  "企業服務":["Corporate Services","企業サービス"],
  "商務管理顧問":["Business Management Consulting","経営コンサルティング"],
  "室內裝修・空間設計":["Interior Design","内装・空間デザイン"],
  "辦公室空間適合哪類行業租用？":["What types of businesses are suited to the office space?","どんな業種の利用に向いていますか？"],
  "辰星歡迎各行業。我們規劃的個別空間功能具彈性，可依需求自由佈置。除了八人以下的辦公空間，個人專業諮詢、創意設計工作室、商品展示、網路影像直播等也都十分適合。":["Morning Stars welcomes all industries. Our individual spaces are flexible and can be arranged freely. Besides offices for eight or fewer, they suit professional consulting, creative studios, product display, and live streaming.","辰星はあらゆる業種を歓迎します。各スペースは機能が柔軟で、ニーズに応じて自由にレイアウト可能。8名以下のオフィスのほか、個人コンサル、クリエイティブスタジオ、商品展示、ライブ配信などにも最適です。"],
  "租金包含哪些？之後會有額外費用嗎？":["What does the rent include? Are there extra charges later?","賃料には何が含まれますか？追加費用はありますか？"],
  "依方案不同：獨立辦公室的月租已包含水電管理、辦公桌椅、空間設施、基本服務及公司登記地址；共享座位月繳 4,500 元（押金兩個月）不含公司登記地址，需要可另加購借址登記，年繳 49,500 元則已含公司登記地址、一經繳納不退費；純借址登記為年繳制（含稅），兩館費用不同，詳見借址登記方案。各方案另外付費的只有超過免費額度的影印、信件轉寄郵資，以及超出贈送時數的會議室使用。":["It depends on the plan: private office rent already includes utilities and management, desks and chairs, facilities, basic services and a registered company address; a shared desk on monthly billing is NT$4,500 (two months' deposit) and does not include a registered company address, which can be added as a separate address registration plan, while the annual shared-desk plan at NT$49,500 includes a registered company address and is non-refundable once paid; address registration alone is billed annually (tax included) and pricing differs between the two branches, see the address registration plans. The only extra charges on any plan are printing beyond the free quota, mail forwarding postage, and meeting room use beyond the complimentary hours.","プランにより異なります。個室オフィスの月額賃料には水道光熱・管理費、デスク・椅子、設備、基本サービスおよび会社登記住所が含まれます。シェアデスクの月払い（4,500元、保証金2か月分）には会社登記住所は含まれず、住所登記を別途追加できます。年払い（49,500元）は会社登記住所込みで、お支払い後の返金はできません。住所登記のみのプランは年払い（税込）で、料金は両館で異なります（住所登記プランをご覧ください）。どのプランでも追加料金は、無料枠を超えたコピー・印刷、郵便転送の送料、無料時間を超えた会議室利用のみです。"],
  "有提供免費的會議室嗎？":["Do you offer free meeting room hours?","無料で使える会議室はありますか？"],
  "有的，信義館與世貿館各有一間會議室（可容納 6–8 人，沒有教室或大型活動場地），可線上預約。借址登記客戶每月贈 6 小時、獨立座位客戶每月贈 20 小時、辦公室租戶免費使用；外部租借每小時 400 元（離峰 300 元）。信義館會議室限上班日 10:00–18:00，世貿館每日 09:00–21:00。":["Yes. The Xinyi and WTC venues each have one meeting room for 6–8 people (there are no classrooms or large event spaces), bookable online. Virtual office clients get 6 free hours a month, dedicated desk clients 20 hours, and office tenants use them free of charge; outside bookings are NT$400 per hour (NT$300 off-peak). The Xinyi room is available on business days 10:00–18:00; the WTC room daily 09:00–21:00.","はい。信義館・世貿館にそれぞれ会議室が1室（6〜8名、教室や大型イベントスペースはありません）あり、オンラインで予約できます。登記住所プランは毎月6時間、専用席プランは毎月20時間無料、個室入居者は無料でご利用いただけます。外部利用は1時間NT$400（オフピークNT$300）。信義館の会議室は平日10:00〜18:00、世貿館は毎日09:00〜21:00です。"],
  "營業時間":["Hours", "営業時間"],
  "現場服務 平日 10:00–17:00；世貿館 24 小時可進出":["Staffed weekdays 10:00–17:00; WTC venue accessible 24 hours", "スタッフ対応 平日10:00〜17:00／世貿館は24時間出入り可能"],
  "世貿館・2026 年 9 月":["WTC · Sep 2026", "世貿館・2026年9月"],
  "世貿館・2026 年 8 月":["WTC · Aug 2026", "世貿館・2026年8月"],
  "世貿館・2026 年 7 月":["WTC · Jul 2026", "世貿館・2026年7月"],
  "世貿館・2026 年 6 月":["WTC · Jun 2026", "世貿館・2026年6月"],
  "世貿館・2026 年 4 月":["WTC · Apr 2026", "世貿館・2026年4月"],
  "世貿館・2025 年":["WTC · 2025", "世貿館・2025年"],
  "信義館・2026 年 9 月":["Xinyi · Sep 2026", "信義館・2026年9月"],
  "信義館・2026 年 8 月":["Xinyi · Aug 2026", "信義館・2026年8月"],
  "信義館・2026 年 7 月":["Xinyi · Jul 2026", "信義館・2026年7月"],
  "信義館・2026 年 6 月":["Xinyi · Jun 2026", "信義館・2026年6月"],
  "信義館・2026 年 4 月":["Xinyi · Apr 2026", "信義館・2026年4月"],
  "信義館・2025 年":["Xinyi · 2025", "信義館・2025年"],
  "是否需要簽長期合約？可以短期嗎？":["Do I need a long-term contract? Is short-term possible?","長期契約は必要ですか？短期も可能ですか？"],
  "獨立辦公室以一年約為基準，租金可以月繳、季繳或年繳。租期中想提前退租，一個月前用書面通知就可以，官方 LINE 訊息也算；點交完、費用結清後，押金和未使用月份的租金會退還。沒有提前一個月通知，押金不退，另付一個月租金的違約金。共享座位可以月繳或年繳，月繳的提前退租規則相同；借址登記是一年一約、年繳。座位年繳和借址的年費，繳了不退。只用幾個小時，可以訂會議室，以小時計費。":["Private offices are based on a one-year term, and rent can be paid monthly, quarterly or yearly. To leave before the term ends, give us written notice one month ahead; a message to our official LINE account counts. After handover and once all charges are settled, the deposit and the rent for unused months are refunded. Without one month's notice, the deposit is not refunded and a penalty of one month's rent applies. Co-working seats can be paid monthly or yearly, and the same early-exit rule applies to monthly seats. Address registration is a one-year contract, paid annually. Annual seat fees and annual registration fees are non-refundable. If you only need a few hours, you can book a meeting room by the hour.","個室オフィスは1年契約が基準で、賃料は月払い・四半期払い・年払いから選べます。契約期間の途中で退去する場合は、1か月前までに書面でお知らせください（公式LINEのメッセージも書面として扱います）。引き渡しと費用の精算が終わり次第、保証金と未使用月分の賃料を返金します。1か月前までにお知らせがない場合、保証金は返金されず、別途1か月分の賃料を違約金としてお支払いいただきます。コワーキング席は月払いまたは年払いで、月払いの途中退去は同じ規則です。住所登記は1年契約の年払いです。座席の年払い料金と住所登記の年間費用は、お支払い後の返金はできません。数時間だけのご利用なら、会議室を1時間単位で予約できます。"],
  "方便停車嗎？":["Is parking convenient?","駐車は便利ですか？"],
  "兩處據點大樓地下皆有月租機械式車位。附近至少有二處步行 2 分鐘可達的停車場可臨時停車。":["Both buildings have monthly mechanical parking in the basement, and there are at least two car parks within a 2-minute walk for temporary parking.","両拠点ともビル地下に月極の機械式駐車場があります。徒歩2分圏内に少なくとも2か所、一時利用可能な駐車場もあります。"],
  "聯絡辰星":["Contact","お問い合わせ"],
  "期待您加入我們的聚落，一同共創成功。":["We look forward to welcoming you to our community and creating success together.","私たちのコミュニティに加わり、ともに成功を築けることを楽しみにしています。"],
  "電話 Tel":["Phone","電話"],
  "信箱 Email":["Email","メール"],
  "社群":["Social","SNS"],
  "基隆路二段 145 號 10 樓":["10F, No.145, Sec.2, Keelung Rd.","基隆路二段145号10階"],
  "基隆路一段 398 號 4 樓":["4F, No.398, Sec.1, Keelung Rd.","基隆路一段398号4階"],
  "請選擇據點":["Select a Venue","拠点を選択"],
  "怎麼稱呼您":["Your Name","お名前"],
  "聯絡電話":["Phone","電話番号"],
  "E-mail":["E-mail","メール"],
  "諮詢項目":["Interested In","ご相談内容"],
  "問題諮詢或意見反應":["Questions or Feedback","ご質問・ご意見"],
  "請選擇…":["Please select…","選択してください…"],
  "先生":["Mr.","男性"],
  "女士":["Ms.","女性"],
  "您的姓名":["Your name","お名前"],
  "辦公室":["Office","オフィス"],
  "其他":["Other","その他"],
  "請輸入您的需求…":["Tell us what you need…","ご要望をご記入ください…"],
  "個人資料蒐集同意聲明":["Personal Data Consent Statement","個人情報取得同意書"],
  "送出諮詢　SUBMIT":["Submit　SUBMIT","送信　SUBMIT"],
  "開啟選單":["Open menu","メニューを開く"],
  "查看更多評價 ▾":["Show more reviews ▾","口コミをもっと見る ▾"],
  "位於台北信義區黃金地段的小坪數共享辦公空間，為您的事業提供彈性、優質的工作場域。":["A compact shared office space in the prime Xinyi district of Taipei, offering flexible, high-quality workspace for your business.","台北・信義区の一等地にある小規模シェアオフィス。柔軟で質の高いワークスペースを事業のためにご提供します。"],
  "信義館｜基隆路二段 145 號 10 樓":["Xinyi｜10F, No.145, Sec.2, Keelung Rd.","信義館｜基隆路二段145号10階"],
  "世貿館｜基隆路一段 398 號 4 樓":["WTC｜4F, No.398, Sec.1, Keelung Rd.","世貿館｜基隆路一段398号4階"],
  "隱私權政策":["Privacy Policy","プライバシーポリシー"],
  "服務條款":["Terms of Service","利用規約"],
  "辰星另開發「辰星智慧 CRM」管理工具，支援 Google 帳號登入；登入時僅取得電子郵件、姓名與大頭貼，用於驗證帳號。":["Morning Stars also develops the \u201cMorning Stars Smart CRM\u201d management tool, which supports Google sign-in; at sign-in we only obtain your email, name and profile picture to verify your account.","辰星は管理ツール「辰星スマートCRM」も開発しており、Googleアカウントでのログインに対応しています。ログイン時に取得するのはメールアドレス・氏名・プロフィール画像のみで、アカウント認証にのみ使用します。"],
"辰星智慧 CRM 說明":["About Morning Stars Smart CRM","辰星スマートCRMについて"],
  "交通位置・歡迎蒞臨參觀":["Location & Access","アクセス・ご来館を歓迎します"],
  "交通位置":["Location & Access","アクセス"],
  "台北市信義區基隆路二段 145 號 10 樓・近捷運六張犁站":["10F, No.145, Sec.2, Keelung Rd., Xinyi, Taipei · Near Liuzhangli MRT","台北市信義区基隆路二段145号10階・MRT六張犁駅近く"],
  "台北市信義區基隆路一段 398 號 4 樓・近捷運台北 101／世貿站":["4F, No.398, Sec.1, Keelung Rd., Xinyi, Taipei · Near Taipei 101 / WTC MRT","台北市信義区基隆路一段398号4階・MRT台北101／世貿駅近く"],
  "📍 開啟 Google 導航 →":["📍 Open in Google Maps →","📍 Googleマップで開く →"],
  "即時訊息通知":["Instant Notifications","リアルタイム通知"],
  "郵件包裹到件、訪客來訪，透過 LINE 即時通知，人不在也安心掌握。":["Get instant LINE alerts when mail, parcels or visitors arrive — stay in control even when you’re away.","郵便・荷物の到着や来客を、LINEでリアルタイムにお知らせ。不在でも安心して把握できます。"],
  "彈性方案調整":["Flexible Plans","柔軟なプラン変更"],
  "從共享座位到獨立辦公室，隨團隊規模升降級；辦公室以一年約為基準，提前一個月書面通知就能退租。":["Scale from a co-working seat to a private office as your team grows or shrinks. Offices are on a one-year term, and you can leave early with one month's written notice.","コワーキング席から個室オフィスまで、チーム規模に応じて変更可能。オフィスは1年契約が基準で、1か月前までに書面でお知らせいただければ途中退去もできます。"],
  "會晤與接待空間":["Meeting & Reception","商談・接客スペース"],
  "需要體面地接待客戶？專為辦公而設的環境，比咖啡廳更專業、更不受打擾。":["Need to host clients professionally? A purpose-built office environment — more professional and undisturbed than a café.","クライアントをきちんとお迎えしたい時に。オフィス専用の環境で、カフェより専門的で邪魔が入りません。"],
  "＊ 以上服務內容可依您的實際需求洽詢調整。":["* The services above can be tailored to your actual needs.","※上記の内容はご要望に応じて調整可能です。"],
  "＊ 標示「請洽專員」之項目，由配合的專業夥伴依公司規模與個案報價；歡迎洽詢，辰星一站式為您安排。":["* Items marked ‘By Quote’ are priced by our partner professionals based on company size and case. Please inquire — Morning Stars arranges it all in one stop.","※「お見積り」と記載の項目は、提携専門家が会社規模や案件に応じてお見積りします。お気軽にお問い合わせください。辰星がワンストップで手配します。"],
  "在地嚮導":["Local Guide","ローカルガイド"],
  "世貿館・2個月前":["WTC · 2 months ago","世貿館・2か月前"],
  "信義館・1年前":["Xinyi · 1 year ago","信義館・1年前"],
  "信義館・1個月前":["Xinyi · 1 month ago","信義館・1か月前"],
  "地點很方便，靠近 101 站，交通非常便利。工作空間舒適、安靜，很適合小團隊，整體環境讓人感覺很自在、很有生產力。有任何需求，工作人員都會積極協助解決，是一間很貼心、服務很周到的商務中心。":["A very convenient location near the Taipei 101 MRT station. The workspace is comfortable and quiet — great for small teams, relaxing and productive. The staff actively help with any need; a thoughtful, attentive business center.","台北101駅の近くでとても便利な立地。仕事空間は快適で静か、小規模チームに最適で、居心地よく生産的です。どんな要望にもスタッフが積極的に対応してくれる、心配りの行き届いたビジネスセンターです。"],
  "鄰近捷運交通方便，室內採光佳而且環境整潔。工作人員口齒清晰邏輯也好，在對話中都不會有任何冗長緩詢，如果是新鮮創業人士可以來嘗試體驗看看。":["Close to the MRT and easy to reach, with great natural light and a tidy interior. The staff are articulate and clear; if you’re a new entrepreneur, it’s worth trying.","MRTに近く交通便利で、室内は採光が良く清潔です。スタッフは説明が明快で分かりやすく、これから起業する方は一度体験してみる価値があります。"],
  "解說人員很溫柔又很專業，詢問過很多間，這裡服務態度最優秀，推推推。":["The staff were gentle and professional. I asked at many places, and the service here is the best — highly recommend!","案内スタッフは優しくとてもプロフェッショナル。何件も問い合わせましたが、ここの接客が一番です。おすすめ！"],
  "離捷運站很近，工作人員服務很好，環境也很乾淨舒適~~":["Very close to the MRT, great service from the staff, and a clean, comfortable environment ~~","MRT駅からとても近く、スタッフの対応も良く、環境も清潔で快適です〜〜"],
  "地理位置優越、交通便利，工作氛圍也非常棒，是個充滿正能量的辦公空間。":["Excellent location and convenient transport, with a wonderful working atmosphere — a positive, energizing office space.","立地に優れアクセスも便利。仕事の雰囲気も素晴らしく、ポジティブなエネルギーに満ちたオフィス空間です。"],
  "地點好，空間又舒適。":["Great location and comfortable space.","立地が良く、空間も快適です。"],
  "辰星商務人員服務很好，和善又細心解說，環境很乾淨舒適。":["The Morning Stars staff offer great service — friendly and attentive explanations, with a clean, comfortable environment.","辰星のスタッフは対応が良く、親切で丁寧に説明してくれます。環境も清潔で快適です。"],
  "瀏覽所有最新貼文 →":["Browse all posts →","すべての記事を見る →"],
  "同意「":["I agree to the ","「"],
  "返回場館":["Back to Venues","拠点へ戻る"],
  "信義館 ｜ 近捷運六張犁站辦公室":["Xinyi Branch ｜ Office near Liuzhangli MRT","信義館｜MRT六張犁駅近くのオフィス"],
  "台北市信義區基隆路二段 145 號 10 樓":["10F, No.145, Sec.2, Keelung Rd., Xinyi Dist., Taipei","台北市信義区基隆路二段145号10階"],
  "交通方式":["Getting Here","アクセス"],
  "捷運六張犁站（步行 6 分鐘）":["Liuzhangli MRT (6-min walk)","MRT六張犁駅（徒歩6分）"],
  "公車喬治商職站（基隆路幹線、1、207、254、282、284、292、611、758、935、950、1551）":["Bus: George Vocational School stop (Keelung Rd. Trunk; 1, 207, 254, 282, 284, 292, 611, 758, 935, 950, 1551)","バス：喬治商職停（基隆路幹線、1、207、254、282、284、292、611、758、935、950、1551）"],
  "停車指南":["Parking","駐車案内"],
  "本棟地下 B1：洪橋大樓機械式停車場，月租 4,000 起（洽管理員）":["Basement B1: Hongqiao Bldg. mechanical parking, from NT$4,000/mo (ask management)","地下B1：洪橋ビル機械式駐車場、月額4,000〜（管理員へお問い合わせ）"],
  "步行 2 分鐘：俥亭基隆路戶外停車場、USPACE 台哥大電信大樓地下停車場":["2-min walk: Cheting Keelung Rd. outdoor lot; USPACE Taiwan Mobile Bldg. basement lot","徒歩2分：俥亭基隆路屋外駐車場、USPACE 台湾大哥大ビル地下駐車場"],
  "附近多處步行 6 分鐘內可達的停車選擇":["Several more parking options within a 6-min walk","徒歩6分以内に複数の駐車場あり"],
  "在地圖上開啟 →":["Open in Maps →","地図で開く →"],
  "世貿館 ｜ 近台北101世貿站辦公室":["WTC Branch ｜ Office near Taipei 101 / WTC MRT","世貿館｜MRT台北101／世貿駅近くのオフィス"],
  "台北市信義區基隆路一段 398 號 4 樓":["4F, No.398, Sec.1, Keelung Rd., Xinyi Dist., Taipei","台北市信義区基隆路一段398号4階"],
  "捷運台北 101／世貿站 1 號出口（步行 5 分鐘）":["Taipei 101 / WTC MRT, Exit 1 (5-min walk)","MRT台北101／世貿駅 1番出口（徒歩5分）"],
  "公車世貿中心（基隆路）站（284、292、611、950、基隆路幹線）":["Bus: WTC (Keelung Rd.) stop (284, 292, 611, 950, Keelung Rd. Trunk)","バス：世貿中心（基隆路）停（284、292、611、950、基隆路幹線）"],
  "本棟地下 B1：國際世貿大樓機械式停車場，月租另洽":["Basement B1: International Trade Bldg. mechanical parking, monthly rate on request","地下B1：国際世貿ビル機械式駐車場、月額は要相談"],
  "步行 10 分鐘：嘟嘟房世貿站、愛馬屋 101 場、CITY PARKING 台北信基大樓站":["10-min walk: Dudu Fang WTC, Aimawu 101, CITY PARKING Xinji Bldg.","徒歩10分：嘟嘟房世貿、愛馬屋101、CITY PARKING 台北信基ビル"],
  "暖":["Warm","暖色"],
  "暗":["Dark","ダーク"],
  "白":["Light","ライト"],
  /* ── 服務頁共用 & 借址登記 virtual-office ── */
  "費用":["Pricing","料金"],
  "首頁":["Home","ホーム"],
  "據點":["Locations","拠点"],
  "平日 10:00–17:00":["Weekdays 10:00–17:00","平日 10:00–17:00"],
  "借址登記・虛擬辦公室":["Virtual Office · Registered Address","バーチャルオフィス・住所登記"],
  "台北信義區的公司登記地址":["A Company Registration Address in Xinyi, Taipei","台北・信義区の会社登記住所"],
  "／ 借址登記・虛擬辦公室":[" / Virtual Office · Registered Address"," / バーチャルオフィス・住所登記"],
  "公司成立、營運上暫時無需實體辦公室？辰星提供位於台北信義區黃金地段的借址登記服務，地址符合專業形象，含郵件代收，公司設立可由 Simpany 或配合的會計師承辦，讓您用最低成本擁有一個體面的公司門面。":["Starting a company but don’t yet need a physical office? Morning Stars offers a registered business address in the prime Xinyi district of Taipei — a professional image with mail handling, and incorporation can be handled by Simpany or our partner accountant, giving your company a respectable face at minimal cost.", "会社設立後、当面は実オフィスが不要ですか？辰星は台北・信義区の一等地に住所登記サービスをご提供。プロフェッショナルな住所に郵便受付を含み、会社設立は Simpany または提携会計士が担当。最小限のコストで立派な会社の顔を実現します。"],
  "所謂「借址登記」，就是將公司行號的工商登記地址設於辰星，無需承租整間實體辦公室，即可合法完成公司設立與營業登記。":["A “registered address” means using Morning Stars as your company’s official business-registration address — legally completing company formation and business registration without renting an entire physical office.","「住所登記」とは、会社の商業登記住所を辰星に置くこと。実オフィスを丸ごと借りずに、合法的に会社設立と営業登記を完了できます。"],
  "對許多初創團隊、自由工作者、SOHO 族與電商賣家而言，事業初期最需要的不是一間昂貴的辦公室，而是一個":["For many startups, freelancers, home-based workers and e-commerce sellers, what matters most early on is not an expensive office, but ","多くのスタートアップ、フリーランス、SOHO、EC事業者にとって、創業初期に最も必要なのは高価なオフィスではなく、"],
  "能登記、能收信、形象專業":["a registrable, mail-receiving, professional","登記でき、郵便を受け取れ、印象もプロフェッショナルな"],
  "的地址。辰星位於台北市信義區基隆路，鄰近捷運六張犁站與台北 101／世貿站，是名片與官網上一看就放心的黃金地段門面。":[" address. Morning Stars is on Keelung Rd. in Xinyi, Taipei, near Liuzhangli MRT and Taipei 101 / WTC MRT — a prime-location front that looks reassuring on your business card and website.","住所です。辰星は台北・信義区の基隆路にあり、MRT六張犁駅と台北101／世貿駅に近接。名刺や公式サイトに載せても安心の一等地の門構えです。"],
  "借址登記適合誰？":["Who is the virtual office for?","住所登記はどんな方に？"],
  "剛成立公司、想用信義區地址提升專業形象的創業者":["Founders who just started a company and want a Xinyi address to boost their professional image","会社を設立したばかりで、信義区の住所でプロの印象を高めたい起業家"],
  "在家工作、不想用住家地址做公司登記的 SOHO 與自由工作者":["Home-based SOHO workers and freelancers who don’t want to register with their home address","在宅勤務で、自宅住所で会社登記したくないSOHO・フリーランス"],
  "電商、網路品牌、顧問與接案工作室等無需實體門市的事業":["E-commerce, online brands, consultants and freelance studios that don’t need a physical storefront","EC、ネットブランド、コンサル、受託スタジオなど実店舗が不要な事業"],
  "外縣市或海外公司，需要一個台北據點收受公文與郵件":["Out-of-town or overseas companies needing a Taipei base to receive official documents and mail","地方・海外の企業で、公文書や郵便を受け取る台北拠点が必要な方"],
  "服務內容":["What’s Included","サービス内容"],
  "一分鐘認識辰星":["Morning Stars in One Minute","1分でわかる辰星"],
  "台北信義區商務中心｜辰星商務中心影片介紹":["Business center in Taipei's Xinyi District | Morning Stars intro film","台北・信義区のビジネスセンター｜辰星ビジネスセンター紹介動画"],
  "59 秒看兩館環境、公司登記地址、信件通知與會議室。":["A 59-second look at our two locations, registered business address, mail alerts and meeting rooms.","59秒でご紹介：2拠点の様子・登記住所・郵便物の通知・会議室。"],
  "合法登記地址":["Legal Registered Address","合法な登記住所"],
  "：提供台北信義區地址供公司、行號工商登記與營業登記使用。":[": A Taipei Xinyi address for company and business registration.","：台北・信義区の住所を会社・事業の商業登記および営業登記にご利用いただけます。"],
  "郵件包裹代收":["Mail & Parcel Handling","郵便・荷物の受取代行"],
  "：代收郵件、包裹、快遞與政府公文，透過 LINE 即時通知處理情形。":[": We receive mail, parcels, couriers and government documents, with real-time LINE notifications.","：郵便・荷物・宅配・公文書を代理受領し、LINEでリアルタイムにご連絡します。"],
  "公司設立協助":["Incorporation Support", "会社設立サポート"],
  "：公司設立由 Simpany 簡單開公司或配合的會計師承辦，記帳報稅可洽 Simpany。":[": Incorporation is handled by Simpany or our partner accountant; Simpany can also handle monthly bookkeeping and tax filing.", "：会社設立は Simpany（簡單開公司）または提携会計士が担当し、記帳・税務申告は Simpany にご相談いただけます。"],
  "彈性升級":["Flexible Upgrade","柔軟なアップグレード"],
  "：日後需要實體空間時，可無痛升級為共享座位或獨立辦公室。":[": When you later need physical space, upgrade smoothly to a co-working seat or private office.","：将来実スペースが必要になれば、コワーキング席や個室オフィスへスムーズに移行できます。"],
  "會議空間支援":["Meeting Space Support","会議スペースの利用"],
  "：需與客戶會晤時，可預約租用會議室，比咖啡廳更專業、更不受打擾。":[": Book a meeting room to host clients — more professional and undisturbed than a café.","：来客時は会議室を予約可能。カフェより専門的で邪魔が入りません。"],
  "含工商登記地址、郵件代收與 LINE 即時通知，公司設立可由 Simpany 或配合的會計師承辦。":["Includes a business-registration address, mail handling and real-time LINE notifications; incorporation can be handled by Simpany or our partner accountant.", "商業登記住所、郵便受付、LINEリアルタイム通知を含み、会社設立は Simpany または提携会計士が担当します。"],
  "需要實體空間？":["Need physical space?","実スペースが必要ですか？"],
  "事業成長後可彈性升級，從共享座位（月租 4,500 元起、押金兩個月）到 1–8 人獨立辦公室（月租 11,000 元起）。":["Upgrade flexibly as your business grows — from a co-working seat (from NT$4,500/mo plus a two-month deposit) to a 1–8 person private office (from NT$11,000/mo).","事業の成長に合わせて柔軟にアップグレード。コワーキング席（月額4,500〜・保証金2ヶ月分）から1〜8名の個室オフィス（月額11,000〜）まで。"],
  "看獨立辦公室 →":["See Private Offices →","個室オフィスを見る →"],
  "＊ 實際方案內容可依您的需求洽詢調整，歡迎來電 0903-368-856 或加 LINE @mstars 諮詢。":["* Plans can be tailored to your needs — call 0903-368-856 or add LINE @mstars to inquire.","※プラン内容はご要望に応じて調整可能です。0903-368-856 またはLINE @mstars までお問い合わせください。"],
  "借址登記可以用來做公司工商登記嗎？":["Can a registered address be used for company registration?","住所登記は会社の商業登記に使えますか？"],
  "可以。辰星提供位於台北信義區的合法登記地址，可供公司行號辦理工商登記、營業登記之用，地址位於黃金地段、符合專業形象。":["Yes. Morning Stars provides a legal registered address in Xinyi, Taipei for company and business registration — in a prime location with a professional image.","はい。辰星は台北・信義区の合法な登記住所をご提供し、会社・事業の商業登記や営業登記に利用可能。一等地でプロフェッショナルな印象です。"],
  "借址登記費用怎麼計算？":["How is the fee calculated?","料金はどのように計算されますか？"],
  "採年繳制，NT$18,000 元起，平均每月約 1,500 元，已包含郵件代收與通知服務，無需額外費用。":["Billed annually from NT$18,000 (about NT$1,500/month), including mail handling and notifications — no extra charges.","年払い制でNT$18,000〜（月あたり約1,500）。郵便受付と通知サービスを含み、追加費用はかかりません。"],
  "借址登記有提供郵件代收嗎？":["Does it include mail handling?","郵便の受取代行はありますか？"],
  "有。辰星會代收您的郵件、包裹與快遞，並透過 LINE 即時通知，您可選擇親自領取或約定轉寄。":["Yes. We receive your mail, parcels and couriers and notify you in real time via LINE; you can pick up in person or arrange forwarding.","はい。郵便・荷物・宅配を代理受領し、LINEでリアルタイムにご連絡。直接受取または転送のご指定が可能です。"],
  "可以協助公司設立與記帳嗎？":["Can you help with company formation and accounting?","会社設立や記帳のサポートはありますか？"],
  "可以。公司設立可由 Simpany 簡單開公司或辰星配合的會計師承辦，每月記帳報稅可洽 Simpany，讓初創事業少走冤枉路。":["Yes. Incorporation can be handled by Simpany or our partner accountant, and Simpany can handle monthly bookkeeping and tax filing — helping startups avoid detours.", "はい。会社設立は Simpany（簡單開公司）または辰星の提携会計士が担当し、毎月の記帳・税務申告は Simpany にご相談いただけます。スタートアップの遠回りを防ぎます。"],
  "其他服務":["Other Services","その他のサービス"],
  "會議室租借 →":["Meeting Room Rental →","会議室レンタル →"],
  "獨立辦公室出租 →":["Private Office Rental →","個室オフィス →"],
  "兩處據點介紹 →":["About Our Venues →","拠点紹介 →"],
  "最新貼文 →":["Journal →","お知らせ →"],
  "用信義區地址，為事業開一個好頭":["Give your business a strong start with a Xinyi address","信義区の住所で、事業に良いスタートを"],
  "歡迎來電或線上諮詢，我們將為您說明借址登記與公司設立流程。":["Call or message us — we’ll walk you through the registered-address and company-formation process.","お電話・オンラインでお気軽にご相談ください。住所登記と会社設立の流れをご説明します。"],
  "線上諮詢":["Online Inquiry","オンライン相談"],
  "致電 0903-368-856":["Call 0903-368-856","0903-368-856 へ電話"],
  /* ── 服務頁：獨立辦公室 private-office ── */
  "／ 獨立辦公室出租":[" / Private Office Rental"," / 個室オフィス"],
  "獨立辦公室出租":["Private Office Rental","個室オフィス賃貸"],
  "台北信義區 1–8 人小坪數辦公室":["Compact 1–8 Person Offices in Xinyi, Taipei","台北・信義区の1〜8名向け小規模オフィス"],
  "想要一個專屬、可上鎖、能掛上自己招牌的辦公空間，又用不到大坪數？辰星提供信義區黃金地段的小坪數獨立辦公室，多數有對外窗、可自由佈置，租用即享共享空間與各項免費設備。":["Want a private, lockable office where you can put up your own sign, but don’t need a large space? Morning Stars offers compact private offices in prime Xinyi: most have exterior windows, freely arrangeable, with access to shared spaces and complimentary facilities.","専用で施錠でき、自社の看板も掲げられるオフィスが欲しいけれど、広い面積は必要ない？辰星は信義区の一等地に小規模個室オフィスをご提供。多くの個室に外窓があり、自由にレイアウトでき、共用スペースや各種無料設備もご利用いただけます。"],
  "給一人到八人團隊剛剛好的辦公室——專屬空間的安定感，加上共享中心的彈性與服務。":["The right-sized office for teams of one to eight — the stability of a private space, plus the flexibility and services of a shared center.","1〜8名のチームにちょうど良いオフィス——専用空間の安心感に、シェアセンターの柔軟性とサービスをプラス。"],
  "辰星的獨立辦公室位於台北市信義區基隆路，":["Morning Stars’ private offices are on Keelung Rd. in Xinyi, Taipei, ","辰星の個室オフィスは台北・信義区の基隆路にあり、"],
  "近捷運六張犁站與台北 101／世貿站":["near Liuzhangli MRT and Taipei 101 / WTC MRT","MRT六張犁駅と台北101／世貿駅に近接"],
  "，適合新創公司、工作室、顧問與專業服務團隊。空間採光美、可塑度高，能依您的需求自由佈置；租用夥伴同時可使用開放共享空間、會議室與茶水、事務設備，讓小團隊也能享有完整的辦公機能。":[" — ideal for startups, studios, consultants and professional service teams. The spaces have great light and high flexibility to arrange as you wish; members may also use the open co-working area, meeting rooms, pantry and office equipment, so even small teams enjoy full office functionality.","——スタートアップ、スタジオ、コンサル、専門サービスチームに最適。採光が良く自由度が高く、ご要望に合わせてレイアウト可能。共用スペース、会議室、給湯・事務設備も利用でき、小規模チームでも充実したオフィス機能を享受できます。"],
  "適合誰？":["Who is it for?","どんな方に？"],
  "1–8 人的新創團隊與成長中的小型公司":["Startups of 1–8 people and growing small companies","1〜8名のスタートアップや成長中の小規模企業"],
  "需要獨立、安靜空間的設計、開發與顧問工作室":["Design, development and consulting studios needing a private, quiet space","独立した静かな空間が必要なデザイン・開発・コンサルのスタジオ"],
  "從共享座位升級、需要專屬空間的個人工作者":["Individuals upgrading from a co-working seat who need their own space","コワーキング席からアップグレードし、専用空間が必要な個人"],
  "希望在信義區設點、形象專業的事業":["Businesses wanting a Xinyi base with a professional image","信義区に拠点を構え、プロの印象を求める事業"],
  "租用即享":["Included with Your Rental","ご利用に含まれるもの"],
  "專屬獨立空間":["Private Dedicated Space","専用の個室空間"],
  "：可自由佈置的小坪數辦公室，採光良好、隱私充足。":[": A compact office you can arrange freely, with good light and ample privacy.","：自由にレイアウトできる小規模オフィス。採光が良くプライバシーも十分。"],
  "共享空間使用權":["Access to Shared Spaces","共用スペースの利用権"],
  "：開放共享區、茶水空間與接待區皆可使用。":[": Use of the open co-working area, pantry and reception area.","：オープンな共用エリア、給湯スペース、受付エリアをご利用いただけます。"],
  "免費設備":["Complimentary Facilities","無料設備"],
  "：高速 Wi-Fi、24 小時獨立冷氣、多功能事務機。":[": High-speed Wi-Fi, 24-hour independent air conditioning, multifunction printer.","：高速Wi-Fi、24時間個別空調、複合機。"],
  "基本服務全包":["All Basic Services Included","基本サービス込み"],
  "：水電管理、每日清潔、郵件代收與 LINE 通知。":[": Utilities and management, daily cleaning, mail handling and LINE notifications.","：水道光熱・管理、毎日清掃、郵便受付とLINE通知。"],
  "會議室支援":["Meeting Room Access","会議室の利用"],
  "：兩館皆設有會議室，客戶可跨館預約使用。":[": Both branches have meeting rooms, and members can book either one.","：両館とも会議室があり、拠点を越えてご予約いただけます。"],
  "：公司登記可由 Simpany 簡單開公司或配合的會計師承辦，記帳可洽 Simpany。":[": Company registration can be handled by Simpany or our partner accountant; Simpany can handle bookkeeping.", "：会社登記は Simpany（簡單開公司）または提携会計士が担当し、記帳は Simpany にご相談いただけます。"],
  "1–8 人專屬空間，含共享空間與免費設備，水電與基本服務全包。":["A dedicated space for 1–8 people, including shared spaces and complimentary facilities, with utilities and basic services all included.","1〜8名の専用空間。共用スペースと無料設備を含み、水道光熱と基本サービス込み。"],
  "臨時辦公、短期專案或一人創業的彈性選擇，以座位計費。":["A flexible choice for ad-hoc work, short-term projects or solo founders — priced per seat.","スポット利用、短期プロジェクト、一人起業に柔軟な選択。席単位の料金です。"],
  "暫時不需實體空間？先用信義區地址完成公司登記。":["Don’t need physical space yet? Start with a Xinyi address to complete company registration.","まだ実スペースが不要ですか？まずは信義区の住所で会社登記を。"],
  "＊ 實際空間與費用依館別與坪數而定，歡迎預約參觀或來電 0903-368-856、加 LINE @mstars 洽詢。":["* Actual space and pricing depend on the venue and size — book a tour, call 0903-368-856 or add LINE @mstars to inquire.","※実際の空間と料金は拠点や広さにより異なります。見学予約、0903-368-856 への電話、LINE @mstars までお問い合わせください。"],
  "獨立辦公室適合幾人使用？":["How many people is a private office suitable for?","個室オフィスは何名向けですか？"],
  "適合一人到八人的個人與小型團隊使用，空間可塑度高，能依需求自由佈置。":["Suitable for individuals and small teams of one to eight; the space is highly flexible and can be arranged as needed.","1〜8名の個人・小規模チーム向け。自由度が高く、ニーズに合わせてレイアウト可能です。"],
  "獨立辦公室月租多少？":["How much is the monthly rent for a private office?","個室オフィスの月額はいくらですか？"],
  "月租 NT$11,000 元起，實際金額視空間大小而定，已包含水電管理、辦公桌椅與基本服務。":["From NT$11,000/month; the actual amount depends on size and includes utilities and management, desks and chairs, and basic services.","月額NT$11,000〜。実際の金額は広さにより異なり、水道光熱・管理、デスク・椅子、基本サービスを含みます。"],
  "租金包含哪些？會有額外費用嗎？":["What does the rent include? Are there extra charges?","賃料には何が含まれますか？追加費用はありますか？"],
  "需要簽長期合約嗎？":["Do I need to sign a long-term contract?","長期契約は必要ですか？"],
  "獨立辦公室以一年約為基準，租金可以月繳、季繳或年繳。租期中想提前退租，一個月前用書面通知就可以，官方 LINE 訊息也算；點交完、費用結清後，押金和未使用月份的租金會退還。沒有提前一個月通知，押金不退，另付一個月租金的違約金。":["Private offices are based on a one-year term, and rent can be paid monthly, quarterly or yearly. To leave before the term ends, give us written notice one month ahead; a message to our official LINE account counts. After handover and once all charges are settled, the deposit and the rent for unused months are refunded. Without one month's notice, the deposit is not refunded and a penalty of one month's rent applies.","個室オフィスは1年契約が基準で、賃料は月払い・四半期払い・年払いから選べます。契約期間の途中で退去する場合は、1か月前までに書面でお知らせください（公式LINEのメッセージも書面として扱います）。引き渡しと費用の精算が終わり次第、保証金と未使用月分の賃料を返金します。1か月前までにお知らせがない場合、保証金は返金されず、別途1か月分の賃料を違約金としてお支払いいただきます。"],
  "借址登記・虛擬辦公室 →":["Virtual Office →","バーチャルオフィス →"],
  "來看看屬於你的那間辦公室":["Come find the office that’s right for you","あなたにぴったりのオフィスを見に来ませんか"],
  "歡迎預約參觀，親自感受空間，我們會依您的團隊規模推薦合適方案。":["Book a tour to experience the space in person — we’ll recommend a plan based on your team size.","ぜひ見学予約をして空間を体感してください。チーム規模に合わせて最適なプランをご提案します。"],
  /* ── 服務頁：會議室 meeting-room ── */
  "／ 會議室租借":[" / Meeting Room Rental"," / 会議室レンタル"],
  "線上預約":["Book Online","オンライン予約"],
  "台北信義・世貿 黃金地段會議空間":["Prime Meeting Spaces in Xinyi & WTC, Taipei","台北・信義／世貿の一等地の会議スペース"],
  "需要一個體面又不受打擾的場地談生意、開會、面試？辰星信義館與世貿館皆鄰近捷運，提供採光良好、安靜舒適的會議室租借，可線上預約、彈性計時，比咖啡廳更專業。":["Need a presentable, undisturbed venue for business talks, meetings or interviews? Both the Xinyi and WTC branches are near the MRT and offer bright, quiet, comfortable meeting rooms — bookable online with flexible timing, more professional than a café.","商談・会議・面接に、体裁が良く邪魔の入らない場所が必要ですか？辰星の信義館・世貿館はいずれもMRTに近く、採光が良く静かで快適な会議室をご提供。オンライン予約・柔軟な時間設定が可能で、カフェより専門的です。"],
  "在信義商圈找一間隨租隨用、交通便利的會議室，辰星是個剛剛好的選擇。":["For a ready-to-use, conveniently located meeting room in the Xinyi business district, Morning Stars is just the right choice.","信義ビジネスエリアで、すぐ使えてアクセスの良い会議室をお探しなら、辰星はちょうど良い選択です。"],
  "不論是與客戶簡報、團隊內部開會、遠距視訊、面試新人，或舉辦小型講座與教育訓練，辰星會議室都能提供安靜、專業的環境。兩處據點皆位於台北市信義區基隆路，":["Whether for client presentations, internal team meetings, remote video calls, interviews, or small seminars and training, Morning Stars meeting rooms offer a quiet, professional environment. Both venues are on Keelung Rd. in Xinyi, Taipei, ","クライアントへのプレゼン、社内会議、リモート会議、面接、小規模セミナーや研修まで、辰星の会議室は静かでプロフェッショナルな環境をご提供。両拠点とも台北・信義区の基隆路にあり、"],
  "近捷運台北 101／世貿站與六張犁站":["near Taipei 101 / WTC MRT and Liuzhangli MRT","MRT台北101／世貿駅と六張犁駅に近接"],
  "，客戶與來賓抵達都方便。":[" — easy for clients and guests to reach.","——クライアントやゲストのアクセスも便利です。"],
  "適合的使用情境":["Ideal Use Cases","おすすめの利用シーン"],
  "商務會議、客戶簡報與提案會晤":["Business meetings, client presentations and pitch meetings","商談、クライアントへのプレゼン、提案ミーティング"],
  "新創團隊內部討論、專案衝刺會議":["Startup team discussions and project sprint meetings","スタートアップの社内ディスカッション、プロジェクトのスプリント会議"],
  "面試、教育訓練與小型工作坊":["Interviews, training and small workshops","面接、研修、小規模ワークショップ"],
  "遠距視訊會議、線上直播與錄影":["Remote video meetings, live streaming and recording","リモート会議、ライブ配信、録画"],
  "基隆路二段 145 號 10 樓，近捷運六張犁站（步行 6 分鐘）。進駐客戶可跨館預約世貿館會議室。":["10F, No.145, Sec.2, Keelung Rd., near Liuzhangli MRT (6-min walk). Members can also book the WTC meeting room across venues.","基隆路二段145号10階、MRT六張犁駅近く（徒歩6分）。入居のお客様は世貿館の会議室も拠点を越えて予約可能。"],
  "基隆路一段 398 號 4 樓，近捷運台北 101／世貿站 1 號出口（步行 5 分鐘），提供對外會議室租借服務。":["4F, No.398, Sec.1, Keelung Rd., near Exit 1 of Taipei 101 / WTC MRT (5-min walk); offers meeting room rental to the public.","基隆路一段398号4階、MRT台北101／世貿駅 1番出口近く（徒歩5分）。一般向けの会議室レンタルを提供。"],
  "線上預約會議室（信義館 / 世貿館）":["Book a Meeting Room Online (Xinyi / WTC)","会議室オンライン予約（信義館／世貿館）"],
  "選擇館別與日期查看空檔，挑好時段、填寫聯絡方式即可送出預約申請。送出後專員會與您聯繫並請您完成付款，款項確認後預約即正式成立。若需協助，歡迎來電 0903-368-856 或加 LINE @mstars。":["Choose a venue and date to view availability, pick a time slot, fill in your contact details, and submit a booking request. A staff member will then contact you to complete payment; the booking is confirmed once payment is received. For help, call 0903-368-856 or add LINE @mstars.","拠点と日付を選んで空き状況を確認し、時間帯を選んで連絡先を入力し、予約申請を送信してください。送信後、担当者がご連絡し、お支払いをご案内します。入金確認後に予約が正式に成立します。サポートが必要な場合は 0903-368-856 またはLINE @mstars までご連絡ください。"],
  "📌 預約須知":["📌 Booking Notes","📌 予約のご案内"],
  "付款後預約方為確定":["Bookings are confirmed only after payment","お支払い後に予約が確定します"],
  "：外部使用者送出預約後，請依專員通知完成付款，款項確認後預約才正式成立。":[": After external users submit a request, please complete payment as instructed by staff; the booking is only confirmed once payment is received.","：外部のお客様は申請送信後、担当者の案内に従ってお支払いください。入金確認後に予約が正式成立します。"],
  "預約一經確認，恕不取消":["Once confirmed, bookings cannot be cancelled","確定後のキャンセルはできません"],
  "；如需更改時段，請提前來電 0903-368-856 或加 LINE @mstars 洽詢。":["; to change a time slot, please call 0903-368-856 or add LINE @mstars in advance.","；時間帯の変更は、事前に 0903-368-856 またはLINE @mstars までご連絡ください。"],
  "3. 不同客戶的預約之間保留 1 小時緩衝時間；進駐／設址客戶享每月贈送時數，超出部分每小時 400 元。":["3. A 1-hour buffer is kept between different customers’ bookings; resident / registered-address customers receive complimentary monthly hours, with NT$400/hour beyond that.","3. 異なるお客様の予約間には1時間のバッファを設けます。入居・住所登記のお客様には毎月の無料時間が付与され、超過分は1時間400元です。"],
  "館別":["Venue","拠点"],
  "姓名 *":["Name *","お名前 *"],
  "電話 *":["Phone *","電話 *"],
  "公司（選填）":["Company (optional)","会社名（任意）"],
  "Email（選填）":["Email (optional)","メール（任意）"],
  "送出預約申請":["Submit Booking Request","予約申請を送信"],
  "綠＝可預約、灰＝已約/緩衝。請點選「開始時段」，再選「時長」。":["Green = available, grey = booked / buffer. Select a start time, then a duration.","緑＝予約可、グレー＝予約済み／バッファ。「開始時間」を選び、次に「時間の長さ」を選択してください。"],
  "時長：":["Duration:","時間の長さ："],
  "＊ 外部客戶預約為「待收款」狀態，款項確認後正式成立；每次最長 3 小時、最短 1 小時、可分段預約。進駐／設址租戶請改用官方 LINE 預約，以使用每月贈送時數。":["* External bookings are “pending payment” and confirmed once payment is received; up to 3 hours and at least 1 hour each time, bookable in segments. Resident / registered-address tenants should book via the official LINE to use their monthly complimentary hours.","※外部のお客様の予約は「入金待ち」となり、入金確認後に成立します。1回あたり最長3時間・最短1時間、分割予約も可能。入居・住所登記のお客様は毎月の無料時間を使うため公式LINEからご予約ください。"],
  "預約一間剛剛好的會議室":["Book a meeting room that fits just right","ちょうど良い会議室を予約"],
  "線上挑選時段即可完成預約，或直接與我們聯繫。":["Pick a time slot online to complete your booking, or contact us directly.","オンラインで時間帯を選んで予約完了、または直接お問い合わせください。"],
  "兩處據點・交通位置":["Two Venues · Location & Access","2つの拠点・アクセス"],
  "獨立辦公室出租 →":["Private Office Rental →","個室オフィス →"],
  /* ── 會議室頁：設備與 FAQ ── */
  "設備與服務":["Facilities & Services","設備・サービス"],
  "高速 Wi-Fi 網路與 24 小時獨立冷氣":["High-speed Wi-Fi and 24-hour independent air conditioning","高速Wi-Fiと24時間個別空調"],
  "多功能事務機（列印、影印、掃描）":["Multifunction printer (print, copy, scan)","複合機（印刷・コピー・スキャン）"],
  "免費咖啡、茶包與飲水、茶水空間":["Free coffee, tea and water, plus a pantry","無料のコーヒー・お茶・お水と給湯スペース"],
  "櫃檯協助接待訪客、郵件代收與 LINE 通知":["Front-desk guest reception, mail handling and LINE notifications","受付での来客対応、郵便受付、LINE通知"],
  "跨館彈性使用，依需求自由調度":["Flexible cross-venue use, arranged as needed","拠点を越えた柔軟な利用、ニーズに応じて調整"],
  "＊ 收費與可預約時段依館別與時段而定，歡迎線上預約或來電 0903-368-856、加 LINE @mstars 洽詢。":["* Fees and available times vary by venue and time slot. Book online or call 0903-368-856 / add LINE @mstars to inquire.","※料金と予約可能時間は拠点・時間帯により異なります。オンライン予約、または0903-368-856・LINE @mstars までお問い合わせください。"],
  "會議室如何預約？":["How do I book a meeting room?","会議室はどう予約しますか？"],
  "可至官網「會議室線上預約」區，於日曆中點選可預約時段直接完成預約，或來電 0903-368-856、加 LINE @mstars 洽詢。":["Use the “Meeting Room Online Booking” section on our website — pick an available slot on the calendar to book directly, or call 0903-368-856 / add LINE @mstars.","公式サイトの「会議室オンライン予約」でカレンダーから空き時間を選んで直接予約するか、0903-368-856・LINE @mstars までご連絡ください。"],
  "非進駐客戶可以租會議室嗎？":["Can non-resident customers rent a meeting room?","入居していなくても会議室を借りられますか？"],
  "可以，會議室開放對外租借。世貿館提供會議室租借服務，歡迎來電或線上洽詢時段與費用。":["Yes, meeting rooms are open for public rental. The WTC branch offers meeting-room rental — call or inquire online about times and fees.","はい、会議室は一般の方にもレンタル可能です。世貿館で会議室レンタルを提供しています。時間・料金はお電話またはオンラインでお問い合わせください。"],
  "信義館客戶可以使用世貿館會議室嗎？":["Can Xinyi members use the WTC meeting room?","信義館のお客様は世貿館の会議室を使えますか？"],
  "可以。辰星提供跨館彈性使用，信義館進駐客戶可預約使用世貿館會議室，依需求自由調度。":["Yes. Morning Stars offers flexible cross-venue use; Xinyi members can book the WTC meeting room and arrange it as needed.","はい。辰星は拠点を越えた柔軟な利用を提供しており、信義館の入居のお客様も世貿館の会議室を予約し、必要に応じてご利用いただけます。"],
  "會議室適合哪些用途？":["What is the meeting room suitable for?","会議室はどんな用途に向いていますか？"],
  "適合商務會議、客戶會晤與簡報、面試、教育訓練、小型講座與直播錄影等用途。":["Suitable for business meetings, client meetings and presentations, interviews, training, small seminars, and live streaming or recording.","商談、クライアントとの打合せやプレゼン、面接、研修、小規模セミナー、ライブ配信・録画などに適しています。"],
  /* ── 2026-11-03 會議室並行推廣：世貿館／信義館會議室段、價格頁 FAQ 與預約長度 ── */
  "世貿館會議室：晚上與週末也能開會":["WTC Branch meeting room: evenings and weekends welcome","世貿館の会議室：夜間・週末も利用できます"],
  "每日 09:00–21:00 可預約，週六、週日與國定假日也開放，是兩館中唯一可在晚間與假日使用的會議室。":["Bookable daily 09:00–21:00, including Saturdays, Sundays and national holidays — the only one of our two meeting rooms available in the evening and on holidays.","毎日09:00〜21:00に予約でき、土日・祝日も利用可能。両館のうち夜間と休日に使えるのはこの会議室だけです。"],
  "週末、國定假日全天與平日 18:00–21:00 都是離峰時段，每小時 300 元。":["Weekends and national holidays (all day) and weekdays 18:00–21:00 are off-peak, at NT$300 per hour.","週末・祝日の終日と平日18:00〜21:00はオフピーク時間帯で、1時間300元です。"],
  "可容納 6–8 人，適合客戶洽談、面試、小型簡報與教育訓練。":["Seats 6–8 people; suitable for client meetings, interviews, small presentations and training sessions.","6〜8名収容。商談、面接、小規模なプレゼンや研修に適しています。"],
  "備有 75 吋電視與 HDMI 線（附轉接頭），筆電接上即可投放畫面；沒有投影機與白板，玻璃牆可用白板筆書寫。":["Equipped with a 75-inch TV and HDMI cable (adapters provided) so you can share your laptop screen; there is no projector or whiteboard, but you can write on the glass wall with whiteboard markers.","75インチテレビとHDMIケーブル（変換アダプター付き）を備え、ノートPCをつなぐだけで画面を映せます。プロジェクターとホワイトボードはありませんが、ガラス壁にホワイトボードマーカーで書き込めます。"],
  "捷運台北 101／世貿站 1 號出口步行約 5 分鐘，鄰近台北世界貿易中心，展覽期間臨時開會很方便。":["About a 5-minute walk from Exit 1 of Taipei 101/World Trade Center MRT Station and close to the Taipei World Trade Center — convenient for last-minute meetings during exhibitions.","MRT台北101／世貿駅 1番出口から徒歩約5分、台北世界貿易センターのすぐ近くで、展示会期間中の急な打ち合わせにも便利です。"],
  "線上可查即時空檔並試算費用：":["Check live availability and estimate the cost online: ","空き状況の確認と料金の試算はオンラインで："],
  "查看會議室空檔 →":["View meeting room availability →","会議室の空き状況を見る →"],
  "獨立辦公室租金含水電管理、辦公桌椅、空間設施與公司登記地址，租戶並可":["Private office rent includes utilities and management, desks and chairs, facilities and a registered company address, and tenants can ","個室オフィスの賃料には水道光熱・管理費、デスク・椅子、設備および会社登記住所が含まれ、入居者は"],
  "信義館會議室：上班日的商務會議":["Xinyi Branch meeting room: business meetings on working days","信義館の会議室：平日のビジネスミーティングに"],
  "上班日（週一至週五）10:00–18:00 可預約，適合客戶會議、面試與小型簡報。":["Bookable on business days (Monday to Friday) 10:00–18:00; suitable for client meetings, interviews and small presentations.","平日（月〜金）10:00〜18:00に予約でき、商談、面接、小規模なプレゼンに適しています。"],
  "平日 12:00 前為離峰時段，每小時 300 元；其他時段每小時 400 元。":["Weekdays before 12:00 are off-peak at NT$300 per hour; other times are NT$400 per hour.","平日12:00前はオフピークで1時間300元、それ以外の時間帯は1時間400元です。"],
  "可容納 6–8 人；信義館會議室沒有投影機、白板與顯示設備，需要螢幕投放畫面請改約世貿館。":["Seats 6–8 people; the Xinyi meeting room has no projector, whiteboard or display, so please book the WTC Branch if you need a screen.","6〜8名収容。信義館の会議室にはプロジェクター、ホワイトボード、ディスプレイがないため、画面が必要な場合は世貿館をご予約ください。"],
  "週末、國定假日與平日 18:00 後大樓門禁關閉，不開放預約；需要晚間或假日開會請改約世貿館。":["The building is closed on weekends, national holidays and after 18:00 on weekdays, so bookings are not available then; for evening or holiday meetings please book the WTC Branch.","週末・祝日および平日18:00以降はビルが閉館するため予約できません。夜間や休日の会議は世貿館をご予約ください。"],
  "捷運六張犁站步行約 6 分鐘；承租客戶可使用每月贈送的會議室時數。":["About a 6-minute walk from Liuzhangli MRT Station; tenants can use their monthly complimentary meeting room hours.","MRT六張犁駅から徒歩約6分。ご契約者は毎月の無料会議室時間をご利用いただけます。"],
  "獨立辦公室的月租含水電管理、辦公桌椅、空間設施與公司登記地址，租戶另可免費使用會議室；共享座位月繳方案不含公司登記地址。押金兩個月，退租點交且無欠費後全額退還。":["Private office monthly rent includes utilities and management, desks and chairs, facilities and a registered company address, and tenants can use the meeting room free of charge; the monthly shared-desk plan does not include a registered company address. The deposit is two months' rent and is refunded in full after move-out inspection if there are no outstanding fees.","個室オフィスの月額賃料には水道光熱・管理費、デスク・椅子、設備および会社登記住所が含まれ、会議室も無料でご利用いただけます。シェアデスクの月払いプランには会社登記住所は含まれません。保証金は2か月分で、退去時の確認後に未払いがなければ全額返金します。"],
  "預約長度":["Booking length","予約時間"],
  "單次 1–3 小時":["1–3 hours per booking","1回1〜3時間"],
  "以小時為單位，可分段預約；不同客戶之間保留 30 分鐘整理時間。":["Booked by the hour; you can book in separate blocks, and 30 minutes are kept free between different customers for tidying up.","1時間単位で、分けて予約することもできます。異なるお客様の間には30分の準備時間を設けています。"],
  "辰星會議室租一小時多少錢？":["How much does a Morning Stars meeting room cost per hour?","辰星の会議室は1時間いくらですか？"],
  "一般時段每小時 400 元（含稅）。離峰時段每小時 300 元。離峰包含：週六、週日與國定假日全天，以及平日 12:00 前（兩館皆適用）與世貿館平日 18:00–21:00。離峰套票 10 小時 2,800 元。":["NT$400 per hour at standard times (tax included) and NT$300 per hour off-peak. Off-peak covers all day Saturday, Sunday and national holidays, weekdays before 12:00 (both branches) and weekdays 18:00–21:00 at the WTC Branch. An off-peak pass of 10 hours costs NT$2,800.","通常時間帯は1時間400元（税込）、オフピークは1時間300元です。オフピークは土日・祝日の終日、平日12:00前（両館共通）、世貿館の平日18:00〜21:00です。オフピーク回数券は10時間2,800元です。"],
  "信義館與世貿館的會議室皆可容納 6 至 8 人。10 人以上的場次建議另尋較大場地。":["The meeting rooms at both the Xinyi and WTC branches seat 6 to 8 people. For groups of 10 or more, we recommend a larger venue.","信義館・世貿館の会議室はいずれも6〜8名収容です。10名以上の場合はより広い会場をおすすめします。"],
  "會議室的開放時間？":["What are the meeting room hours?","会議室の利用時間は？"],
  "世貿館每日 09:00–21:00。信義館限上班日 10:00–18:00，因為信義館大樓平日 18:00 後與週末例假日門禁關閉、無法進入。":["WTC Branch: daily 09:00–21:00. Xinyi Branch: business days 10:00–18:00 only, because the Xinyi building is closed after 18:00 on weekdays and on weekends and holidays.","世貿館は毎日09:00〜21:00。信義館は平日10:00〜18:00のみで、信義館のビルは平日18:00以降と週末・祝日は閉館し入館できないためです。"],
  "承租客戶有免費時數嗎？":["Do tenants get free hours?","契約者に無料時間はありますか？"],
  "有。借址登記客戶每月贈 6 小時，獨立座位客戶每月贈 20 小時，皆為當月計、不累積至次月；辦公室租戶免費使用。超出贈送時數的部分依前述費率計算。":["Yes. Address registration clients get 6 free hours a month and dedicated desk clients get 20, counted per calendar month with no rollover; private office tenants use the room free of charge. Hours beyond the free allowance are charged at the rates above.","はい。住所登記のお客様は毎月6時間、固定席のお客様は毎月20時間が無料で、当月限り・翌月への繰り越しはありません。個室オフィスの入居者は無料でご利用いただけます。無料時間を超えた分は上記料金で計算します。"],
  "可以，以一小時為最小單位；單次最長 3 小時，需要更久可分段預約，不同客戶之間保留 30 分鐘整理時間。":["Yes, one hour is the minimum unit; a single booking is up to 3 hours, and you can book separate blocks if you need longer, with 30 minutes kept free between different customers.","はい、最小単位は1時間です。1回の予約は最長3時間で、それ以上必要な場合は分けて予約でき、異なるお客様の間には30分の準備時間を設けています。"],
  "會議室可以辦兒童課程或親子活動嗎？":["Can the meeting room be used for children's classes or family activities?","会議室で子ども向け教室や親子イベントはできますか？"],
  "不行。基於消防與保險考量，會議室僅提供商務用途與成人活動使用，不接受兒童課程、親子活動、托育與補習班。":["No. For fire-safety and insurance reasons, the meeting rooms are for business use and adult activities only; children's classes, family activities, childcare and cram schools are not accepted.","できません。消防と保険の観点から、会議室はビジネス用途と成人向けの活動に限っており、子ども向け教室、親子イベント、託児、学習塾はお受けしていません。"],
  "可以先看場地嗎？":["Can I see the space first?","事前に見学できますか？"],
  "本頁資訊為辰星商務中心營運實務，更新日期 2026-11-03。價格皆為含稅價。實際檔期以系統顯示為準。｜相關頁面：":["This page reflects Morning Stars Business Center's current practice, last updated 2026-11-03. All prices include tax. Actual availability is as shown in the booking system. | Related pages: ","本ページの情報は辰星商務中心の運営実務に基づき、2026-11-03 に更新しました。価格はすべて税込です。実際の空き状況はシステムの表示をご確認ください。｜関連ページ："],
  /* ── 隱私權政策 privacy-policy（以中文版為準）── */
  "← 返回辰星官網":["← Back to Morning Stars","← 辰星サイトへ戻る"],
  "＊ 本政策以中文版為準；英文與日文版本僅供參考。":["* The Chinese version of this Policy shall prevail; the English and Japanese versions are for reference only.","※本ポリシーは中国語版を正本とします。英語・日本語版は参考用です。"],
  "辰星管理顧問有限公司 ・ 辰星商務中心 Morning Stars":["Morning Stars Management Consulting Co., Ltd. · Morning Stars Business Center","辰星管理顧問有限公司・辰星商務中心 Morning Stars"],
  "辰星管理顧問有限公司暨其所營運之辰星商務中心（以下合稱「本單位」）重視您的個人資料與隱私權。為使您安心使用本網站及本單位之各項服務，謹依據《個人資料保護法》相關規定，說明本單位蒐集、處理及利用您個人資料之方式及您所得行使之權利如下。":["Morning Stars Management Consulting Co., Ltd. and the Morning Stars Business Center it operates (together, “we” or “the Company”) value your personal data and privacy. So that you can use this website and our services with confidence, we explain below — in accordance with Taiwan’s Personal Data Protection Act — how we collect, process and use your personal data, and the rights you may exercise.","辰星管理顧問有限公司および同社が運営する辰星商務中心（以下「当社」）は、お客様の個人情報とプライバシーを尊重します。本ウェブサイトおよび当社の各種サービスを安心してご利用いただけるよう、台湾「個人資料保護法」の関連規定に基づき、当社による個人情報の収集・処理・利用の方法、およびお客様が行使できる権利を以下のとおりご説明します。"],
  "一、蒐集之目的與範圍":["1. Purpose and Scope of Collection","一、収集の目的と範囲"],
  "本單位於提供商務中心、辦公室租賃、借址登記（虛擬辦公室）、會議室預約、諮詢與聯繫等服務之必要範圍內，蒐集、處理及利用您所提供之個人資料（例如：姓名、稱謂、聯絡電話、電子郵件及您於表單中填寫之諮詢內容）。":["Within the scope necessary to provide our business-center, office-rental, registered-address (virtual office), meeting-room booking, consultation and contact services, we collect, process and use the personal data you provide (for example: name, title, contact phone, email, and the inquiry content you enter in our forms).","当社は、ビジネスセンター、オフィス賃貸、住所登記（バーチャルオフィス）、会議室予約、相談・連絡などのサービス提供に必要な範囲で、お客様が提供する個人情報（例：氏名、敬称、連絡先電話、メール、フォームにご記入の相談内容）を収集・処理・利用します。"],
  "二、個人資料之利用":["2. Use of Personal Data","二、個人情報の利用"],
  "本單位將於上述蒐集目的之必要範圍內，利用您的個人資料進行服務聯繫、需求回覆、預約安排及客戶關係管理。利用之期間、地區及對象以達成蒐集目的之必要範圍為限。":["Within the scope necessary for the above purposes, we use your personal data for service communication, responding to your needs, booking arrangements and customer relationship management. The period, region and recipients of such use are limited to what is necessary to achieve the collection purpose.","当社は、上記の収集目的に必要な範囲で、お客様の個人情報をサービス連絡、ご要望への回答、予約手配、顧客関係管理に利用します。利用の期間・地域・対象は、収集目的の達成に必要な範囲に限られます。"],
  "三、資料之保護與第三人揭露":["3. Data Protection and Disclosure to Third Parties","三、情報の保護と第三者への開示"],
  "本單位採取合理之安全措施保護您的個人資料。除經您同意，或依法令規定、主管機關合法要求者外，本單位不會於未經您同意之情形下，將您的個人資料提供予第三人。":["We take reasonable security measures to protect your personal data. Except with your consent, or as required by law or by a lawful request from a competent authority, we will not provide your personal data to third parties without your consent.","当社は、お客様の個人情報を保護するため合理的な安全措置を講じます。お客様の同意がある場合、または法令の定めや所管官庁の適法な要求による場合を除き、お客様の同意なく第三者に個人情報を提供することはありません。"],
  "四、您的權利":["4. Your Rights","四、お客様の権利"],
  "您得依《個人資料保護法》第三條規定，向本單位行使查詢、請求閱覽、請求製給複製本、請求補充或更正、請求停止蒐集、處理或利用，以及請求刪除個人資料之權利。如您不同意提供相關個人資料，可能影響本單位提供完整服務之能力。":["Under Article 3 of the Personal Data Protection Act, you may exercise the rights to inquire about, request to review, request a copy of, request supplementation or correction of, request to stop the collection, processing or use of, and request deletion of your personal data. If you do not agree to provide the relevant personal data, this may affect our ability to provide complete services.","お客様は「個人資料保護法」第3条に基づき、個人情報の照会、閲覧の請求、複製本の交付請求、補充・訂正の請求、収集・処理・利用の停止請求、および削除請求の権利を行使できます。関連する個人情報の提供に同意いただけない場合、当社が完全なサービスを提供できないことがあります。"],
  "五、政策修訂":["5. Policy Amendments","五、ポリシーの改定"],
  "本單位將因應法令、技術或服務之調整，適時修訂本隱私權政策，並於本網站公告，不另行個別通知。":["We may amend this Privacy Policy from time to time in response to changes in law, technology or services, and will announce such amendments on this website without separate individual notice.","当社は、法令・技術・サービスの変更に応じて本ポリシーを随時改定し、本ウェブサイト上で告知します。個別の通知は行いません。"],
  "六、聯絡方式":["6. Contact","六、お問い合わせ"],
  "如您對本隱私權政策或個人資料之相關事宜有任何疑問，歡迎與我們聯繫。":["If you have any questions about this Privacy Policy or matters relating to your personal data, please feel free to contact us.","本プライバシーポリシーや個人情報に関するご質問がございましたら、お気軽にお問い合わせください。"],
  "地址：台北市信義區基隆路二段 145 號 10 樓":["Address: 10F, No.145, Sec.2, Keelung Rd., Xinyi Dist., Taipei","住所：台北市信義区基隆路二段145号10階"]
  };
  /* === office-guide.html 英日翻譯（自動補充）=== */
  Object.assign(T, {"辰星商務中心": ["Morning Stars", "辰星商務中心"], "台北信義區辦公空間怎麼選？": ["How to Choose an Office in Taipei’s Xinyi District", "台北・信義区でオフィスを選ぶには？"], "先看「是否需要登記地址、固定空間、使用人數與頻率」，不用被方案名稱繞暈。": ["Start with whether you need a registered address, a fixed space, and how many people will use it and how often — no need to get lost in plan names.", "まず「住所登記が必要か、固定スペースが必要か、利用人数と頻度」を確認しましょう。プラン名に惑わされる必要はありません。"], "／ 辦公方案選擇指南": ["/ Office Plan Selection Guide", "／ オフィスプラン選びガイド"], "快速答案：": ["Quick answer:", "かんたんな答え："], "只需要公司地址，選借址登記；需要每天固定使用、可上鎖的空間，選獨立辦公室；工作頻率不固定，選共享座位；只為開會、面試或接待客戶，按小時計費的會議室最省。": ["If you only need a company address, choose Registered Address; if you need a lockable space for daily use, choose a Private Office; if your schedule is irregular, choose a Shared Desk; and if you only need to hold meetings, interviews or client visits, an hourly Meeting Room is the most economical.", "会社の住所だけが必要なら住所登記、毎日使う施錠可能なスペースが必要なら個室オフィス、利用頻度が不定ならシェアデスク、会議・面接・来客対応だけなら時間貸しの会議室が最もお得です。"], "四種方案快速比較": ["Quick Comparison of the Four Plans", "4つのプランをかんたん比較"], "方案": ["Plan", "プラン"], "最適合": ["Best for", "こんな方に"], "參考費用": ["Reference Price", "参考料金"], "固定空間": ["Fixed Space", "固定スペース"], "登記地址": ["Registered Address", "登記住所"], "成立公司、接收信件，但不需要每天進辦公室": ["Setting up a company and receiving mail, without needing to come to the office every day", "会社設立・郵便受取が必要だが、毎日オフィスに通う必要はない方"], "年繳 NT$18,000 起": ["From NT$18,000 / year", "年額 NT$18,000〜"], "否": ["No", "なし"], "是": ["Yes", "あり"], "1–8 人團隊，需要安靜、固定且可上鎖的辦公空間": ["Teams of 1–8 needing a quiet, fixed and lockable office space", "静かで固定・施錠可能なオフィスが必要な1〜8名のチーム"], "月租 NT$11,000 起": ["From NT$11,000 / month", "月額 NT$11,000〜"], "可洽詢": ["On request", "要相談"], "自由工作者、短期專案、使用日期不固定": ["Freelancers, short-term projects, or irregular usage days", "フリーランス・短期プロジェクト・利用日が不定の方"], "月租 NT$4,500 起": ["From NT$4,500 / month", "月額 NT$4,500〜"], "共享": ["Shared", "共有"], "可另購": ["Available as add-on", "別途購入可"], "商務會議、面試、顧問諮詢、臨時客戶會晤": ["Business meetings, interviews, consulting sessions or ad-hoc client meetings", "商談・面接・コンサル相談・臨時の来客対応"], "每小時 NT$400": ["NT$400 / hour", "1時間 NT$400"], "按時段": ["By the hour", "時間単位"], "以上為起始價格，實際方案依館別、房型、租期與當下空房狀況確認；預約前可先由專員協助評估。": ["The above are starting prices; the actual plan depends on the branch, room type, lease term and current availability. A staff member can help assess your needs before booking.", "上記は開始価格です。実際のプランは拠点・部屋タイプ・契約期間・空室状況により確定します。ご予約前にスタッフが評価いたします。"], "依需求做決定": ["Decide by Your Needs", "ニーズで選ぶ"], "我要成立公司，但平常在家工作": ["I want to set up a company but usually work from home", "会社を設立したいが、普段は在宅で働く"], "選擇": ["Choose", "選択："], "，取得信義區公司登記地址，同時由專人代收信件、包裹並通知。": [" — get a company registration address in Xinyi, with staff receiving your mail and parcels and notifying you.", "——信義区の会社登記住所を取得し、スタッフが郵便・荷物を受け取ってお知らせします。"], "團隊需要每天上班與接待客戶": ["My team needs to work on-site daily and receive clients", "チームが毎日出社し、来客対応も必要"], "，保有安靜與隱私，也能使用公共空間及辦公設備。": [" — keep quiet and privacy while also using the common areas and office facilities.", "——静けさとプライバシーを保ちつつ、共用スペースやオフィス設備も利用できます。"], "每週只進辦公室幾天": ["I only come to the office a few days a week", "週に数日だけオフィスに来る"], "共享座位較有彈性，適合自由工作者、外派同仁及短期專案，不必負擔整間辦公室租金。": ["A Shared Desk is more flexible — ideal for freelancers, off-site staff and short-term projects, without paying for a whole office.", "シェアデスクは柔軟で、フリーランス・外勤スタッフ・短期プロジェクトに最適。オフィス一室分の家賃は不要です。"], "只需要專業的會談場地": ["I just need a professional space to meet", "商談用のプロフェッショナルな場所だけが必要"], "直接": ["Simply", "そのまま"], "線上查看會議室空檔": ["check meeting room availability online", "会議室の空き状況をオンラインで確認"], "，按小時計費；兩館皆可預約。": [" — billed by the hour; bookable at both branches.", "——時間単位で課金。両拠点で予約可能です。"], "兩館怎麼選？": ["Which Branch to Choose?", "どちらの拠点を選ぶ？"], "台北市信義區基隆路二段 145 號 10 樓，近捷運六張犁站。適合重視日常辦公機能、希望往返信義與大安區方便的團隊。": ["10F, No.145, Sec.2, Keelung Rd., Xinyi Dist., Taipei — near Liuzhangli MRT. Ideal for teams valuing everyday office convenience and easy access between Xinyi and Da’an.", "台北市信義区基隆路二段145号10階、MRT六張犁駅近く。日常のオフィス機能を重視し、信義・大安エリアの往来が便利なチームに最適。"], "查看信義館實景 →": ["See the Xinyi Branch →", "信義館の実景を見る →"], "台北市信義區基隆路一段 398 號 4 樓，近捷運台北 101／世貿站。適合常到 101、世貿或市政府周邊洽公的團隊。": ["4F, No.398, Sec.1, Keelung Rd., Xinyi Dist., Taipei — near Taipei 101 / WTC MRT. Ideal for teams often doing business around Taipei 101, the WTC or City Hall.", "台北市信義区基隆路一段398号4階、MRT台北101／世貿駅近く。101・世貿・市政府周辺での業務が多いチームに最適。"], "查看世貿館實景 →": ["See the WTC Branch →", "世貿館の実景を見る →"], "只需要公司登記地址，該選哪個方案？": ["I only need a company registration address — which plan should I choose?", "会社の登記住所だけが必要です。どのプランを選べばいい？"], "若平常不需要固定辦公桌，借址登記最合適。方案年繳 NT$18,000 起，包含登記地址、郵件包裹代收與 LINE 到件通知。": ["If you don’t need a fixed desk, Registered Address is the best fit. Plans start from NT$18,000/year and include the registered address, mail and parcel handling, and LINE arrival notifications.", "固定席が不要なら住所登記が最適です。年額 NT$18,000〜で、登記住所・郵便荷物の受取・LINE到着通知が含まれます。"], "一至八人的團隊適合哪種辦公空間？": ["Which office space suits a team of one to six?", "1〜8名のチームに合うオフィスは？"], "需要固定、可上鎖且能接待客戶的空間，可選獨立辦公室；實際價格依館別、坪數與空房狀況報價。": ["For a fixed, lockable space where you can receive clients, choose a Private Office; the actual price is quoted based on branch, size and availability.", "固定・施錠可能で来客対応もできるスペースなら個室オフィス。実際の価格は拠点・広さ・空室状況によりお見積りします。"], "偶爾開會或面試需要租整月嗎？": ["Do occasional meetings or interviews require a whole-month rental?", "たまの会議や面接に月極契約は必要？"], "不需要。會議室每小時 NT$400，最少 1 小時、每次最多 3 小時，可依空檔分段預約。": ["No. Meeting rooms are NT$400/hour, with a 1-hour minimum and up to 3 hours per booking; you can split bookings by availability.", "いいえ。会議室は1時間 NT$400、最低1時間・1回最大3時間で、空き状況に応じて分割予約できます。"], "可以先參觀再決定嗎？": ["Can I visit before deciding?", "決める前に見学できますか？"], "可以。請透過電話、LINE 或官網表單預約，由專員依人數、用途與預算安排合適館別及房型。": ["Yes. Book by phone, LINE or the website form, and a staff member will arrange a suitable branch and room based on your team size, purpose and budget.", "はい。電話・LINE・公式フォームからご予約ください。人数・用途・予算に応じてスタッフが最適な拠点と部屋をご案内します。"], "資訊更新：2026 年 7 月 6 日": ["Updated: July 6, 2026", "更新日：2026年7月6日"], "還是不確定？讓專員幫你一起算": ["Still unsure? Let our staff work it out with you", "まだ迷う？スタッフが一緒に計算します"], "告訴我們人數、使用頻率與是否需要公司登記，會更快找到剛剛好的方案。": ["Tell us your team size, usage frequency and whether you need company registration, and we’ll find the right plan faster.", "人数・利用頻度・会社登記の要否をお知らせいただければ、ぴったりのプランをすばやくご提案します。"], "免費諮詢／預約參觀": ["Free Consultation / Book a Tour", "無料相談／見学予約"], "撥打 0903-368-856": ["Call 0903-368-856", "0903-368-856 に電話"], "辰星商務中心 Morning Stars": ["Morning Stars", "辰星商務中心 Morning Stars"], "電話 0903-368-856": ["Tel 0903-368-856", "電話 0903-368-856"], "服務時間｜平日 10:00–17:00": ["Hours | Weekdays 10:00–17:00", "営業時間｜平日 10:00–17:00"], "主要導覽": ["Main navigation", "メインナビ"]});

  /* === terms.html 英日翻譯 === */
  Object.assign(T, {"辰星商務中心": ["Morning Stars", "辰星商務中心"], "最後更新日期：2026 年 6 月 28 日": ["Last updated: June 28, 2026", "最終更新日：2026年6月28日"], "歡迎使用辰星商務中心（以下簡稱「本中心」）線上服務系統。當您使用本服務時，即表示您已閱讀、瞭解並同意接受本服務條款之所有內容。若您不同意，請勿使用本服務。": ["Welcome to the Morning Stars (“the Center”) online service system. By using this service, you acknowledge that you have read, understood and agreed to all of these Terms of Service. If you do not agree, please do not use this service.", "辰星商務中心（以下「当センター」）のオンラインサービスシステムへようこそ。本サービスをご利用いただく時点で、本利用規約のすべての内容を読み、理解し、同意したものとみなされます。ご同意いただけない場合はご利用をお控えください。"], "一、服務內容": ["1. Service Content", "一、サービス内容"], "本中心為位於台北市信義區之共享辦公室與商務服務提供者，「辰星商務中心」為品牌名稱，實際營運主體為辰星商務中心有限公司及辰星管理顧問有限公司。本線上系統提供包含共享辦公室租賃、會議室租賃、公司地址登記（借址）等服務之帳號登入、客戶管理與資訊查詢功能。": ["The Center is a provider of shared offices and business services located in Xinyi District, Taipei. “Morning Stars” is the brand name; the operating entities are Morning Stars Business Center Co., Ltd. and Morning Stars Management Consulting Co., Ltd. This online system provides account login, customer management and information lookup for services including shared office rental, meeting room rental and company address registration (registered address).", "当センターは台北市信義区に所在するシェアオフィス・商務サービスの提供者であり、「辰星商務中心」はブランド名です。運営主体は辰星商務中心有限公司および辰星管理顧問有限公司です。本オンラインシステムは、シェアオフィス賃貸・会議室賃貸・会社住所登記（住所登記）などのサービスに関するアカウントログイン、顧客管理、情報照会の機能を提供します。"], "二、帳號與登入": ["2. Account and Login", "二、アカウントとログイン"], "您可透過 Google 帳號登入本系統。您應確保所提供之資訊正確、完整且為最新。": ["You may log in to this system with a Google account. You must ensure the information you provide is accurate, complete and up to date.", "Googleアカウントで本システムにログインできます。ご提供いただく情報は正確・完全かつ最新であることを保証してください。"], "您應妥善保管您的帳號，並對該帳號下之一切活動負責。": ["You must safeguard your account and are responsible for all activity under it.", "アカウントは適切に管理し、当該アカウントで行われるすべての活動について責任を負っていただきます。"], "如發現帳號遭未經授權使用，請立即通知本中心。": ["If you discover any unauthorized use of your account, please notify the Center immediately.", "アカウントの不正利用を発見した場合は、直ちに当センターへご連絡ください。"], "三、使用者義務": ["3. User Obligations", "三、利用者の義務"], "您於使用本服務時，同意遵守中華民國相關法令及本條款，並不從事下列行為：": ["When using this service, you agree to comply with the laws of the Republic of China (Taiwan) and these Terms, and not to engage in the following:", "本サービスの利用にあたり、中華民国（台湾）の関連法令および本規約を遵守し、以下の行為を行わないことに同意します："], "提供虛偽不實之資料": ["Providing false or inaccurate information", "虚偽・不正確な情報の提供"], "侵害本中心或第三人之權利": ["Infringing the rights of the Center or any third party", "当センターまたは第三者の権利の侵害"], "以任何方式干擾、破壞本系統之正常運作或安全": ["Interfering with or damaging the normal operation or security of the system in any way", "いかなる方法であれ、本システムの正常な運用または安全を妨害・破壊する行為"], "利用本服務從事違法或不當之行為": ["Using this service to conduct illegal or improper acts", "本サービスを利用した違法または不適切な行為"], "四、智慧財產權": ["4. Intellectual Property", "四、知的財産権"], "本系統之所有內容，包括但不限於文字、圖像、標誌、介面設計及程式，其著作權及其他智慧財產權均屬本中心或合法權利人所有。未經事前書面同意，您不得重製、散布、改作或為其他侵害權利之利用。": ["All content of this system, including but not limited to text, images, logos, interface design and software, and the copyright and other intellectual property rights therein, belong to the Center or the lawful rights holders. You may not reproduce, distribute, adapt or otherwise use it in an infringing manner without prior written consent.", "本システムのすべてのコンテンツ（文字・画像・ロゴ・インターフェースデザイン・プログラムを含むがこれに限らない）およびその著作権その他の知的財産権は、当センターまたは正当な権利者に帰属します。事前の書面による同意なく、複製・頒布・翻案その他権利を侵害する利用を行うことはできません。"], "五、服務變更與中止": ["5. Changes and Termination of Service", "五、サービスの変更・停止"], "本中心保留隨時新增、修改、暫停或終止本服務全部或一部之權利，且無須事前個別通知。因系統維護、升級或不可抗力等因素導致服務暫時中斷時，本中心不負損害賠償責任。": ["The Center reserves the right to add to, modify, suspend or terminate all or part of the service at any time without prior individual notice. The Center is not liable for damages arising from temporary interruptions caused by system maintenance, upgrades or force majeure.", "当センターは、事前の個別通知なく、本サービスの全部または一部をいつでも追加・変更・停止・終了する権利を留保します。システムメンテナンス・アップグレード・不可抗力などによりサービスが一時的に中断した場合、当センターは損害賠償責任を負いません。"], "六、免責聲明": ["6. Disclaimer", "六、免責事項"], "本服務依「現狀」及「現有」基礎提供。在法令允許之最大範圍內，本中心不就本服務之不中斷、無錯誤或完全符合您之特定需求作任何明示或默示之保證。您使用本服務所生之風險由您自行承擔。": ["This service is provided on an “as is” and “as available” basis. To the maximum extent permitted by law, the Center makes no express or implied warranty that the service will be uninterrupted, error-free or fully meet your specific needs. You use this service at your own risk.", "本サービスは「現状有姿」および「提供可能な範囲」で提供されます。法令が許容する最大限の範囲において、当センターは本サービスの無中断・無誤り・お客様固有のニーズへの完全な適合について、明示または黙示のいかなる保証も行いません。本サービスのご利用に伴うリスクはお客様が負担します。"], "七、個人資料保護": ["7. Personal Data Protection", "七、個人情報の保護"], "本中心對於您個人資料之蒐集、處理與利用，悉依本中心": ["The Center’s collection, processing and use of your personal data is governed by the Center’s", "当センターによるお客様の個人情報の収集・処理・利用は、当センターの"], "辦理。該政策為本服務條款之一部分。": [" Privacy Policy, which forms part of these Terms of Service.", "プライバシーポリシーに従います。同ポリシーは本利用規約の一部を構成します。"], "八、準據法與管轄法院": ["8. Governing Law and Jurisdiction", "八、準拠法および管轄裁判所"], "本服務條款之解釋與適用，以及與本服務有關之爭議，均以中華民國法律為準據法，並以台灣台北地方法院為第一審管轄法院。": ["The interpretation and application of these Terms, and any dispute relating to the service, shall be governed by the laws of the Republic of China (Taiwan), with the Taiwan Taipei District Court as the court of first instance.", "本規約の解釈・適用および本サービスに関する紛争は、中華民国（台湾）法を準拠法とし、台湾台北地方裁判所を第一審の管轄裁判所とします。"], "九、條款修訂": ["9. Amendments", "九、規約の改定"], "本中心保留隨時修訂本服務條款之權利。修訂後將於本頁面公告，並更新「最後更新日期」。您於修訂後繼續使用本服務，即視為同意修訂後之條款。": ["The Center reserves the right to amend these Terms at any time. Amendments will be announced on this page with the “last updated” date revised. Your continued use of the service after an amendment constitutes acceptance of the amended Terms.", "当センターは本規約をいつでも改定する権利を留保します。改定後は本ページで告知し「最終更新日」を更新します。改定後も本サービスを継続してご利用の場合、改定後の規約に同意したものとみなします。"], "十、聯絡我們": ["10. Contact Us", "十、お問い合わせ"], "如您對本服務條款有任何疑問，歡迎與我們聯繫：": ["If you have any questions about these Terms of Service, please feel free to contact us:", "本利用規約についてご不明な点がございましたら、お気軽にお問い合わせください："], "（品牌名稱）": ["(brand name)", "（ブランド名）"], "營運主體：辰星商務中心有限公司（統一編號：83033822）、辰星管理顧問有限公司（統一編號：90867448）": ["Operating entities: Morning Stars Business Center Co., Ltd. (Tax ID: 83033822) and Morning Stars Management Consulting Co., Ltd. (Tax ID: 90867448)", "運営主体：辰星商務中心有限公司（統一番号：83033822）、辰星管理顧問有限公司（統一番号：90867448）"], "電子郵件：": ["Email:", "メール："], "網站：": ["Website:", "ウェブサイト："], "地址：台北市信義區（信義館：基隆路二段 145 號 10 樓／世貿館：基隆路一段 398 號 4 樓）": ["Address: Xinyi District, Taipei (Xinyi Branch: 10F, No.145, Sec.2, Keelung Rd. / WTC Branch: 4F, No.398, Sec.1, Keelung Rd.)", "住所：台北市信義区（信義館：基隆路二段145号10階／世貿館：基隆路一段398号4階）"], "© 2026 辰星商務中心 Morning Stars Business Center. 版權所有。": ["© 2026 Morning Stars Business Center. All rights reserved.", "© 2026 辰星商務中心 Morning Stars Business Center. All rights reserved."], "辰星商務中心 Morning Stars": ["Morning Stars", "辰星商務中心 Morning Stars"]});

  /* === privacy.html 英日翻譯 === */
  Object.assign(T, {"辰星商務中心": ["Morning Stars", "辰星商務中心"], "最後更新日期：2026 年 6 月 28 日": ["Last updated: June 28, 2026", "最終更新日：2026年6月28日"], "辰星商務中心（以下簡稱「本中心」，品牌營運主體為辰星商務中心有限公司及辰星管理顧問有限公司）非常重視您的個人資料保護。本政策說明當您使用本中心的線上服務系統時，我們如何蒐集、處理、利用及保護您的個人資料。請您於使用本服務前詳細閱讀。": ["Morning Stars (“the Center”; operated by Morning Stars Business Center Co., Ltd. and Morning Stars Management Consulting Co., Ltd.) takes the protection of your personal data seriously. This policy explains how we collect, process, use and protect your personal data when you use the Center’s online service system. Please read it carefully before using the service.", "辰星商務中心（以下「当センター」。運営主体は辰星商務中心有限公司および辰星管理顧問有限公司）は、お客様の個人情報保護を重視しています。本ポリシーは、当センターのオンラインサービスシステムをご利用の際に、当社がどのように個人情報を収集・処理・利用・保護するかを説明します。ご利用前に必ずお読みください。"], "一、適用範圍": ["1. Scope", "一、適用範囲"], "本隱私權政策適用於您使用本中心線上系統（包含登入、客戶服務及相關功能）時所涉及之個人資料蒐集、處理與利用。本政策不適用於本中心以外之第三方網站或服務。": ["This Privacy Policy applies to the collection, processing and use of personal data involved when you use the Center’s online system (including login, customer service and related functions). It does not apply to third-party websites or services outside the Center.", "本プライバシーポリシーは、当センターのオンラインシステム（ログイン・顧客サービス・関連機能を含む）のご利用に伴う個人情報の収集・処理・利用に適用されます。当センター以外の第三者のウェブサイトやサービスには適用されません。"], "二、個人資料的蒐集": ["2. Collection of Personal Data", "二、個人情報の収集"], "當您透過 Google 帳號登入本系統時，本中心會在您授權的範圍內蒐集下列資料：": ["When you log in to this system via a Google account, the Center collects the following data within the scope of your authorization:", "Googleアカウントで本システムにログインする際、当センターはお客様が承認した範囲で以下の情報を収集します："], "電子郵件地址（Email）": ["Email address", "メールアドレス（Email）"], "姓名": ["Name", "氏名"], "Google 帳號公開大頭貼": ["Google account public profile photo", "Googleアカウントの公開プロフィール画像"], "聯絡電話（由您主動填寫時）": ["Contact phone (when you provide it)", "連絡先電話（お客様が任意で入力した場合）"], "本中心僅蒐集提供服務所必要之資料，不會向 Google 取得超出上述範圍以外的個人資訊。": ["The Center collects only the data necessary to provide the service and does not obtain from Google any personal information beyond the above scope.", "当センターはサービス提供に必要な情報のみを収集し、上記の範囲を超える個人情報をGoogleから取得することはありません。"], "當您透過本中心官方": ["When you contact us via the Center’s official", "当センター公式の"], "Facebook 粉絲專頁或 Instagram 帳號": ["Facebook Page or Instagram account", "FacebookページまたはInstagramアカウント"], "以私訊（Messenger／Instagram Direct）與我們聯繫時，本中心會蒐集下列資料，用以提供客服回覆：": ["by direct message (Messenger / Instagram Direct), the Center collects the following data to provide customer-service responses:", "を通じてダイレクトメッセージ（Messenger／Instagram Direct）でご連絡いただく際、当センターは顧客対応のために以下の情報を収集します："], "您傳送給本中心的訊息內容（對話文字）": ["The content of messages you send us (conversation text)", "お客様が送信したメッセージ内容（会話テキスト）"], "平台指派的使用者代碼（Facebook Page-Scoped ID／Instagram-Scoped ID），用於辨識同一對話並延續服務": ["The platform-assigned user ID (Facebook Page-Scoped ID / Instagram-Scoped ID), used to identify the same conversation and continue service", "プラットフォームが割り当てるユーザーID（Facebook Page-Scoped ID／Instagram-Scoped ID）。同一の会話を識別しサービスを継続するために使用します"], "您於對話中主動提供的姓名、聯絡電話或需求資訊": ["The name, contact phone or request details you provide during the conversation", "会話中にお客様が任意で提供した氏名・連絡先電話・ご要望の情報"], "本中心僅於您主動來訊後回覆，不會發送未經請求或推銷性質的訊息。": ["The Center only replies after you message us first, and will not send unsolicited or promotional messages.", "当センターはお客様からのメッセージを受けた後にのみ返信し、求められていない、または販売目的のメッセージを送信することはありません。"], "三、個人資料的利用目的": ["3. Purposes of Use", "三、個人情報の利用目的"], "本中心蒐集您的個人資料，係為下列目的：": ["The Center collects your personal data for the following purposes:", "当センターは以下の目的でお客様の個人情報を収集します："], "建立及驗證您的使用者帳號，提供登入服務": ["To create and verify your user account and provide login services", "ユーザーアカウントの作成・認証およびログインサービスの提供"], "提供共享辦公室、會議室租賃、公司地址登記等服務之客戶管理": ["Customer management for services such as shared offices, meeting-room rental and company address registration", "シェアオフィス・会議室賃貸・会社住所登記などのサービスに関する顧客管理"], "與您聯繫、回覆諮詢及處理服務相關事宜": ["To contact you, respond to inquiries and handle service-related matters", "お客様への連絡、お問い合わせへの回答、サービス関連事項の対応"], "依法令規定保存必要之契約與服務紀錄": ["To retain necessary contract and service records as required by law", "法令に基づき必要な契約・サービス記録の保存"], "四、個人資料的保護": ["4. Protection of Personal Data", "四、個人情報の保護"], "本中心採用業界標準之安全措施保護您的個人資料，登入驗證透過 Google OAuth 機制及 Supabase 雲端服務處理，資料傳輸採加密連線（HTTPS）。本中心將盡合理之努力，防止個人資料遭未經授權之存取、竄改或洩漏。": ["The Center uses industry-standard security measures to protect your personal data. Login authentication is handled via Google OAuth and the Supabase cloud service, and data is transmitted over encrypted connections (HTTPS). The Center makes reasonable efforts to prevent unauthorized access, alteration or disclosure of personal data.", "当センターは業界標準のセキュリティ対策でお客様の個人情報を保護します。ログイン認証はGoogle OAuthおよびSupabaseクラウドサービスを通じて処理し、データ通信は暗号化接続（HTTPS）を採用しています。当センターは、個人情報への不正アクセス・改ざん・漏洩を防止するため合理的な努力を行います。"], "五、個人資料的提供與第三方": ["5. Disclosure and Third Parties", "五、個人情報の提供と第三者"], "除下列情形外，本中心不會將您的個人資料提供、交換、出租或出售給任何第三人：": ["Except in the following situations, the Center will not provide, exchange, rent or sell your personal data to any third party:", "以下の場合を除き、当センターはお客様の個人情報を第三者に提供・交換・貸与・販売しません："], "經您事前同意": ["With your prior consent", "お客様の事前の同意がある場合"], "為提供服務所必要，委託之雲端服務或技術服務商（如 Google、Supabase、Meta Platforms，以及協助產生客服回覆之 AI 語言模型服務商）於本中心指示範圍內處理，包含處理您的私訊對話內容以生成回覆": ["Where necessary to provide the service, entrusted cloud or technical service providers (such as Google, Supabase, Meta Platforms, and the AI language-model provider that helps generate customer-service replies) process data within the scope of the Center’s instructions, including processing your direct-message conversation content to generate replies", "サービス提供に必要な範囲で、委託先のクラウド・技術サービス提供者（Google、Supabase、Meta Platforms、および顧客対応の返信生成を支援するAI言語モデル提供者など）が、当センターの指示の範囲内で処理する場合（返信生成のためにダイレクトメッセージの会話内容を処理することを含む）"], "司法機關或主管機關依法令要求提供時": ["When required to be provided by judicial or competent authorities under the law", "司法機関または所管官庁が法令に基づき提供を求める場合"], "六、個人資料的保存期間": ["6. Retention Period", "六、個人情報の保存期間"], "本中心於達成蒐集目的之必要範圍內保存您的個人資料。涉及契約或法令規定者，將依相關法令所定期間保存；逾保存期間者，本中心將予以刪除或匿名化處理。": ["The Center retains your personal data for as long as necessary to achieve the collection purpose. Where contracts or laws apply, data is retained for the period prescribed by the relevant laws; once the retention period expires, the Center will delete or anonymize the data.", "当センターは、収集目的の達成に必要な範囲でお客様の個人情報を保存します。契約または法令に関わるものは、関連法令が定める期間保存し、保存期間を過ぎたものは削除または匿名化します。"], "七、您的權利": ["7. Your Rights", "七、お客様の権利"], "依據《個人資料保護法》，您就本中心保有之您的個人資料得行使下列權利：查詢或請求閱覽、請求製給複製本、請求補充或更正、請求停止蒐集處理利用、請求刪除。如需行使上述權利，請透過下方聯絡方式與本中心聯繫。": ["Under the Personal Data Protection Act, you may exercise the following rights regarding your personal data held by the Center: to inquire or request review, request a copy, request supplementation or correction, request that collection, processing or use be stopped, and request deletion. To exercise these rights, please contact the Center via the contact details below.", "「個人資料保護法」に基づき、当センターが保有するお客様の個人情報について、照会・閲覧請求、複製本の交付請求、補充・訂正の請求、収集処理利用の停止請求、削除請求の権利を行使できます。これらの権利を行使する場合は、下記の連絡先より当センターへご連絡ください。"], "資料刪除：": ["Data deletion:", "データ削除："], "若您希望本中心刪除您透過 Facebook Messenger 或 Instagram 私訊留下的對話資料，可直接於該對話中告知，或以電子郵件": ["If you wish the Center to delete the conversation data you left via Facebook Messenger or Instagram direct message, you may tell us directly in that conversation, or by email", "Facebook MessengerまたはInstagramのダイレクトメッセージで残した会話データの削除をご希望の場合は、その会話で直接お知らせいただくか、メール"], "提出，本中心將於合理期間內刪除您的對話紀錄與相關使用者代碼。": [" to request it, and the Center will delete your conversation records and the related user IDs within a reasonable period.", "にてお申し出ください。当センターは合理的な期間内に会話記録および関連するユーザーIDを削除します。"], "八、Cookie 之使用": ["8. Use of Cookies", "八、Cookieの使用"], "為維持登入狀態及提升服務品質，本系統可能使用必要之 Cookie 或類似技術。您可透過瀏覽器設定管理或停用 Cookie，惟停用後部分功能可能無法正常運作。": ["To maintain your login status and improve service quality, this system may use necessary cookies or similar technologies. You can manage or disable cookies through your browser settings, but some functions may not work properly after disabling them.", "ログイン状態の維持およびサービス品質の向上のため、本システムは必要なCookieまたは類似技術を使用する場合があります。ブラウザ設定でCookieを管理・無効化できますが、無効化後は一部機能が正常に動作しないことがあります。"], "九、政策修訂": ["9. Amendments", "九、ポリシーの改定"], "本中心保留隨時修訂本隱私權政策之權利。修訂後將於本頁面公告，並更新「最後更新日期」。建議您不定期查閱本政策最新內容。": ["The Center reserves the right to amend this Privacy Policy at any time. Amendments will be announced on this page with the “last updated” date revised. We recommend that you review the latest version of this policy from time to time.", "当センターは本プライバシーポリシーをいつでも改定する権利を留保します。改定後は本ページで告知し「最終更新日」を更新します。本ポリシーの最新内容を随時ご確認いただくことをお勧めします。"], "十、聯絡我們": ["10. Contact Us", "十、お問い合わせ"], "如您對本隱私權政策有任何疑問，或欲行使個人資料相關權利，歡迎與我們聯繫：": ["If you have any questions about this Privacy Policy or wish to exercise your personal-data rights, please feel free to contact us:", "本プライバシーポリシーについてご不明な点、または個人情報に関する権利の行使をご希望の場合は、お気軽にお問い合わせください："], "（品牌名稱）": ["(brand name)", "（ブランド名）"], "營運主體：辰星商務中心有限公司（統一編號：83033822）、辰星管理顧問有限公司（統一編號：90867448）": ["Operating entities: Morning Stars Business Center Co., Ltd. (Tax ID: 83033822) and Morning Stars Management Consulting Co., Ltd. (Tax ID: 90867448)", "運営主体：辰星商務中心有限公司（統一番号：83033822）、辰星管理顧問有限公司（統一番号：90867448）"], "電子郵件：": ["Email:", "メール："], "網站：": ["Website:", "ウェブサイト："], "地址：台北市信義區（信義館：基隆路二段 145 號 10 樓／世貿館：基隆路一段 398 號 4 樓）": ["Address: Xinyi District, Taipei (Xinyi Branch: 10F, No.145, Sec.2, Keelung Rd. / WTC Branch: 4F, No.398, Sec.1, Keelung Rd.)", "住所：台北市信義区（信義館：基隆路二段145号10階／世貿館：基隆路一段398号4階）"], "© 2026 辰星商務中心 Morning Stars Business Center. 版權所有。": ["© 2026 Morning Stars Business Center. All rights reserved.", "© 2026 辰星商務中心 Morning Stars Business Center. All rights reserved."], "辰星商務中心 Morning Stars": ["Morning Stars", "辰星商務中心 Morning Stars"]});

  /* === crm.html 英日翻譯 === */
  Object.assign(T, {"辰星商務中心": ["Morning Stars", "辰星商務中心"], "辰星智慧 CRM": ["Morning Stars Smart CRM", "辰星スマートCRM"], "辰星商務中心｜線上客戶管理系統": ["Morning Stars | Online Customer Management System", "辰星商務中心｜オンライン顧客管理システム"], "辰星智慧 CRM 是辰星商務中心推出的線上客戶管理系統，協助企業在單一平台集中管理客戶與日常營運。使用者可透過 Google 帳號安全登入，隨時隨地查詢與管理資料，提升服務效率。": ["Morning Stars Smart CRM is an online customer management system from Morning Stars that helps businesses manage customers and daily operations on a single platform. Users can securely log in with a Google account to look up and manage data anytime, anywhere, improving service efficiency.", "辰星スマートCRMは、辰星商務中心が提供するオンライン顧客管理システムです。単一のプラットフォームで顧客と日常業務を一元管理でき、Googleアカウントで安全にログインして、いつでもどこでもデータの照会・管理を行い、サービス効率を高めます。"], "系統功能": ["Features", "システム機能"], "客戶名單管理": ["Customer List Management", "顧客リスト管理"], "：集中建立與維護客戶資料、聯絡方式與往來紀錄。": [": Centrally create and maintain customer data, contacts and interaction records.", "：顧客データ・連絡先・取引記録を一元的に作成・維持します。"], "預約排程": ["Booking & Scheduling", "予約スケジュール"], "：管理會議室、服務或會面的預約時段，避免重複與時間衝突。": [": Manage booking slots for meeting rooms, services or appointments, avoiding duplicates and conflicts.", "：会議室・サービス・面会の予約枠を管理し、重複や時間の衝突を防ぎます。"], "服務紀錄": ["Service Records", "サービス記録"], "：記錄每位客戶的服務歷程與後續追蹤事項。": [": Record each customer’s service history and follow-up items.", "：各顧客のサービス履歴とフォローアップ事項を記録します。"], "發票與收款": ["Invoicing & Payments", "請求書と入金"], "：開立發票、記錄收款狀態，掌握帳務情形。": [": Issue invoices and record payment status to keep track of accounts.", "：請求書の発行や入金状況の記録で、会計状況を把握します。"], "合約列印": ["Contract Printing", "契約書の印刷"], "：依範本快速產生並列印客戶合約文件。": [": Quickly generate and print customer contract documents from templates.", "：テンプレートから顧客の契約書類をすばやく生成・印刷します。"], "適用對象": ["Who It’s For", "対象"], "辰星智慧 CRM 現階段提供辰星商務中心的進駐客戶與合作企業使用；隨著系統成熟，未來將逐步開放給更多有客戶管理需求的企業與團隊。": ["Morning Stars Smart CRM is currently available to Morning Stars’ resident customers and partner businesses; as the system matures, it will gradually open to more companies and teams with customer-management needs.", "辰星スマートCRMは現段階では辰星商務中心の入居顧客および提携企業向けに提供しています。システムの成熟に伴い、今後は顧客管理を必要とするより多くの企業・チームへ順次開放していきます。"], "以 Google 帳號登入": ["Sign in with Google", "Googleアカウントでログイン"], "為提供安全、便利的登入體驗，本系統支援使用 Google 帳號登入。登入時，本系統僅向 Google 取得下列必要資料：": ["To provide a secure and convenient login experience, this system supports signing in with a Google account. At login, the system obtains only the following necessary data from Google:", "安全で便利なログイン体験を提供するため、本システムはGoogleアカウントでのログインに対応しています。ログイン時、本システムはGoogleから以下の必要な情報のみを取得します："], "電子郵件地址（Email）": ["Email address", "メールアドレス（Email）"], "姓名": ["Name", "氏名"], "Google 帳號公開大頭貼": ["Google account public profile photo", "Googleアカウントの公開プロフィール画像"], "上述資料僅用於：": ["The above data is used only to:", "上記の情報は以下の目的にのみ使用します："], "建立並驗證您的使用者帳號、在系統中識別您的身分，以及提供客戶服務與聯繫": ["create and verify your user account, identify you within the system, and provide customer service and contact", "ユーザーアカウントの作成・認証、システム内でのご本人確認、および顧客対応・連絡の提供"], "。本系統不會向 Google 取得超出上述範圍的個人資訊，亦不會將您的資料用於廣告或出售、出租給第三方。": [". The system does not obtain personal information from Google beyond the above scope, and will not use your data for advertising or sell or rent it to third parties.", "。本システムは上記の範囲を超える個人情報をGoogleから取得せず、お客様のデータを広告に利用したり、第三者に販売・貸与したりすることはありません。"], "關於個人資料蒐集、處理與利用的完整說明，以及使用本服務的權利義務，請參閱：": ["For full details on the collection, processing and use of personal data, and the rights and obligations of using this service, please see:", "個人情報の収集・処理・利用に関する詳細、および本サービス利用における権利義務については、こちらをご覧ください："], "聯絡我們": ["Contact Us", "お問い合わせ"], "（辰星智慧 CRM 系統提供者）": ["(provider of the Morning Stars Smart CRM system)", "（辰星スマートCRMシステム提供者）"], "電子郵件：": ["Email:", "メール："], "電話：0903-368-856　｜　LINE：@mstars": ["Tel: 0903-368-856  |  LINE: @mstars", "電話：0903-368-856　｜　LINE：@mstars"], "官方網站：": ["Official website:", "公式サイト："], "地址：台北市信義區（信義館：基隆路二段 145 號 10 樓／世貿館：基隆路一段 398 號 4 樓）": ["Address: Xinyi District, Taipei (Xinyi Branch: 10F, No.145, Sec.2, Keelung Rd. / WTC Branch: 4F, No.398, Sec.1, Keelung Rd.)", "住所：台北市信義区（信義館：基隆路二段145号10階／世貿館：基隆路一段398号4階）"], "© 2026 辰星商務中心 Morning Stars Business Center. 版權所有。": ["© 2026 Morning Stars Business Center. All rights reserved.", "© 2026 辰星商務中心 Morning Stars Business Center. All rights reserved."], "辰星商務中心 Morning Stars": ["Morning Stars", "辰星商務中心 Morning Stars"]});

  Object.assign(T, {"找不到這個頁面": ["Page Not Found", "ページが見つかりません"], "很抱歉，您要找的頁面不存在或已移動。": ["Sorry, the page you’re looking for doesn’t exist or has moved.", "申し訳ございません。お探しのページは存在しないか、移動されました。"], "歡迎回到辰星商務中心首頁，或直接與我們聯繫。": ["Feel free to return to the Morning Stars homepage, or contact us directly.", "辰星商務中心のトップページに戻るか、直接お問い合わせください。"], "返回首頁": ["Back to Home", "トップへ戻る"], "返回官網 ←": ["Back to Site ←", "サイトに戻る ←"], "交通方式 Transport": ["Transport", "アクセス"], "停車指南 Parking": ["Parking", "駐車場"], "在地圖上開啟 →": ["Open in Maps →", "地図で開く →"], "想親自感受這個空間嗎？歡迎預約參觀。": ["Want to experience this space in person? Book a tour with us.", "この空間を実際に体感しませんか？ぜひ見学をご予約ください。"], "預約參觀 0903-368-856": ["Book a Tour · 0903-368-856", "見学予約 0903-368-856"], "信義館・場館相簿": ["Xinyi Venue · Gallery", "信義館・施設ギャラリー"], "台北市信義區基隆路二段 145 號 10 樓": ["10F, No.145, Sec.2, Keelung Rd., Xinyi Dist., Taipei", "台北市信義区基隆路二段145号10階"], "大門入口・品牌形象牆": ["Main Entrance · Brand Wall", "エントランス・ブランドウォール"], "開放共享區・長桌空間": ["Open Shared Area · Long-Table Space", "オープン共有エリア・ロングテーブル"], "共享長桌・交流空間": ["Shared Long Table · Networking Space", "共有ロングテーブル・交流スペース"], "茶水區・冰箱與飲水設備": ["Pantry · Fridge & Water Station", "給湯コーナー・冷蔵庫と給水設備"], "六人辦公室・臨窗木桌": ["Six-Person Office · Wooden Desk by the Window", "6人用オフィス・窓際の木製デスク"], "八人會議空間・綠意點綴": ["Eight-Person Meeting Space · Green Accents", "8人用会議スペース・グリーンのアクセント"], "臨窗雙人桌・城市景觀": ["Two-Person Desk by the Window · City View", "窓際2人席・シティビュー"], "玻璃隔間辦公區": ["Glass-Partitioned Office Area", "ガラス間仕切りのオフィスエリア"], "公車喬治商職站（基隆路幹線、1、207、254、282、284、292、611、758、935、950、1551）": ["Bus: George Vocational School stop (Keelung Rd. trunk line; 1, 207, 254, 282, 284, 292, 611, 758, 935, 950, 1551)", "バス：喬治商職停留所（基隆路幹線、1、207、254、282、284、292、611、758、935、950、1551）"], "本棟地下 B1：洪橋大樓機械式停車場，月租 4,000 起（洽管理員）": ["Building B1: Hongqiao Bldg. mechanical parking, from NT$4,000/month (ask the manager)", "本館地下B1：洪橋ビル機械式駐車場、月額4,000〜（管理員にお問い合わせ）"], "步行 2 分鐘：俥亭基隆路戶外停車場、USPACE 台哥大電信大樓地下停車場": ["2-min walk: Cheting Keelung Rd. outdoor lot, USPACE Taiwan Mobile Telecom Bldg. underground lot", "徒歩2分：俥亭 基隆路屋外駐車場、USPACE 台湾大哥大テレコムビル地下駐車場"], "附近多處步行 6 分鐘內可達的停車選擇": ["Several parking options within a 6-minute walk nearby", "周辺に徒歩6分以内の駐車場が複数あります"], "© 2026 辰星商務中心 Morning Stars Ltd. · Xinyi Venue Gallery": ["© 2026 Morning Stars Ltd. · Xinyi Venue Gallery", "© 2026 辰星商務中心 Morning Stars Ltd. · Xinyi Venue Gallery"], "世貿館・場館相簿": ["WTC Venue · Gallery", "世貿館・施設ギャラリー"], "台北市信義區基隆路一段 398 號 4 樓": ["4F, No.398, Sec.1, Keelung Rd., Xinyi Dist., Taipei", "台北市信義区基隆路一段398号4階"], "入口招牌・品牌牆": ["Entrance Signage · Brand Wall", "入口サイン・ブランドウォール"], "公共區域・開放空間": ["Common Area · Open Space", "共用エリア・オープンスペース"], "吧台・咖啡點心區": ["Bar Counter · Coffee & Snacks", "バーカウンター・コーヒー＆軽食コーナー"], "六人辦公室・簡約空間": ["Six-Person Office · Minimalist Space", "6人用オフィス・ミニマルな空間"], "會議室・洽談空間": ["Meeting Room · Discussion Space", "会議室・商談スペース"], "會議室・簡報設備": ["Meeting Room · Presentation Equipment", "会議室・プレゼン設備"], "獨立辦公室・玻璃隔間": ["Private Office · Glass Partition", "個室オフィス・ガラス間仕切り"], "臨窗座位・城市景觀": ["Window Seats · City View", "窓際席・シティビュー"], "捷運台北 101／世貿站 1 號出口（步行 5 分鐘）": ["Taipei 101 / WTC MRT, Exit 1 (5-min walk)", "MRT台北101／世貿駅 1番出口（徒歩5分）"], "公車世貿中心（基隆路）站（284、292、611、950、基隆路幹線）": ["Bus: WTC (Keelung Rd.) stop (284, 292, 611, 950, Keelung Rd. trunk line)", "バス：世貿中心（基隆路）停留所（284、292、611、950、基隆路幹線）"], "本棟地下 B1：國際世貿大樓機械式停車場，月租另洽": ["Building B1: International WTC Bldg. mechanical parking, monthly rate on request", "本館地下B1：国際世貿ビル機械式駐車場、月額は別途相談"], "步行 10 分鐘：嘟嘟房世貿站、愛馬屋 101 場、CITY PARKING 台北信基大樓站": ["10-min walk: Toots Park WTC, Aimawu 101 lot, CITY PARKING Taipei Shinkong Bldg.", "徒歩10分：嘟嘟房 世貿駅、愛馬屋 101、CITY PARKING 台北信基ビル"], "© 2026 辰星商務中心 Morning Stars Ltd. · WTC Venue Gallery": ["© 2026 Morning Stars Ltd. · WTC Venue Gallery", "© 2026 辰星商務中心 Morning Stars Ltd. · WTC Venue Gallery"]});  /* 場館相簿(信義/世貿) + 404 分頁附加 2026-07-08 */
  Object.assign(T, {"商務會議、面試、顧問諮詢與臨時客戶會晤。可線上查看空檔並預約，最少 1 小時、每次上限 3 小時。": ["Business meetings, interviews, consulting sessions and ad-hoc client meetings. Check availability and book online — minimum 1 hour, up to 3 hours per booking.", "商談・面接・コンサル相談・臨時の来客対応。空き状況をオンラインで確認して予約可能(最低1時間・1回最大3時間)。"], "每小時 NT$400": ["NT$400 / hour", "1時間 NT$400"]});  /* 首頁費用方案第三卡改會議室 2026-07-08 */
  Object.assign(T, {
    "不適合": ["Not ideal", "不向きな場合"],
    "下一步": ["Next step", "次のステップ"],
    "替代方案": ["Alternative", "代替案"],
    "先判斷：借址登記是不是最適合你？": ["First decide: is a registered address the right fit for you?", "まず確認：住所登記はあなたに合っていますか？"],
    "適合只需要地址與收件": ["Best when you only need an address and mail handling", "住所と郵便受取だけが必要な方に最適"],
    "如果你主要需求是公司登記、營業登記、政府公文與郵件包裹代收，借址登記通常是最精省的開始方式。": ["If your main needs are company registration, tax registration, government mail and parcel handling, a registered address is usually the most cost-efficient way to start.", "主な目的が会社登記、営業登記、行政書類や郵便・荷物の受取であれば、住所登記は最もコストを抑えた始め方です。"],
    "不適合每天固定辦公": ["Not ideal for daily fixed office use", "毎日の固定オフィス利用には不向き"],
    "若你需要每日固定座位、長時間接待客戶、放置設備或讓團隊一起上班，會更建議看獨立辦公室或共享座位。": ["If you need a fixed daily seat, long client visits, equipment storage or a place for your team to work together, a private office or co-working seat is a better fit.", "毎日使う固定席、長時間の来客対応、機材の設置、チームでの勤務が必要な場合は、個室オフィスまたはコワーキング席がおすすめです。"],
    "下一步確認 3 件事": ["Confirm these 3 things next", "次に確認する3つのこと"],
    "公司或行號是否準備設立／變更地址": ["Whether your company or business is ready to register / change address", "会社・事業者の設立または住所変更の予定"],
    "是否需要記帳、報稅或設立協助": ["Whether you need bookkeeping, tax filing or setup support", "記帳・税務申告・設立サポートの必要性"],
    "郵件要自取、通知或另行安排": ["Whether mail should be picked up, notified or handled another way", "郵便物の受取・通知・別途手配の希望"],
    "若你不確定該選借址、共享座位或獨立辦公室，可以直接加 LINE @mstars，告訴我們「是否要登記、是否會來辦公、預計幾人使用」，辰星會協助你快速判斷。": ["If you are unsure whether to choose a registered address, co-working seat or private office, add LINE @mstars and tell us whether you need registration, whether you will work on site, and how many people will use it — we will help you decide quickly.", "住所登記、コワーキング席、個室オフィスのどれを選ぶべきか迷う場合は、LINE @mstars で「登記が必要か、来館して働くか、何名で使うか」をお知らせください。すばやく判断をお手伝いします。"],
    "什麼情況不建議只選借址登記？": ["When is a registered address alone not recommended?", "住所登記だけでは不向きな場合は？"],
    "如果您需要每天固定辦公座位、長時間接待客戶、放置設備或讓團隊一起上班，會更建議選擇共享座位或獨立辦公室；借址登記最適合只需要公司地址、收件與基本商務支援的使用者。": ["If you need a fixed daily seat, long client reception, equipment storage or a place for your team to work together, a co-working seat or private office is more suitable. A registered address is best for users who mainly need a company address, mail handling and basic business support.", "毎日使う固定席、長時間の来客対応、機材の保管、チームで働く場所が必要な場合は、コワーキング席または個室オフィスがより適しています。住所登記は、会社住所・郵便受取・基本的なビジネスサポートが主な目的の方に最適です。"],
    "如果您需要每天固定座位、長時間接待客戶、放置設備或讓團隊一起上班，會更建議選擇共享座位或獨立辦公室；借址登記最適合只需要公司地址、收件與基本商務支援的使用者。": ["If you need a fixed daily seat, long client reception, equipment storage or a place for your team to work together, a co-working seat or private office is more suitable. A registered address is best for users who mainly need a company address, mail handling and basic business support.", "毎日使う固定席、長時間の来客対応、機材の保管、チームで働く場所が必要な場合は、コワーキング席または個室オフィスがより適しています。住所登記は、会社住所・郵便受取・基本的なビジネスサポートが主な目的の方に最適です。"],
    "先判斷：需要獨立辦公室，還是先用其他方案？": ["First decide: do you need a private office, or another plan first?", "まず確認：個室オフィスが必要ですか？それとも別プランから？"],
    "適合固定團隊與接待需求": ["Best for fixed teams and client reception", "固定チームと来客対応に最適"],
    "若你需要每天上班、可上鎖的專屬空間、穩定接待客戶或放置設備，獨立辦公室會比單純共享座位更安心。": ["If you need daily work access, a lockable private space, stable client reception or equipment storage, a private office is more reassuring than a shared seat alone.", "毎日の出勤、施錠できる専用空間、安定した来客対応、機材の設置が必要な場合、共有席だけより個室オフィスの方が安心です。"],
    "還不一定要租整間": ["You may not need a full room yet", "まだ一室を借りなくてもよい場合"],
    "如果只是公司登記，先看借址登記；如果只是偶爾工作或開會，可以先用共享座位或會議室，等需求穩定再升級。": ["If you only need company registration, start with a registered address. If you only work or meet occasionally, start with a co-working seat or meeting room, then upgrade once your needs stabilize.", "会社登記だけなら住所登記から。たまに仕事や会議をするだけなら、まずはコワーキング席や会議室を利用し、ニーズが安定してからアップグレードできます。"],
    "預約參觀前先準備": ["Prepare before booking a tour", "見学予約前に準備すること"],
    "預計使用人數與是否會成長": ["Expected number of users and whether the team will grow", "利用予定人数と今後の増員見込み"],
    "希望開始進駐的日期": ["Your preferred move-in date", "入居開始希望日"],
    "是否需要公司登記與記帳協助": ["Whether you need company registration and bookkeeping support", "会社登記と記帳サポートの必要性"],
    "多數客戶最在意的是「租金是否可控、空間是否夠用、客戶來訪是否體面」。預約參觀時，可直接帶著人數、預算與開始日期來看，會更快找到合適方案。": ["Most customers care most about whether rent is controllable, the space is sufficient, and client visits feel professional. Bring your headcount, budget and start date when touring, and we can match the right plan faster.", "多くのお客様が気にされるのは「賃料を管理できるか、広さは足りるか、来客時にきちんと見えるか」です。見学時に人数・予算・開始日をお知らせいただくと、最適なプランを早く見つけられます。"],
    "什麼情況可以先不用租獨立辦公室？": ["When can I avoid renting a private office for now?", "どんな場合は個室オフィスをまだ借りなくてもよいですか？"],
    "如果您目前只需要公司登記地址，可以先選借址登記；如果只是偶爾辦公或開會，可以先使用共享座位或會議室。等團隊人數、來客頻率或固定辦公需求穩定後，再升級獨立辦公室會更精準。": ["If you currently only need a company registration address, start with a registered address. If you only work or meet occasionally, use a co-working seat or meeting room first. Once team size, client visits or fixed office needs stabilize, upgrading to a private office will be more precise.", "現在必要なのが会社登記住所だけなら、まず住所登記を選べます。たまに仕事や会議をする程度なら、コワーキング席や会議室から始められます。チーム人数、来客頻度、固定オフィスの必要性が安定してから個室オフィスへ移行すると無駄がありません。"],
    "如果目前只需要公司登記地址，可以先選借址登記；如果只是偶爾辦公或開會，可以先使用共享座位或會議室。等團隊人數、來客頻率或固定辦公需求穩定後，再升級獨立辦公室會更精準。": ["If you currently only need a company registration address, start with a registered address. If you only work or meet occasionally, use a co-working seat or meeting room first. Once team size, client visits or fixed office needs stabilize, upgrading to a private office will be more precise.", "現在必要なのが会社登記住所だけなら、まず住所登記を選べます。たまに仕事や会議をする程度なら、コワーキング席や会議室から始められます。チーム人数、来客頻度、固定オフィスの必要性が安定してから個室オフィスへ移行すると無駄がありません。"],
    "先判斷：會議室租借適不適合這次需求？": ["First decide: is meeting room rental right for this need?", "まず確認：今回の用途に会議室レンタルは合っていますか？"],
    "適合短時、正式、需要安靜的場合": ["Best for short, formal and quiet occasions", "短時間・正式・静かな場面に最適"],
    "客戶簡報、顧問諮詢、面試、教育訓練、專案討論與臨時接待，都很適合用小時計費會議室完成。": ["Client presentations, consulting sessions, interviews, training, project discussions and ad-hoc reception are all well suited to hourly meeting-room rental.", "クライアント向けプレゼン、コンサル相談、面接、研修、プロジェクト会議、臨時の来客対応に、時間貸し会議室は最適です。"],
    "不適合當作長期辦公室": ["Not suitable as a long-term office", "長期オフィスとしては不向き"],
    "如果你需要每天固定座位、長時間辦公或團隊駐點，建議改看獨立辦公室；若只需要登記地址，則先看借址登記。": ["If you need a fixed daily seat, long work hours or team presence, consider a private office instead. If you only need a registered address, start with the registered-address plan.", "毎日使う固定席、長時間の業務、チームの常駐が必要な場合は個室オフィスがおすすめです。住所登記だけが必要なら、まず住所登記プランをご覧ください。"],
    "預約前確認 4 件事": ["Confirm these 4 things before booking", "予約前に確認する4つのこと"],
    "日期、開始時間與預計時長": ["Date, start time and expected duration", "日付・開始時間・予定時間"],
    "使用人數與館別偏好": ["Number of attendees and preferred venue", "利用人数と希望拠点"],
    "是否需要接電視（世貿館）或列印": ["Whether you need to connect to the TV (WTC Branch) or print", "テレビ接続（世貿館）や印刷の必要性"],
    "是否為進駐／設址客戶": ["Whether you are a resident / registered-address customer", "入居・住所登記のお客様かどうか"],
    "若你是外部客戶，線上送出後會由專員確認時段與付款；若你已是進駐或設址客戶，請在線上預約時先用 Google 登入，或直接用官方 LINE 預約，以便套用每月贈送時數。": ["If you are an external customer, a staff member will confirm the time slot and payment after you submit online. If you are already a resident or registered-address customer, please sign in with Google when booking online, or book through the official LINE, so your monthly complimentary hours can be applied.", "外部のお客様はオンライン送信後、担当者が時間帯とお支払いを確認します。入居・住所登記のお客様は、毎月の無料時間を適用できるよう、オンライン予約の際に Google でログインするか、公式LINEからご予約ください。"],
    "會議室適合當作長期辦公室嗎？": ["Is a meeting room suitable as a long-term office?", "会議室は長期オフィスとして使えますか？"],
    "不建議。會議室適合短時、正式、需要安靜的會議與接待情境；如果需要每天固定座位、長時間辦公或團隊駐點，會更建議選擇獨立辦公室或共享座位。": ["Not recommended. Meeting rooms are best for short, formal, quiet meetings and reception. If you need a fixed daily seat, long work hours or team presence, a private office or co-working seat is more suitable.", "おすすめしません。会議室は短時間で正式、静かな会議や来客対応に向いています。毎日使う固定席、長時間の業務、チームの常駐が必要な場合は、個室オフィスまたはコワーキング席がより適しています。"]
  });  /* 服務頁決策卡片與 FAQ 補充 2026-07-11 */
  /* ---- 引擎 ---- */

  /* 補齊未收錄字句（2026-08-07 覆蓋率檢查後新增；評論內容、公司名與人名屬專有名詞，刻意不翻） */
  Object.assign(T, {"方案指南": ["Plan Guide", "プランガイド"], "電話": ["Call", "電話"], "預約": ["Book", "予約"], "查詢": ["Search", "検索"], "© 2026 辰星商務中心 Morning Stars Ltd. All rights reserved.": ["© 2026 Morning Stars Ltd. All rights reserved.", "© 2026 Morning Stars Ltd. All rights reserved."], "哪種辦公方案適合你？": ["Which Workspace Is Right for You?", "どのオフィスプランが最適？"], "依照是否需要公司登記、固定空間與使用頻率，先找到方向；價格透明列出，細節再由專員依人數與館別確認。": ["Start with whether you need company registration, a fixed space, and how often you'll use it. Prices are listed transparently; our staff will confirm details based on your team size and preferred branch.", "会社登記の要否・固定スペースの要否・利用頻度から方向性を絞りましょう。料金は明瞭に記載し、詳細は人数と拠点に応じてスタッフが確認します。"], "只需要公司地址": ["Just Need a Company Address", "会社の住所だけ必要"], "適合在家工作、電商或顧問公司，需要信義區登記地址及信件代收。": ["Ideal for home-based workers, e-commerce sellers and consultancies needing a Xinyi registered address with mail handling.", "在宅ワーク・EC・コンサル会社など、信義区の登記住所と郵便受取が必要な方に。"], "借址登記｜年繳 NT$18,000 起 →": ["Registered Address | From NT$18,000/year →", "住所登記｜年額 NT$18,000〜 →"], "需要固定辦公空間": ["Need a Fixed Office", "固定オフィスが必要"], "適合 1–8 人團隊，需要可上鎖、能安靜工作及接待客戶的獨立空間。": ["For teams of 1–8 needing a lockable, quiet private space where clients can be received.", "1〜8名のチームで、施錠でき静かに働き来客対応もできる個室が必要な方に。"], "獨立辦公室｜月租 NT$11,000 起 →": ["Private Office | From NT$11,000/month →", "個室オフィス｜月額 NT$11,000〜 →"], "偶爾開會或面試": ["Occasional Meetings or Interviews", "たまの会議・面接"], "適合商務會議、顧問諮詢與臨時會晤，兩館皆可查看空檔並線上申請。": ["For business meetings, consultations and ad-hoc appointments — check availability and book online at either branch.", "商談・コンサル相談・臨時の面会に。両拠点とも空き状況の確認とオンライン申込が可能です。"], "會議室｜每小時 NT$400 →": ["Meeting Room | NT$400/hour →", "会議室｜1時間 NT$400 →"], "還不確定怎麼選": ["Not Sure Which to Choose", "まだ迷っている"], "一次比較借址、獨立辦公室、共享座位與會議室的差異及適用情境。": ["Compare registered address, private office, shared desk and meeting rooms side by side, with typical use cases.", "住所登記・個室オフィス・シェアデスク・会議室の違いと利用シーンを一度に比較。"], "查看完整辦公方案指南 →": ["See the Full Plan Guide →", "プランガイド全文を見る →"], "閱讀完整比較：費用、用途與兩館差異": ["Read the full comparison: pricing, use cases and branch differences", "詳細比較を読む：料金・用途・拠点の違い"], "辰星信義館與世貿館會議室每小時 NT$400，最少預約 1 小時、每次最多 3 小時，可依空檔分段預約。適合商務會議、面試、顧問諮詢與客戶會晤，外部客戶也可線上申請。": ["Meeting rooms at both the Xinyi and WTC branches cost NT$400 per hour, with a 1-hour minimum and up to 3 hours per session; bookings can be split by availability. Suitable for business meetings, interviews, consultations and client appointments — non-tenants may also apply online.", "信義館・世貿館の会議室は1時間 NT$400、最低1時間・1回最大3時間、空き状況に応じて分割予約も可能です。商談・面接・コンサル相談・来客対応に適し、外部のお客様もオンラインでお申し込みいただけます。"], "3. 開放時間：": ["3. Opening hours:", "3. 開放時間："], "信義館＝上班日（週一至週五）10:00–18:00": ["Xinyi Branch = business days (Mon–Fri) 10:00–18:00", "信義館＝営業日（月〜金）10:00–18:00"], "（大樓門禁管制，假日與晚間無法進出）；世貿館＝每日 09:00–21:00。": ["(building access is restricted; no entry on holidays or in the evening); WTC Branch = daily 09:00–21:00.", "（ビルは入退館管理のため休日・夜間は入館不可）／世貿館＝毎日 09:00–21:00。"], "若您需要台北信義區的公司或行號登記地址，但不需要每天使用固定辦公桌，借址登記通常是成本較低的選擇。辰星年繳 NT$18,000 起，包含登記地址、郵件包裹代收與 LINE 到件通知。": ["If you need a company or business registration address in Taipei's Xinyi District but don't need a desk every day, a registered address is usually the lower-cost option. Morning Stars starts from NT$18,000 per year, including the registered address, mail and parcel handling, and LINE arrival notifications.", "台北・信義区の会社または商号の登記住所が必要だが毎日の固定席は不要という場合、住所登記が低コストな選択肢です。辰星は年額 NT$18,000〜で、登記住所・郵便荷物の受取・LINE到着通知を含みます。"], "🔎 先查：你的行業能不能借址登記？": ["🔎 Check first: can your industry use a registered address?", "🔎 まず確認：あなたの業種は住所登記できる？"], "輸入您的行業或營業項目，立即看「可辦／需附條件／不建議」與原因。": ["Enter your industry or business scope to see instantly whether it is eligible, conditional or not recommended — and why.", "業種または営業項目を入力すると「可／条件付き／非推奨」と理由がすぐ分かります。"], "您的行業／營業項目": ["Your industry / business scope", "業種／営業項目"], "※ 實務參考，非稅務／法律意見，個案以會計師或國稅局認定為準。完整說明頁：": ["※ For practical reference only, not tax or legal advice. Individual cases are determined by your accountant or the National Taxation Bureau. Full details:", "※ 実務上の参考であり、税務・法律上の助言ではありません。個別案件は会計士または国税局の判断によります。詳細ページ："], "公司登記可行性檢核 →": ["Company Registration Eligibility Check →", "会社登記の可否チェック →"], "一至八人團隊若需要每天固定使用、可上鎖並能接待客戶的空間，獨立辦公室比共享座位合適。辰星月租 NT$11,000 起，包含公共空間、辦公設備與基本服務，實際依館別、坪數及空房狀況報價。": ["For teams of one to eight who need daily use of a lockable space where clients can be received, a private office suits better than a shared desk. Morning Stars starts from NT$11,000 per month, including common areas, office equipment and basic services; the actual quote depends on branch, size and availability.", "1〜8名のチームが毎日利用でき、施錠可能で来客対応もできるスペースが必要なら、シェアデスクより個室オフィスが適しています。辰星は月額 NT$11,000〜、共用スペース・オフィス設備・基本サービスを含み、実際の見積は拠点・広さ・空室状況によります。"]});

  /* 第二批補齊（registration-check／privacy-policy／相簿）2026-08-07 */
  Object.assign(T, {"公司登記可行性檢核": ["Company Registration Eligibility Check", "会社登記の可否チェック"], "登記可行性檢核": ["Registration Eligibility Check", "登記可否チェック"], "先查再登記。": ["Check before you register.", "登記の前にチェック。"], "輸入您的行業或營業項目，立即了解是否適合用辰星地址辦理公司設址（借址）登記。同業常來者不拒、兩年後被國稅局駁回；辰星選擇一開始就跟您講清楚。": ["Enter your industry or business scope to see straight away whether it is suitable for company registration at a Morning Stars address. Others in this trade often accept anyone and the client is rejected by the tax bureau two years later; we would rather be clear with you from the start.", "業種または営業項目を入力すると、辰星の住所での会社登記（住所登記）に適しているかがすぐ分かります。同業では誰でも受け入れ、2年後に国税局から却下される例もあります。辰星は最初から正直にお伝えします。"], "※ 本工具為實務參考，非稅務或法律意見。台灣沒有法律「明文禁止借址登記」；能否通過取決於①目的事業主管機關對特許業是否要求實體場所／專任人員，②國稅局稽徵實務對稅額結構或需實地查核行業的認定。實際個案仍以會計師、記帳士或所屬稽徵機關（辰星兩館為財政部臺北國稅局信義分局）認定為準。資料版本 2026-07。": ["※ This tool is for practical reference only and is not tax or legal advice. No Taiwanese law expressly prohibits registered-address registration; approval depends on (1) whether the competent authority requires physical premises or dedicated staff for licensed industries, and (2) how the National Taxation Bureau assesses the tax structure or industries requiring on-site inspection. Individual cases are determined by your accountant, bookkeeper or the competent tax office (for both Morning Stars branches, the Xinyi Branch of the Taipei National Taxation Bureau). Data version 2026-07.", "※ 本ツールは実務上の参考であり、税務・法律上の助言ではありません。台湾では住所登記を明文で禁止する法律はありません。可否は①許認可業種について所管官庁が実体的な場所や専任人員を求めるか、②国税局の徴収実務における税額構造や実地調査が必要な業種の判断、によります。個別案件は会計士・記帳士または所轄税務署（辰星の両拠点は財政部台北国税局信義分局）の判断によります。データ版：2026-07。"], "三、社群平台私訊之資料處理（Facebook／Instagram）": ["3. Handling of Direct Messages on Social Platforms (Facebook / Instagram)", "三、SNSダイレクトメッセージのデータ処理（Facebook／Instagram）"], "當您透過本單位官方 Facebook 粉絲專頁或 Instagram 帳號以私訊（Messenger／Instagram Direct）與我們聯繫時，本單位會蒐集您傳送之訊息內容、平台指派之使用者代碼（Facebook Page-Scoped ID／Instagram-Scoped ID），以及您於對話中主動提供之姓名與聯絡方式，用以辨識對話、提供客服回覆，並於必要時轉由專員接續處理。本單位僅於您主動來訊後回覆，不會發送未經請求或推銷性質之訊息。為即時產生回覆，前述對話內容可能由本單位委託之雲端及 AI 語言模型服務商（含 Meta Platforms）於本單位指示之範圍內處理。您可隨時於對話中告知，或以電子郵件": ["When you contact us by direct message (Messenger / Instagram Direct) via our official Facebook Page or Instagram account, we collect the content of your messages, the platform-assigned user ID (Facebook Page-Scoped ID / Instagram-Scoped ID), and any name and contact details you provide during the conversation, in order to identify the conversation, provide customer-service replies and, where necessary, hand over to a staff member. We only reply after you message us first and do not send unsolicited or promotional messages. To generate replies in real time, the above conversation content may be processed by our entrusted cloud and AI language-model providers (including Meta Platforms) within the scope of our instructions. You may tell us at any time in the conversation, or email", "当センター公式のFacebookページまたはInstagramアカウントを通じてダイレクトメッセージ（Messenger／Instagram Direct）でご連絡いただく際、会話の識別・顧客対応の返信・必要に応じた担当者への引き継ぎのため、送信されたメッセージ内容、プラットフォームが割り当てるユーザーID（Facebook Page-Scoped ID／Instagram-Scoped ID）、および会話中に任意でご提供いただいた氏名・連絡先を収集します。当センターはお客様からのご連絡後にのみ返信し、求められていない、または販売目的のメッセージは送信しません。リアルタイムでの返信生成のため、上記の会話内容は当センターが委託するクラウドおよびAI言語モデル提供者（Meta Platformsを含む）が当センターの指示の範囲内で処理する場合があります。会話中にお知らせいただくか、メール"], "要求本單位刪除您的私訊對話紀錄與相關使用者代碼。": ["to request that we delete your direct-message records and the related user IDs.", "にて、ダイレクトメッセージの記録および関連するユーザーIDの削除をご請求いただけます。"], "四、資料之保護與第三人揭露": ["4. Data Protection and Disclosure to Third Parties", "四、データの保護と第三者への開示"], "五、您的權利": ["5. Your Rights", "五、お客様の権利"], "六、政策修訂": ["6. Amendments to This Policy", "六、ポリシーの改定"], "七、聯絡方式": ["7. Contact", "七、お問い合わせ"], "信義館：台北市信義區基隆路二段 145 號 10 樓": ["Xinyi Branch: 10F, No.145, Sec.2, Keelung Rd., Xinyi Dist., Taipei", "信義館：台北市信義区基隆路二段145号10階"], "世貿館：台北市信義區基隆路一段 398 號 4 樓": ["WTC Branch: 4F, No.398, Sec.1, Keelung Rd., Xinyi Dist., Taipei", "世貿館：台北市信義区基隆路一段398号4階"], "電話：": ["Tel:", "電話："]});

  /* 第三批：圖片 alt 與 aria-label（2026-08-07；檢查工具改用「文字節點」判讀後才抓得到） */
  Object.assign(T, {"辰星商務中心 Morning Stars Logo": ["Morning Stars logo", "辰星商務中心 Morning Stars ロゴ"], "辰星商務中心 Logo": ["Morning Stars logo", "辰星商務中心 ロゴ"], "Language 語言 言語": ["Language", "言語"], "網站配色切換": ["Colour theme", "カラーテーマ切替"], "暖金亮色版": ["Warm gold theme", "ウォームゴールド"], "暗夜畫廊版": ["Dark gallery theme", "ダークギャラリー"], "白底設計版": ["Light theme", "ライトテーマ"], "辰星商務中心 信義城市景主視覺": ["Morning Stars — Xinyi cityscape key visual", "辰星商務中心 信義シティビューのメインビジュアル"], "台北101 夜景": ["Taipei 101 at night", "台北101の夜景"], "台北101 晨曦": ["Taipei 101 at dawn", "台北101の朝焼け"], "信義館 辦公空間": ["Xinyi Branch — office space", "信義館 オフィススペース"], "世貿館 茶水空間": ["WTC Branch — pantry area", "世貿館 給湯コーナー"], "辰星商務中心 辰星空間實景 會議室 / 辦公室一隅": ["Morning Stars — meeting room / office corner", "辰星商務中心 会議室／オフィスの一角"], "辰星商務中心 信義館 空間主圖": ["Morning Stars Xinyi Branch — main space photo", "辰星商務中心 信義館 メイン写真"], "辰星商務中心 世貿館 空間主圖": ["Morning Stars WTC Branch — main space photo", "辰星商務中心 世貿館 メイン写真"], "辰星商務中心 信義館 Google 地圖": ["Morning Stars Xinyi Branch on Google Maps", "辰星商務中心 信義館 Googleマップ"], "辰星商務中心 世貿館 Google 地圖": ["Morning Stars WTC Branch on Google Maps", "辰星商務中心 世貿館 Googleマップ"], "辰星商務中心 信義館 主視覺大圖": ["Morning Stars Xinyi Branch — key visual", "辰星商務中心 信義館 メインビジュアル"], "辰星商務中心 信義館 會議室": ["Morning Stars Xinyi Branch — meeting room", "辰星商務中心 信義館 会議室"], "辰星商務中心 信義館 獨立辦公室": ["Morning Stars Xinyi Branch — private office", "辰星商務中心 信義館 個室オフィス"], "辰星商務中心 信義館 共享空間": ["Morning Stars Xinyi Branch — shared space", "辰星商務中心 信義館 共有スペース"], "辰星商務中心 信義館 茶水區": ["Morning Stars Xinyi Branch — pantry", "辰星商務中心 信義館 給湯コーナー"], "辰星商務中心 世貿館 主視覺大圖": ["Morning Stars WTC Branch — key visual", "辰星商務中心 世貿館 メインビジュアル"], "辰星商務中心 世貿館 會議室": ["Morning Stars WTC Branch — meeting room", "辰星商務中心 世貿館 会議室"], "辰星商務中心 世貿館 獨立辦公室": ["Morning Stars WTC Branch — private office", "辰星商務中心 世貿館 個室オフィス"], "辰星商務中心 世貿館 共享空間": ["Morning Stars WTC Branch — shared space", "辰星商務中心 世貿館 共有スペース"], "辰星商務中心 世貿館 茶水區": ["Morning Stars WTC Branch — pantry", "辰星商務中心 世貿館 給湯コーナー"], "辰星商務中心 信義館會議室 原木長桌": ["Morning Stars Xinyi Branch meeting room — solid wood table", "辰星商務中心 信義館会議室 無垢材の長テーブル"], "辰星商務中心 世貿館會議室": ["Morning Stars WTC Branch meeting room", "辰星商務中心 世貿館会議室"], "辰星商務中心 茶水區 咖啡與飲水": ["Morning Stars pantry — coffee and water", "辰星商務中心 給湯コーナー コーヒーと飲料水"], "例如：管理顧問、電商、室內設計、餐飲、房仲…": ["e.g. consulting, e-commerce, interior design, food & beverage, real estate…", "例：経営コンサル、EC、インテリアデザイン、飲食、不動産…"], "信義館 大門入口・品牌形象牆": ["Xinyi Branch — main entrance & brand wall", "信義館 エントランス・ブランドウォール"], "信義館 開放共享區・長桌空間": ["Xinyi Branch — open shared area & long table", "信義館 オープン共有エリア・ロングテーブル"], "信義館 共享長桌・交流空間": ["Xinyi Branch — shared long table & networking space", "信義館 共有ロングテーブル・交流スペース"], "信義館 茶水區・冰箱與飲水設備": ["Xinyi Branch — pantry, fridge & water station", "信義館 給湯コーナー・冷蔵庫と給水設備"], "信義館 六人辦公室・臨窗木桌": ["Xinyi Branch — six-person office with window-side wooden desk", "信義館 6人用オフィス・窓際の木製デスク"], "信義館 八人會議空間・綠意點綴": ["Xinyi Branch — eight-person meeting space with greenery", "信義館 8人用会議スペース・グリーンのアクセント"], "信義館 臨窗雙人桌・城市景觀": ["Xinyi Branch — two-person window desk with city view", "信義館 窓際2人席・シティビュー"], "信義館 玻璃隔間辦公區": ["Xinyi Branch — glass-partitioned office area", "信義館 ガラス間仕切りのオフィスエリア"], "世貿館 入口招牌・品牌牆": ["WTC Branch — entrance signage & brand wall", "世貿館 入口サイン・ブランドウォール"], "世貿館 公共區域・開放空間": ["WTC Branch — common area & open space", "世貿館 共用エリア・オープンスペース"], "世貿館 吧台・咖啡點心區": ["WTC Branch — bar counter, coffee & snacks", "世貿館 バーカウンター・コーヒー＆軽食コーナー"], "世貿館 六人辦公室・簡約空間": ["WTC Branch — six-person office, minimalist space", "世貿館 6人用オフィス・ミニマルな空間"], "世貿館 會議室・洽談空間": ["WTC Branch — meeting room & discussion space", "世貿館 会議室・商談スペース"], "世貿館 會議室・簡報設備": ["WTC Branch — meeting room with presentation equipment", "世貿館 会議室・プレゼン設備"], "世貿館 獨立辦公室・玻璃隔間": ["WTC Branch — private office with glass partition", "世貿館 個室オフィス・ガラス間仕切り"], "世貿館 臨窗座位・城市景觀": ["WTC Branch — window seats with city view", "世貿館 窓際席・シティビュー"]});

  /* 第四批：JS 動態產生的內容（線上客服泡泡、預約日曆）——需搭配引擎的 MutationObserver 才會生效 2026-08-07 */
  Object.assign(T, {"線上客服": ["Live Chat", "オンラインサポート"], "辰星商務中心 線上客服": ["Morning Stars Live Chat", "辰星商務中心 オンラインサポート"], "一般約幾秒回覆 · AI 即時為您服務": ["Usually replies in seconds · AI assists you instantly", "通常数秒で返信 · AIが即時対応"], "由 AI 提供即時回覆，細節將由專人為您確認": ["Instant replies by AI; details will be confirmed by our staff", "AIが即時に返信し、詳細は担当者が確認します"], "您好！我是辰星商務中心線上客服 😊 想了解公司設址登記、辦公室，或會議室預約嗎？": ["Hello! This is Morning Stars live chat 😊 Would you like to know about company registration addresses, offices, or booking a meeting room?", "こんにちは！辰星商務中心のオンラインサポートです 😊 会社の住所登記、オフィス、会議室のご予約についてお知りになりたいですか？"], "公司設址怎麼收費？": ["How much does a registered address cost?", "住所登記の料金は？"], "我想預約參觀": ["I'd like to book a tour", "見学を予約したい"], "會議室如何預約？": ["How do I book a meeting room?", "会議室はどう予約しますか？"], "輸入訊息…": ["Type a message…", "メッセージを入力…"], "送出": ["Send", "送信"], "關閉": ["Close", "閉じる"], "不好意思，請再說一次好嗎？😊": ["Sorry, could you say that again? 😊", "恐れ入りますが、もう一度お願いできますか？😊"], "不好意思，連線出了點狀況，您可以加 LINE @mstars 或電 0903-368-856 🙏": ["Sorry, there was a connection problem. Please add LINE @mstars or call 0903-368-856 🙏", "申し訳ありません、接続に問題が発生しました。LINE @mstars または 0903-368-856 までご連絡ください 🙏"], "門禁": ["Closed", "入館不可"], "有預約": ["Booked", "予約あり"], "可預約時段": ["Available Times", "予約可能時間"], "載入中…": ["Loading…", "読み込み中…"], "載入失敗，請稍後再試。": ["Failed to load. Please try again later.", "読み込みに失敗しました。時間をおいて再度お試しください。"], "送出中…": ["Sending…", "送信中…"], "送出失敗": ["Send failed", "送信失敗"], "請填寫姓名與電話。": ["Please enter your name and phone number.", "お名前と電話番号をご入力ください。"], "送出失敗，請稍後再試或來電 0903-368-856。": ["Failed to send. Please try again later or call 0903-368-856.", "送信に失敗しました。時間をおいて再度お試しいただくか、0903-368-856 までお電話ください。"]});

  /* 第五批：journal 頁介面文字（貼文標題/摘要屬內容、維持中文，刻意不翻）2026-08-07 */
  Object.assign(T, {"辰星最新貼文與辦公靈感": ["Latest Posts & Workspace Inspiration", "最新記事とオフィスのヒント"], "場館動態、信義區商圈情報，以及借址登記與辦公空間的選擇知識——在辰星，找辦公室這件事可以更清楚、更省心。": ["Venue news, Xinyi district insights, and know-how on registered addresses and choosing a workspace — with Morning Stars, finding an office is clearer and easier.", "拠点ニュース、信義エリア情報、住所登記とオフィス選びの知識——辰星なら、オフィス探しはもっと明快で安心です。"], "如果你正在找台北信義區辦公空間，可先閱讀方案指南，再依需求選擇借址登記、獨立辦公室或會議室租借。": ["If you're looking for office space in Taipei's Xinyi District, start with the plan guide, then choose a registered address, private office or meeting-room rental as needed.", "台北・信義区でオフィスをお探しなら、まずプランガイドをご覧のうえ、住所登記・個室オフィス・会議室レンタルからお選びください。"], "查看辦公方案指南 →": ["See the Office Plan Guide →", "オフィスプランガイドを見る →"], "不知道該選借址、辦公室還是會議室？": ["Not sure whether you need a registered address, an office, or a meeting room?", "住所登記・オフィス・会議室、どれを選べばいい？"], "我們把常見需求整理成一頁比較表，方便您快速判斷適合哪一種方案。": ["We've condensed the common scenarios into a one-page comparison so you can quickly see which plan fits.", "よくあるニーズを1ページの比較表にまとめました。どのプランが合うかすぐにご判断いただけます。"], "看方案指南": ["See the Plan Guide", "プランガイドを見る"], "辦公方案選擇指南": ["Office Plan Selection Guide", "オフィスプラン選びガイド"]});

  /* 第六批:借址頁「客戶信任說明」區塊(2026-08-08 KYC 強化配套) */
  Object.assign(T, {"為什麼在辰星登記，您的公司地址更有保障": ["Why Your Registered Address Is Safer at Morning Stars", "辰星での登記が、より安心である理由"], "地址是公司的門面，也是信任的起點。辰星把關的，正是這份信任。": ["An address is your company's front door — and the starting point of trust.", "住所は会社の顔であり、信頼の出発点です。辰星が守っているのは、まさにその信頼です。"], "辰星商務中心是自營的單一實體：信義館與世貿館皆由辰星自行持有經營，沒有集團交叉持股、沒有對外募資，也不代操任何客戶的資金。您繳的租金與押金，收付流程單純透明——年費開立統一發票；押金以合約所載金額為準，退租時依約返還，一筆一筆都對得起來。": ["Morning Stars is a single, self-operated entity: both branches are owned and run by us, with no cross-holdings, no external fundraising, and no handling of client funds. Rent and deposits follow a simple, transparent flow — official invoices for annual fees, deposits recorded in the contract, refunds on move-out as agreed.", "辰星商務中心は自営の単一実体です。信義館・世貿館とも自社で保有・運営し、グループ間の持ち合いや対外募資はなく、お客様の資金を運用することもありません。賃料と保証金の収受はシンプルで透明——年会費は統一発票を発行、保証金は契約書に記載し、退去時には契約どおり返還します。"], "我們對每一位申請借址登記的客戶，都執行相同的審查程序：核對公司登記文件與負責人身分、了解營業實質，並比對行業別是否適合設籍於商務中心；進駐之後，我們每月主動查核所有登記戶的公司狀態，信件代收也由專人管理、即時通知。": ["Every registered-address client goes through the same screening: we verify company registration documents and the responsible person's identity, understand the real nature of the business, and check the industry is suitable for a business-center address. After onboarding, we proactively review every registered company's status monthly, and mail is handled by dedicated staff with instant notifications.", "住所登記をお申し込みのすべてのお客様に、同一の審査手続きを実施しています。会社登記書類と代表者の本人確認、事業実態の把握、業種がビジネスセンターでの登記に適するかの確認を行い、ご入居後も毎月全登記企業の状況を能動的にチェック。郵便物は専任スタッフが管理し、即時にお知らせします。"], "這套審查不是為了刁難誰——正常經營的公司，十分鐘就能備齊資料。它真正的意義是：": ["This screening is not there to make life hard — a legitimate business can prepare the documents in ten minutes. Its real meaning: ", "この審査は誰かを困らせるためのものではありません——通常の経営をしている会社なら10分で書類が揃います。本当の意味は："], "與您共用同一個地址的每一家公司，都經過同樣的把關。": ["every company sharing this address has passed the same checks.", "同じ住所を共有するすべての会社が、同じ審査を通過していることです。"], "您的名片、您的官網、您給客戶與銀行看的登記地址，背後是一個乾淨、可受檢驗的環境。": ["The address on your name card, your website and your bank documents stands on a clean, verifiable environment.", "名刺・ウェブサイト・銀行提出書類に記載される登記住所の背後には、クリーンで検証可能な環境があります。"]});

  /* 第七批:會議室頁贈送時數寫明（2026-08-09 口徑修正:座位客戶每月贈20小時） */
  Object.assign(T, {"3. 不同客戶的預約之間保留 1 小時緩衝時間；": ["3. A one-hour buffer is kept between different customers' bookings; ", "3. 異なるお客様のご予約の間には1時間のバッファを設けています。"], "設址客戶每月贈 6 小時、共享座位客戶每月贈 20 小時": ["registered-address clients receive 6 complimentary hours per month, and shared-desk clients 20 hours", "住所登記のお客様は毎月6時間、シェアデスクのお客様は毎月20時間を無料進呈"], "（當月計、不累積），獨立辦公室租戶免費使用，超出部分每小時 400 元。": [" (counted within the month, not carried over). Private office tenants use meeting rooms free of charge; additional hours are NT$400 per hour.", "（当月内で計算、繰り越し不可）。個室オフィスのご入居者は無料でご利用いただけます。超過分は1時間 NT$400 です。"]});

Object.assign(T, {"台北借址登記延伸閱讀": ["Further reading on registered addresses in Taipei", "台北の登記住所サービス関連記事"], "想更深入了解費用、流程與合法性，可以參考以下整理：": ["For more on costs, process and legality, see these guides:", "費用・手続き・合法性について詳しくは、以下の記事をご覧ください："], "本頁資訊更新日期：2026 年 10 月 22 日": ["Last updated: October 22, 2026", "最終更新日：2026年10月22日"], "了解台北借址登記方案 →": ["Learn about our Taipei virtual office plans →", "台北の登記住所プランを見る →"], "台北借址登記完整說明": ["Full guide to registered addresses in Taipei", "台北の登記住所サービス詳細"], "台北借址登記費用怎麼算？一年多少錢": ["How much does a registered address in Taipei cost per year?", "台北の登記住所は年間いくら？"], "借址登記流程怎麼跑？要準備哪些文件？": ["How does address registration work, and what documents are needed?", "登記住所の手続きと必要書類"], "借址登記合法嗎？台灣法源與「虛設行號」的界線一次看懂": ["Is using a registered address legal? Taiwan law and the line on shell companies", "登記住所は合法？台湾の法的根拠とペーパーカンパニーの境界"], "虛擬辦公室和借址登記一樣嗎？": ["Is a virtual office the same as a registered address?", "バーチャルオフィスと登記住所は同じ？"], "台北借址登記費用怎麼比？2026 年 12 家價格一覽": ["Taipei registered address prices compared: 12 providers (2026)", "台北の登記住所料金比較：2026年12社一覧"]}); // 2026-10-22 借址主頁延伸閱讀＋連結文字
Object.assign(T, {"需要台北的公司登記地址？": ["Need a company registration address in Taipei?", "台北で会社の登記住所が必要ですか？"], "辰星世貿館提供借址登記，含郵件包裹代收與 LINE 到件通知。": ["Our WTC Branch offers registered-address service with mail and parcel handling plus LINE arrival notices.", "世貿館では登記住所サービスを提供しており、郵便・荷物の受け取りとLINE到着通知が含まれます。"], "看台北借址登記方案": ["See Taipei registered-address plans", "台北の登記住所プランを見る"], "需要台北信義區的公司登記地址嗎？": ["Need a company registration address in Xinyi, Taipei?", "台北・信義区で会社の登記住所が必要ですか？"], "辰星世貿館提供借址登記（公司登記地址），年繳制、含郵件包裹代收與 LINE 到件通知，公司設立可由 Simpany 簡單開公司或配合的會計師承辦。":["Our WTC Branch offers registered-address service on an annual plan, including mail and parcel handling and LINE arrival notices; incorporation can be handled by Simpany or our partner accountant.", "世貿館では年払いの登記住所サービスを提供。郵便・荷物の受け取りとLINE到着通知を含み、会社設立は Simpany（簡單開公司）または提携会計士が担当します。"], "台北借址登記方案 →": ["Taipei registered-address plans →", "台北の登記住所プラン →"], "比較辦公方案": ["Compare office plans", "オフィスプランを比較"]}); // 2026-10-22 貼文頁 CTA 改借址
Object.assign(T, {"很親切介紹～推！！": ["Very friendly introduction — highly recommended!", "とても親切に案内してくれました。おすすめです！"], "老闆很親切，服務很周到": ["The owner is very kind and the service is thorough.", "オーナーがとても親切で、サービスも行き届いています。"], "第一次營業登記就給了辰星，喜歡小巧帶著交流互動，但不失商業氛圍的細緻": ["My first business registration went to Morning Stars — I like its compact, sociable feel that still keeps a refined business atmosphere.", "初めての営業登記は辰星にお願いしました。こぢんまりとして交流もありつつ、ビジネスらしい上質な雰囲気も保たれているのが気に入っています。"]}); // 2026-10-23 新評價卡
Object.assign(T, {"地點很方便，老闆人很好，空間很溫馨，服務很周到，是登記公司的好選擇！": ["Very convenient location, a lovely owner, a warm space and attentive service — a great choice for company registration!", "立地がとても便利で、オーナーも親切、空間は温かみがあり、サービスも行き届いています。会社登記にぴったりです！"], "我們公司登記在辰星商務中心，從設立登記到後續收發信件都很順利。老闆非常熱心，遇到公司設立的疑問都會主動協助、說明得很清楚。空間乾淨舒適，位置在信義區交通也方便。很推薦需要登記地址或辦公空間的新創團隊。": ["Our company is registered at Morning Stars Business Center, and everything from incorporation to mail handling has gone smoothly. The owner is very helpful and proactively explains any company-setup questions clearly. The space is clean and comfortable, and the Xinyi District location is easy to reach. Highly recommended for startups that need a registered address or office space.", "当社は辰星ビジネスセンターで会社登記をしており、設立登記からその後の郵便物の受け取りまでとてもスムーズです。オーナーはとても熱心で、会社設立の疑問にも自ら丁寧に説明してくれます。空間は清潔で快適、信義区の立地で交通も便利です。登記住所やオフィスが必要なスタートアップにおすすめです。"], "環境舒適，空間乾淨整潔，讓人感受滿滿正能量👍地點便利，不論辦公或洽談都很適合，經營團隊非常用心，除了打造舒適的辦公環境外也能積極協助處理問題，是值得大力推薦的超優質商務中心👍👍": ["Comfortable, clean and tidy, full of positive energy 👍 Convenient location that suits both work and business discussions. The team is very dedicated — besides creating a comfortable office, they actively help solve problems. A top-quality business center I highly recommend 👍👍", "快適で清潔、整った空間で前向きなエネルギーを感じます👍立地も便利で、仕事にも商談にも最適です。運営チームはとても熱心で、快適なオフィス環境づくりに加えて問題解決にも積極的に協力してくれます。強くおすすめできるビジネスセンターです👍👍"], "租金及得到配套有超額完成 冷氣充足 二十四小時自己開放，完全沒有壓力 服務人員及老闆超好服務 辦公室環境非常亮 地理位置優越": ["The rent and included amenities exceed expectations. Plenty of air conditioning, 24-hour self access with no pressure at all, excellent service from the staff and owner, a very bright office and a superb location.", "賃料と付帯サービスは期待以上。冷房も十分で、24時間自由に使えて気兼ねなし。スタッフもオーナーもサービス抜群で、オフィスはとても明るく、立地も抜群です。"], "環境很棒的辦公室，業主非常和善，也非常專業！": ["A great office environment — the owner is very friendly and highly professional!", "環境の良いオフィスで、オーナーはとても親切かつプロフェッショナルです！"], "辦公室人員服務好，回訊訊息及時，登記辦公室性價比高，非常推薦喔！": ["Great service from the staff, quick replies to messages, and excellent value for a registered office — highly recommended!", "スタッフの対応が良く、メッセージの返信も早く、登記用オフィスとしてコスパも抜群。とてもおすすめです！"], "老闆與員工都很親切，用心經營，合法合規，正派經營，有何要求也會盡力配合！真的是很不錯的商務中心！": ["The owner and staff are all very friendly. The business is run with care, legally, compliantly and with integrity, and they do their best to accommodate any request. A really good business center!", "オーナーもスタッフもとても親切で、丁寧に運営されています。法令を守り誠実に経営されていて、どんな要望にもできる限り応えてくれます。本当に良いビジネスセンターです！"], "接待人員親切有禮，場地乾淨溫馨，推": ["Friendly, courteous reception staff and a clean, cozy space — recommended.", "受付スタッフは親切で礼儀正しく、空間は清潔で温かみがあります。おすすめです！"], "世貿館・2026 年 10 月": ["WTC · Oct 2026", "世貿館・2026年10月"], "信義館・2026 年 10 月": ["Xinyi · Oct 2026", "信義館・2026年10月"]}); // 2026-10-30 新評價卡
Object.assign(T, {"作為第一次找尋商辦的創業小白，辰星實在太讚了！任何問題都很熱情的回答也提供很好的建議！空間的氣場很好很舒適，又在精華地段 價格也算台北市中心相當合理的": ["As a first-time founder looking for business space, Morning Stars was fantastic! Every question was answered warmly, with great advice too. The space has a great, comfortable vibe in a prime location, and the price is quite reasonable for central Taipei.", "初めて事務所を探す起業初心者にとって、辰星は本当に最高でした！どんな質問にも親切に答えてくれ、良いアドバイスももらえました。空間の雰囲気がよく快適で、一等地にありながら、台北市中心部としては価格もかなり手頃です。"], "環境舒適、服務貼心，值得真心推薦的優質場地！……現場環境整潔明亮、舒適宜人，老闆更是親切有禮……在場地租借使用前，也會細心介紹各項設備的操作方式，甚至貼心準備了零食、飲品供使用者享用。……真心推薦給有會議、課程及活動場地需求的朋友！": ["A comfortable space with thoughtful service — a quality venue I sincerely recommend! … The space was clean, bright and pleasant, and the owner was warm and courteous … Before the rental began, he carefully explained how to use each piece of equipment and even prepared snacks and drinks for us. … Highly recommended for anyone who needs a venue for meetings, classes or events!", "快適な環境と心のこもったサービス、心からおすすめできる上質な会場です！……清潔で明るく居心地がよく、オーナーもとても親切で礼儀正しい方でした……利用前には各設備の使い方を丁寧に説明してくれ、お菓子や飲み物まで用意してくれました。……会議・講座・イベントの会場をお探しの方に心からおすすめします！"], "地點便利，假日營業，預定方便，服務品質完美。": ["Convenient location, open on holidays, easy to book, and flawless service.", "立地が便利で休日も営業、予約も簡単、サービスの質も完璧です。"], "今天來這裡參加課程，第一次來到這個商務中心的教室空間，整體環境讓人感覺非常舒服、溫暖，能夠安心地上課。……交通真的非常方便！門口就是公車站牌，對面也有公車站牌……距離台北101／世貿捷運站步行大約5分鐘，對需要前來上課、開會或參加活動的人來說，地點真的很加分。": ["I came here today for a class — my first time in this business center's room — and the whole space felt comfortable and welcoming, so I could focus on learning. … Getting here is really easy! There are bus stops right at the door and across the street … and it's about a 5-minute walk from Taipei 101/World Trade Center MRT Station, a real plus for anyone coming for a class, meeting or event.", "今日は講座に参加するため、初めてこのビジネスセンターの部屋を訪れました。全体的にとても快適で温かい雰囲気で、安心して受講できました。……アクセスも本当に便利です！入口のすぐ前と向かい側にバス停があり……MRT台北101／世貿駅から徒歩約5分なので、講座や会議、イベントに来る人にとって立地は大きなプラスです。"]}); // 2026-11-03 評價卡 4 張（會議室續推後收錄會議室類評論＋Yichun Chen）
Object.assign(T, {"特許行業": ["Licensed industries", "許可業種"], "出口退稅": ["export tax refund", "輸出税還付"], "捷運": ["MRT", "MRT"], "公車": ["Bus", "バス"], "停車": ["Parking", "駐車場"], "周邊": ["Nearby", "周辺"], "目前狀態": ["Current status", "現在の状況"], "年費": ["Annual fee", "年間費用"], "尚有名額": ["Openings available", "空きあり"], "月租": ["Monthly", "月額"], "年繳": ["Annual plan", "年払い"], "每小時": ["Per hour", "1時間"], "文湖線": ["Wenhu Line", "文湖線"], "六張犁站": ["Liuzhangli Station", "六張犁駅"], "穩定": ["stability", "安定"], "價格表": ["Price list", "料金表"], "說明": ["Details", "説明"], "一般時段": ["Standard hours", "通常時間帯"], "離峰時段": ["Off-peak hours", "オフピーク時間帯"], "離峰套票": ["Off-peak pass", "オフピーク回数券"], "免費使用": ["Free", "無料"], "地址": ["Address", "住所"], "最近捷運": ["Nearest MRT", "最寄りMRT駅"], "開放時間": ["Opening hours", "利用時間"], "預約方式": ["How to book", "予約方法"], "到": ["go to the", "こちらの"], "可用": ["pay by", ""], "使用須知": ["Terms of use", "ご利用上の注意"], "平日": ["Weekdays", "平日"], "與": ["and", "と"], "當場拍照": ["photograph it on the spot", "その場で撮影"], "四個步驟": ["Four steps", "4つのステップ"], "完成交付": ["Handover", "お渡し完了"], "方式": ["Method", "方法"], "適合誰": ["Best for", "向いている方"], "怎麼進行": ["How it works", "流れ"], "自取": ["Pickup", "受け取り"], "轉寄": ["Forwarding", "転送"], "執據號碼": ["receipt number", "控え番号"], "代拆掃描": ["Open & scan", "開封スキャン"], "到件後": ["After arrival, on", "到着後"], "逾": ["After", ""], "現場人員": ["On-site staff", "スタッフ対応"], "領件時間": ["Pickup hours", "受け取り時間"], "規劃中": ["Planned", "設置予定"], "先用": ["First use the", "まず"], "免費提供":["are provided free of charge", "無料でご提供します"], "收費對象": ["Paid to", "支払先"], "下方提供付款 QR Code，收款商店：辰星管理顧問有限公司）或": [" — the payment QR code is at the bottom; payee: Morning Stars Management Consulting Co., Ltd.) or ", "の下部に支払い用QRコードがあります。受取店舗：辰星管理顧問有限公司）または"], "銀行匯款": ["bank transfer", "銀行振込"], "（國泰世華銀行 1150-3500-6232，戶名：辰星管理顧問有限公司）。透過官方 LINE 預約世貿館時，系統也會自動提供 LINE Pay 付款連結與匯款帳號。": [" (Cathay United Bank 1150-3500-6232, account name: Morning Stars Management Consulting Co., Ltd.). When you book the WTC Branch through our official LINE, the system also automatically provides the LINE Pay link and bank account details.", "（國泰世華銀行 1150-3500-6232、口座名義：辰星管理顧問有限公司）。公式LINEで世貿館を予約すると、LINE Payの支払いリンクと振込口座もシステムが自動でご案内します。"]}); // 2026-11-03 補譯：五頁短詞與表頭
Object.assign(T, { // 2026-11-03 補譯：wtc／xinyi／meeting-room-price／mail-handling／company-setup 五頁（原日文覆蓋率約三成）
"／ 世貿館":[" / WTC Branch", " ／ 世貿館"],
"世貿館｜近台北 101／世貿站辦公室":["WTC Branch | Offices near Taipei 101/World Trade Center Station", "世貿館｜台北101／世貿駅近くのオフィス"],
"辰星商務中心世貿館位於":["Morning Stars Business Center WTC Branch is located at ", "辰星商務中心 世貿館の所在地は"],
"，捷運":[", ", "、MRT"],
"台北 101／世貿站 1 號出口步行 5 分鐘":["a 5-minute walk from Exit 1 of Taipei 101/World Trade Center MRT Station", "台北101／世貿駅 1番出口から徒歩5分"],
"，鄰近台北世界貿易中心與信義計畫區。提供":[", close to the Taipei World Trade Center and the Xinyi Planning District. We offer ", "で、台北世界貿易センターと信義計画区のすぐ近くです。提供サービスは"],
"（年費 18,000＋押金 1,500＝首期":[" (annual fee NT$18,000 + NT$1,500 deposit = first payment of ", " （年間費用 18,000元＋保証金 1,500元＝初回 "],
"19,500 元含稅":["NT$19,500, tax included", "19,500元・税込"],
"（月租 4,500 元起，押金兩個月）與":[" (from NT$4,500/month, two months' deposit) and ", " （月額 4,500元〜、保証金2か月分）と"],
"（每小時 400 元，離峰 300 元）。本館為":[" (NT$400/hour, NT$300 off-peak). The branch has ", " （1時間400元、オフピーク300元）。当館は"],
"24 小時門禁":["24-hour access", "24時間入館可能"],
"，承租人與借址客戶皆可自由進出。":[", so tenants and address-registration clients can come and go freely.", "で、入居者も住所登記のお客様も自由に出入りできます。"],
"借址登記目前尚有名額":["Address registration currently has openings", "住所登記は現在空きがあります"],
"；獨立辦公室已全數滿租，可登記候補。":["; private offices are fully let — you can join the waitlist.", "。個室オフィスは満室のため、キャンセル待ちを受け付けています。"],
"📷 想先看空間長什麼樣子？":["📷 Want to see the space first?", "📷 まずは空間をご覧になりますか？"],
"世貿館的實景照片都在這裡——工作區、會議室、茶水間與門面。":["All the photos of the WTC Branch are here — workspace, meeting room, pantry and entrance.", "世貿館の写真はこちら——ワークスペース、会議室、給湯室、エントランス。"],
"看世貿館實景相簿 →":["View the WTC Branch photo album →", "世貿館の写真アルバムを見る →"],
"世貿館適合誰？":["Who is the WTC Branch for?", "世貿館はどんな方に向いている？"],
"世貿館的優勢是":["The WTC Branch's strengths are ", "世貿館の強みは"],
"地段門面、交通、與 24 小時可進出":["its prestigious location, transport links and 24-hour access", "一等地の立地、交通の便、24時間出入り可能なこと"],
"，最適合需要「地址說得出去」、而不一定天天到辦公室的事業。":[" — ideal for businesses that need an address they can be proud of, without necessarily coming to the office every day.", "で、「人に言える住所」が必要でも毎日出社するとは限らない事業に最適です。"],
"需要信義區登記地址的一人公司、電商與顧問":["Sole proprietors, e-commerce sellers and consultants who need a Xinyi District registration address", "信義区の登記住所が必要な一人会社、EC事業者、コンサルタント"],
"：名片與官網上的地址落在台北 101／世貿商圈。":[": the address on your business card and website sits in the Taipei 101/World Trade Center area.", "：名刺やウェブサイトの住所が台北101／世貿エリアになります。"],
"外商在台設立初期據點":["Foreign companies setting up their first base in Taiwan", "台湾に初期拠点を設ける外資系企業"],
"：需要一個能收受公文、有專人簽收並即時通知的台北地址。":[": a Taipei address where official documents are received, signed for by staff and notified to you immediately.", "：公文書を受け取り、スタッフが受領して即時に通知する台北の住所が必要な方。"],
"經常接待客戶或面試的小團隊":["Small teams that often meet clients or hold interviews", "来客や面接が多い小規模チーム"],
"：會議室每小時 400 元、可容納 6–8 人，比咖啡廳專業且不受打擾。":[": the meeting room is NT$400/hour and seats 6–8 — more professional and private than a café.", "：会議室は1時間400元・6〜8名収容で、カフェよりプロフェッショナルで落ち着いて話せます。"],
"作息不固定或跨縣市往返的工作者":["People with irregular hours or who travel between cities", "勤務時間が不規則な方や他都市と行き来する方"],
"：24 小時門禁，半夜來拿一份公文也進得來。":[": with 24-hour access, you can even pick up a document in the middle of the night.", "：24時間入館できるので、深夜に書類を取りに来ることもできます。"],
"這裡不適合誰？":["Who is it not for?", "向いていないのは？"],
"以下情形我們通常會直接建議你":["In the following cases we usually advise you directly ", "以下のような場合は、はっきりと"],
"不要選借址登記":["not to choose address registration", "住所登記はおすすめしません"],
"。寫在這裡，是希望你在花時間跑一趟之前就知道。":[". We list them here so you know before making the trip.", "。足を運ぶ前に知っていただけるよう、ここに記載しています。"],
"需要實體店面的營業型態":["Businesses that need a physical storefront", "実店舗が必要な業態"],
"（餐飲、美容美髮、零售等）：須以實際營業場所辦理登記。":[" (food service, beauty salons, retail, etc.): you must register at your actual place of business.", "（飲食、美容室、小売など）：実際の営業場所で登記する必要があります。"],
"申請免用統一發票的小規模營業人":["Small-scale businesses applying for exemption from issuing uniform invoices", "統一発票の発行免除を申請する小規模営業者"],
"：國稅局需實地查核營業狀況，借址登記無法呈現實際營運。":[": the tax office needs to inspect actual business operations on site, which an address registration cannot show.", "：税務署が営業実態を現地確認する必要があり、住所登記では実際の営業を示せません。"],
"食品類型公司":["Food companies", "食品関連の会社"],
"：本中心不受理食品類型公司登記（含製造、批發、零售、進口與網路販售）。":[": we do not accept registration of food companies (including manufacturing, wholesale, retail, import and online sales).", "：食品関連の会社の登記はお受けしていません（製造、卸売、小売、輸入、ネット販売を含む）。"],
"（多數營業項目代碼尾數為 1 者）：通常須具備符合法規的實體空間與專任人員，我們採先審後收件。":[" (most business item codes ending in 1): these usually require a compliant physical space and dedicated staff, so we review before accepting.", "（営業項目コードの末尾が1のものが多い）：通常、法令に合った実体スペースと専任者が必要なため、事前審査のうえで受け付けます。"],
"國際貿易公司（出口／進出口）":["International trading companies (export/import)", "国際貿易会社（輸出／輸出入）"],
"：依財政部信義國稅局規定":[": under the rules of the Xinyi branch of the National Taxation Bureau, they ", "：財政部 信義国税局の規定により、"],
"無法於本址設立登記":["cannot register at this address", "当住所では設立登記できません"],
"，有":[", and those with ", "。また、"],
"需求者亦無法以本址辦理退稅。":[" needs cannot claim the refund using this address.", "が必要な方も、当住所では還付手続きができません。"],
"超過 8 人、或需要大坪數的團隊":["Teams of more than 8 or needing a large floor area", "8名を超える、または広い面積が必要なチーム"],
"：辰星定位是小坪數彈性空間，我們會直接建議你看別的選項。":[": Morning Stars focuses on small, flexible spaces, so we'll honestly suggest other options.", "：辰星は小規模で柔軟なスペースが中心のため、他の選択肢をご案内します。"],
"洽談時我們會先確認你的產業別與營業項目；不適合就直說，這對雙方都省時間。你也可以先用":["During consultation we first confirm your industry and business items; if it's not a fit, we'll say so — it saves time for both sides. You can also check first with our ", "ご相談時はまず業種と営業項目を確認し、合わない場合ははっきりお伝えします。双方の時間の節約になります。事前に"],
"行業檢核工具":["industry eligibility checker", "業種チェックツール"],
"自行查詢。實際適用情形仍以主管機關核定為準，建議一併諮詢記帳士。":[". Actual eligibility is subject to the authorities' decision; we also recommend consulting a bookkeeper.", "でご確認いただくこともできます。実際の可否は主管機関の判断によりますので、記帳士への相談もおすすめします。"],
"怎麼到世貿館？交通與停車":["Getting to the WTC Branch: transport and parking", "世貿館へのアクセスと駐車場"],
"淡水信義線":["Tamsui–Xinyi Line ", "淡水信義線 "],
"台北 101／世貿站":["Taipei 101/World Trade Center Station", "台北101／世貿駅"],
"，1 號出口最近，步行約 5 分鐘":[", Exit 1 is the closest, about a 5-minute walk", "、1番出口が最寄り、徒歩約5分"],
"世貿中心（基隆路）站：284、292、611、950、基隆路幹線":["World Trade Center (Keelung Rd.) stop: 284, 292, 611, 950, Keelung Rd. Main Line", "世貿中心（基隆路）バス停：284、292、611、950、基隆路幹線"],
"本棟地下 B1 國際世貿大樓機械式停車場，可月租（費率洽管理室）":["B1 mechanical car park in the International Trade Building, monthly parking available (ask building management for rates)", "本ビル地下1階 国際世貿ビル機械式駐車場、月極可（料金は管理室へお問い合わせください）"],
"步行 10 分鐘內：嘟嘟房世貿站、愛馬屋 101 場、CITY PARKING 台北信基大樓站":["Within a 10-minute walk: Times Parking World Trade Center Station, iPark 101, CITY PARKING Taipei Xinji Building", "徒歩10分以内：嘟嘟房世貿站、愛馬屋101場、CITY PARKING 台北信基ビル"],
"台北世界貿易中心、信義計畫區、台北 101；樓下與周邊有超商、餐飲與銀行":["Taipei World Trade Center, Xinyi Planning District, Taipei 101; convenience stores, restaurants and banks downstairs and nearby", "台北世界貿易センター、信義計画区、台北101。階下と周辺にコンビニ、飲食店、銀行あり"],
"世貿館的方案與價格":["WTC Branch plans and pricing", "世貿館のプランと料金"],
"價格（含稅）":["Price (tax included)", "料金（税込）"],
"公司／行號登記地址":["Company/business registration address", "会社・商号の登記住所"],
"＋押金":[" + deposit ", "＋保証金 "],
"＝首期":[" = first payment ", "＝初回 "],
"（約每月 1,500）":[" (about NT$1,500/month)", "（月あたり約1,500元）"],
"次年起僅繳 18,000":["From the second year, only NT$18,000", "2年目以降は18,000元のみ"],
"個人固定座位":["Personal dedicated desk", "個人専用の固定席"],
"＋押金兩個月（9,000）":[" + two months' deposit (NT$9,000)", "＋保証金2か月分（9,000元）"],
"（繳 11 送 1，含設址）":[" (pay 11 months, get 1 free; includes registered address)", "（11か月分で12か月利用、登記住所込み）"],
"已額滿・可候補":["Full · waitlist available", "満席・キャンセル待ち可"],
"1–8 人可上鎖空間":["Lockable space for 1–8 people", "1〜8名用の施錠できる個室"],
"起＋押金兩個月":[" and up + two months' deposit", "〜＋保証金2か月分"],
"已滿租・可候補":["Fully let · waitlist available", "満室・キャンセル待ち可"],
"可容納 6–8 人":["Seats 6–8", "6〜8名収容"],
"；離峰":["; off-peak ", "；オフピーク "],
"週末與國定假日全天皆離峰":["Weekends and national holidays are off-peak all day", "週末と祝日は終日オフピーク"],
"離峰套票 10 小時 2,800":["Off-peak pass: 10 hours for NT$2,800", "オフピーク回数券 10時間 2,800元"],
"線上可查空檔":["Check availability online", "オンラインで空き確認"],
"借址登記含郵件與包裹代收、LINE 即時到件通知，並":["Address registration includes mail and parcel handling with instant LINE notifications, plus ", "住所登記には郵便物・小包の代理受取とLINEでの即時到着通知が含まれ、さらに"],
"每月贈 6 小時會議室":["6 free meeting room hours per month", "毎月6時間の会議室無料利用"],
"（當月計、不累積）。":[" (per calendar month, no rollover).", "（当月限り、繰り越し不可）。"],
"月繳方案不含公司登記地址":["The monthly plan does not include a registered company address", "月払いプランには会社登記住所は含まれません"],
"，需設籍可加購（年費 18,000＋押金 1,500＝首期 19,500）；年繳 49,500 已含設址，":["; if you need to register, you can add it (annual fee NT$18,000 + NT$1,500 deposit = first payment NT$19,500). The annual plan at NT$49,500 already includes the registered address, ", "。登記が必要な場合は追加できます（年間費用18,000元＋保証金1,500元＝初回19,500元）。年払い49,500元は登記住所込みで、"],
"年繳費用一經繳納概不退還":["and annual fees are non-refundable once paid", "年払い料金はお支払い後の返金はできません"],
"會議室單次 1–3 小時、可分段；":["Meeting room bookings are 1–3 hours per session and can be split; ", "会議室は1回1〜3時間、分けて予約できます。"],
"離峰＝週六、週日與國定假日全天，以及平日 12:00 前與平日 18:00–21:00":["off-peak = all day Saturday, Sunday and national holidays, plus weekdays before 12:00 and weekdays 18:00–21:00", "オフピーク＝土日・祝日の終日、平日12:00前、平日18:00〜21:00"],
"（本館 24 小時門禁，假日晚間皆可使用，為兩館中唯一假日開放的會議室）；不同客戶之間保留 30 分鐘緩衝。":[" (this branch has 24-hour access, so it can be used on holidays and evenings — the only meeting room of the two branches open on holidays); 30 minutes are kept free between different customers.", "（当館は24時間入館可能なため休日や夜間も利用でき、両館で唯一休日に使える会議室です）。異なるお客様の間には30分の間隔を設けています。"],
"年費開立統一發票；押金以合約所載金額為準，退租時依約返還。":["A uniform invoice is issued for the annual fee; the deposit follows the amount in the contract and is refunded as agreed when you move out.", "年間費用には統一発票を発行します。保証金は契約書に記載の金額とし、退去時に契約どおり返還します。"],
"19,500 為含稅價，不另加 5%。":["NT$19,500 includes tax — no extra 5% is added.", "19,500元は税込価格で、5%の上乗せはありません。"],
"借址登記，買的不只是一個地址":["With address registration, you're buying more than an address", "住所登記で手に入るのは住所だけではありません"],
"而是這個地址":["You're also buying that address's ", "手に入るのは、その住所の"],
"過去與未來的紀錄":["past and future record", "過去と未来の記録"],
"稽徵機關的查核單位包含地址本身。如果同一個地址上曾有公司虛設行號、長期未報稅，或讓國稅局聯繫不上，可能導致":["The tax authorities' inspections cover the address itself. If a company at the same address was ever a shell, failed to file taxes for long periods, or couldn't be reached by the tax office, it can lead to ", "税務当局の調査は住所そのものも対象です。同じ住所にペーパーカンパニーがあった、長期間申告していない、税務署と連絡が取れないといったことがあると、"],
"該地址上所有公司":["all companies at that address", "その住所のすべての会社"],
"的查核強度提高，嚴重時影響發票核配。這是借址登記少數真正的風險，而且不是你自己守規矩就能避免的——它取決於你的「鄰居」。":[" being inspected more strictly, and in serious cases it can affect invoice allocation. This is one of the few real risks of address registration, and following the rules yourself doesn't avoid it — it depends on your 'neighbours'.", "の調査が厳しくなり、深刻な場合は統一発票の割当にも影響します。これは住所登記の数少ない本当のリスクで、自分がルールを守っていても避けられません——「お隣さん」次第なのです。"],
"所以辰星對每一位借址客戶都採":["That's why Morning Stars handles every address-registration client with ", "そのため辰星はすべての住所登記のお客様に"],
"進駐前當面面談，不接受純線上簽約":["an in-person meeting before move-in — no purely online sign-ups", "入居前の対面面談を行い、オンラインのみの契約は受け付けません"],
"確認產業別與實際營運型態，以及能否合法設籍":["Confirming your industry and actual operations, and whether you can legally register here", "業種と実際の営業形態、合法的に登記できるかを確認"],
"確認負責人身分與可聯繫的管道":["Confirming the identity of the responsible person and how to reach them", "代表者の身元と連絡手段を確認"],
"說明公文與稅單的簽收與通知機制":["Explaining how official documents and tax notices are signed for and notified", "公文書や税務通知の受領と通知の仕組みを説明"],
"對明顯沒有實質營運意圖的申請，我們會婉拒。":["We decline applications that clearly have no intention of real business operations.", "実質的な営業の意思が明らかにない申込みはお断りしています。"],
"這對已進駐的客戶是保護，對新客戶是承諾。":["This protects our existing clients and is our promise to new ones.", "これは入居中のお客様を守るためであり、新しいお客様への約束でもあります。"],
"世貿館常見問題":["WTC Branch FAQ", "世貿館のよくある質問"],
"世貿站附近的會議室一小時多少錢？":["How much does a meeting room near World Trade Center Station cost per hour?", "世貿駅近くの会議室は1時間いくらですか？"],
"每小時 400 元；離峰時段每小時 300 元——":["NT$400 per hour; NT$300 per hour off-peak — ", "1時間400元、オフピークは1時間300元——"],
"週六、週日與國定假日全天":["all day Saturday, Sunday and national holidays", "土日・祝日の終日"],
"，以及平日中午 12 點前與平日 18:00–21:00。單次最少 1 小時、最長 3 小時，可線上查空檔預約。另有離峰套票 10 小時 2,800 元（限離峰、預繳、購買日起 3 個月內有效）。":[", plus weekdays before 12:00 noon and weekdays 18:00–21:00. Minimum 1 hour, maximum 3 hours per booking; check availability and book online. There's also an off-peak pass of 10 hours for NT$2,800 (off-peak only, prepaid, valid 3 months from purchase).", "、および平日12時前と平日18:00〜21:00です。1回の予約は最短1時間・最長3時間で、空き状況の確認と予約はオンラインでできます。オフピーク回数券10時間2,800元もあります（オフピーク限定・前払い・購入日から3か月有効）。"],
"世貿館現在還有借址登記名額嗎？":["Does the WTC Branch still have address-registration openings?", "世貿館は今も住所登記を受け付けていますか？"],
"有。世貿館的借址登記目前尚有名額（年費 18,000＋押金 1,500＝首期 19,500 含稅），歡迎來電 0903-368-856 或加 LINE @mstars 預約參觀辦理。信義館的借址名額目前已額滿，可登記候補。":["Yes. The WTC Branch currently has address-registration openings (annual fee NT$18,000 + NT$1,500 deposit = first payment NT$19,500, tax included). Call 0903-368-856 or add LINE @mstars to book a visit and sign up. The Xinyi Branch's address registration is currently full, with a waitlist available.", "はい。世貿館の住所登記は現在受付中です（年間費用18,000元＋保証金1,500元＝初回19,500元・税込）。0903-368-856へのお電話またはLINE @mstars で見学予約・お申込みください。信義館の住所登記は現在満員で、キャンセル待ちを受け付けています。"],
"世貿館可以 24 小時進出嗎？":["Can I access the WTC Branch 24 hours a day?", "世貿館は24時間出入りできますか？"],
"可以。世貿館為 24 小時門禁，承租人與借址登記客戶皆可自由進出、隨時前來取件，不受平日或假日限制。現場人員的服務時間為週一至週五 10:00–17:00。":["Yes. The WTC Branch has 24-hour access; tenants and address-registration clients can come and go and pick up mail any time, weekdays or holidays. On-site staff hours are Monday to Friday 10:00–17:00.", "はい。世貿館は24時間入館可能で、入居者も住所登記のお客様も平日・休日を問わずいつでも出入りし、郵便物を受け取れます。スタッフの対応時間は月〜金 10:00〜17:00です。"],
"借址登記可以辦理工商登記與營業（稅籍）登記嗎？":["Can I use address registration for company registration and business (tax) registration?", "住所登記で会社登記と営業（税籍）登記はできますか？"],
"可以。辰星提供台北信義區合法登記地址，並提供設立所需的地址文件（房屋稅單、地址使用同意書、轉租同意書），皆免費。公司設立可由 Simpany 簡單開公司或配合的會計師承辦，記帳報稅可洽 Simpany，":["Yes. Morning Stars provides a legal registration address in Xinyi District, Taipei, along with the address documents needed for incorporation (house tax bill, address use consent, sublease consent), all free of charge. Incorporation can be handled by Simpany or our partner accountant, and bookkeeping and tax filing by Simpany; ", "はい。辰星は台北市信義区の合法な登記住所と、設立に必要な住所書類（家屋税の納税通知書、住所使用同意書、転貸同意書）を無料でご提供します。会社設立はSimpany（簡単開公司）または提携会計士が代行し、記帳・税務申告はSimpanyにご相談いただけます。"],
"費用由承辦方直接報價收取，辰星不加價、不抽成":["fees are quoted and collected directly by the provider — Morning Stars adds no markup and takes no commission", "費用は代行先が直接見積もり・請求し、辰星は上乗せも手数料も取りません"],
"；你也可以自帶熟識的會計師。詳見":["; you're also welcome to bring your own accountant. See ", "。お知り合いの会計士に依頼することもできます。詳しくは"],
"世貿館的地址可以印在名片和官網上嗎？":["Can I put the WTC Branch address on my business card and website?", "世貿館の住所を名刺やウェブサイトに載せてもいいですか？"],
"可以。台北市信義區基隆路一段 398 號 4 樓，鄰近台北 101 與台北世界貿易中心。":["Yes. 4F, No. 398, Sec. 1, Keelung Rd., Xinyi District, Taipei — near Taipei 101 and the Taipei World Trade Center.", "はい。台北市信義区基隆路一段398号4階、台北101と台北世界貿易センターの近くです。"],
"信義館的客戶可以用世貿館的會議室嗎？":["Can Xinyi Branch clients use the WTC Branch meeting room?", "信義館のお客様も世貿館の会議室を使えますか？"],
"可以。會議室兩館皆有，信義館客戶亦可跨館使用世貿館會議室，依需求預約調度。世貿館會議室每日 09:00–21:00 開放，時段比信義館寬。":["Yes. Both branches have a meeting room, and Xinyi clients can also book the WTC meeting room as needed. The WTC meeting room is open daily 09:00–21:00, wider hours than Xinyi.", "はい。会議室は両館にあり、信義館のお客様も必要に応じて世貿館の会議室を予約できます。世貿館の会議室は毎日09:00〜21:00で、信義館より利用時間が長いです。"],
"停車方便嗎？":["Is parking convenient?", "駐車は便利ですか？"],
"本棟 B1 有機械式停車場可月租（費率洽管理室），步行 10 分鐘內另有嘟嘟房世貿站、愛馬屋 101 場等選擇。":["There's a mechanical car park on B1 with monthly parking (ask building management for rates), and within a 10-minute walk there are options such as Times Parking World Trade Center Station and iPark 101.", "地下1階に月極可能な機械式駐車場があり（料金は管理室へ）、徒歩10分以内に嘟嘟房世貿站や愛馬屋101場などもあります。"],
"哪些行業不能在世貿館做借址登記？":["Which industries can't use address registration at the WTC Branch?", "世貿館で住所登記できない業種は？"],
"依財政部信義國稅局規定，":["Under the rules of the Xinyi branch of the National Taxation Bureau, ", "財政部 信義国税局の規定により、"],
"無法在本址設立登記，有":[" cannot register at this address, and those with ", "は当住所で設立登記できず、"],
"需求者亦無法以本址辦理退稅。需要實體店面的營業型態（餐飲、美容美髮等）、":[" needs cannot claim the refund using this address. Businesses that need a physical storefront (food service, beauty salons, etc.), ", "が必要な方も当住所では還付手続きができません。実店舗が必要な業態（飲食、美容室など）、"],
"，以及多數特許行業，也無法或不建議以借址登記辦理。食品類型公司（製造、批發、零售、進口、網路販售），本中心亦不受理登記。美甲美睫、美容、紋繡刺青、寵物美容、二手車買賣、建設公司與健身教練也不受理，店開在別處或到府服務的也一樣。影音、直播類型的公司世貿館不受理，僅能登記信義館（目前額滿，可登記候補）。可先用官網的":[", and most licensed industries also cannot, or are not advised to, use address registration. We also do not accept registration of food companies (manufacturing, wholesale, retail, import, online sales). Nail, eyelash and beauty services, permanent make-up and tattoos, pet grooming, used-car sales, property developers and personal fitness trainers are not accepted either, even if the shop is elsewhere or the service is mobile. Video and live-streaming companies are not accepted at the WTC Branch and can only register at the Xinyi Branch (currently full, waitlist available). You can first check with the website's ", "、そして多くの許可業種も住所登記はできない、またはおすすめできません。食品関連の会社（製造、卸売、小売、輸入、ネット販売）の登記もお受けしていません。ネイル・まつげ・美容、アートメイク・タトゥー、ペット美容、中古車販売、デベロッパー、パーソナルトレーナーも受け付けておらず、店舗が別の場所にある場合や出張サービスの場合も同様です。映像・ライブ配信関連の会社は世貿館では受け付けておらず、信義館のみ登記できます（現在満員、キャンセル待ち可）。まずはサイトの"],
"查詢，或與專員個案確認。":[", or confirm your case with our staff.", " で確認するか、スタッフに個別にご相談ください。"],
"來看看世貿館":["Come and see the WTC Branch", "世貿館を見に来てください"],
"平日 10:00–17:00 歡迎預約參觀，實際走一趟最清楚。借址登記目前尚有名額，看過現場即可辦理。":["Visits are welcome by appointment on weekdays 10:00–17:00 — seeing it in person is the clearest way. Address registration currently has openings, and you can sign up after viewing.", "平日10:00〜17:00に見学予約を受け付けています。実際に来ていただくのが一番わかりやすいです。住所登記は現在空きがあり、見学後すぐにお申込みいただけます。"],
"線上預約參觀 →":["Book a visit online →", "オンラインで見学予約 →"],
"查看會議室即時空檔 →":["View live meeting room availability →", "会議室の空き状況を見る →"],
"其他頁面：":["Other pages: ", "その他のページ："],
"世貿館實景相簿":["WTC Branch photo album", "世貿館の写真アルバム"],
"辦公方案比較":["Compare workspace plans", "オフィスプラン比較"],
"公司設立一站式":["One-stop company setup", "会社設立ワンストップ"],
"信義館（近六張犁站）":["Xinyi Branch (near Liuzhangli Station)", "信義館（六張犁駅近く）"],
"本頁價格為含稅價，資訊更新日 2026-10-31。名額與空間狀態可能變動，以現場確認為準。":["Prices on this page include tax; information updated 2026-10-31. Availability and space status may change — please confirm on site.", "本ページの価格は税込、情報更新日は2026-10-31です。空き状況は変わる場合がありますので、現地でご確認ください。"],
"辰星商務中心世貿館地圖":["Map of Morning Stars Business Center WTC Branch", "辰星商務中心 世貿館の地図"],
"／ 信義館":[" / Xinyi Branch", " ／ 信義館"],
"信義館｜近捷運六張犁站辦公室":["Xinyi Branch | Offices near Liuzhangli MRT Station", "信義館｜MRT六張犁駅近くのオフィス"],
"辰星商務中心信義館位於":["Morning Stars Business Center Xinyi Branch is located at ", "辰星商務中心 信義館の所在地は"],
"六張犁站步行 6 分鐘":["a 6-minute walk from Liuzhangli Station", "六張犁駅から徒歩6分"],
"，鄰近臨江街觀光夜市商圈，車程約 5 分鐘可達台北 101。這裡是辰星":[", near the Linjiang Street Night Market area and about 5 minutes by car from Taipei 101. This is Morning Stars' ", "で、臨江街観光夜市エリアに近く、台北101まで車で約5分です。ここは辰星が"],
"2021 年創立的第一個據點":["first location, founded in 2021", "2021年に創業した最初の拠点"],
"。提供":[". We offer ", "です。提供サービスは"],
"1–8 人獨立辦公室":["private offices for 1–8 people", "1〜8名用の個室オフィス"],
"（月租 11,000 元起）與":[" (from NT$11,000/month) and ", " （月額11,000元〜）と"],
"（月租 4,500 元起，押金兩個月）。本棟 B1 停車場":[" (from NT$4,500/month, two months' deposit). The B1 car park in the building ", " （月額4,500元〜、保証金2か月分）。本ビル地下1階の駐車場は"],
"月租 4,000 元起":["from NT$4,000/month", "月額4,000元〜"],
"目前獨立辦公室已全數滿租、借址登記已額滿":["Private offices are currently fully let and address registration is full", "現在、個室オフィスは満室、住所登記は満員です"],
"（年繳 21,600，平均每月約 1,800，另收押金 1,800＝首期 23,400 含稅），皆可登記候補。":[" (annual NT$21,600, about NT$1,800/month on average, plus NT$1,800 deposit = first payment NT$23,400, tax included); you can join the waitlist for both.", "（年払い21,600元・月平均約1,800元、別途保証金1,800元＝初回23,400元・税込）。いずれもキャンセル待ちを受け付けています。"],
"信義館的實景照片都在這裡——工作區、會議室、茶水間與門面。":["All the photos of the Xinyi Branch are here — workspace, meeting room, pantry and entrance.", "信義館の写真はこちら——ワークスペース、会議室、給湯室、エントランス。"],
"看信義館實景相簿 →":["View the Xinyi Branch photo album →", "信義館の写真アルバムを見る →"],
"只是想要一個公司登記地址？":["Just need a company registration address?", "会社の登記住所だけが必要ですか？"],
"信義館的設址名額":["Xinyi Branch address registration ", "信義館の住所登記枠は"],
"目前已額滿":["is currently full", "現在満員です"],
"（年繳 21,600，平均每月約 1,800，另收押金 1,800＝首期 23,400 含稅），可登記候補，有空缺會依序通知。":[" (annual NT$21,600, about NT$1,800/month on average, plus NT$1,800 deposit = first payment NT$23,400, tax included); you can join the waitlist and we'll notify you in order when a spot opens.", "（年払い21,600元・月平均約1,800元、別途保証金1,800元＝初回23,400元・税込）。キャンセル待ちに登録いただければ、空きが出た際に順番にご連絡します。"],
"（基隆路一段 398 號 4 樓，近台北 101／世貿站）的借址登記":[" (4F, No. 398, Sec. 1, Keelung Rd., near Taipei 101/World Trade Center Station) address registration ", "（基隆路一段398号4階、台北101／世貿駅近く）の住所登記は"],
"目前尚有名額":["currently has openings", "現在空きがあります"],
"（首期 19,500 含稅），可改至世貿館辦理。":[" (first payment NT$19,500, tax included), so you can sign up there instead.", "（初回19,500元・税込）。世貿館でのお手続きに切り替えることもできます。"],
"看世貿館 →":["See the WTC Branch →", "世貿館を見る →"],
"信義館適合誰？":["Who is the Xinyi Branch for?", "信義館はどんな方に向いている？"],
"信義館的優勢是":["The Xinyi Branch's strengths are ", "信義館の強みは"],
"安靜、生活機能完整、停車成本低":["quiet, convenient amenities and low parking costs", "静かで生活の利便性が高く、駐車コストが低いこと"],
"，最適合每天到辦公室、打算長期待下來的小團隊。":[" — ideal for small teams who come to the office every day and plan to stay long term.", "で、毎日出社し長く腰を据えたい小規模チームに最適です。"],
"1–8 人、需要固定空間的團隊":["Teams of 1–8 who need a fixed space", "固定スペースが必要な1〜8名のチーム"],
"：可上鎖的獨立辦公室，適合需要專注與隱私的工作型態。":[": lockable private offices for work that needs focus and privacy.", "：施錠できる個室オフィスで、集中とプライバシーが必要な仕事に向いています。"],
"每天通勤、需要月租停車位的人":["Daily commuters who need a monthly parking space", "毎日通勤し月極駐車場が必要な方"],
"：本棟 B1 月租 4,000 元起，在信義區是相對少見的成本。":[": B1 monthly parking from NT$4,000, a relatively rare cost in Xinyi District.", "：本ビル地下1階は月額4,000元〜で、信義区では比較的珍しい価格です。"],
"重視生活機能勝過門面的事業":["Businesses that value everyday convenience over prestige", "見栄えより生活の便利さを重視する事業"],
"：臨江夜市商圈，樓下有銀行、超商與公車站。":[": in the Linjiang Night Market area, with a bank, convenience store and bus stop downstairs.", "：臨江夜市エリアにあり、階下に銀行、コンビニ、バス停があります。"],
"打算長期進駐、隨團隊成長調整空間的人":["People planning to stay long term and adjust space as the team grows", "長期入居し、チームの成長に合わせてスペースを調整したい方"],
"：從共享座位到獨立辦公室可彈性升降級；辦公室以一年約為基準，提前一個月書面通知就能退租。":[": move flexibly between shared desks and private offices. Offices are on a one-year term, and you can leave early with one month's written notice.","：シェアデスクから個室オフィスまで柔軟に切り替えできます。オフィスは1年契約が基準で、1か月前までに書面でお知らせいただければ途中退去もできます。"],
"以下情形建議你考慮世貿館或其他選項。":["In the following cases, we suggest considering the WTC Branch or other options.", "以下の場合は、世貿館または他の選択肢をご検討ください。"],
"只需要一個登記地址":["Only need a registration address", "登記住所だけが必要"],
"：信義館借址目前額滿可候補；":[": Xinyi address registration is currently full with a waitlist; ", "：信義館の住所登記は現在満員でキャンセル待ちです。"],
"尚有名額，可直接辦理。":[" has openings and you can sign up right away.", " は受付中で、すぐにお申込みいただけます。"],
"需要「地址說得出去」勝過一切":["An impressive address matters most", "「人に言える住所」が何より大事"],
"：世貿館鄰近台北 101／世貿站，門面訊號更強。":[": the WTC Branch is near Taipei 101/World Trade Center Station and sends a stronger signal.", "：世貿館は台北101／世貿駅の近くで、イメージ面でより有利です。"],
"主要需求是會議室、又常在晚間或週末使用":["Mainly need a meeting room, often in the evening or at weekends", "主に会議室が必要で、夜間や週末によく使う"],
"：信義館會議室僅上班日 10:00–18:00 開放（假日與晚間大樓門禁關閉、訪客無法進入），世貿館則是每日 09:00–21:00。":[": the Xinyi meeting room is only open on business days 10:00–18:00 (the building is closed on holidays and in the evening, and visitors cannot enter), while the WTC Branch is open daily 09:00–21:00.", "：信義館の会議室は平日10:00〜18:00のみ利用可能（休日と夜間はビルが閉館し、来客は入れません）。世貿館は毎日09:00〜21:00です。"],
"需要立即進駐獨立辦公室":["Need to move into a private office immediately", "すぐに個室オフィスに入居したい"],
"：目前已全數滿租，只能登記候補。":[": currently fully let — waitlist only.", "：現在満室のため、キャンセル待ちのみです。"],
"行業本身不適合借址登記":["Your industry isn't suitable for address registration", "業種が住所登記に向いていない"],
"：需實體店面的營業型態、食品類型公司、免用統一發票的小規模營業人、多數特許行業，以及":[": businesses needing a physical storefront, food companies, small-scale businesses exempt from issuing uniform invoices, most licensed industries, and ", "：実店舗が必要な業態、食品関連の会社、統一発票の発行免除を受ける小規模営業者、多くの許可業種、そして"],
"國際貿易（出口／進出口）與需辦出口退稅者":["international trading (export/import) and those needing export tax refunds", "国際貿易（輸出／輸出入）および輸出税還付が必要な方"],
"——後者依財政部信義國稅局規定無法於本址設籍。可先用":[" — the latter cannot register at this address under the rules of the Xinyi branch of the National Taxation Bureau. You can check first with the ", "——後者は財政部 信義国税局の規定により当住所で登記できません。まずは"],
"查詢。":[".", "で確認できます。"],
"怎麼到信義館？交通與停車":["Getting to the Xinyi Branch: transport and parking", "信義館へのアクセスと駐車場"],
"，步行約 6 分鐘":[", about a 6-minute walk", "、徒歩約6分"],
"喬治商職站：基隆路幹線、1、207、254、282、284、292、611、758、935、950、1551":["George Vocational High School stop: Keelung Rd. Main Line, 1, 207, 254, 282, 284, 292, 611, 758, 935, 950, 1551", "喬治商職バス停：基隆路幹線、1、207、254、282、284、292、611、758、935、950、1551"],
"本棟地下 B1 洪橋大樓機械式停車場，":["B1 mechanical car park in the Hongqiao Building, ", "本ビル地下1階 洪橋ビル機械式駐車場、"],
"（洽管理員）":[" (ask the building manager)", "（管理人へお問い合わせください）"],
"臨江街觀光夜市商圈；車程約 5 分鐘可達台北 101；樓下有銀行、超商與公車站":["Linjiang Street Night Market area; about 5 minutes by car to Taipei 101; bank, convenience store and bus stop downstairs", "臨江街観光夜市エリア。台北101まで車で約5分。階下に銀行、コンビニ、バス停あり"],
"信義館的方案與價格":["Xinyi Branch plans and pricing", "信義館のプランと料金"],
"（繳 11 送 1，含設址；信義館借址額滿期間設址需候補）":[" (pay 11 months, get 1 free; includes registered address — while Xinyi address registration is full, the registered address is waitlisted)", "（11か月分で12か月利用、登記住所込み。信義館の住所登記が満員の間は登記住所もキャンセル待ち）"],
"（平均每月約 1,800）＋押金":[" (about NT$1,800/month on average) + deposit ", "（月平均約1,800元）＋保証金 "],
"；離峰（平日 12:00 前）":["; off-peak (weekdays before 12:00) ", "；オフピーク（平日12:00前）"],
"假日需求請改訂世貿館，全天離峰 300":["For holidays please book the WTC Branch, off-peak NT$300 all day", "休日のご利用は世貿館をご予約ください（終日オフピーク300元）"],
"免費使用會議室":["use the meeting room free of charge", "会議室を無料で利用できます"],
"；共享座位每月贈 20 小時會議室。":["; shared desks include 20 free meeting room hours per month.", "。シェアデスクは毎月20時間の会議室無料利用付きです。"],
"；年繳 49,500 含設址（信義館借址額滿期間設址需候補），":["; the annual plan at NT$49,500 includes the registered address (while Xinyi address registration is full, the registered address is waitlisted), ", "。年払い49,500元は登記住所込み（信義館の住所登記が満員の間は登記住所もキャンセル待ち）で、"],
"：獨立辦公室與共享座位承租人":[": private office and shared desk tenants ", "：個室オフィスとシェアデスクの入居者は"],
"持磁扣可自由進出，不受時間限制":["can come and go freely with a key card, at any time", "カードキーで時間を問わず自由に出入りできます"],
"；受限的是訪客與借址戶取件（需平日 18:00 前，週末例假日大樓關閉）。":["; restrictions apply only to visitors and address-registration clients picking up mail (weekdays before 18:00; the building is closed at weekends and on holidays).", "。制限があるのは来客と住所登記のお客様の郵便物受け取りのみです（平日18:00まで、週末・祝日はビル閉館）。"],
"除租金與押金外沒有額外行政費或文件費；郵件轉寄的實際郵資另計。":["Apart from rent and deposit, there are no extra administrative or document fees; actual postage for mail forwarding is charged separately.", "賃料と保証金以外に事務手数料や書類代はかかりません。郵便転送の実費送料は別途です。"],
"什麼樣的人在信義館待得久？":["Who stays long at the Xinyi Branch?", "信義館に長く入居するのはどんな方？"],
"辰星 2021 年創立，信義館是第一個據點，這裡有不少客戶已經待了好幾年。我們觀察到的共同點是：":["Morning Stars was founded in 2021 and the Xinyi Branch is our first location; many clients have been here for years. What they have in common:", "辰星は2021年に創業し、信義館は最初の拠点です。何年も入居しているお客様が多く、共通点は次のとおりです："],
"每天到辦公室工作，需要的是":["They work at the office every day and need ", "毎日オフィスで働き、必要なのは"],
"而不是彈性":[", not flexibility", "であって柔軟性ではない"],
"團隊人數在成長，但一次只加一兩個人":["Their team is growing, but only one or two people at a time", "チームは成長しているが、増えるのは一度に1〜2人"],
"重視安靜與專注，勝過社群活動":["They value quiet and focus over community events", "コミュニティイベントより静けさと集中を重視"],
"會用到樓下的銀行、超商，和附近的餐飲":["They use the bank and convenience store downstairs and nearby restaurants", "階下の銀行やコンビニ、近くの飲食店を利用している"],
"如果你在找的是熱鬧的社群與活動，信義館可能不是最適合的；如果你在找一個":["If you're looking for a lively community and events, the Xinyi Branch may not be the best fit; if you're looking for a place where ", "にぎやかなコミュニティやイベントを求めているなら、信義館は最適ではないかもしれません。"],
"可以安靜做事、也不用為了停車頭痛":["you can work quietly without parking headaches", "静かに仕事ができて駐車にも悩まない"],
"的地方，歡迎來看看。":[", you're welcome to come and see it.", "場所をお探しなら、ぜひ見に来てください。"],
"信義館常見問題":["Xinyi Branch FAQ", "信義館のよくある質問"],
"六張犁站附近有小型辦公室出租嗎？":["Are there small offices for rent near Liuzhangli Station?", "六張犁駅近くに小さなオフィスの賃貸はありますか？"],
"有。信義館位於基隆路二段 145 號 10 樓，捷運六張犁站步行 6 分鐘，提供 1–8 人獨立辦公室，月租 11,000 元起、押金兩個月。":["Yes. The Xinyi Branch is at 10F, No. 145, Sec. 2, Keelung Rd., a 6-minute walk from Liuzhangli MRT Station, with private offices for 1–8 people from NT$11,000/month and a two-month deposit. ", "はい。信義館は基隆路二段145号10階、MRT六張犁駅から徒歩6分で、1〜8名用の個室オフィスを月額11,000元〜（保証金2か月分）でご提供しています。"],
"目前已全數滿租":["Currently fully let", "現在満室です"],
"，歡迎來電 0903-368-856 登記候補，一有空缺會立即通知。":[" — call 0903-368-856 to join the waitlist and we'll let you know as soon as a space opens.", "。0903-368-856までお電話いただければキャンセル待ちに登録し、空きが出次第すぐにご連絡します。"],
"信義館的會議室什麼時候可以用？":["When can I use the Xinyi Branch meeting room?", "信義館の会議室はいつ使えますか？"],
"僅上班日（週一至週五）":["Business days only (Monday to Friday) ", "平日（月〜金）のみ "],
"開放預約。假日與平日 18:00 後大樓門禁關閉、訪客無法進入，故不開放。需要晚間或週末使用請改約":[" for bookings. The building is closed on holidays and after 18:00 on weekdays, and visitors cannot enter, so it isn't available then. For evening or weekend use, please book the ", "に予約できます。休日と平日18:00以降はビルが閉館し来客は入れないため、利用できません。夜間や週末のご利用は"],
"會議室（每日 09:00–21:00）。":[" meeting room (daily 09:00–21:00).", "の会議室（毎日09:00〜21:00）をご予約ください。"],
"信義館停車貴嗎？":["Is parking expensive at the Xinyi Branch?", "信義館の駐車料金は高いですか？"],
"本棟 B1 洪橋大樓機械式停車場":["B1 mechanical car park in the Hongqiao Building ", "本ビル地下1階 洪橋ビル機械式駐車場は"],
"（洽管理員），在信義區屬相對少見的成本。步行 2 分鐘內另有俥亭與 USPACE 可臨時停車。":[" (ask the building manager), a relatively rare cost in Xinyi District. Within a 2-minute walk there are also Ezpark and USPACE for short-term parking.", "（管理人へお問い合わせください）で、信義区では比較的珍しい価格です。徒歩2分以内に俥亭とUSPACEもあり、一時駐車できます。"],
"信義館還可以做借址登記嗎？":["Can I still get address registration at the Xinyi Branch?", "信義館で住所登記はまだできますか？"],
"信義館的借址登記名額目前已額滿（年繳 21,600＋押金 1,800＝首期 23,400 含稅，平均每月約 1,800），可登記候補，有空缺會依序通知。世貿館的借址登記目前尚有名額（年費 18,000＋押金 1,500＝首期 19,500 含稅），可改至世貿館辦理。歡迎來電 0903-368-856 或加 LINE @mstars 洽詢。":["Xinyi Branch address registration is currently full (annual NT$21,600 + NT$1,800 deposit = first payment NT$23,400, tax included; about NT$1,800/month on average); you can join the waitlist and we'll notify you in order. The WTC Branch currently has openings (annual fee NT$18,000 + NT$1,500 deposit = first payment NT$19,500, tax included), so you can sign up there instead. Call 0903-368-856 or add LINE @mstars to ask.", "信義館の住所登記は現在満員です（年払い21,600元＋保証金1,800元＝初回23,400元・税込、月平均約1,800元）。キャンセル待ちに登録いただければ順番にご連絡します。世貿館は現在受付中（年間費用18,000元＋保証金1,500元＝初回19,500元・税込）で、世貿館でのお手続きも可能です。0903-368-856へのお電話またはLINE @mstars でお問い合わせください。"],
"承租人假日可以進辦公室嗎？":["Can tenants access the office on holidays?", "入居者は休日もオフィスに入れますか？"],
"可以。獨立辦公室與共享座位承租人":["Yes. Private office and shared desk tenants ", "はい。個室オフィスとシェアデスクの入居者は"],
"。受限的是訪客，以及借址登記客戶前來取件（需平日 18:00 前，週末例假日大樓門禁關閉）。":[". Restrictions apply only to visitors and to address-registration clients picking up mail (weekdays before 18:00; the building is closed at weekends and on holidays).", "。制限があるのは来客と、住所登記のお客様の郵便物受け取りのみです（平日18:00まで、週末・祝日はビル閉館）。"],
"除租金與押金外沒有額外的行政費或文件費":["Apart from rent and deposit, there are no extra administrative or document fees", "賃料と保証金以外に事務手数料や書類代はかかりません"],
"；郵件轉寄的實際郵資另計。":["; actual postage for mail forwarding is charged separately.", "。郵便転送の実費送料は別途です。"],
"來看看信義館":["Come and see the Xinyi Branch", "信義館を見に来てください"],
"平日 10:00–17:00 歡迎預約參觀。獨立辦公室目前滿租，但空間隨時可能釋出，先登記候補比較不會錯過。":["Visits are welcome by appointment on weekdays 10:00–17:00. Private offices are currently fully let, but space can open up at any time, so joining the waitlist early helps you not miss out.", "平日10:00〜17:00に見学予約を受け付けています。個室オフィスは現在満室ですが、いつ空きが出るかわからないため、早めにキャンセル待ちに登録しておくと安心です。"],
"看世貿館介紹 →":["See the WTC Branch →", "世貿館の紹介を見る →"],
"信義館實景相簿":["Xinyi Branch photo album", "信義館の写真アルバム"],
"世貿館（近台北 101／世貿站）":["WTC Branch (near Taipei 101/World Trade Center Station)", "世貿館（台北101／世貿駅近く）"],
"本頁價格為含稅價，資訊更新日 2026-10-24。名額與空間狀態可能變動，以現場確認為準。":["Prices on this page include tax; information updated 2026-10-24. Availability and space status may change — please confirm on site.", "本ページの価格は税込、情報更新日は2026-10-24です。空き状況は変わる場合がありますので、現地でご確認ください。"],
"辰星商務中心信義館地圖":["Map of Morning Stars Business Center Xinyi Branch", "辰星商務中心 信義館の地図"],
"預約會議室":["Book a meeting room", "会議室を予約"],
"／ 價格表":[" / Price list", " ／ 料金表"],
"台北信義區會議室租借價格表":["Meeting room rental prices in Xinyi District, Taipei", "台北市信義区の会議室レンタル料金表"],
"直接回答：":["Quick answer: ", "結論から："],
"辰星會議室每小時":["Morning Stars meeting rooms cost ", "辰星の会議室は1時間"],
"400 元":["NT$400", "400元"],
"（含稅），離峰時段每小時":[" per hour (tax included); off-peak is ", "（税込）、オフピークは1時間"],
"300 元":["NT$300 per hour", "300元"],
"週六、週日與國定假日全天皆為離峰價":["all day Saturday, Sunday and national holidays is off-peak", "土日・祝日は終日オフピーク料金"],
"，平日則為 12:00 前與世貿館 18:00–21:00；離峰套票 10 小時":[", and on weekdays before 12:00 and at the WTC Branch 18:00–21:00; an off-peak pass of 10 hours is ", "で、平日は12:00前と世貿館の18:00〜21:00です。オフピーク回数券は10時間"],
"2,800 元":["NT$2,800", "2,800元"],
"。信義館與世貿館各一間，皆可容納":[". The Xinyi and WTC branches each have one room, both seating ", "。信義館と世貿館に各1室あり、いずれも"],
"。世貿館每日 09:00–21:00，信義館限上班日 10:00–18:00。借址客戶每月贈 6 小時、座位客戶贈 20 小時、辦公室租戶免費使用。":[". WTC Branch: daily 09:00–21:00; Xinyi Branch: business days 10:00–18:00 only. Address-registration clients get 6 free hours a month, desk clients 20, and office tenants use it free of charge.", "を収容できます。世貿館は毎日09:00〜21:00、信義館は平日10:00〜18:00のみ。住所登記のお客様は毎月6時間、デスクのお客様は20時間が無料、オフィス入居者は無料で利用できます。"],
"每小時 400 元":["NT$400 per hour", "1時間400元"],
"含稅。以小時為單位計費。":["Tax included. Charged by the hour.", "税込。1時間単位で計算します。"],
"每小時 300 元":["NT$300 per hour", "1時間300元"],
"；平日則為 12:00 前（兩館皆適用），世貿館另含平日 18:00–21:00。平日時段":["; on weekdays, before 12:00 (both branches), plus weekdays 18:00–21:00 at the WTC Branch. For weekday bookings, ", "。平日は12:00前（両館共通）、世貿館は平日18:00〜21:00も対象です。平日の予約は"],
"須整段落在離峰內":["the whole booking must fall within off-peak hours", "予約時間全体がオフピーク内に収まる"],
"才適用離峰價；週末與假日全天皆為離峰，不必計算時段。假日與晚間僅世貿館開放預約。":[" for the off-peak rate to apply; weekends and holidays are off-peak all day, no calculation needed. Holiday and evening bookings are available only at the WTC Branch.", "場合にオフピーク料金が適用されます。週末・祝日は終日オフピークなので計算は不要です。休日と夜間の予約は世貿館のみです。"],
"10 小時 2,800 元":["10 hours for NT$2,800", "10時間 2,800元"],
"相當於每小時 280 元。限離峰時段使用、需預繳，購買日起 3 個月內有效。套票成立需與現場專員辦理。":["Equivalent to NT$280 per hour. Off-peak only, prepaid, valid for 3 months from purchase. Please arrange the pass with on-site staff.", "1時間あたり280元相当。オフピーク限定・前払い、購入日から3か月有効です。回数券のお申込みは現地スタッフにて承ります。"],
"借址登記客戶":["Address registration clients", "住所登記のお客様"],
"每月贈 6 小時":["6 free hours per month", "毎月6時間無料"],
"當月計、不累積至次月。超出時數依上述費率計算。":["Counted per calendar month, no rollover. Extra hours are charged at the rates above.", "当月限り、翌月への繰り越しはありません。超過分は上記料金で計算します。"],
"獨立座位客戶":["Dedicated desk clients", "固定席のお客様"],
"每月贈 20 小時":["20 free hours per month", "毎月20時間無料"],
"當月計、不累積至次月。":["Counted per calendar month, no rollover.", "当月限り、翌月への繰り越しはありません。"],
"辦公室租戶":["Office tenants", "個室オフィスの入居者"],
"不限時數，依現場檔期預約。":["Unlimited hours, booked according to availability.", "時間無制限、空き状況に応じて予約できます。"],
"兩間會議室的差別":["Differences between the two meeting rooms", "2つの会議室の違い"],
"六張犁站（文湖線）":["Liuzhangli Station (Wenhu Line)", "六張犁駅（文湖線）"],
"台北101／世貿站 1 號出口（淡水信義線）":["Taipei 101/World Trade Center Station, Exit 1 (Tamsui–Xinyi Line)", "台北101／世貿駅 1番出口（淡水信義線）"],
"可容納人數":["Capacity", "収容人数"],
"平日 18:00 後與週末例假日大樓門禁關閉，無法進入":["The building is closed after 18:00 on weekdays and on weekends and holidays; no entry", "平日18:00以降と週末・祝日はビルが閉館し、入館できません"],
"每日 09:00–21:00":["Daily 09:00–21:00", "毎日 09:00〜21:00"],
"大樓 24 小時門禁，週末亦可使用":["24-hour building access, also available at weekends", "ビルは24時間入館可能、週末も利用可"],
"平日 12:00 前":["Weekdays before 12:00", "平日12:00前"],
"週末與國定假日不開放預約":["No bookings on weekends or national holidays", "週末・祝日は予約不可"],
"平日 12:00 前、平日 18:00–21:00":["Weekdays before 12:00, weekdays 18:00–21:00", "平日12:00前、平日18:00〜21:00"],
"正對面停車場、嘉興公園地下停車場（約 30 元/時）":["Car park directly opposite; Jiaxing Park underground car park (about NT$30/hour)", "向かいの駐車場、嘉興公園地下駐車場（約30元／時）"],
"TICC 地下停車場（約 50 元/時）、嘟嘟房世貿站":["TICC underground car park (about NT$50/hour); Times Parking World Trade Center Station", "TICC地下駐車場（約50元／時）、嘟嘟房世貿站"],
"費用包含什麼":["What's included", "料金に含まれるもの"],
"顯示設備：世貿館備 75 吋電視與 HDMI 轉接頭；信義館無顯示設備。兩館皆無投影機與白板；世貿館會議室玻璃牆可用白板筆書寫，現場備有白板筆":["Display: the WTC Branch has a 75-inch TV and HDMI adapter; the Xinyi Branch has no display equipment. Neither branch has a projector or whiteboard; the WTC meeting room's glass wall can be written on with whiteboard markers, which are provided", "表示機器：世貿館には75インチテレビとHDMI変換アダプターがあります。信義館には表示機器はありません。両館ともプロジェクターとホワイトボードはありませんが、世貿館の会議室のガラス壁にはホワイトボードマーカーで書き込め、マーカーも用意しています"],
"Wi-Fi 網路":["Wi-Fi", "Wi-Fi"],
"飲用水（茶水間自取）":["Drinking water (self-service in the pantry)", "飲料水（給湯室でセルフサービス）"],
"現場人員協助引導與開門（服務時間內）":["Staff help with directions and door access (during service hours)", "スタッフによるご案内と開錠（対応時間内）"],
"影印列印另計，依張數計費":["Copying and printing charged separately per page", "コピー・印刷は枚数に応じて別料金"],
"線上預約：":["Online: ", "オンライン予約："],
"會議室頁面":["meeting room page", "会議室ページ"],
"選日期與時段，系統會即時試算費用。":[" — choose a date and time, and the system estimates the cost instantly.", "で日付と時間帯を選ぶと、システムがその場で料金を試算します。"],
"LINE 預約：":["LINE: ", "LINE予約："],
"加入官方帳號":["add our official account ", "公式アカウント"],
"，直接說明館別、日期與起訖時間即可。承租客戶會自動扣抵當月贈送時數。":[" and simply tell us the branch, date and start/end time. Tenants' bookings are automatically deducted from that month's free hours.", "を追加し、館、日付、開始・終了時間をお知らせください。ご契約者は当月の無料時間から自動的に差し引かれます。"],
"電話預約：":["Phone: ", "電話予約："],
"非承租客戶的預約，需完成付款後才正式成立；款項確認後恕不取消。":["Bookings from non-tenants are confirmed only after payment; once payment is confirmed, they cannot be cancelled.", "ご契約者以外の予約は、お支払い完了後に正式に成立します。入金確認後のキャンセルはできません。"],
"外來客戶怎麼付款？":["How do external customers pay?", "外部のお客様のお支払い方法は？"],
"世貿館：":["WTC Branch: ", "世貿館："],
"會議室預約頁":["meeting room booking page", "会議室予約ページ"],
"付款完成後，請加 LINE":["After paying, please add LINE ", "お支払い後、LINE "],
"傳送付款截圖與預約編號（MR 開頭），核對入帳後即確認預約。":[" and send a screenshot of the payment with your booking number (starting with MR); the booking is confirmed once the payment is verified.", "を追加し、支払いのスクリーンショットと予約番号（MRで始まる）をお送りください。入金を確認次第、予約が確定します。"],
"信義館：":["Xinyi Branch: ", "信義館："],
"外來預約的付款方式由專員與您聯繫時說明。":["payment for external bookings will be explained when our staff contacts you.", "外部予約のお支払い方法は、スタッフからご連絡の際にご案内します。"],
"會議室僅供":["Meeting rooms are for ", "会議室は"],
"商務用途與成人活動":["business use and adult activities", "ビジネス用途と成人向けの活動"],
"使用。基於消防與保險考量，":[" only. For fire-safety and insurance reasons, ", "に限ります。消防と保険の観点から、"],
"不接受兒童課程、親子活動、托育與補習班":["we do not accept children's classes, family activities, childcare or cram schools", "子ども向け教室、親子イベント、託児、学習塾はお受けしていません"],
"10 人以上的場次，本中心會議室空間不足，建議另尋較大場地。":["For groups of 10 or more, our meeting rooms are too small; we recommend a larger venue.", "10名以上の場合、当センターの会議室では手狭なため、より広い会場をおすすめします。"],
"信義館週末與平日 18:00 後大樓門禁關閉，該時段無法安排會議室，請改約平日或改用世貿館。":["The Xinyi building is closed at weekends and after 18:00 on weekdays, so the meeting room can't be booked then; please choose a weekday or use the WTC Branch.", "信義館は週末と平日18:00以降ビルが閉館するため、その時間帯は会議室を予約できません。平日に変更するか世貿館をご利用ください。"],
"請於預約時段結束前完成收拾，方便下一組使用。":["Please finish tidying up before your booking ends so the next group can use the room.", "次のグループのため、予約時間終了までに片付けを済ませてください。"],
"離峰價要怎麼算才算數？":["How exactly is the off-peak rate calculated?", "オフピーク料金はどう計算されますか？"],
"週六、週日與國定假日全天都是離峰價":["All day Saturday, Sunday and national holidays is off-peak", "土日・祝日は終日オフピーク料金"],
"，不論幾點預約都是每小時 300 元，不必計算時段（假日僅世貿館開放）。":[" — NT$300 per hour whatever time you book, no calculation needed (on holidays only the WTC Branch is open).", "で、何時に予約しても1時間300元、時間帯の計算は不要です（休日は世貿館のみ利用可）。"],
"則要看時段，且整段預約時間都必須落在離峰區間內。例如世貿館平日預約 11:00–13:00，因為跨出了 12:00 的離峰界線，全段以一般價 400 元計算；若預約 10:00–12:00 則全段適用 300 元。":[" depend on the time slot, and the whole booking must fall within off-peak hours. For example, a WTC weekday booking of 11:00–13:00 crosses the 12:00 boundary, so the whole booking is charged at the standard NT$400; a 10:00–12:00 booking is NT$300 throughout.", "は時間帯によって異なり、予約時間全体がオフピーク内に収まる必要があります。例えば世貿館の平日11:00〜13:00の予約は12:00の境界をまたぐため全時間が通常料金400元、10:00〜12:00なら全時間300元です。"],
"可以只租一小時嗎？":["Can I book for just one hour?", "1時間だけ借りられますか？"],
"贈送時數沒用完會累積嗎？":["Do unused free hours roll over?", "無料時間の残りは繰り越せますか？"],
"不會，當月計算、不累積至次月。系統會在您每次預約後告知本月剩餘時數。":["No, they're counted per calendar month and don't roll over. The system tells you your remaining hours for the month after each booking.", "いいえ、当月限りで翌月へは繰り越せません。予約のたびに、システムが当月の残り時間をお知らせします。"],
"臨時取消怎麼辦？":["What if I need to cancel at short notice?", "直前にキャンセルしたい場合は？"],
"承租客戶請提前告知以便釋出檔期。非承租客戶已完成付款的預約，款項確認後恕不取消。":["Tenants, please let us know in advance so we can release the slot. Paid bookings from non-tenants cannot be cancelled once payment is confirmed.", "ご契約者は枠を空けるため事前にお知らせください。ご契約者以外の支払い済み予約は、入金確認後のキャンセルはできません。"],
"歡迎預約參觀，平日每場約一小時。也可以先看":["You're welcome to book a visit; on weekdays each visit takes about an hour. You can also first look at the ", "見学予約を受け付けています。平日、1回あたり約1時間です。写真で先にご覧いただくこともできます："],
"信義館相簿":["Xinyi Branch album", "信義館アルバム"],
"世貿館相簿":["WTC Branch album", "世貿館アルバム"],
"想直接看檔期？":["Want to see availability directly?", "空き状況を直接見たいですか？"],
"到會議室頁面即可看到未來一個月的可預約時段，並即時試算費用。":["The meeting room page shows bookable slots for the next month and estimates the cost instantly.", "会議室ページで今後1か月の予約可能な時間帯を確認でき、料金もその場で試算できます。"],
"查看檔期並預約 →":["Check availability and book →", "空き状況を見て予約する →"],
"了解借址登記方案 →":["Learn about address registration →", "住所登記プランを見る →"],
"會議室介紹與線上預約":["Meeting rooms and online booking", "会議室の紹介とオンライン予約"],
"借址登記方案":["Address registration plans", "住所登記プラン"],
"信件與包裹代收流程":["Mail and parcel handling process", "郵便物・小包の受取の流れ"],
"方案比較指南":["Plan comparison guide", "プラン比較ガイド"],
"／ 信件處理流程":[" / Mail handling process", " ／ 郵便物の取り扱いの流れ"],
"信件送達後由現場人員":["When mail arrives, on-site staff ", "郵便物が届くと、現地スタッフが"],
"，透過":[", and send you ", "し、"],
"LINE 推播到件通知":["an arrival notification on LINE", "LINEで到着通知"],
"，您在通知上直接選擇":["; right in the notification you choose ", "を送ります。通知の中で"],
"自取、轉寄或代拆掃描":["pickup, forwarding or opening and scanning", "受け取り、転送、開封スキャン"],
"。平信、掛號、包裹、快遞與政府公文都收，":[". We accept ordinary mail, registered mail, parcels, courier deliveries and government documents, ", "から選ぶだけです。普通郵便、書留、小包、宅配便、官公庁の公文書をすべて受け取り、"],
"信件件數不限、不另外收費":["with no limit on the number of letters and no extra charge", "郵便物は件数無制限・追加料金なし"],
"（年費 18,000 元已包含）；包裹一次最多一箱；僅轉寄郵資依實際金額結算。":[" (included in the NT$18,000 annual fee); parcels are limited to one box at a time; only forwarding postage is settled at actual cost.", "（年間費用18,000元に含まれます）。小包は一度に1箱まで。転送の送料のみ実費精算です。"],
"信件送達，當場拍照建檔":["Mail arrives and is photographed on the spot", "郵便物が届いたらその場で撮影・記録"],
"郵差或快遞把信件交到櫃台，現場人員立即拍照。系統以現有客戶名單自動比對收件公司，不是開放式辨識，因此不會把信配錯給名字相近的其他公司。":["When the postman or courier delivers to the front desk, staff photograph it immediately. The system automatically matches the recipient against our existing client list — not open-ended recognition — so mail is never matched to another company with a similar name.", "郵便配達員や宅配業者が受付に届けると、スタッフがすぐに撮影します。システムは既存の顧客名簿と自動照合するため（自由な文字認識ではないため）、似た名前の別会社に誤って割り当てることはありません。"],
"LINE 到件通知":["LINE arrival notification", "LINEで到着通知"],
"您會收到含信封照片與件別（平信／掛號／包裹）的訊息。一家公司可綁定多位收件人，負責人與行政同仁能同時收到，不必轉傳。":["You receive a message with a photo of the envelope and the item type (ordinary/registered/parcel). One company can link several recipients, so the owner and admin staff all get it without forwarding.", "封筒の写真と種別（普通郵便／書留／小包）が入ったメッセージが届きます。1社で複数の受取人を登録でき、代表者と事務担当者が同時に受け取れるので転送の手間がありません。"],
"選擇處理方式":["Choose how to handle it", "処理方法を選ぶ"],
"訊息下方有三顆按鈕：自取、轉寄、代拆掃描。點下去就完成指示，不需要另外打字或打電話。":["Below the message are three buttons: pickup, forward, open and scan. One tap and your instruction is done — no typing or calling needed.", "メッセージの下に「受け取り」「転送」「開封スキャン」の3つのボタンがあります。タップするだけで指示が完了し、文字入力や電話は不要です。"],
"自取者到館輸入統編末四碼、在自助簽收機上簽名即可領走；轉寄者由我方寄出並提供執據號碼與郵資；代拆掃描者由現場人員拆封掃描，檔案直接傳到您的 LINE。":["For pickup, come in, enter the last four digits of your tax ID and sign on the self-service kiosk; for forwarding, we send it and give you the receipt number and postage; for opening and scanning, staff open and scan it and send the file straight to your LINE.", "受け取りの場合は来館して統一番号の下4桁を入力し、セルフ受取端末に署名すれば持ち帰れます。転送の場合は当方が発送し、控え番号と送料をお知らせします。開封スキャンの場合はスタッフが開封・スキャンし、ファイルをLINEに直接お送りします。"],
"三種處理方式":["Three ways to handle mail", "3つの処理方法"],
"會到附近、或想保留紙本正本的人":["For those who are nearby or want to keep the paper original", "近くに来る方、紙の原本を保管したい方"],
"服務時間內到館，輸入統一編號末四碼即可查詢待領信件，於自助簽收機簽名領取。世貿館 24 小時可進出，信義館限平日 18:00 前。":["Come in during service hours and enter the last four digits of your tax ID to see mail waiting for you, then sign on the self-service kiosk to collect it. The WTC Branch is open 24 hours; the Xinyi Branch until 18:00 on weekdays.", "対応時間内に来館し、統一番号の下4桁を入力すると受取待ちの郵便物を確認でき、セルフ受取端末に署名して受け取れます。世貿館は24時間、信義館は平日18:00まで。"],
"不在台北、或不方便跑一趟的人":["For those outside Taipei or who can't easily come in", "台北以外にいる方、来館が難しい方"],
"回覆您要寄到的地址。我們打包後寄出，並提供":["Reply with the address to send it to. We pack and ship it and provide the ", "送付先の住所を返信してください。梱包・発送し、"],
"與當次郵資供核對。":[" and the postage for that shipment for you to check.", "とその回の送料をお知らせしますのでご確認ください。"],
"郵資依實際金額由客戶負擔，不加收手續費":["Postage is paid by the client at actual cost, with no handling fee", "送料は実費をお客様にご負担いただき、手数料はいただきません"],
"人在國外、或只需要看內容的人":["For those overseas or who just need to see the contents", "海外にいる方、内容だけ確認したい方"],
"您在通知中同意拆封後，現場人員拆封、掃描，檔案以 LINE 傳送。紙本仍保留在館內，之後可再自取或轉寄。":["Once you agree to opening in the notification, staff open and scan it and send the file via LINE. The paper copy stays at the center, so you can still pick it up or have it forwarded later.", "通知の中で開封に同意いただくと、スタッフが開封・スキャンしてファイルをLINEでお送りします。紙の原本は館内に保管しているので、後から受け取りや転送もできます。"],
"免費（大量掃描另行議定）":["Free (large-volume scanning by arrangement)", "無料（大量スキャンは別途相談）"],
"收哪些、不收哪些":["What we accept and what we don't", "受け取れるもの・受け取れないもの"],
"可代收：":["We accept: ", "受け取り可能："],
"平信、掛號信、包裹、宅配與快遞、政府公文與稅務文件、銀行與法院文書。掛號與公文由現場人員代為簽收。":["ordinary mail, registered mail, parcels, home and courier deliveries, government and tax documents, bank and court documents. Staff sign for registered mail and official documents on your behalf.", "普通郵便、書留、小包、宅配便・宅急便、官公庁の公文書と税務書類、銀行・裁判所の書類。書留と公文書はスタッフが代理で受領します。"],
"不代收：":["We don't accept: ", "受け取り不可："],
"電商退貨、需冷藏冷凍的生鮮、超過上述大小或數量的貨物、明顯違法或危險物品。":["e-commerce returns, fresh goods needing refrigeration or freezing, items over the size or quantity above, or obviously illegal or dangerous items.", "ECの返品、冷蔵・冷凍が必要な生鮮品、上記の大きさや個数を超える荷物、明らかに違法または危険な物品。"],
"若有大量商品到貨的需求（例如電商備貨），借址方案並不適合，建議改用獨立辦公室方案。":["If you expect large volumes of goods (for example e-commerce stock), address registration isn't suitable — we recommend a private office plan instead.", "大量の商品が届く場合（例：EC在庫）は住所登記プランは向いていないため、個室オフィスプランをおすすめします。"],
"提醒與保管期限":["Reminders and storage period", "リマインドと保管期間"],
"第 7 天與第 14 天":["Day 7 and day 14", "7日目と14日目"],
"系統會自動發送 LINE 催領提醒（假日暫停）。":[", the system automatically sends a LINE reminder to collect (paused on holidays).", "に、システムがLINEで受け取りリマインドを自動送信します（休日は停止）。"],
"30 天":["30 days", "30日"],
"未處理者，轉由專員人工聯繫。":[" without action, a staff member will contact you personally.", "を過ぎても未処理の場合は、スタッフが個別にご連絡します。"],
"政府公文常有回覆期限":["Government documents often have reply deadlines", "官公庁の公文書には回答期限があることが多いため"],
"，收到通知請優先處理，避免逾期產生罰則。":[" — please handle them first when notified to avoid penalties for missing deadlines.", "、通知を受けたら優先的に対応し、期限切れによる罰則を避けてください。"],
"信封照片於結案 30 天後自動刪除，僅保留紀錄，兼顧個資保護與查詢需求。":["Envelope photos are deleted automatically 30 days after an item is closed; only the record is kept, balancing privacy protection with lookup needs.", "封筒の写真は処理完了から30日後に自動削除し、記録のみ保持します。個人情報の保護と照会の必要性の両立のためです。"],
"兩館領件資訊":["Mail pickup at the two branches", "両館の受け取り情報"],
"週一至週五 10:00–17:00":["Monday to Friday 10:00–17:00", "月〜金 10:00〜17:00"],
"平日 18:00 前":["Weekdays before 18:00", "平日18:00まで"],
"（大樓平日 18:00 後與週末門禁關閉）":[" (the building is closed after 18:00 on weekdays and at weekends)", "（平日18:00以降と週末はビル閉館）"],
"24 小時可進出":["24-hour access", "24時間出入り可能"],
"自助簽收機":["Self-service pickup kiosk", "セルフ受取端末"],
"已設置，輸入統編末四碼或公司名即可":["Available — enter the last four digits of your tax ID or your company name", "設置済み——統一番号の下4桁または会社名を入力"],
"信件代收要另外收費嗎？":["Is there an extra charge for mail handling?", "郵便物の代理受取に追加料金はかかりますか？"],
"不用。借址登記年費（世貿館 18,000 元、信義館 21,600 元，皆為含稅價）已包含公司登記地址、信件與包裹代收及到件通知；信件件數不限，包裹一次最多一箱。只有轉寄郵資與影印列印費另計。":["No. The address-registration annual fee (WTC Branch NT$18,000, Xinyi Branch NT$21,600, both tax included) already covers the registered company address, mail and parcel handling and arrival notifications. There is no limit on letters; parcels are limited to one box at a time. Only forwarding postage and copying/printing are charged separately.", "いいえ。住所登記の年間費用（世貿館18,000元、信義館21,600元、いずれも税込）に、会社登記住所、郵便物・小包の代理受取、到着通知が含まれます。郵便物は件数無制限、小包は一度に1箱までです。転送の送料とコピー・印刷代のみ別途です。"],
"沒有統一編號也可以查詢待領信件嗎？":["Can I check for waiting mail without a tax ID?", "統一番号がなくても受取待ちの郵便物を確認できますか？"],
"可以。協會、商號或尚未取得統編的新設公司，在自助簽收機直接輸入公司名稱兩個字以上即可查詢。":["Yes. Associations, sole proprietorships or new companies without a tax ID yet can enter at least two characters of the company name on the self-service kiosk.", "はい。協会、商号、まだ統一番号のない新設会社は、セルフ受取端末に会社名を2文字以上入力すれば確認できます。"],
"退租後還會有信寄來，怎麼辦？":["What if mail keeps arriving after I move out?", "退去後も郵便物が届く場合は？"],
"退租後仍會陸續有信件寄達，我們仍會通知並保留，可以自取或轉寄。建議退租時同步向往來單位更新地址，並依約辦理公司登記地址變更。":["Mail may continue to arrive after you move out; we'll still notify you and keep it, and you can pick it up or have it forwarded. When moving out, we recommend updating your address with your contacts and changing your company registration address as the contract requires.", "退去後も郵便物が届くことがありますが、引き続き通知・保管し、受け取りや転送ができます。退去時には取引先への住所変更と、契約に従った会社登記住所の変更をおすすめします。"],
"可以指定同事代領嗎？":["Can a colleague pick up on my behalf?", "同僚に代理で受け取ってもらえますか？"],
"可以。同一家公司可綁定多個 LINE 帳號，任一位收到通知的人都可以到館領取；領取時同樣需要簽名存證。":["Yes. One company can link several LINE accounts, and anyone who receives the notification can collect the item; collection still requires a signature for the record.", "はい。1社で複数のLINEアカウントを登録でき、通知を受けた人なら誰でも受け取りに来られます。受け取り時には記録のため署名が必要です。"],
"發票會怎麼給我？":["How will I receive my invoice?", "統一発票はどのように受け取れますか？"],
"收款後開立，可現場自取或隨信件一併轉寄（郵資由客戶負擔）。新設公司會在取得統編後才寄出。":["It's issued after payment; you can pick it up on site or have it forwarded with your mail (postage paid by the client). For new companies, it's sent after the tax ID is issued.", "入金後に発行し、現地で受け取るか郵便物と一緒に転送できます（送料はお客様負担）。新設会社の場合は統一番号の取得後に送付します。"],
"想確認您的行業能不能在這裡登記？":["Want to check whether your industry can register here?", "業種がここで登記できるか確認したいですか？"],
"輸入營業項目，30 秒得到可辦／需附條件／不建議的判斷與法規原因。":["Enter your business items and get an eligible / conditional / not recommended result with the legal reasons in 30 seconds.", "営業項目を入力すると、30秒で「可／条件付き／非推奨」の判定と法令上の理由がわかります。"],
"立即檢核行業別 →":["Check your industry now →", "今すぐ業種をチェック →"],
"看借址登記方案 →":["See address registration plans →", "住所登記プランを見る →"],
"本頁資訊為辰星商務中心營運實務，更新日期 2026-10-24，僅供參考，非稅務或法律意見。｜相關頁面：":["This page reflects Morning Stars Business Center's current practice, last updated 2026-10-24, for reference only and not tax or legal advice. | Related pages: ", "本ページの情報は辰星商務中心の運営実務に基づき、2026-10-24に更新したもので、参考情報であり税務・法律上の助言ではありません。｜関連ページ："],
"借址登記方案與費用":["Address registration plans and fees", "住所登記プランと料金"],
"行業別登記可行性檢核":["Industry registration eligibility checker", "業種別の登記可否チェック"],
"會議室價格表":["Meeting room price list", "会議室料金表"],
"了解借址登記":["About address registration", "住所登記について"],
"／ 公司設立一站式":[" / One-stop company setup", " ／ 会社設立ワンストップ"],
"費用先講：":["Fees first: ", "料金から先に："],
"8,500 元起":["from NT$8,500", "8,500元〜"],
"、公司遷址代辦":[", company relocation filing ", "、会社の住所移転の代行 "],
"2,000 元起":["from NT$2,000", "2,000元〜"],
"、變更登記代辦":[", change-of-registration filing ", "、変更登記の代行 "],
"。以上為起價，實際金額由承辦方（Simpany 簡單開公司或辰星配合的執業會計師）依個案報價，政府規費另計，辰星不加價、不抽成；也可以自帶會計師。":[". These are starting prices; the actual amount is quoted case by case by the provider (Simpany or Morning Stars' partner licensed CPA), government fees are extra, and Morning Stars adds no markup and takes no commission; you can also bring your own accountant.", "。いずれも開始価格で、実際の金額は代行先（Simpany〔簡単開公司〕または辰星提携の開業会計士）が案件ごとに見積もります。政府手数料は別途で、辰星は上乗せも手数料も取りません。ご自身の会計士に依頼することもできます。"],
"在辰星完成「開公司」只需三步：①用行業檢核工具確認能否設籍（1 分鐘）→ ②與辰星簽約取得台北信義區登記地址（世貿館年費":["Starting a company with Morning Stars takes just three steps: ① use the industry checker to confirm you can register (1 minute) → ② sign with Morning Stars for a Xinyi District, Taipei registration address (WTC Branch annual fee ", "辰星での「会社設立」はわずか3ステップ：①業種チェックツールで登記可否を確認（1分）→ ②辰星と契約して台北市信義区の登記住所を取得（世貿館 年間費用 "],
"；信義館年繳 21,600＋押金 1,800＝首期 23,400；":["; Xinyi Branch annual NT$21,600 + NT$1,800 deposit = first payment NT$23,400; ", "；信義館 年払い21,600元＋保証金1,800元＝初回23,400元；"],
"世貿館尚有名額，信義館額滿可候補":["WTC Branch has openings; Xinyi Branch is full with a waitlist", "世貿館は受付中、信義館は満員でキャンセル待ち"],
"）→ ③由 Simpany 簡單開公司或配合的會計師協助公司設立，記帳報稅可洽 Simpany。":[") → ③ Simpany or our partner accountant handles the incorporation, and Simpany can handle bookkeeping and tax filing.", "）→ ③Simpany（簡単開公司）または提携会計士が会社設立を代行し、記帳・税務申告はSimpanyにご相談いただけます。"],
"設立與記帳費用由承辦方直接報價收取，辰星不加價、不抽成。":["Incorporation and bookkeeping fees are quoted and collected directly by the provider; Morning Stars adds no markup and takes no commission.", "設立と記帳の費用は代行先が直接見積もり・請求し、辰星は上乗せも手数料も取りません。"],
"不受理的行業：":["Industries we don't accept: ", "お受けできない業種："],
"國際貿易（出口／進出口，特別是需要辦理出口退稅者）、申請免用統一發票的小規模營業人、食品類公司、環保業、人力仲介、美甲美睫與美容、紋繡刺青、寵物美容、二手車買賣、建設公司、健身教練，以及需要實際作業或活動場地的行業（如理貨包裝、運動訓練、運動場館），無法以辰星地址設立登記；店開在別處或到府服務的也一樣。自己僱用員工的人力派遣公司可以登記。完整判斷請用":["international trading (export/import, especially those needing export tax refunds), small-scale businesses applying for exemption from issuing uniform invoices, food companies, environmental services, job placement agencies, nail, eyelash and beauty services, permanent make-up and tattoos, pet grooming, used-car sales, property developers, personal fitness trainers, and industries that need an actual work or activity site (such as goods sorting/packing, sports training, sports venues) cannot register at a Morning Stars address, even if the shop is elsewhere or the service is mobile. Staffing companies that employ their own workers can register. For a full assessment, use the ", "国際貿易（輸出／輸出入、特に輸出税還付が必要な方）、統一発票の発行免除を申請する小規模営業者、食品関連の会社、環境関連業、人材紹介、ネイル・まつげ・美容、アートメイク・タトゥー、ペット美容、中古車販売、デベロッパー、パーソナルトレーナー、および実際の作業・活動場所が必要な業種（仕分け・梱包、スポーツ指導、スポーツ施設など）は、辰星の住所で設立登記できません。店舗が別の場所にある場合や出張サービスの場合も同様です。自社で雇用したスタッフを派遣する人材派遣会社は登記できます。詳しい判定はこちら："],
"為什麼辰星把費用拆開，而不是賣「打包價」":["Why Morning Stars separates fees instead of selling a 'package price'", "辰星が「パッケージ価格」ではなく費用を分けている理由"],
"市場上有業者把「地址＋設立＋記帳」包成一個價格。辰星刻意不這麼做：地址費由辰星收、專業服務費由承辦的 Simpany 或會計師收，":["Some providers bundle 'address + incorporation + bookkeeping' into one price. Morning Stars deliberately doesn't: we collect the address fee, and the professional service fee is collected by Simpany or the accountant handling your case, ", "市場には「住所＋設立＋記帳」を一つの価格にまとめる業者もあります。辰星はあえてそうしません。住所の費用は辰星が、専門サービスの費用は担当するSimpanyまたは会計士が受け取るため、"],
"中間沒有轉手加價":["with no middleman markup", "間に入っての上乗せがなく"],
"，您付的每一塊錢都看得到對象與發票。承辦方直接對您服務，日後記帳、報稅的溝通也不必透過中間人。":[", so every dollar you pay has a clear recipient and invoice. The provider serves you directly, and later communication about bookkeeping and tax filing doesn't go through an intermediary.", "、お支払いのすべてに相手先と統一発票が明確です。代行先が直接対応するので、今後の記帳・税務申告のやり取りも仲介者を通す必要がありません。"]
,"遷址與變更登記目前不協助辦理，需要時請洽您熟悉的會計師或記帳士。":["We currently do not handle company relocation or amendment registrations; please consult your own accountant or bookkeeper.", "現在、本店移転・変更登記の代行は承っておりません。必要な場合は、お付き合いのある会計士または記帳士にご相談ください。"],
"三步驟流程":["Three-step process", "3ステップの流れ"],
"確認行業能不能設籍":["Confirm your industry can register", "業種が登記できるか確認"],
"輸入您的營業項目，1 分鐘看「可辦／需附條件／不建議」與原因。國際貿易（出口／進出口）與需出口退稅者無法在本址設籍；特許行業採先審後收件。":[" to enter your business items and in 1 minute see 'eligible / conditional / not recommended' with the reasons. International trading (export/import) and those needing export tax refunds cannot register at this address; licensed industries are reviewed before acceptance.", "で営業項目を入力すると、1分で「可／条件付き／非推奨」とその理由がわかります。国際貿易（輸出／輸出入）と輸出税還付が必要な方は当住所で登記できません。許可業種は事前審査のうえで受け付けます。"],
"取得登記地址（辰星）":["Get a registration address (Morning Stars)", "登記住所を取得（辰星）"],
"當面簽約，世貿館年費 18,000 元＋一次性押金 1,500 元＝首期 19,500 元；信義館年繳 21,600＋押金 1,800＝首期 23,400 元（皆含稅；年費開立統一發票；押金以合約所載金額為準，退租時依約返還）。":["Sign in person: WTC Branch annual fee NT$18,000 + one-time NT$1,500 deposit = first payment NT$19,500; Xinyi Branch annual NT$21,600 + NT$1,800 deposit = first payment NT$23,400 (all tax included; a uniform invoice is issued for the annual fee; the deposit follows the amount in the contract and is refunded as agreed when you move out).", "対面で契約：世貿館 年間費用18,000元＋一回限りの保証金1,500元＝初回19,500元、信義館 年払い21,600元＋保証金1,800元＝初回23,400元（いずれも税込。年間費用には統一発票を発行、保証金は契約書に記載の金額とし、退去時に契約どおり返還）。"],
"世貿館登記地址尚有名額；信義館目前額滿，開放候補登記":["WTC Branch registration address has openings; Xinyi Branch is currently full and accepting waitlist sign-ups", "世貿館の登記住所は受付中、信義館は現在満員でキャンセル待ちを受付中"],
"，有名額會依登記順序以 LINE 通知。設立所需的房屋稅單、地址使用同意書、轉租同意書":[", and we'll notify you on LINE in sign-up order when a spot opens. The house tax bill, address use consent and sublease consent needed for incorporation ", "で、空きが出たら登録順にLINEでお知らせします。設立に必要な家屋税の納税通知書、住所使用同意書、転貸同意書は"],
"公司設立與記帳（Simpany／配合會計師）":["Incorporation and bookkeeping (Simpany / partner accountant)", "会社設立と記帳（Simpany／提携会計士）"],
"公司命名預查、設立登記、稅籍登記由 Simpany 簡單開公司或辰星配合的執業會計師承辦，每月記帳報稅可洽 Simpany 簡單開公司；費用由承辦方依案件評估後直接向您報價收取。您也可以自帶熟識的會計師或記帳士。":["Company name pre-check, incorporation registration and tax registration are handled by Simpany or Morning Stars' partner licensed CPA, and monthly bookkeeping and tax filing by Simpany; fees are quoted and collected directly by the provider after assessing your case. You can also bring your own accountant or bookkeeper.", "社名の事前審査、設立登記、税籍登記はSimpany（簡単開公司）または辰星提携の開業会計士が代行し、毎月の記帳・税務申告はSimpanyにご相談いただけます。費用は代行先が案件を評価したうえで直接見積もり・請求します。お知り合いの会計士や記帳士に依頼することもできます。"],
"承辦人具備什麼資格？":["What qualifications does the service provider have?", "代行の担当者はどのような資格を持っていますか？"],
"與辰星配合的承辦人為執業會計師；您也可以選擇 Simpany 簡單開公司，或自帶熟識的會計師、記帳士。委託前皆可向承辦方確認證照與執業登錄。":["Morning Stars' partner provider is a licensed CPA in practice; you can also choose Simpany, or bring your own accountant or bookkeeper. Before engaging, you can always ask the provider to confirm their license and practice registration.", "辰星が提携する担当者は開業している会計士です。Simpany（簡単開公司）を選ぶことも、お知り合いの会計士・記帳士に依頼することもできます。委託前に、代行先へ資格と開業登録の確認ができます。"],
"費用透明表":["Transparent fee table", "料金一覧"],
"登記地址（年繳）":["Registration address (annual)", "登記住所（年払い）"],
"世貿館：年費 18,000＋押金 1,500＝首期 19,500 元":["WTC Branch: annual fee NT$18,000 + NT$1,500 deposit = first payment NT$19,500", "世貿館：年間費用18,000元＋保証金1,500元＝初回19,500元"],
"信義館：年費 21,600＋押金 1,800＝首期 23,400 元（皆含稅）":["Xinyi Branch: annual fee NT$21,600 + NT$1,800 deposit = first payment NT$23,400 (all tax included)", "信義館：年間費用21,600元＋保証金1,800元＝初回23,400元（いずれも税込）"],
"世貿館尚有名額・信義館額滿可候補":["WTC Branch has openings · Xinyi Branch full, waitlist available", "世貿館は受付中・信義館は満員でキャンセル待ち可"],
"辰星（年費開發票；押金以合約所載金額為準，退租時依約返還；第二年起每年只繳年費）":["Morning Stars (invoice for the annual fee; deposit per contract, refunded as agreed when you move out; from the second year only the annual fee)", "辰星（年間費用は統一発票、保証金は契約書に記載の金額とし、退去時に契約どおり返還。2年目以降は年間費用のみ）"],
"地址證明文件":["Address documents", "住所証明書類"],
"辰星（房屋稅單、地址使用同意書、轉租同意書）":["Morning Stars (house tax bill, address use consent, sublease consent)", "辰星（家屋税の納税通知書、住所使用同意書、転貸同意書）"],
"公司設立登記":["Company incorporation", "会社設立登記"],
"依案件由承辦方報價":["Quoted case by case by the provider", "案件ごとに代行先が見積もり"],
"Simpany 或配合會計師直接收費，辰星不加價、不抽成":["Charged directly by Simpany or the partner accountant; Morning Stars adds no markup or commission", "Simpanyまたは提携会計士が直接請求、辰星は上乗せ・手数料なし"],
"每月記帳報稅":["Monthly bookkeeping and tax filing", "毎月の記帳・税務申告"],
"依案件由 Simpany 報價":["Quoted case by case by Simpany", "案件ごとにSimpanyが見積もり"],
"Simpany 直接收費，辰星不加價、不抽成":["Charged directly by Simpany; Morning Stars adds no markup or commission", "Simpanyが直接請求、辰星は上乗せ・手数料なし"],
"地址方案已經包含的服務":["Services already included in the address plan", "住所プランに含まれるサービス"],
"郵件、包裹、政府公文代收，":["Handling of mail, parcels and government documents, ", "郵便物・小包・官公庁の公文書の代理受取、"],
"LINE 即時到件通知":["instant LINE arrival notifications", "LINEでの即時到着通知"],
"，可自取、轉寄或代拆掃描":[", with pickup, forwarding or opening and scanning", "、受け取り・転送・開封スキャンに対応"],
"（兩館皆可用，會議室可容納 6–8 人）":[" (available at both branches; the meeting rooms seat 6–8)", "（両館で利用可、会議室は6〜8名収容）"],
"統一發票於收款後開立，可現場自取或隨信件轉寄":["Uniform invoices are issued after payment and can be picked up on site or forwarded with your mail", "統一発票は入金後に発行し、現地での受け取りまたは郵便物と一緒の転送が可能"],
"事業成長後可升級：共享座位月租 4,500 元起（押金兩個月），1–8 人獨立辦公室月租 11,000 元起":["Upgrade as you grow: shared desks from NT$4,500/month (two months' deposit), private offices for 1–8 people from NT$11,000/month", "事業の成長に合わせてアップグレード可能：シェアデスク月額4,500元〜（保証金2か月分）、1〜8名用個室オフィス月額11,000元〜"],
"公司設立要多久？":["How long does incorporation take?", "会社設立にはどのくらいかかりますか？"],
"時程依案件內容與主管機關審查而定，承辦方會在評估您的案件後告知預估時間，辰星不代為承諾審查結果與時程。":["It depends on your case and the authorities' review; the provider will give an estimate after assessing your case. Morning Stars cannot promise review results or timelines.", "案件の内容と主管機関の審査によります。代行先が案件を評価したうえで目安をお伝えします。辰星は審査結果や期間を保証できません。"],
"一定要使用辰星配合的會計師嗎？":["Do I have to use Morning Stars' partner accountant?", "辰星の提携会計士を使わなければいけませんか？"],
"不用。您可以自帶熟識的會計師或記帳士，辰星免費提供設立所需的地址文件。":["No. You can bring your own accountant or bookkeeper; Morning Stars provides the address documents needed for incorporation free of charge.", "いいえ。お知り合いの会計士や記帳士に依頼でき、辰星は設立に必要な住所書類を無料でご提供します。"],
"還沒設立公司，可以先簽地址嗎？":["Can I sign up for the address before incorporating?", "会社設立前に住所の契約だけ先にできますか？"],
"可以，多數新創客戶都是先取得登記地址再辦設立。新設公司的統一發票會在取得統編後開立。":["Yes, most startup clients get the registration address first and then incorporate. For new companies, the uniform invoice is issued after the tax ID is obtained.", "はい。多くのスタートアップのお客様は先に登記住所を取得してから設立手続きをします。新設会社の統一発票は統一番号の取得後に発行します。"],
"哪些行業不能辦？":["Which industries can't register?", "登記できない業種は？"],
"國際貿易公司（出口／進出口）無法在本址設立登記，有出口退稅需求者亦無法以本址辦理退稅；申請免用統一發票的小規模營業人也無法以本址登記；需要實體場所或專任人員的特許行業採先審後收件。詳見":["International trading companies (export/import) cannot register at this address, and those needing export tax refunds cannot claim them using this address; small-scale businesses applying for exemption from issuing uniform invoices also cannot register here; licensed industries that need a physical site or dedicated staff are reviewed before acceptance. See ", "国際貿易会社（輸出／輸出入）は当住所で設立登記できず、輸出税還付が必要な方も当住所では還付手続きができません。統一発票の発行免除を申請する小規模営業者も当住所では登記できません。実体の場所や専任者が必要な許可業種は事前審査のうえで受け付けます。詳しくは"],
"想開始了嗎？":["Ready to start?", "始めてみませんか？"],
"先花 1 分鐘確認您的行業能不能設籍，或直接加 LINE 由專員為您說明。":["Take 1 minute to confirm your industry can register, or add us on LINE and our staff will explain everything.", "まず1分で業種の登記可否を確認するか、LINEを追加いただければスタッフがご説明します。"],
"先查行業可行性 →":["Check industry eligibility first →", "まず業種をチェック →"],
"LINE 諮詢 @mstars →":["LINE inquiry @mstars →", "LINEで相談 @mstars →"],
"本頁資訊為辰星商務中心營運實務，更新日期 2026-11-30。價格皆為含稅價。公司設立由 Simpany 簡單開公司或配合的會計師承辦、記帳可洽 Simpany，皆由承辦方直接收費；個案能否登記以主管機關認定為準。｜相關頁面：":["This page reflects Morning Stars Business Center's current practice, last updated 2026-11-30. All prices include tax. Incorporation is handled by Simpany or our partner accountant, and bookkeeping by Simpany, each charging directly; whether an individual case can register is subject to the authorities' decision. | Related pages: ", "本ページの情報は辰星商務中心の運営実務に基づき、2026-11-30に更新しました。価格はすべて税込です。会社設立はSimpany（簡単開公司）または提携会計士が、記帳はSimpanyが代行し、いずれも代行先が直接請求します。個別案件の登記可否は主管機関の判断によります。｜関連ページ："],
});
Object.assign(T, {"申請免用統一發票的小規模營業人，也無法以本中心地址辦理借址登記。":["Small-scale businesses applying for exemption from issuing uniform invoices also cannot register at our address.","統一発票の発行免除を申請する小規模営業者も、当センターの住所で登記することはできません。"]}); // 2026-10-22 健檢建議
Object.assign(T, {"依財政部信義國稅局規定，國際貿易公司（出口／進出口）無法在本中心地址設立登記；特別是有出口退稅需求的公司，亦無法以本址辦理退稅。純進口或國內貿易歡迎與專員個案確認。":["Under National Taxation Bureau (Xinyi) rules, international trading companies (export / import-export) cannot register at our address; in particular, companies needing export VAT refunds cannot register here nor process tax refunds through this address. Pure import or domestic trading is welcome to confirm case-by-case with our staff.","財政部信義国税局の規定により、国際貿易会社（輸出／輸出入）は当センターの住所での設立登記ができません。特に輸出還付（税金還付）が必要な会社は、当住所での登記・還付手続きのいずれもできません。輸入専業・国内取引の方は個別にご相談ください。"]}); // 2026-08-19 國際貿易退稅限制
Object.assign(T, {"押金兩個月":["Two-month deposit","保証金2ヶ月分"]}); // 2026-08-19 座位押金標示
Object.assign(T, {"月租 NT$4,500 起（押金兩個月）":["From NT$4,500 / month (2-month deposit)","月額 NT$4,500〜（保証金2ヶ月分）"]}); // 2026-08-10 座位押金

Object.assign(T, { // 2026-08-11 會議室離峰＋座位含設籍
"🕐 離峰優惠：":["🕐 Off-Peak Offer: ","🕐 オフピーク割引："],
"週六、週日與國定假日全天，以及平日 12:00 前，每小時只要 NT$300；世貿館平日 18:00–21:00 同樣適用。假日與晚間僅世貿館開放（每日 09:00–21:00），信義館因大樓門禁不開放預約。另有離峰套票 10 小時 NT$2,800（平均每小時 NT$280；限離峰時段使用、預繳制、購買日起 3 個月內有效，請洽現場專員）。":["All day Saturday, Sunday and national holidays, plus weekdays before 12:00, are only NT$300/hour; 18:00–21:00 on weekdays also qualifies at the WTC Branch. Weekends and evenings are available at the WTC Branch only (open daily 09:00–21:00); the Xinyi Branch cannot be booked then due to building access hours. An off-peak package — 10 hours for NT$2,800, about NT$280/hour — is also available (off-peak use only, prepaid, valid for 3 months from purchase; please ask our staff).","土曜・日曜・祝日は終日、および平日12:00前は1時間わずかNT$300。世貿館は平日18:00–21:00も対象です。休日と夜間は世貿館のみ利用可能（毎日09:00–21:00）、信義館はビル管理の都合により予約できません。オフピーク回数券（10時間NT$2,800、1時間あたり平均NT$280）もご用意（オフピーク限定・前払い・購入日から3ヶ月有効、スタッフまでお問い合わせください）。"],
"4. 不同客戶的預約之間保留 30 分鐘緩衝時間；":["4. A 30-minute buffer is kept between bookings from different customers; ","4. 異なるお客様の予約の間には30分のバッファを設けます；"],
"：週六、週日與國定假日全天每小時 300 元；平日則為 12:00 前（兩館）與世貿館 18:00–21:00 每小時 300 元（平日時段須整段落在離峰內才適用，例如 11:00–13:00 跨過 12:00 即以 400 元計）。假日與晚間僅世貿館開放預約。離峰套票 10 小時 NT$2,800（限離峰、預繳、購買日起 3 個月內有效，請洽專員）。":[": NT$300/hour all day on Saturdays, Sundays and national holidays; on weekdays it applies before 12:00 (both branches) and 18:00–21:00 at the WTC Branch (weekday bookings must fall entirely within off-peak hours — for example 11:00–13:00 crosses 12:00 and is charged at NT$400). Weekends and evenings can be booked at the WTC Branch only. Off-peak package 10 hours NT$2,800 (off-peak only, prepaid, valid 3 months from purchase — ask our staff).","：土曜・日曜・祝日は終日1時間300元。平日は12:00前（両館）と世貿館18:00–21:00が対象です（平日は予約全体がオフピーク時間内の場合のみ適用。例：11:00–13:00は12:00をまたぐため400元）。休日と夜間は世貿館のみ予約可能。オフピーク回数券10時間NT$2,800（オフピーク限定・前払い・購入日から3ヶ月有効、スタッフまで）。"],
"：會議室僅供商務與成人活動使用（會議、面試、諮詢、教育訓練、小型講座）；不提供兒童課程、親子活動、托育或補習班等用途。":[": meeting rooms are for business and adult activities only (meetings, interviews, consultations, training, small seminars); not available for children's classes, parent-child activities, childcare or cram schools.","：会議室はビジネス・成人向け活動専用です（会議・面接・相談・研修・小規模セミナー）。子ども向け教室、親子イベント、託児、塾などの用途にはご利用いただけません。"],
"月租 NT$4,500 起（含公司登記地址；押金兩個月）":["From NT$4,500/month (company registration address included; 2-month deposit)","月額NT$4,500〜（会社登記住所込み・保証金2ヶ月分）"]
});
Object.assign(T, {"年繳方案內含":["Included with annual plan","年払いプランに含む"]}); // 2026-08-11 座位設籍規則
Object.assign(T, {"年繳內含／月繳可加購":["Included with annual plan / add-on for monthly","年払いは込み／月払いは追加可"]}); // 2026-08-11b

Object.assign(T, { // 2026-08-13 借址首期/押金/含稅口徑補齊
"若您需要台北信義區的公司或行號登記地址（公司登記、營業登記／營登皆可），但不需要每天使用固定辦公桌，借址登記通常是成本較低的選擇。辰星世貿館平均每月 NT$1,500（年繳 NT$18,000、含稅；首期含押金 NT$1,500 共 NT$19,500），信義館平均每月 NT$1,800（首期 NT$23,400），包含登記地址、郵件包裹代收與 LINE 到件通知。":["If you need a company or business registration address in Taipei's Xinyi District but don't need a desk every day, a registered address is usually the most economical option. Morning Stars' World Trade Center Branch averages NT$1,500/month (NT$18,000/year, tax included; first payment NT$19,500 incl. a one-time NT$1,500 deposit), and the Xinyi Branch averages NT$1,800/month (first payment NT$23,400), covering the registered address, mail and parcel handling, and LINE arrival notifications.","台北・信義区の会社・商業登記住所が必要で、毎日固定席を使わない方には、住所登記が最も経済的な選択です。世貿館は月平均NT$1,500（年額NT$18,000・税込、初回はNT$1,500の保証金を含むNT$19,500）、信義館は月平均NT$1,800（初回NT$23,400）で、登記住所・郵便荷物の受取・LINE到着通知が含まれます。"],
"首期＝年費 18,000＋押金 1,500＝19,500 元（含稅）":["First payment = NT$18,000 annual fee + NT$1,500 deposit = NT$19,500 (tax incl.)","初回＝年会費18,000＋保証金1,500＝19,500元（税込）"],
"採年繳制，依館別計價：世貿館年費 NT$18,000＋押金 NT$1,500＝首期 NT$19,500；信義館年費 NT$21,600＋押金 NT$1,800＝首期 NT$23,400（皆含稅；年費開立統一發票；押金以合約所載金額為準，退租時依約返還）。第二年起每年只繳年費（押金只收一次）。已包含郵件代收與通知服務，無需額外費用。":["Billed annually, priced by branch: World Trade Center Branch NT$18,000 annual fee + NT$1,500 deposit = NT$19,500 first payment; Xinyi Branch NT$21,600 annual fee + NT$1,800 deposit = NT$23,400 first payment (tax included; a uniform invoice is issued for the annual fee; the deposit follows the amount in the contract and is refunded as agreed when you move out). From the second year you only pay the annual fee (the deposit is one-time). Mail handling and notifications are included at no extra cost.","年払い制・拠点別料金：世貿館は年会費NT$18,000＋保証金NT$1,500＝初回NT$19,500、信義館は年会費NT$21,600＋保証金NT$1,800＝初回NT$23,400（いずれも税込。年会費は統一發票を発行、保証金は契約書に記載の金額とし、退去時に契約どおり返還）。2年目以降は年会費のみ（保証金は初回のみ）。郵便受取・通知サービス込みで追加費用はありません。"]
});

Object.assign(T, { // 2026-08-13 關於辰星·成立年與誠信經營
"辰星自 2021 年創立至今，深耕台北信義區已邁入第 6 年，從單一據點成長為信義館、世貿館兩處據點。我們秉持「誠信與誠心」經營——價格公開透明、含稅金額與發票白紙黑字，合約誠實揭露，不做短期生意。":["Founded in 2021, Morning Stars is now in its 6th year serving Taipei's Xinyi District, having grown from a single location into two branches — Xinyi and World Trade. We run this business on integrity and sincerity: transparent pricing with tax-inclusive amounts and invoices in black and white, honest contracts, and no short-term tricks.","辰星は2021年の創業以来、台北・信義区に根ざして6年目を迎え、単一拠点から信義館・世貿館の2拠点へと成長しました。「誠実と真心」を信条に、税込価格・發票を明記した透明な料金体系、誠実な契約内容で、短期的な商売は一切いたしません。"],
"每一位客戶進駐前，我們都會當面深入洽談：了解您的產業與實際需求，才推薦真正合適的方案。這份用心的把關，也讓與辰星為鄰的每一家公司更安心。":["Before any client moves in, we sit down for an in-depth, face-to-face consultation — understanding your industry and actual needs before recommending the right plan. This careful vetting also gives every company at Morning Stars greater peace of mind about their neighbours.","ご入居前には必ず対面でじっくりお話を伺い、業種と実際のニーズを理解した上で最適なプランをご提案します。この丁寧な審査が、辰星に入居するすべての企業の安心にもつながっています。"]
});
Object.assign(T, { // 2026-08-18 會議室容納人數（老闆確認兩館皆 6–8 人）
"👥 容納人數：兩館會議室每間皆可容納 6 至 8 人，適合小型商務會議、面試、顧問諮詢與一對一洽談；如需 10 人以上場地，建議另尋較大型會議空間。":["👥 Capacity: each meeting room at both branches seats 6 to 8 people — ideal for small business meetings, interviews, consultations and one-on-one discussions. For groups of 10 or more, we suggest a larger venue.","👥 収容人数：両館とも会議室は1室あたり6〜8名までご利用いただけます。少人数の商談・面接・コンサルティング・1対1のお打ち合わせに最適です。10名以上の場合は、より大きな会場をご検討ください。"]
});
Object.assign(T, { // 2026-08-26 GSC 關鍵字補強（借址費用FAQ／虛擬辦公室FAQ／一人辦公室·獨立工作室）
"台北借址登記費用一年多少錢？":["How much does business address registration in Taipei cost per year?","台北のバーチャルオフィス（借址登記）の年間費用はいくらですか？"],
"以辰星世貿館為例：年費 NT$18,000＋押金 NT$1,500，首期合計 NT$19,500（含稅，平均每月約 1,500 元），第二年起每年續約只繳 18,000；信義館為年繳 NT$21,600＋押金 NT$1,800，首期合計 NT$23,400（含稅）。費用已包含郵件代收與 LINE 到件通知，除年費與押金外沒有任何行政費或文件費。":["At Morning Stars World Trade (Taipei): NT$18,000 annual fee plus a one-time NT$1,500 deposit — NT$19,500 for the first payment (tax included, about NT$1,500 per month). From the second year you only pay NT$18,000 per year. At the Xinyi branch it is NT$21,600 per year plus a NT$1,800 deposit — NT$23,400 for the first payment (tax included). Mail handling and LINE notifications are included; there are no administration or document fees beyond the annual fee and deposit.","辰星・世貿館の場合：年会費 NT$18,000＋保証金 NT$1,500、初回合計 NT$19,500（税込・月あたり約 1,500 元）。2 年目以降は年 18,000 のみ。信義館は年会費 NT$21,600＋保証金 NT$1,800、初回合計 NT$23,400（税込）です。郵便物の代理受取と LINE 通知を含み、年会費と保証金以外の事務手数料・書類費用は一切ありません。"],
"虛擬辦公室和借址登記是一樣的嗎？":["Is a virtual office the same as business address registration?","バーチャルオフィスと住所登記（借址登記）は同じものですか？"],
"在台灣這兩個詞通常指同一種服務：提供合法的公司登記／營業登記地址，含郵件代收與到件通知，但不含固定座位。辰星的虛擬辦公室（借址登記）採年繳 NT$18,000 起；若需要實際座位，可另選共享座位或獨立辦公室方案。":["In Taiwan the two terms usually refer to the same service: a legal address for company and business registration with mail handling and arrival notifications, but without a dedicated desk. Morning Stars offers this from NT$18,000 per year; if you need an actual workspace, you can add a dedicated desk or a private office.","台湾ではこの 2 つの言葉は通常同じサービスを指します：会社設立・営業登記に使える合法的な住所と郵便物の代理受取・通知を提供し、固定席は含みません。辰星では年払い NT$18,000 から。実際の席が必要な場合は、固定席や個室オフィスのプランをご利用いただけます。"],
"無論是尋找一人辦公室出租的個人創業者、需要獨立工作室的設計與開發工作者，還是 2–8 人的小團隊，都能在這裡找到大小剛好的專屬空間。":["Whether you are a solo founder looking for a one-person office, a designer or developer who needs an independent studio, or a small team of 2–8, you will find a private space that fits just right.","一人用オフィスを探す起業家、独立したスタジオが必要なデザイナー・開発者、2〜8 人の小さなチームまで、ちょうど良いサイズの専用スペースが見つかります。"],
"有適合一個人的辦公室或獨立工作室嗎？":["Do you have offices for one person or independent studios?","一人用のオフィスや独立したスタジオはありますか？"],
"有。辰星的小坪數獨立辦公室最小即適合一人使用，許多租用夥伴就是把它當成自己的獨立工作室——可上鎖、可自由佈置，能專心工作也能接待客戶，月租 NT$11,000 元起。":["Yes. Our smallest private offices are sized for one person, and many members use them as their own independent studio — lockable, freely furnished, great for focused work and client meetings, from NT$11,000 per month.","はい。最小の個室オフィスは一人利用にぴったりで、多くの方が自分専用のスタジオとして利用しています。施錠可能・自由にレイアウトでき、集中作業にも来客対応にも最適。月額 NT$11,000 から。"],
});
Object.assign(T, { // 2026-08-26b 行業檢核 v2.0 漏補句（8/22 改版遺漏）
"輸入您的行業或營業項目，立即了解是否適合用辰星地址辦理公司設址（借址）登記——本工具收錄":["Enter your industry or business item to instantly see whether it is suitable for company address (virtual office) registration at Morning Stars — this tool covers","業種または営業項目を入力すると、辰星の住所で会社設立（住所貸し）登記に適しているかすぐに確認できます。本ツールの収録は"],
"63 項行業":["63 industries","63 業種"],
"66 項行業":["66 industries","66 業種"],
"，逐項標註法規依據與資料等級。同業常來者不拒、兩年後被國稅局駁回；辰星選擇一開始就跟您講清楚。":[", each annotated with its legal basis and data grade. Some providers accept every applicant, only for the registration to be rejected by the tax bureau two years later; Morning Stars chooses to tell you clearly from the start.","で、各項目に法的根拠とデータ等級を明記しています。誰でも受け入れて 2 年後に国税局に却下される同業者もいますが、辰星は最初から明確にお伝えすることを選びます。"],
"※ 本工具為實務參考，非稅務或法律意見。台灣沒有法律「明文禁止借址登記」；能否通過取決於①目的事業主管機關對特許業是否要求實體場所／專任人員，②國稅局稽徵實務對稅額結構或需實地查核行業的認定。實際個案仍以會計師、記帳士或所屬稽徵機關（辰星兩館為財政部臺北國稅局信義分局）認定為準。資料版本 v2.0（2026-08-22）：收錄 66 項行業，營業項目代碼依 GCIS 代碼表 V8.0（115.06.08）。":["※ This tool is a practical reference, not tax or legal advice. No Taiwanese law explicitly prohibits virtual-office registration; approval depends on (1) whether the competent authority for a licensed industry requires physical premises or full-time staff, and (2) how the tax bureau's audit practice assesses the tax structure or industries requiring on-site inspection. Individual cases are ultimately determined by your accountant, bookkeeper, or the tax office in charge (for both Morning Stars locations: Xinyi Branch, National Taxation Bureau of Taipei). Data version v2.0 (2026-08-22): 66 industries, business codes per GCIS code table V8.0 (2026-06-08).","※ 本ツールは実務上の参考であり、税務・法律上の助言ではありません。台湾には住所貸し登記を明文で禁止する法律はなく、可否は①許認可業種に対する主管機関の実体場所・専任人員の要求、②税額構造や実地調査が必要な業種に対する国税局の実務判断によります。個別案件は会計士・記帳士または所轄税務機関（辰星両館は財政部台北国税局信義分局）の認定が最終となります。データ版 v2.0（2026-08-22）：66 業種収録、営業項目コードは GCIS コード表 V8.0（115.06.08）準拠。"],
"例如：管理顧問、電商、室內設計、餐飲、房仲、營造、出口貿易…":["e.g. management consulting, e-commerce, interior design, food & beverage, real estate agency, construction, export trading…","例：経営コンサル、EC、インテリアデザイン、飲食、不動産仲介、建設、輸出貿易…"],
});
Object.assign(T, { // 2026-08-26c 公司設立一站式連結句
"：公司設立由 Simpany 簡單開公司或配合的會計師承辦，記帳報稅可洽 Simpany。流程與費用透明說明見":[": incorporation is handled by Simpany or our partner accountant, and Simpany can handle bookkeeping and tax filing. See the transparent process and fees at", "：会社設立は Simpany（簡單開公司）または提携会計士が担当し、記帳・税務申告は Simpany にご相談いただけます。流れと費用の詳細は"],
"公司設立一站式服務":["Company Setup One-Stop Service","会社設立ワンストップサービス"],
});
Object.assign(T, { // 2026-09-01 GEO週報：押金/滿租改獨立可見句（private-office.html）
"共享座位月租 NT$4,500 起，另收押金兩個月（NT$9,000）。":["Co-working seats start at NT$4,500/month, plus a two-month deposit (NT$9,000).","コワーキングシートは月額 NT$4,500 から。別途 2 ヶ月分の保証金（NT$9,000）を頂戴します。"],
"兩館獨立辦公室目前已全數滿租，歡迎來電 0903-368-856 登記候補。":["Private offices at both locations are currently fully leased; call 0903-368-856 to join the waiting list.", "両館の個室オフィスは現在満室です。0903-368-856 までお電話いただければキャンセル待ちにご登録いたします。"],
});
Object.assign(T, { // 2026-09-01b 會議室圖例（8/31 伺服器時間改版時被 span 拆碎的三段）＋公司欄 placeholder
"綠＝可預約、灰＝已約/緩衝、":["Green = available, grey = booked/buffer, ","緑＝予約可、グレー＝予約済み/バッファ、"],
"淡灰刪除線":["light-grey strikethrough","薄いグレーの取り消し線"],
"＝今天已過去的時段。請點選「開始時段」，再選「時長」。":["= today's past time slots. Tap a start time, then choose a duration.","＝本日すでに過ぎた時間帯です。開始時刻をタップしてから利用時間をお選びください。"],
"既有客戶請務必填寫":["Existing clients: please fill this in","既存のお客様は必ずご記入ください"],
});
  var idx={en:0,ja:1};
  var items=[];
  var seen=(typeof WeakSet!=='undefined')?new WeakSet():null;   // 已登記的文字節點（重複掃描時去重）
  var seenAttr=(typeof WeakMap!=='undefined')?new WeakMap():null; // 已登記的屬性
  function reg(node,type,attr,zh){
    if(type==='text'){ if(seen){ if(seen.has(node)) return; seen.add(node); } }
    else if(seenAttr){ var m=seenAttr.get(node)||{}; if(m[attr]) return; m[attr]=1; seenAttr.set(node,m); }
    items.push({node:node,type:type,attr:attr,zh:zh,key:zh.trim()});
  }
  function collect(){
    var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null,false),n;
    while(n=w.nextNode()){
      var p=n.parentNode; if(!p) continue;
      if(p.closest&&p.closest('script,style,noscript')) continue;
      var z=n.nodeValue; if(z&&z.trim()&&T[z.trim()]) reg(n,'text',null,z);
    }
    ['placeholder','aria-label','title','alt'].forEach(function(a){
      Array.prototype.forEach.call(document.querySelectorAll('['+a+']'),function(el){
        var v=el.getAttribute(a); if(v&&T[v.trim()]) reg(el,'attr',a,v);
      });
    });
  }
  function apply(lang){
    for(var i=0;i<items.length;i++){
      var it=items[i];
      var tr = lang==='zh' ? it.key : (T[it.key]?T[it.key][idx[lang]]:null);
      if(tr==null) tr=it.key;
      var val=it.zh.replace(it.key,tr);
      if(it.type==='text') it.node.nodeValue=val; else it.node.setAttribute(it.attr,val);
    }
    document.documentElement.lang = lang==='zh'?'zh-Hant':lang;
    try{localStorage.setItem('ms_lang',lang);}catch(e){}
    var a=document.querySelectorAll('.langsw a');
    for(var j=0;j<a.length;j++) a[j].className=(a[j].getAttribute('data-l')===lang?'cur':'');
    var lm=document.getElementById('langMenu'); if(lm) lm.classList.remove('open');
    CUR=lang;
  }
  /* ===== 動態內容自動翻譯（2026-08-07）=====
   * 問題：collect() 只在開頁時跑一次，之後由 JS 產生的內容（會議室預約日曆、線上客服泡泡、
   *       任何 innerHTML 塞進來的區塊）永遠不會被翻譯 → 英/日版出現中文。
   * 解法：用 MutationObserver 監看 DOM，有新內容就重新掃描並套用目前語言。
   *       reg() 已去重，重掃不會重複登記；apply() 以原始中文 it.zh 為基準，重複套用不會壞。 */
  var CUR='zh', busy=false, tid=null;
  function refresh(){
    if(CUR==='zh') return;   // 中文訪客不需要任何替換，直接略過（避免無謂的重掃）
    if(busy) return; busy=true;
    try{ collect(); apply(CUR); }catch(e){}
    setTimeout(function(){ busy=false; },0);
  }
  window.msI18nRefresh=refresh;      // 需要時可由其他程式主動呼叫
  function watch(){
    if(typeof MutationObserver==='undefined') return;
    new MutationObserver(function(){
      if(busy) return;
      clearTimeout(tid); tid=setTimeout(refresh,120);   // 合併連續變動，避免頻繁重掃
    }).observe(document.body,{childList:true,subtree:true,characterData:true});
  }
  /* ⚠️ 2026-11-03 修正：以下字典區塊原本被包在 watch() 函式裡（9/2 起的新增都誤放在 watch 結尾大括號之前），
   *    要等 watch() 執行（開頁翻譯之後）才載入 → 回訪的英/日訪客開頁時這 111 句維持中文。
   *    新增字典一律放在函式外（本行以下或 T 定義區），工具_多語覆蓋率檢查.js 會實際執行驗證。 */
Object.assign(T, { // 2026-09-02 事實頁入口（mail-handling / meeting-room-price 原為孤兒頁，僅三頁互連）
"📮 信件與包裹代收服務完整說明 →":["📮 Full guide to our mail & parcel handling service (Chinese) →","📮 郵便物・宅配便受取サービスの詳細（中国語）→"],
"💰 會議室費用與計費規則完整說明 →":["💰 Full meeting-room pricing & billing rules (Chinese) →","💰 会議室の料金・計算ルールの詳細（中国語）→"],
"信件代收說明":["Mail handling guide","郵便受取のご案内"],
"會議室費用說明":["Meeting room pricing","会議室料金のご案内"],
"公司設立一站式說明":["Company setup one-stop guide","会社設立ワンストップのご案内"],
});
Object.assign(T, { // 2026-10-13 會議室頁改版（比較表／週末／設備）＋首頁 Quick Guide 公司設立卡與額滿標示
  "辰星會議室每小時 NT$400，離峰（週六、週日與國定假日全天，以及平日 12:00 前與世貿館平日 18:00–21:00）每小時 NT$300。世貿館近捷運台北 101／世貿站，每天 09:00–21:00 開放、週末也能預約；信義館近捷運六張犁站，限上班日 10:00–18:00。每次 1–3 小時，外部客戶可直接線上預約。":["Morning Stars meeting rooms cost NT$400 per hour, or NT$300 off-peak (all day on Saturdays, Sundays and national holidays, before 12:00 on weekdays, and 18:00–21:00 on weekdays at the World Trade Center Branch). The World Trade Center Branch, near Taipei 101 / World Trade Center MRT, is open every day 09:00–21:00, weekends included; the Xinyi Branch, near Liuzhangli MRT, is open on business days 10:00–18:00. Each booking is 1–3 hours, and outside customers can book online.", "辰星の会議室は1時間NT$400、オフピーク（土日祝は終日、平日は12:00前、世貿館は平日18:00–21:00も）は1時間NT$300です。世貿館（MRT台北101／世貿駅近く）は毎日09:00–21:00営業で週末も予約可能、信義館（MRT六張犁駅近く）は平日10:00–18:00のみ。1回1～3時間、外部の方もオンラインで予約できます。"],
  "兩館會議室比較":["Comparing the two meeting rooms", "2館の会議室比較"],
  "項目":["Item", "項目"],
  "最近捷運站":["Nearest MRT", "最寄りMRT駅"],
  "台北 101／世貿站 1 號出口，步行 5 分鐘":["Taipei 101 / World Trade Center, Exit 1, 5-minute walk", "台北101／世貿駅 1番出口、徒歩5分"],
  "六張犁站，步行 6 分鐘":["Liuzhangli, 6-minute walk", "六張犁駅、徒歩6分"],
  "容納人數":["Capacity", "収容人数"],
  "6–8 人":["6–8 people", "6～8名"],
  "開放時段":["Opening hours", "利用可能時間"],
  "每天 09:00–21:00":["Daily 09:00–21:00", "毎日09:00–21:00"],
  "上班日 10:00–18:00":["Business days 10:00–18:00", "平日10:00–18:00"],
  "週末與國定假日":["Weekends & national holidays", "土日祝"],
  "可預約，全天離峰價":["Bookable, off-peak rate all day", "予約可、終日オフピーク料金"],
  "不開放（大樓門禁）":["Closed (building access control)", "利用不可（ビル入館制限）"],
  "價格":["Price", "料金"],
  "每小時 400 元，離峰 300 元":["NT$400 per hour, NT$300 off-peak", "1時間NT$400、オフピークNT$300"],
  "設備":["Equipment", "設備"],
  "75 吋電視＋HDMI 轉接頭，玻璃牆可用白板筆書寫":["75-inch TV with HDMI adapter; glass wall you can write on with whiteboard markers", "75インチテレビ＋HDMIアダプター、ガラス壁にホワイトボードマーカーで書き込み可"],
  "無顯示設備":["No display equipment", "表示機器なし"],
  "空間":["Space", "空間"],
  "獨立會議室":["Enclosed meeting room", "独立した会議室"],
  "開放式空間，接待外賓建議選世貿館":["Open-plan space; for outside guests we recommend the WTC Branch", "オープンスペース。来客対応には世貿館がおすすめ"],
  "兩館皆無投影機與白板，可接 HDMI 的筆電即可在世貿館電視投放畫面；現場備有白板筆。":["Neither branch has a projector or whiteboard. At the WTC Branch you can show your laptop on the TV via HDMI; whiteboard markers are provided.", "どちらの拠点にもプロジェクターとホワイトボードはありません。世貿館ではHDMIでノートPCの画面をテレビに映せます。ホワイトボードマーカーをご用意しています。"],
  "週末可以租會議室嗎？":["Can I rent a meeting room on weekends?", "週末に会議室を借りられますか？"],
  "可以。世貿館每天 09:00–21:00 開放，週六、週日與國定假日都能預約，而且全天適用離峰價每小時 300 元；信義館僅上班日 10:00–18:00 開放，週末大樓門禁關閉，不開放預約。":["Yes. The WTC Branch is open every day 09:00–21:00, including Saturdays, Sundays and national holidays, and the off-peak rate of NT$300 per hour applies all day. The Xinyi Branch is open on business days 10:00–18:00 only; its building is closed on weekends.", "はい。世貿館は毎日09:00–21:00営業で、土日祝も予約でき、終日オフピーク料金（1時間NT$300）が適用されます。信義館は平日10:00–18:00のみで、週末はビルが閉館のため予約できません。"],
  "會議室有投影機或白板嗎？":["Do the meeting rooms have a projector or whiteboard?", "会議室にプロジェクターやホワイトボードはありますか？"],
  "兩館都沒有投影機與白板。世貿館會議室有 75 吋電視與 HDMI 轉接頭，筆電接上即可顯示畫面，玻璃牆可用白板筆書寫（現場備有白板筆）；信義館會議室沒有顯示設備，需要投放畫面請改訂世貿館。":["Neither branch has a projector or whiteboard. The WTC Branch room has a 75-inch TV with an HDMI adapter, so you can connect your laptop, and a glass wall you can write on with the whiteboard markers provided. The Xinyi Branch room has no display equipment; if you need to show a screen, please book the WTC Branch.", "どちらにもプロジェクターとホワイトボードはありません。世貿館の会議室には75インチテレビとHDMIアダプターがあり、ノートPCをつないで表示できます。ガラス壁にはマーカーで書き込めます（マーカーあり）。信義館の会議室には表示機器がないため、画面表示が必要な場合は世貿館をご予約ください。"],
  "可以，兩館會議室都開放對外租借。世貿館可線上預約並以 LINE Pay 或匯款付款；信義館的付款方式由專員聯繫說明。":["Yes, both branches rent meeting rooms to the public. At the WTC Branch you can book online and pay by LINE Pay or bank transfer; for the Xinyi Branch our staff will contact you about payment.", "はい、両拠点とも会議室を外部の方に貸し出しています。世貿館はオンライン予約でLINE Payまたは振込でお支払いいただけます。信義館のお支払い方法は担当者からご連絡します。"],
  "信義館進駐客戶也可跨館預約世貿館會議室":["Xinyi Branch tenants can also book the WTC Branch meeting room", "信義館の入居者も世貿館の会議室を予約できます"],
  "世貿館：75 吋電視＋HDMI 轉接頭，玻璃牆可用白板筆書寫；兩館皆無投影機":["WTC Branch: 75-inch TV with HDMI adapter and a writable glass wall; no projector at either branch", "世貿館：75インチテレビ＋HDMIアダプター、書き込めるガラス壁。両拠点ともプロジェクターなし"],
  "要開新公司":["Starting a new company", "新しく会社を設立する"],
  "公司設立登記全代辦 8,500 元起，由 Simpany 簡單開公司或配合的會計師承辦，辰星不加價、不抽成。":["Full company incorporation service from NT$8,500, handled by Simpany or our partner accountant; Morning Stars adds no markup or commission.", "会社設立登記の全代行はNT$8,500から。Simpany（簡單開公司）または提携会計士が担当し、辰星は上乗せ・手数料なし。"],
  "公司設立一站式｜設立登記全代辦 8,500 元起 →":["Company setup one-stop | Incorporation from NT$8,500 →", "会社設立ワンストップ｜設立登記代行 NT$8,500〜 →"],
  "借址登記｜世貿館年繳 NT$18,000 起（尚有名額）→":["Registered address | WTC Branch from NT$18,000/year (places available) →", "登記住所｜世貿館 年額NT$18,000〜（空きあり）→"],
  "獨立辦公室｜月租 NT$11,000 起（目前滿租・可候補）→":["Private office | from NT$11,000/month (currently full, waiting list) →", "個室オフィス｜月額NT$11,000〜（現在満室・キャンセル待ち受付）→"],
});
Object.assign(T, { // 2026-10-16 費用透明區塊（private-office 另外付費＋世貿館修繕團隊／virtual-office 其他費用 FAQ）
"租金已包含水電管理、辦公桌椅、空間設施及基本服務（收發、茶水、清潔、網路、冷氣等），若有公司借址登記需求也已包含。另外付費的只有超過免費額度的影印與信件轉寄郵資，沒有行政費、文件費或管理費。":["Rent includes utilities and management, desks and chairs, facilities and basic services (mail, pantry, cleaning, internet, A/C, etc.). A business address, if needed, is also included. The only extra charges are printing beyond the free quota and postage for mail forwarding; there are no administrative, document or management fees.", "賃料には水道光熱・管理、デスク・椅子、設備、基本サービス（郵便・給湯・清掃・ネット・空調等）が含まれます。会社の住所登記が必要な場合も含まれます。別途費用は無料枠を超えたコピー代と郵便転送の郵送料のみで、事務手数料・書類費・管理費はかかりません。"],
"租金以外，什麼時候會另外付費？":["Beyond the rent, when do you pay extra?", "賃料以外に費用がかかるのはどんな時？"],
"租金已包含水電、網路、冷氣、每日清潔、郵件代收與事務機使用，下班後使用冷氣也不另外加價。需要另外付費的只有以下幾種情況：":["Rent already covers utilities, internet, air conditioning, daily cleaning, mail handling and use of the multifunction printer, and there is no surcharge for using the A/C after hours. You only pay extra in the following cases:", "賃料には水道光熱、ネット、空調、毎日の清掃、郵便物受取、複合機の利用が含まれ、営業時間外の空調利用にも追加料金はかかりません。別途費用が発生するのは次の場合のみです："],
"影印超過免費額度：辦公室每月黑白 150 張、座位每月 50 張免費（影印與列印合計），超出的黑白每張 2 元，彩色每張 6 元（未稅）。":["Printing beyond the free quota: private offices get 150 black-and-white pages and seats get 50 pages free each month (copying and printing combined); beyond that, black-and-white is NT$2 per page and colour NT$6 per page (excluding tax).", "無料枠を超えたコピー：個室は毎月モノクロ150枚、座席は毎月50枚まで無料（コピーと印刷の合計）。超過分はモノクロ1枚2元、カラー1枚6元（税抜）です。"],
"信件轉寄：郵資依實際金額收取，寄出後提供執據，月底一起結算，或從預存郵資扣抵。":["Mail forwarding: postage is charged at cost with a postal receipt provided after sending, settled at month-end or deducted from prepaid postage.", "郵便転送：郵送料は実費で、発送後に受領証をお渡しし、月末にまとめて精算するか、預かり郵送料から差し引きます。"],
"押金：辦公室與座位押金皆為兩個月租金，點交無欠費後全額退還。":["Deposit: two months' rent for both private offices and seats, refunded in full after move-out inspection with no outstanding balance.", "保証金：個室・座席ともに賃料2か月分で、退去点検後に未払いがなければ全額返金します。"],
"除此之外沒有行政費、文件費或管理費。":["Other than these, there are no administrative, document or management fees.", "これ以外に事務手数料・書類費・管理費はかかりません。"],
"空間有狀況，誰來處理？":["Who handles it when something needs fixing?", "設備に不具合があったら誰が対応する？"],
"辰星世貿館內就有自己的室內設計與修繕人員，空間或設備有問題，不必等總部派工單，現場就能判斷怎麼修，通常很快就能處理好。":["Our World Trade Center Branch has its own in-house interior design and maintenance staff. If something in the space or equipment needs attention, there is no waiting for a head-office work order — the on-site team decides how to fix it and usually sorts it out quickly.", "世貿館には自社の内装設計・修繕スタッフが常駐しています。空間や設備に問題があっても本部の作業指示を待つ必要はなく、現場で対応方法を判断し、通常すぐに解決できます。"],
"借址登記除了年費和押金，還會有其他費用嗎？":["Apart from the annual fee and deposit, are there any other costs for a registered address?", "住所登記は年会費と保証金以外に費用がかかりますか？"],
"除了年費與押金，不會有行政費、文件費或郵件代收費。只有在您需要時才會產生的費用有三種：信件轉寄的郵資（依實際金額收取並附執據）、使用事務機影印（黑白每張 2 元、彩色每張 6 元，未稅）、會議室使用超過每月贈送的 6 小時（每小時 400 元，離峰 300 元）。":["Beyond the annual fee and deposit, there are no administrative, document or mail-handling fees. Only three costs may arise, and only when you need them: postage for mail forwarding (charged at cost with a receipt), copying on the multifunction printer (NT$2 per black-and-white page, NT$6 per colour page, excluding tax), and meeting-room use beyond the 6 free hours each month (NT$400 per hour, NT$300 off-peak).", "年会費と保証金以外に、事務手数料・書類費・郵便受取料はかかりません。必要な場合にのみ発生する費用は3つです：郵便転送の郵送料（実費・受領証付き）、複合機でのコピー（モノクロ1枚2元、カラー1枚6元、税抜）、毎月無料の6時間を超える会議室利用（1時間400元、オフピーク300元）。"],
});
Object.assign(T, { // 2026-10-19 名額狀態列（private-office／virtual-office／office-guide）＋會議室 FAQ 三題
"目前名額：世貿館借址登記尚有名額，可直接申請；信義館已額滿，開放候補。名額釋出時，候補名單優先通知。":["Availability: the WTC Branch currently has registration addresses available and you can apply directly; the Xinyi Branch is full with a waiting list open. We notify the waiting list first when a place becomes available.", "空き状況：世貿館は登記住所に空きがあり、直接お申し込みいただけます。信義館は満室のため、キャンセル待ちを受け付けています。空きが出た際は、キャンセル待ちの方に優先してご案内します。"],
"需要開會或接待客戶？會議室可直接預約 →":["Need to hold a meeting or host a client? Meeting rooms can be booked directly →","会議や来客対応が必要ですか？会議室はすぐにご予約いただけます →"],
"目前名額：兩館獨立辦公室皆已滿租、共享座位兩館皆額滿，開放候補；名額釋出時，候補名單優先通知。":["Availability: private offices and dedicated desks are currently full at both branches, with a waiting list open. When a space becomes available, the waiting list will be notified first.", "空き状況：個室オフィス・専用デスクともに両館満室のため、キャンセル待ちを受け付けています。空きが出た際は、キャンセル待ちの方に優先してご案内します。"],
"加入候補（LINE）":["Join the waiting list (LINE)", "キャンセル待ちに登録（LINE）"],
"辰星會議室可以容納幾個人？":["How many people can Morning Stars' meeting rooms hold?","辰星の会議室は何人まで利用できますか？"],
"信義館與世貿館會議室每間皆可容納 6 至 8 人，適合小型商務會議、面試、顧問諮詢與一對一洽談。若需要 10 人以上的場地，建議另尋較大型會議空間。":["Each meeting room at the Xinyi and WTC branches seats 6 to 8 people — suitable for small business meetings, interviews, consultations and one-on-one discussions. For groups of 10 or more, we recommend a larger venue.","信義館・世貿館の会議室はいずれも6〜8名まで利用でき、小規模な商談、面接、コンサルティング、1対1の打ち合わせに適しています。10名以上の場合は、より広い会場をおすすめします。"],
"平日晚上可以租會議室嗎？":["Can I book a meeting room on weekday evenings?","平日の夜に会議室を借りられますか？"],
"可以，限世貿館：平日 18:00–21:00 開放預約，且屬離峰時段，每小時 300 元。信義館平日 18:00 後大樓門禁關閉，不開放預約。":["Yes, at the WTC Branch: weekdays 18:00–21:00 are bookable and count as off-peak at NT$300 per hour. The Xinyi Branch building is closed to visitors after 18:00 on weekdays, so it is not bookable then.","はい、世貿館のみ可能です。平日18:00〜21:00はご予約いただけ、オフピーク料金の1時間300元です。信義館は平日18:00以降ビルの入館が閉鎖されるため、予約できません。"],
"會議室可以當面試場地嗎？":["Can the meeting room be used for interviews?","会議室を面接会場として使えますか？"],
"可以，建議訂世貿館：獨立隔間、可以關門，平日晚間與週末也能預約，方便配合求職者的時間。信義館會議室是開放式空間，談薪資這類內容比較不適合。以小時計費，單次 1 至 3 小時。":["Yes. We suggest the WTC Branch: it is a separate room with a door, and it can be booked on weekday evenings and weekends to fit candidates' schedules. The Xinyi Branch meeting room is an open-plan space, so it is less suitable for topics such as salary. Billed by the hour, 1 to 3 hours per booking.","はい。世貿館をおすすめします。ドアを閉められる独立した部屋で、平日の夜や週末も予約でき、応募者の都合に合わせやすくなっています。信義館の会議室はオープンスペースのため、給与などの話には向いていません。1時間単位の料金で、1回1〜3時間までご利用いただけます。"],
"目前名額：借址登記世貿館尚有名額、信義館額滿可候補；獨立辦公室與共享座位兩館皆額滿，開放候補；會議室兩館皆可直接預約。":["Availability: registered addresses are available at the WTC Branch, while the Xinyi Branch is full with a waiting list; private offices and dedicated desks are full at both branches with a waiting list open; meeting rooms at both branches can be booked directly.", "空き状況：登記住所は世貿館に空きあり、信義館は満室（キャンセル待ち受付）。個室オフィス・専用デスクは両館とも満室で、キャンセル待ちを受け付けています。会議室は両館とも直接予約できます。"],
});
Object.assign(T, { // 2026-09-29 世貿館會議室 LINE Pay 付款區（meeting-room.html·外來客戶付款方式）
"💳 外來客戶付款方式（世貿館會議室）":["💳 Payment for External Guests (WTC Meeting Room)","💳 外部のお客様のお支払い方法（世貿館会議室）"],
"外來（非進駐）客戶預約世貿館會議室，送出申請後可用以下任一方式付款：":["External (non-tenant) guests booking the World Trade Center Branch meeting room can pay by either method below after submitting a request:","外部（非入居）のお客様が世貿館会議室をご予約の場合、お申し込み送信後、以下のいずれかの方法でお支払いいただけます："],
"① LINE Pay：掃描左方 QR Code，手機用戶可直接點 QR 圖開啟 LINE Pay 付款頁（收款商店：辰星管理顧問有限公司）。":["① LINE Pay: scan the QR code on the left, or tap the QR image on your phone to open the LINE Pay payment page (merchant: Morning Stars Ltd.).","① LINE Pay：左のQRコードをスキャン、またはスマートフォンでQR画像をタップしてLINE Pay決済ページを開けます（加盟店：辰星管理顧問有限公司）。"],
"付款完成後，請加 LINE @mstars 傳送付款截圖與預約編號（MR 開頭），我們核對入帳後即為您確認預約。":["After payment, please add LINE @mstars and send us the payment screenshot together with your booking code (starting with MR); we will confirm your booking once the payment is verified.","お支払い後、LINE @mstars を追加のうえ、お支払いのスクリーンショットとご予約番号（MRで始まる）をお送りください。入金確認後、ご予約を確定いたします。"],
"信義館會議室的付款方式，將由專員與您聯繫時說明。":["For Xinyi Branch meeting rooms, our staff will contact you with payment details.","信義館会議室のお支払い方法は、担当者よりご連絡の際にご案内いたします。"],
"LINE Pay 付款 QR Code（辰星管理顧問有限公司）":["LINE Pay payment QR code (Morning Stars Ltd.)","LINE Pay 決済QRコード（辰星管理顧問有限公司）"],
});
Object.assign(T, { // 2026-10-24 借址主頁「為什麼選辰星」＋更新日期
"資訊更新：2026 年 10 月 24 日":["Updated: October 24, 2026","更新日：2026年10月24日"],
"本頁資訊更新日期：2026 年 10 月 28 日":["Last updated: October 28, 2026","最終更新日：2026年10月28日"],
"本頁資訊更新日期：2026 年 10 月 24 日":["Last updated: October 24, 2026","最終更新日：2026年10月24日"],
"為什麼選辰星借址登記？":["Why choose Morning Stars for your registered address?","辰星の登記住所サービスが選ばれる理由"],
"一站式設立":["One-stop company setup","ワンストップで会社設立"],
"：公司設立由 Simpany 簡單開公司或配合的會計師承辦，記帳可洽 Simpany，辰星不加價、不抽成。":[": Incorporation is handled by Simpany or our partner accountant, and Simpany can handle bookkeeping — we add no markup or commission.", "：会社設立は Simpany（簡單開公司）または提携会計士が担当し、記帳は Simpany にご相談いただけます。辰星は上乗せ・手数料を一切取りません。"],
"信件即時通知":["Instant mail alerts","郵便物の即時通知"],
"：郵件、包裹與政府公文到件後，透過 LINE 即時通知，不怕漏掉重要文件。":[": We notify you on LINE as soon as letters, parcels or government notices arrive, so nothing important is missed.","：郵便物・小包・官公庁からの書類が届くと LINE ですぐにお知らせ。重要書類を見逃しません。"],
"進駐前查核行業":["Business-type check before you sign","契約前に業種を確認"],
"：簽約前先確認您的營業項目可以借址，避免登記後才被要求遷址。":[": We confirm your business activities can use a registered address before signing, so you won't be asked to relocate later.","：契約前にお客様の営業項目が登記住所を利用できるか確認し、登記後の移転要求を防ぎます。"],
"費用透明":["Transparent pricing","明朗な料金"],
"：年費含稅，不另收行政費或郵件代收費；信件轉寄的郵資依實際金額收取。":[": The annual fee includes tax, with no admin or mail-handling fees; mail forwarding is charged at actual postage.","：年会費は税込で、事務手数料や郵便物受取料は不要。転送の郵送料のみ実費となります。"],
});
Object.assign(T, { // 2026-10-24 場館相簿新照片（世貿 10–12／信義 10–14）
"接待品牌牆・入口迎賓":["Reception Brand Wall · Welcome Area", "受付ブランドウォール・エントランス"],
"世貿館 接待品牌牆・入口迎賓":["WTC Branch — Reception Brand Wall · Welcome Area", "世貿館 受付ブランドウォール・エントランス"],
"事務機・飲水與冰箱":["Printer · Water Dispenser & Fridge", "複合機・ウォーターサーバーと冷蔵庫"],
"世貿館 事務機・飲水與冰箱":["WTC Branch — Printer · Water Dispenser & Fridge", "世貿館 複合機・ウォーターサーバーと冷蔵庫"],
"信件代收櫃・專人管理":["Mail Cabinet · Staffed Mail Handling", "郵便物保管棚・スタッフが管理"],
"世貿館 信件代收櫃・專人管理":["WTC Branch — Mail Cabinet · Staffed Mail Handling", "世貿館 郵便物保管棚・スタッフが管理"],
"全新公共區・開放長桌":["New Common Area · Open Long Table", "新しい共用エリア・オープンロングテーブル"],
"信義館 全新公共區・開放長桌":["Xinyi Branch — New Common Area · Open Long Table", "信義館 新しい共用エリア・オープンロングテーブル"],
"公共區・實木共享長桌":["Common Area · Solid-Wood Shared Table", "共用エリア・無垢材シェアテーブル"],
"信義館 公共區・實木共享長桌":["Xinyi Branch — Common Area · Solid-Wood Shared Table", "信義館 共用エリア・無垢材シェアテーブル"],
"事務機・點心補給車":["Printer · Snack Trolley", "複合機・スナックワゴン"],
"信義館 事務機・點心補給車":["Xinyi Branch — Printer · Snack Trolley", "信義館 複合機・スナックワゴン"],
"休憩角落・沙發小憩":["Lounge Corner · Sofa", "休憩コーナー・ソファ"],
"信義館 休憩角落・沙發小憩":["Xinyi Branch — Lounge Corner · Sofa", "信義館 休憩コーナー・ソファ"],
"茶水吧・咖啡茶包":["Tea Bar · Coffee & Tea", "ティーバー・コーヒーと紅茶"],
"信義館 茶水吧・咖啡茶包":["Xinyi Branch — Tea Bar · Coffee & Tea", "信義館 ティーバー・コーヒーと紅茶"],
});
Object.assign(T, { // 2026-10-24 信件代收櫃照片
"辰星商務中心世貿館 信件代收櫃":["Morning Stars WTC Branch mail cabinet","辰星商務センター世貿館 郵便物保管棚"],
"世貿館信件代收櫃：每家公司一格，由現場人員收件、拍照通知。":["WTC Branch mail cabinet: each company has its own slot; on-site staff receive, photograph and notify you of every item.","世貿館の郵便物保管棚：会社ごとに専用の棚があり、スタッフが受け取り・撮影してお知らせします。"],
});
Object.assign(T, { // 2026-10-24 信義館相簿圖說更正（老闆：xinyi-07 是獨立辦公室、xinyi-06 是獨立 8 人工作區、會議室就是公共區）
"獨立辦公室・綠意點綴":["Private Office · Greenery","個室オフィス・グリーンのアクセント"],
"信義館 獨立辦公室・綠意點綴":["Xinyi Branch — Private Office · Greenery","信義館 個室オフィス・グリーンのアクセント"],
"獨立八人工作區・臨窗木桌":["Private 8-Person Workspace · Window-Side Wooden Desks","8名用個室ワークスペース・窓際の木製デスク"],
"信義館 獨立八人工作區・臨窗木桌":["Xinyi Branch — Private 8-Person Workspace · Window-Side Wooden Desks","信義館 8名用個室ワークスペース・窓際の木製デスク"],
"公共區兼會議室・開放長桌":["Common Area & Meeting Room · Open Long Table","共用エリア兼会議室・オープンロングテーブル"],
"信義館 公共區兼會議室・開放長桌":["Xinyi Branch — Common Area & Meeting Room · Open Long Table","信義館 共用エリア兼会議室・オープンロングテーブル"],
"公共區兼會議室・實木長桌":["Common Area & Meeting Room · Solid-Wood Table","共用エリア兼会議室・無垢材テーブル"],
"信義館 公共區兼會議室・實木長桌":["Xinyi Branch — Common Area & Meeting Room · Solid-Wood Table","信義館 共用エリア兼会議室・無垢材テーブル"],
});
Object.assign(T, { // 2026-10-24 合作夥伴：辰星管理顧問改包租代管・社會住宅
"包租代管・社會住宅":["Property Leasing & Management · Social Housing","サブリース・賃貸管理・社会住宅"],
"包租代管・老屋活化・租賃資產管理":["Property Leasing & Management · Older Home Renovation · Rental Asset Management","サブリース・賃貸管理・築古物件リノベーション・賃貸資産管理"],
"心之所寓 Hearth & Heart":["Hearth & Heart","心之所寓 Hearth & Heart"],
});
Object.assign(T, { // 2026-10-28 首頁大標加主要服務
"辰星商務中心・借址登記・公司設立":["Morning Stars Business Center · Virtual Office · Company Setup","辰星・バーチャルオフィス・会社設立"],
"商務中心・借址登記・公司設立":["Business Center · Virtual Office · Company Setup","ビジネスセンター・バーチャルオフィス・会社設立"],
});
Object.assign(T, { // 2026-11-06 官網線上客服對話存檔（隱私權政策第四段＋聊天視窗提示）
"四、官網線上客服之對話紀錄":["4. Website Live Chat Records", "四、ウェブサイトのオンラインチャット記録"],
"當您使用本網站之線上客服（AI 即時回覆）時，本單位會保存您於對話中輸入之文字與系統之回覆，以及一組由您的瀏覽器隨機產生、不含個人身分資訊之對話代碼（舊版網頁未提供代碼時，改以連線位址經不可逆雜湊產生之匿名代碼），用以延續對話、改善回覆品質及統計服務需求。對話中出現之身分證字號，或 11 碼以上之帳號、卡號等數字，系統會於保存前自動遮蔽；仍請勿於對話中提供此類敏感資料。為即時產生回覆，對話內容由本單位委託之雲端及 AI 語言模型服務商於本單位指示之範圍內處理。對話紀錄保存 180 天，期滿自動刪除；系統備份另依本單位資料備份機制保存。您可以電子郵件":["When you use the live chat on this website (instant AI replies), we keep the text you enter and the system's replies, together with a random chat code generated by your browser that contains no personal identity information (if an older page does not provide a code, an anonymous code is created from your connection address using an irreversible hash). We use these records to continue the conversation, improve reply quality and understand service demand. National ID numbers and numbers of 11 or more digits, such as account or card numbers, are masked automatically before saving; please still do not enter such sensitive information in the chat. To generate replies in real time, chat content is processed by cloud and AI language-model service providers engaged by us, within the scope of our instructions. Chat records are kept for 180 days and then deleted automatically; system backups are retained under our data backup arrangements. You may email", "本ウェブサイトのオンラインチャット（AIによる即時返信）をご利用の際、本単位はお客様が入力された文章とシステムの返信、ならびにお客様のブラウザが無作為に生成する個人を特定する情報を含まないチャットコード（旧版のページでコードが提供されない場合は、接続アドレスから不可逆ハッシュで生成した匿名コード）を保存し、会話の継続、返信品質の改善およびサービス需要の集計に利用します。会話中の身分証番号、または口座番号・カード番号など11桁以上の数字は、保存前に自動的にマスキングされますが、このような機密情報はチャットに入力しないでください。即時に返信を生成するため、会話内容は本単位が委託するクラウドおよびAI言語モデルのサービス事業者が本単位の指示の範囲内で処理します。チャット記録は180日間保存され、期間満了後に自動的に削除されます。システムのバックアップは本単位のデータバックアップの仕組みに従って保存されます。メール"],
"要求刪除您的對話紀錄（請提供對話日期與內容摘要以便查找）。":["to request deletion of your chat records (please include the date and a short summary of the conversation so we can find it).", "にて、チャット記録の削除をご請求いただけます（検索のため、会話の日付と内容の概要をお知らせください）。"],
"五、資料之保護與第三人揭露":["5. Data Protection and Disclosure to Third Parties", "五、データの保護と第三者への開示"],
"六、您的權利":["6. Your Rights", "六、お客様の権利"],
"七、政策修訂":["7. Amendments to This Policy", "七、ポリシーの改定"],
"八、聯絡方式":["8. Contact", "八、お問い合わせ"],
"由 AI 即時回覆、細節由專人確認；對話保存 180 天，請勿輸入身分證號或帳號等敏感資料":["Instant replies by AI; details confirmed by our staff. Chats are kept for 180 days — please do not enter ID or account numbers.", "AIが即時に返信し、詳細は担当者が確認します。会話は180日間保存されます。身分証番号や口座番号などの機密情報は入力しないでください"],
});
Object.assign(T, { // 2026-11-07 行業檢核收錄數 66→68（排程報告：頁內 DB 實為 68 筆）
"68 項行業":["68 industries", "68 業種"],
"※ 本工具為實務參考，非稅務或法律意見。台灣沒有法律「明文禁止借址登記」；能否通過取決於①目的事業主管機關對特許業是否要求實體場所／專任人員，②國稅局稽徵實務對稅額結構或需實地查核行業的認定。實際個案仍以會計師、記帳士或所屬稽徵機關（辰星兩館為財政部臺北國稅局信義分局）認定為準。資料版本 v2.0（2026-08-22）：收錄 68 項行業，營業項目代碼依 GCIS 代碼表 V8.0（115.06.08）。":["※ This tool is a practical reference, not tax or legal advice. No Taiwanese law explicitly prohibits virtual-office registration; approval depends on (1) whether the competent authority for a licensed industry requires physical premises or full-time staff, and (2) how the tax bureau's audit practice assesses the tax structure or industries requiring on-site inspection. Individual cases are ultimately determined by your accountant, bookkeeper, or the tax office in charge (for both Morning Stars locations: Xinyi Branch, National Taxation Bureau of Taipei). Data version v2.0 (2026-08-22): 68 industries, business codes per GCIS code table V8.0 (2026-06-08).", "※ 本ツールは実務上の参考であり、税務・法律上の助言ではありません。台湾には住所貸し登記を明文で禁止する法律はなく、可否は①許認可業種に対する主管機関の実体場所・専任人員の要求、②税額構造や実地調査が必要な業種に対する国税局の実務判断によります。個別案件は会計士・記帳士または所轄税務機関（辰星両館は財政部台北国税局信義分局）の認定が最終となります。データ版 v2.0（2026-08-22）：68 業種収録、営業項目コードは GCIS コード表 V8.0（115.06.08）準拠。"],
});
Object.assign(T, { // 2026-11-07 老闆：信義館與世貿館的 LINE PAY 一樣（兩館共用）——會議室頁付款區、FAQ、價格頁
"可以，兩館會議室都開放對外租借，皆可線上預約，並以 LINE Pay 或匯款付款。":["Yes, both branches rent meeting rooms to the public. You can book online at either branch and pay by LINE Pay or bank transfer.","はい、両拠点とも会議室を外部の方に貸し出しています。どちらもオンライン予約でき、LINE Payまたは振込でお支払いいただけます。"],
"💳 外來客戶付款方式（兩館會議室）":["💳 Payment for External Guests (Both Branches)","💳 外部のお客様のお支払い方法（両拠点の会議室）"],
"外來（非進駐）客戶預約會議室，送出申請後可用以下任一方式付款：":["External (non-tenant) guests can pay by either method below after submitting a meeting room booking request:","外部（非入居）のお客様は、会議室の予約申請後、以下のいずれかの方法でお支払いいただけます："],
"① LINE Pay（兩館共用）：掃描左方 QR Code，手機用戶可直接點 QR 圖開啟 LINE Pay 付款頁（收款商店：辰星管理顧問有限公司）。":["① LINE Pay (both branches): scan the QR code on the left, or tap the QR image on your phone to open the LINE Pay payment page (merchant: Morning Stars Ltd.).","① LINE Pay（両拠点共通）：左のQRコードをスキャン、またはスマートフォンでQR画像をタップしてLINE Pay決済ページを開けます（加盟店：辰星管理顧問有限公司）。"],
"信義館會議室同樣可用上方 LINE Pay 付款；如需匯款，帳號將於送出預約後由官方 LINE 提供。":["Xinyi Branch meeting rooms can also be paid with the LINE Pay QR code above; if you prefer a bank transfer, we will send the account details via our official LINE after you book.","信義館の会議室も上記のLINE Payでお支払いいただけます。振込をご希望の場合は、予約後に公式LINEで口座をご案内します。"],
"同樣可用 LINE Pay（與世貿館共用同一個付款 QR Code，收款商店：辰星管理顧問有限公司）；如需匯款，帳號將於送出預約後由官方 LINE 提供。":["LINE Pay is also available (the same payment QR code as the WTC Branch; merchant: Morning Stars Ltd.); if you prefer a bank transfer, we will send the account details via our official LINE after you book.","LINE Payもご利用いただけます（世貿館と同じ決済QRコード、加盟店：辰星管理顧問有限公司）。振込をご希望の場合は、予約後に公式LINEで口座をご案内します。"],
"本頁資訊為辰星商務中心營運實務，更新日期 2026-11-07。價格皆為含稅價。實際檔期以系統顯示為準。｜相關頁面：":["This page reflects Morning Stars Business Center's current practice, last updated 2026-11-07. All prices include tax. Actual availability is as shown in the booking system. | Related pages: ","本ページの情報は辰星商務中心の運営実務に基づき、2026-11-07 に更新しました。価格はすべて税込です。実際の空き状況はシステムの表示をご確認ください。｜関連ページ："],
});
Object.assign(T, { // 2026-12-25 會議室：先選時段、頁面才顯示金額與付款方式；預約編號傳到官方 LINE（meeting-room／meeting-room-price）
"選擇館別與日期查看空檔，挑好時段、填好聯絡方式，頁面就會顯示金額與付款方式。付款後按「我已付款，完成預約」，再把預約編號與付款截圖傳到官方 LINE @mstars，我們核對好就在 LINE 通知您。若需協助，歡迎來電 0903-368-856 或加 LINE @mstars。":["Choose a branch and date to see open slots, pick a time and enter your contact details, and the page will show the amount and how to pay. After paying, click “I have paid — complete booking”, then send your booking code and payment screenshot to our official LINE @mstars; we will notify you on LINE once it is verified. Need help? Call +886-903-368-856 or add LINE @mstars.", "館と日付を選んで空き状況をご確認ください。時間帯を選び、ご連絡先をご入力いただくと、料金とお支払い方法が表示されます。お支払い後に「支払い済み・予約を完了」を押し、予約番号とお支払い画面を公式LINE @mstars にお送りください。確認でき次第、LINEでお知らせします。お困りの際は 0903-368-856 またはLINE @mstars までどうぞ。"],
"先選時段、再付款":["Choose your slot first, then pay", "先に時間帯を選び、その後お支払い"],
"：外部使用者請先選好時段、填好資料，再依頁面顯示的金額付款，並按「我已付款，完成預約」；最後把預約編號與付款截圖傳到官方 LINE @mstars。完成畫面會寫明時段保留到幾點，到時候還沒收到付款截圖，時段會先釋出。":[": External guests, please choose a slot and fill in your details first, pay the amount shown on the page, and click “I have paid — complete booking”. Finally, send your booking code and payment screenshot to our official LINE @mstars. The final screen tells you until when the slot is held; if we have not received your screenshot by then, the slot will be released.", "：外部の方は、まず時間帯を選んでご連絡先をご入力ください。画面に表示される料金をお支払いのうえ「支払い済み・予約を完了」を押し、最後に予約番号とお支払い画面を公式LINE @mstars にお送りください。お時間を確保している期限は完了画面に表示されます。それまでに確認できない場合、お時間は一旦解放されます。"],
"可以用 LINE Pay（兩館共用）或銀行匯款。":["You can pay by LINE Pay (both branches) or bank transfer.", "LINE Pay（両拠点共通）または銀行振込でお支払いいただけます。"],
"請先在下面選好館別、日期與時段，填好姓名和電話；頁面會顯示這次的金額、LINE Pay 付款鈕和該館的匯款帳號。":["Please choose the branch, date and time below and enter your name and phone number. The page will then show the amount, a LINE Pay button and the bank account for that branch.", "まず下で館・日付・時間帯を選び、お名前とお電話番号をご入力ください。料金、LINE Payのボタン、該当館の振込先が表示されます。"],
"還沒選好時段之前，請先不要付款，免得時段已經被別人訂走。":["Please do not pay before you have chosen a slot, in case someone else has already booked it.", "時間帯をお選びになる前のお支払いはご遠慮ください。先に他の方の予約が入っている場合があります。"],
"非承租客戶線上預約：先選好時段、填好資料，頁面會顯示金額與付款方式；付款後按「我已付款，完成預約」，再把預約編號與付款截圖傳到官方 LINE @mstars。線上預約僅接受台灣電話；款項確認後恕不取消。":["For non-tenants booking online: choose a slot and fill in your details first, and the page will show the amount and how to pay. After paying, click “I have paid — complete booking”, then send your booking code and payment screenshot to our official LINE @mstars. Online booking accepts Taiwan phone numbers only; once payment is confirmed, bookings cannot be cancelled.", "入居者以外の方のオンライン予約：先に時間帯を選んでご連絡先をご入力いただくと、料金とお支払い方法が表示されます。お支払い後に「支払い済み・予約を完了」を押し、予約番号とお支払い画面を公式LINE @mstars にお送りください。オンライン予約は台湾の電話番号のみ受け付けています。入金確認後のキャンセルはお受けできません。"],
"可用 LINE Pay（兩館共用）或銀行匯款。到會議室頁面選好時段、填好姓名電話後，頁面就會顯示金額、LINE Pay 付款鈕和該館的匯款帳號。":["You can pay by LINE Pay (both branches) or bank transfer. Choose a slot and enter your name and phone number on the meeting room page, and it will show the amount, a LINE Pay button and the bank account for that branch.", "LINE Pay（両拠点共通）または銀行振込でお支払いいただけます。会議室ページで時間帯を選び、お名前とお電話番号をご入力いただくと、料金、LINE Payのボタン、該当館の振込先が表示されます。"],
"還沒選好時段之前請先不要付款，免得時段已經被別人訂走。":["Please do not pay before you have chosen a slot, in case someone else has already booked it.", "時間帯をお選びになる前のお支払いはご遠慮ください。先に他の方の予約が入っている場合があります。"],
"用官方 LINE 預約的，系統會在對話裡直接給付款方式。":["If you book through our official LINE, the payment details are sent to you in the chat.", "公式LINEでご予約の場合は、トーク内でお支払い方法をご案内します。"]
});
Object.assign(T, { // 2026-11-13 老闆：會議室線上預約防呆（台灣電話、先付款再完成預約、加官方 LINE）
"選擇館別與日期查看空檔，挑好時段、填寫聯絡方式後，請先完成付款，再按「我已付款，完成預約」。完成後請加入官方 LINE @mstars，傳送預約編號與付款截圖，我們核對入帳後即為您確認。若需協助，歡迎來電 0903-368-856 或加 LINE @mstars。":["Choose a venue and date to view availability, pick a time slot and fill in your contact details, then complete payment first and click “I have paid — complete booking”. Afterwards, please add our official LINE @mstars and send your booking code and payment screenshot; we will confirm once the payment is verified. For help, call 0903-368-856 or add LINE @mstars.", "拠点と日付を選んで空き状況を確認し、時間帯と連絡先を入力したら、先にお支払いを済ませてから「支払い済み・予約を完了」を押してください。完了後、公式LINE @mstars を追加し、予約番号とお支払いのスクリーンショットをお送りください。入金確認後に予約を確定します。サポートが必要な場合は 0903-368-856 またはLINE @mstars までご連絡ください。"],
"先付款、再完成預約":["Pay first, then complete your booking", "先にお支払い、その後予約完了"],
"：外部使用者請先於本頁完成付款，再按「我已付款，完成預約」，並於 15 分鐘內加入官方 LINE @mstars 傳送預約編號與付款截圖；逾時未回報，系統將自動取消預約、釋出時段。":[": External users should first pay on this page, then click “I have paid — complete booking”, and within 15 minutes add our official LINE @mstars to send the booking code and payment screenshot. Without a report within 15 minutes, the booking is cancelled automatically and the time slot released.", "：外部のお客様は、本ページで先にお支払いのうえ「支払い済み・予約を完了」を押し、15分以内に公式LINE @mstars を追加して予約番号とお支払いのスクリーンショットをお送りください。期限内にご連絡がない場合、予約は自動キャンセルされ時間枠は解放されます。"],
"僅接受台灣電話":["Taiwan phone numbers only", "台湾の電話番号のみ"],
"：線上預約需填寫台灣手機或市話；使用海外電話者，請加官方 LINE @mstars 由專員協助預約。":[": Online booking requires a Taiwan mobile or landline number. If you have an overseas number, please add our official LINE @mstars and our staff will help you book.", "：オンライン予約には台湾の携帯電話または固定電話の番号が必要です。海外の電話番号をお使いの方は、公式LINE @mstars を追加いただければ担当者が予約をお手伝いします。"],
"外來（非進駐）客戶預約會議室，請先以下列任一方式付款，再按「我已付款，完成預約」：":["External (non-tenant) guests: please pay by any method below first, then click “I have paid — complete booking”:", "外部（非入居）のお客様は、以下のいずれかの方法で先にお支払いのうえ、「支払い済み・予約を完了」を押してください："],
"下一步：付款":["Next: Payment", "次へ：お支払い"],
"限台灣手機或市話":["Taiwan mobile or landline only", "台湾の携帯・固定電話のみ"],
"＊ 外部客戶請先選好時段再付款，款項核對後正式成立；線上預約限台灣電話；每次最長 3 小時、最短 1 小時、可分段預約。進駐／設址客戶選好時段後，請先用 Google 登入（請用留在我們這裡的 Email），即可使用每月贈送時數並直接完成預約；也可以改用官方 LINE 預約。":["* External guests, please choose a slot before paying; the booking is confirmed once payment is verified. Online booking requires a Taiwan phone number. Up to 3 hours and at least 1 hour each time, bookable in segments. Resident / registered-address clients: after choosing a time, sign in with Google (use the email address we have on file) to use your monthly complimentary hours and confirm right away; you can also book via the official LINE.", "※外部のお客様は、時間帯を選んでからお支払いください。入金確認後に成立します。オンライン予約は台湾の電話番号のみ。1回あたり最長3時間・最短1時間、分割予約も可能。入居・住所登記のお客様は、時間帯を選んだあと Google でログイン（当センターにご登録のメールアドレスをご利用ください）すると、毎月の無料時間を使ってそのまま予約を確定できます。公式LINEからのご予約も可能です。"],
"當您於本網站「會議室線上預約」選擇以 Google 帳號登入時，本單位僅會自 Google 取得該帳號之電子郵件地址與名稱，用以核對您是否為本單位既有客戶，俾提供客戶專屬之預約條件；本單位不會取得您的 Google 密碼，亦無法讀取您的信件、通訊錄或其他 Google 資料。登入憑證僅於當次預約過程中使用，本單位不予保存；若該電子郵件地址不在本單位客戶資料中而您仍完成預約，該電子郵件地址將記錄於該筆預約，供後續聯繫之用。您亦可選擇不使用 Google 登入，改以一般方式或官方 LINE 預約。":["When you choose to sign in with your Google account in the online meeting-room booking on this website, we receive from Google only the email address and name of that account. We use them to check whether you are an existing client so that client booking terms can be applied. We do not obtain your Google password and cannot read your mail, contacts or any other Google data. The sign-in credential is used only during that booking session and is not stored by us. If the email address is not in our client records and you still complete a booking, that email address is recorded with the booking for follow-up contact. You may also choose not to sign in with Google and book in the usual way or via our official LINE instead.", "本ウェブサイトの「会議室オンライン予約」で Google アカウントによるログインを選択された場合、当方が Google から受け取るのは当該アカウントのメールアドレスとお名前のみであり、ご契約中のお客様かどうかを確認し、お客様向けの予約条件を適用するために利用します。Google のパスワードを取得することはなく、メール、連絡先その他の Google データを読み取ることもできません。ログイン時の認証情報は当該予約の手続き中にのみ使用し、当方では保存しません。当該メールアドレスが当方のお客様情報に登録されていない場合でも予約を完了されたときは、今後のご連絡のため、そのメールアドレスを当該予約に記録します。Google ログインを利用せず、通常の方法または公式LINEからご予約いただくことも可能です。"],
"非承租客戶線上預約須先付款，再按「我已付款，完成預約」，並加入官方 LINE @mstars；線上預約僅接受台灣電話，未付款的預約不成立；款項確認後恕不取消。":["Non-tenants booking online must pay first, then click “I have paid — complete booking” and add our official LINE @mstars. Online booking accepts Taiwan phone numbers only; unpaid bookings are not valid. Once payment is confirmed, bookings cannot be cancelled.", "入居者以外のオンライン予約は、先にお支払いのうえ「支払い済み・予約を完了」を押し、公式LINE @mstars を追加してください。オンライン予約は台湾の電話番号のみ受け付け、未払いの予約は成立しません。入金確認後のキャンセルはできません。"],
"本頁資訊為辰星商務中心營運實務，更新日期 2026-11-13。價格皆為含稅價。實際檔期以系統顯示為準。｜相關頁面：":["This page reflects Morning Stars Business Center's current practice, last updated 2026-11-13. All prices include tax. Actual availability is as shown in the booking system. | Related pages: ", "本ページの情報は辰星商務中心の運営実務に基づき、2026-11-13 に更新しました。価格はすべて税込です。実際の空き状況はシステムの表示をご確認ください。｜関連ページ："],
});
Object.assign(T, { // 2026-11-19 老闆：世貿館 2027 年 1 月可能有辦公室釋出（翼品／準點續約未定，先開放候補找客戶）
"世貿館 2027 年 1 月可能有獨立辦公室釋出（視現有租約而定），歡迎預約參觀並登記候補。":["A private office at the WTC Branch may become available in January 2027 (depending on current leases) — book a visit and join the waiting list.", "世貿館では2027年1月に個室オフィスが空く可能性があります（現在の契約状況によります）。ぜひ見学のご予約とキャンセル待ちへのご登録をどうぞ。"],
"2027 年 1 月可能釋出":["May open up Jan 2027", "2027年1月に空きの可能性あり"]
});
Object.assign(T, { // 2026-11-19 名額同步（工具_名額同步.js）：世貿館借址額滿時官網自動換成下列句子——先收進字典，切換當下英／日版就不會出現中文
"借址登記｜世貿館年繳 NT$18,000 起（目前額滿・可候補）→":["Registered address | WTC Branch from NT$18,000/year (currently full · waiting list) →", "登記住所｜世貿館 年額NT$18,000〜（現在満室・キャンセル待ち受付）→"],
"目前名額：兩館借址登記目前皆額滿，開放候補。名額釋出時，候補名單優先通知。":["Availability: registration addresses at both branches are currently full, with a waiting list open. When a place becomes available, the waiting list is notified first.", "空き状況：登記住所は現在両館とも満室で、キャンセル待ちを受け付けています。空きが出た際は、キャンセル待ちの方へ優先的にご案内します。"],
"目前名額：借址登記兩館皆額滿可候補；獨立辦公室與共享座位兩館皆額滿，開放候補；會議室兩館皆可直接預約。":["Availability: registration addresses are full at both branches (waiting list open); private offices and dedicated desks are full at both branches (waiting list open); meeting rooms at both branches can be booked directly.", "空き状況：登記住所は両館とも満室（キャンセル待ち受付）。個室オフィス・専用デスクも両館とも満室で、キャンセル待ちを受け付けています。会議室は両館とも直接ご予約いただけます。"],
"借址登記目前額滿，可登記候補":["Address registration is currently full — join the waiting list", "住所登記は現在満室です（キャンセル待ち受付中）"],
"目前沒有。世貿館的借址登記目前已額滿（年費 18,000＋押金 1,500＝首期 19,500 含稅），可來電 0903-368-856 或加 LINE @mstars 登記候補，有名額會依登記順序通知。信義館的借址名額目前也已額滿。":["Not at the moment. Address registration at the WTC Branch is currently full (annual fee NT$18,000 + NT$1,500 deposit = NT$19,500 first payment, tax included). Call 0903-368-856 or add LINE @mstars to join the waiting list — we notify in order when a place opens. The Xinyi Branch is also full at the moment.", "現在は空きがありません。世貿館の住所登記は現在満室です（年額18,000＋保証金1,500＝初回19,500元・税込）。0903-368-856 へのお電話または LINE @mstars でキャンセル待ちにご登録いただければ、空きが出た際に登録順にご連絡します。信義館も現在満室です。"],
"平日 10:00–17:00 歡迎預約參觀，實際走一趟最清楚。借址登記目前額滿、暫不安排借址參觀，可先登記候補，有名額會依序通知。":["Visits are welcome by appointment on weekdays 10:00–17:00 — seeing the space is the best way to decide. Address registration is currently full and we are not arranging visits for it at the moment; join the waiting list and we will notify you in order when a place opens.", "平日10:00〜17:00にご予約いただければ見学できます。実際にご覧いただくのが一番です。住所登記は現在満室のため、住所登記の見学は現在ご案内しておりません。先にキャンセル待ちにご登録いただければ、空きが出た際に順番にご連絡します。"],
"目前也已額滿":["is also full at the moment", "現在満室です"],
"（首期 19,500 含稅），一樣可登記候補。":[" (NT$19,500 first payment, tax included); you can join the waiting list there as well.", "（初回19,500元・税込）。こちらもキャンセル待ちにご登録いただけます。"],
"目前也已額滿，可登記候補。":[" is also full at the moment — waiting list open.", "も現在満室です。キャンセル待ちを受け付けています。"],
"信義館的借址登記名額目前已額滿（年繳 21,600＋押金 1,800＝首期 23,400 含稅，平均每月約 1,800），可登記候補，有空缺會依序通知。世貿館的借址登記目前也已額滿（年費 18,000＋押金 1,500＝首期 19,500 含稅），一樣可登記候補。歡迎來電 0903-368-856 或加 LINE @mstars 洽詢。":["Address registration at the Xinyi Branch is currently full (NT$21,600 per year + NT$1,800 deposit = NT$23,400 first payment, tax included, about NT$1,800 per month). You can join the waiting list and we will notify you in order. The WTC Branch is also full at the moment (NT$18,000 per year + NT$1,500 deposit = NT$19,500 first payment, tax included), with a waiting list open as well. Call 0903-368-856 or add LINE @mstars for details.", "信義館の住所登記は現在満室です（年額21,600＋保証金1,800＝初回23,400元・税込、月平均約1,800）。キャンセル待ちにご登録いただければ、空きが出た際に順番にご連絡します。世貿館も現在満室です（年額18,000＋保証金1,500＝初回19,500元・税込）。こちらもキャンセル待ちを受け付けています。お問い合わせは 0903-368-856 または LINE @mstars まで。"],
"兩館借址登記目前皆額滿，可登記候補":["Address registration is currently full at both branches — waiting list open", "住所登記は現在両館とも満室です（キャンセル待ち受付）"],
"兩館登記地址目前皆額滿，開放候補登記":["Registration addresses at both branches are currently full; the waiting list is open", "登記住所は現在両館とも満室で、キャンセル待ちを受け付けています"],
"兩館目前皆額滿・可登記候補":["Both branches currently full · waiting list open", "現在両館とも満室・キャンセル待ち受付"]
});
Object.assign(T, { // 2026-11-20 健檢 I 段：新 Google 評論 3 則收進評價卡（Mark、許項涵、wing NG；原文照留）＋11 月館別日期
"負責人非常專業+熱情👍👍👍":["The owner is very professional and enthusiastic 👍👍👍", "責任者はとてもプロフェッショナルで熱意があります👍👍👍"],
"環境非常好，老闆非常親切！":["Great environment, and the owner is very friendly!", "環境がとても良く、オーナーもとても親切です！"],
"非常乾淨 老闆特別熱情 有洗手間與水":["Very clean, the owner is especially warm, and there is a restroom and drinking water.", "とても清潔で、オーナーが特に親切。トイレと飲み水もあります。"],
"世貿館・2026 年 11 月":["WTC · Nov 2026", "世貿館・2026年11月"],
"信義館・2026 年 11 月":["Xinyi · Nov 2026", "信義館・2026年11月"]
});
Object.assign(T, { // 2026-11-23 候補登記頁 waitlist.html＋入口連結
"候補登記：獨立辦公室與共享座位":["Waiting list: private offices and coworking desks", "キャンセル待ち登録：個室オフィス・コワーキング席"],
"名額一釋出，就依登記順序通知您。登記免費，不必先付任何費用。":["As soon as a space opens up, we notify you in the order you registered. Joining is free — no payment needed.", "空きが出しだい、ご登録順にお知らせします。登録は無料で、事前のお支払いは不要です。"],
"／ 候補登記":["/ Waiting list", "／ キャンセル待ち登録"],
"獨立辦公室：兩館目前滿租。世貿館 2027 年 1 月可能有辦公室釋出，視現有租約而定，尚未確定。":["Private offices: both branches are currently fully let. An office at the WTC Branch may become available in January 2027, depending on an existing lease — not yet confirmed.", "個室オフィス：現在両館とも満室です。世貿館では2027年1月に空きが出る可能性がありますが、現契約次第のため未確定です。"],
"共享座位：兩館目前額滿。":["Coworking desks: currently full at both branches.", "コワーキング席：現在両館とも満席です。"],
"借址登記：信義館目前額滿，可登記候補；世貿館名額以 LINE 即時回覆為準。":["Address registration: the Xinyi Branch is currently full (waiting list open); for the WTC Branch, please check availability with us on LINE.", "住所登記：信義館は現在満室（キャンセル待ち受付）。世貿館の空き状況はLINEでの最新回答をご確認ください。"],
"會議室：兩館都可以直接線上預約，不用候補。":["Meeting rooms: both branches can be booked online right away — no waiting list.", "会議室：両館ともオンラインですぐ予約でき、キャンセル待ちは不要です。"],
"用 LINE 登記候補":["Join the waiting list on LINE", "LINEでキャンセル待ち登録"],
"會議室現在就能預約 →":["Meeting rooms can be booked now →", "会議室は今すぐ予約できます →"],
"登記方式":["How to join", "登録方法"],
"加 LINE 傳一句話":["Send us one line on LINE", "LINEで一言送るだけ"],
"按上方「用 LINE 登記候補」，告訴我們想要的方案、館別與人數。":["Tap “Join the waiting list on LINE” above and tell us the plan, branch and number of people you need.", "上の「LINEでキャンセル待ち登録」を押して、ご希望のプラン・拠点・人数をお知らせください。"],
"登記候補順序":["Get your place in line", "キャンセル待ちの順番を登録"],
"專員會回覆確認，並把您排進候補名單。":["Our staff will confirm and add you to the waiting list.", "担当者が確認のうえ、キャンセル待ちリストに登録します。"],
"有空位依序通知":["Notified in order when space opens", "空きが出たら順番にご連絡"],
"名額釋出時用 LINE 通知您，再約時間參觀、確認方案。":["When a space opens, we message you on LINE, then arrange a viewing and confirm the plan.", "空きが出たらLINEでお知らせし、見学日程とプランを確認します。"],
"LINE 搜尋 ID：@mstars。電腦版若沒有自動帶入文字，直接傳「我想登記候補」也可以。":["LINE ID: @mstars. If the message isn’t pre-filled on desktop, just send “I’d like to join the waiting list”.", "LINE ID：@mstars。パソコン版で文章が自動入力されない場合は「キャンセル待ちを登録したい」とお送りください。"],
"登記候補要付費嗎？":["Does it cost anything to join the waiting list?", "キャンセル待ち登録に費用はかかりますか？"],
"不用。登記候補完全免費，有空位時再決定要不要承租。":["No. Joining the waiting list is completely free — you decide whether to rent when a space opens up.", "いいえ。登録は完全無料で、空きが出てからご契約を決めていただけます。"],
"有空位時會怎麼通知我？":["How will you let me know when a space opens?", "空きが出たらどのように連絡がありますか？"],
"我們會依登記順序用 LINE 通知；想要電話聯絡也可以留電話，由專員回電。":["We notify you on LINE in the order you registered; if you prefer a call, leave your number and our staff will call you back.", "ご登録順にLINEでお知らせします。お電話をご希望の場合は番号をお知らせいただければ、担当者から折り返します。"],
"不想等，現在有什麼可以先用？":["Don’t want to wait — what can I use right now?", "待たずに今すぐ使えるものはありますか？"],
"會議室兩館都可以直接線上預約，按小時計費；借址登記可以先用 LINE 詢問兩館目前的名額。":["Meeting rooms at both branches can be booked online and are charged by the hour; for address registration, ask us on LINE about current availability at each branch.", "会議室は両館ともオンラインで予約でき、時間単位の料金です。住所登記は、両館の現在の空き状況をLINEでお問い合わせください。"],
"資訊更新：2026 年 11 月 23 日":["Last updated: 23 November 2026", "最終更新：2026年11月23日"],
"想先了解方案差異？":["Want to compare the plans first?", "まずはプランの違いを知りたい方へ"],
"借址登記、獨立辦公室、共享座位與會議室怎麼選，可以先看比較表。":["See the comparison table to choose between address registration, private offices, coworking desks and meeting rooms.", "住所登記・個室・コワーキング席・会議室の選び方は、比較表をご覧ください。"],
"候補登記說明 →":["How the waiting list works →", "キャンセル待ち登録のご案内 →"]
});
Object.assign(T, { // 2026-11-25 老闆：會議室內禁止用餐及吃東西（meeting-room 預約須知第 7 條、meeting-room-price 使用須知）
"禁止用餐":["No eating", "食事禁止"],
"：會議室內禁止用餐及吃東西，可以喝飲料，謝謝您的配合。":[": Eating (meals or snacks) is not allowed in the meeting room. Drinks are fine. Thank you for your cooperation.", "：会議室内での食事（お弁当・軽食を含む）はご遠慮ください。お飲み物は大丈夫です。ご協力ありがとうございます。"],
"會議室內禁止用餐及吃東西，可以喝飲料，謝謝您的配合。":["Eating (meals or snacks) is not allowed in the meeting room. Drinks are fine. Thank you for your cooperation.", "会議室内での食事（お弁当・軽食を含む）はご遠慮ください。お飲み物は大丈夫です。ご協力ありがとうございます。"],
"本頁資訊為辰星商務中心營運實務，更新日期 2026-12-25。價格皆為含稅價。實際檔期以系統顯示為準。｜相關頁面：":["This page reflects Morning Stars Business Center's current practice, last updated 2026-12-25. All prices include tax. Actual availability is as shown in the booking system. | Related pages: ", "本ページの情報は辰星商務中心の運営実務に基づき、2026-12-25 に更新しました。価格はすべて税込です。実際の空き状況はシステムの表示をご確認ください。｜関連ページ："],
});
Object.assign(T, { // 2026-11-28 老闆：信義館 2 間辦公室 2027 年 1 月可能釋出（世貿館 1 間照舊），private-office／waitlist／xinyi
"信義館最快 2027 年 2 月可能有 1 間獨立辦公室釋出（視現有租約而定），歡迎預約參觀並登記候補。":["One private office at the Xinyi Branch may become available in February 2027 at the earliest (depending on current leases) — book a visit and join the waiting list.", "信義館では早ければ2027年2月に個室オフィスが1室空く可能性があります（現在の契約状況によります）。ぜひ見学のご予約とキャンセル待ちへのご登録をどうぞ。"],
"獨立辦公室：兩館目前滿租。信義館最快 2027 年 2 月可能有 1 間辦公室釋出，視現有租約而定，尚未確定。":["Private offices: both branches are currently fully let. One office at the Xinyi Branch may become available in February 2027 at the earliest, depending on existing leases — not yet confirmed.", "個室オフィス：現在両館とも満室です。信義館では早ければ2027年2月に1室空きが出る可能性がありますが、現契約次第のため未確定です。"],
"平日 10:00–17:00 歡迎預約參觀。獨立辦公室目前滿租，最快 2027 年 2 月可能有 1 間釋出（視現有租約而定），先登記候補比較不會錯過。":["Visits are welcome by appointment on weekdays 10:00–17:00. Private offices are currently fully let; one may become available in February 2027 at the earliest (depending on current leases), so joining the waitlist early helps you not miss out.", "平日10:00〜17:00に見学予約を受け付けています。個室オフィスは現在満室ですが、早ければ2027年2月に1室空く可能性があります（現在の契約状況によります）。早めにキャンセル待ちに登録しておくと安心です。"],
"最快 2027 年 2 月可能釋出 1 間":["1 may open up Feb 2027 at the earliest", "早ければ2027年2月に1室空きの可能性あり"]
});
Object.assign(T, { // 2026-12-06 台北借址登記價格比較固定頁（taipei-registered-address-prices.html）、作者介紹（author.html）、文章署名、借址頁延伸閱讀連結
"台北借址登記價格比較：12 家公開價格（每月更新）":["Taipei registered address prices compared: 12 providers (updated monthly)", "台北の住所登記（バーチャルオフィス）料金比較：12社の公開価格（毎月更新）"]
,"台北借址登記價格比較：12 家公開價格":["Taipei registered address prices compared: 12 providers", "台北の住所登記料金比較：12社の公開価格"]
,"每一筆都附來源與查價日期，每月重查一次。":["Every entry lists its source and the date we checked it. We re-check every month.", "すべての項目に出典と確認日を記載し、毎月確認し直しています。"]
,"／ 價格比較":[" / Price comparison", " / 料金比較"]
,"查價日期：":["Prices checked: ", "料金確認日："]
,"（每月第一週重查一次）":[" (re-checked in the first week of every month)", "（毎月第1週に再確認）"]
,"「MACUS 比較文」是同業整理的二手資料，每月與其他來源一起重讀一次；實際價格請以業者回覆為準。":["The \"MACUS comparison article\" is second-hand data compiled by another provider; we re-read it every month along with the other sources. Please rely on each provider's own quote.", "「MACUSの比較記事」は同業者がまとめた二次資料で、毎月ほかの出典と一緒に確認し直しています。実際の価格は各社の回答をご確認ください。"]
,"每月第一週重查一次，查完都會更新查價日期（價格沒變也一樣）；價格有變動時一併更新表格。":["We re-check in the first week of every month and always update the check date, even when nothing has changed; when prices change, we update the table too.", "毎月第1週に確認し直し、価格に変更がなくても確認日を更新します。価格に変更があれば表も更新します。"]
,"。本頁首次發布於 2026 年 9 月 11 日，最近一次查價：":[". First published September 11, 2026. Last price check: ", "。初回公開2026年9月11日、最新の料金確認："]
,"。各家方案、價格與可登記營業項目可能調整，實際以各業者最新公告、合約及主管機關審查結果為準。":[". Plans, prices and eligible business activities may change; the latest provider notices, contracts and the authorities' review prevail.", "。各社のプラン・価格・登記可能な営業項目は変更される場合があり、最新の公告・契約・主管機関の審査結果が優先されます。"]
,"台北借址登記的公開價格，大多落在每月 1,200 元至 3,000 元；含會議室、共享空間的加值方案約每月 4,000 元至 5,500 元；國際品牌多半不公開價格，需要個別詢價。":["Published prices for registered addresses in Taipei mostly range from NT$1,200 to NT$3,000 per month. Plans that add meeting rooms or coworking space run about NT$4,000–5,500 per month. Most international brands do not publish prices and quote individually.", "台北の住所登記の公開価格は、多くが月額1,200〜3,000元です。会議室やコワーキングスペース付きのプランは月額約4,000〜5,500元。海外ブランドの多くは価格を公開しておらず、個別見積もりとなります。"]
,"月費之外，首期總額、是否含稅、押金與信件服務，才是真正拉開差距的地方。":["Beyond the monthly fee, the real differences are the first payment, whether tax is included, the deposit, and mail handling.", "月額料金以外に、初回支払総額・税込かどうか・保証金・郵便物サービスが本当の差になります。"]
,"公開價格一覽（依每月起價排序）":["Published prices (sorted by lowest monthly price)", "公開価格一覧（月額の最低価格順）"]
,"以下只列能辦公司登記的方案。除了直人與辰星標示含稅，其他業者的來源沒有註明是否含稅，簽約前請以業者最新報價為準。":["Only plans that allow company registration are listed. Apart from Naoto and Morning Stars, which state tax-inclusive prices, the sources do not say whether tax is included; please confirm the latest quote with each provider before signing.", "会社登記ができるプランのみ掲載しています。税込と明記している直人と辰星以外は、出典に税込かどうかの記載がありません。契約前に各社の最新見積もりをご確認ください。"]
,"直人商務中心":["Naoto Business Center", "直人ビジネスセンター"]
,"信義區松山路":["Songshan Road, Xinyi District", "信義区松山路"]
,"每月 1,200 元含稅（限時優惠，預付一年 14,400 元）":["NT$1,200/month incl. tax (limited-time offer; NT$14,400 prepaid for one year)", "月額1,200元税込（期間限定、1年分前払い14,400元）"]
,"辰星商務中心 世貿館":["Morning Stars WTC Branch", "辰星ビジネスセンター 世貿館"]
,"信義區基隆路一段，近捷運台北101／世貿站":["Section 1, Keelung Road, Xinyi District, near MRT Taipei 101/World Trade Center Station", "信義区基隆路一段、MRT台北101／世貿駅近く"]
,"年費 18,000 元含稅（平均每月 1,500 元）＋押金 1,500 元，首期 19,500 元；目前額滿，可登記候補":["NT$18,000/year incl. tax (about NT$1,500/month) + NT$1,500 deposit; first payment NT$19,500. Currently full; waitlist available", "年額18,000元税込（月平均1,500元）＋保証金1,500元、初回19,500元。現在満室、キャンセル待ち登録可"]
,"辰星借址登記方案":["Morning Stars registered address plans", "辰星の住所登記プラン"]
,"辰星商務中心 信義館":["Morning Stars Xinyi Branch", "辰星ビジネスセンター 信義館"]
,"信義區基隆路二段，近捷運六張犁站":["Section 2, Keelung Road, Xinyi District, near MRT Liuzhangli Station", "信義区基隆路二段、MRT六張犁駅近く"]
,"年費 21,600 元含稅（平均每月 1,800 元）＋押金 1,800 元，首期 23,400 元；目前額滿，可登記候補":["NT$21,600/year incl. tax (about NT$1,800/month) + NT$1,800 deposit; first payment NT$23,400. Currently full; waitlist available", "年額21,600元税込（月平均1,800元）＋保証金1,800元、初回23,400元。現在満室、キャンセル待ち登録可"]
,"敦謙國際商務中心":["DQ Space International Business Center", "敦謙国際ビジネスセンター"]
,"信義區光復南路":["Guangfu South Road, Xinyi District", "信義区光復南路"]
,"單純借址每月 2,380 元；含信件代收代寄每月 2,680 元（郵資自付）":["Address only: NT$2,380/month; with mail receiving and forwarding: NT$2,680/month (postage extra)", "住所のみ月額2,380元；郵便物の受取・転送付き月額2,680元（郵送料は自己負担）"]
,"敦謙官方 LINE 常見問題":["DQ Space official LINE FAQ", "敦謙 公式LINEのFAQ"]
,"松山區、大安區等多據點":["Multiple locations incl. Songshan and Da'an districts", "松山区・大安区など複数拠点"]
,"純設址每月 2,500 元；設址加全國公共空間每月 3,000 元":["Address only: NT$2,500/month; address plus nationwide common areas: NT$3,000/month", "住所のみ月額2,500元；住所＋全国の共用スペース利用で月額3,000元"]
,"CBC SPACE 官方比較文":["CBC SPACE's own comparison article", "CBC SPACE公式の比較記事"]
,"森活商務中心 Seeds Hub":["Seeds Hub Business Center", "森活ビジネスセンター Seeds Hub"]
,"大安區忠孝東路四段":["Section 4, Zhongxiao East Road, Da'an District", "大安区忠孝東路四段"]
,"每月 2,500 元，含借址登記與信件代收":["NT$2,500/month, incl. registered address and mail receiving", "月額2,500元、住所登記と郵便物受取を含む"]
,"MACUS 比較文":["MACUS comparison article", "MACUSの比較記事"]
,"亞太雲端文創商務中心":["Asia Pacific Cloud Creative Business Center", "亜太雲端文創ビジネスセンター"]
,"中山區錦州街":["Jinzhou Street, Zhongshan District", "中山区錦州街"]
,"每月 2,625 元，含借址、信件代收與訪客接待":["NT$2,625/month, incl. address, mail receiving and visitor reception", "月額2,625元、住所・郵便物受取・来客対応を含む"]
,"禾成商務中心":["HC Business Center", "禾成ビジネスセンター"]
,"中山區南京東路一段等多據點":["Multiple locations incl. Section 1, Nanjing East Road, Zhongshan District", "中山区南京東路一段など複数拠点"]
,"含工商登記的方案每月 3,000 元；每月 1,000 元與 2,000 元的方案不含工商登記":["The plan that includes company registration is NT$3,000/month; the NT$1,000 and NT$2,000 plans do not include company registration", "会社登記を含むプランは月額3,000元。月額1,000元・2,000元のプランは会社登記を含みません"]
,"MACUS 商務中心":["MACUS Business Center", "MACUSビジネスセンター"]
,"中山區南京東路二段、松江路":["Section 2, Nanjing East Road and Songjiang Road, Zhongshan District", "中山区南京東路二段・松江路"]
,"每月 4,000 至 5,500 元，含借址、信件代收、會議室與共享空間":["NT$4,000–5,500/month, incl. address, mail receiving, meeting rooms and coworking space", "月額4,000〜5,500元、住所・郵便物受取・会議室・コワーキングスペースを含む"]
,"MACUS 官網比較文":["Comparison article on the MACUS website", "MACUS公式サイトの比較記事"]
,"Regus 雷格斯":["Regus", "リージャス（Regus）"]
,"信義路四段等多據點":["Multiple locations incl. Section 4, Xinyi Road", "信義路四段など複数拠点"]
,"公司登記地址方案未公開價格，需致電洽詢":["Price for the company registration plan is not published; call for a quote", "会社登記住所プランは価格非公開、電話でお問い合わせ"]
,"Regus 官網":["Regus website", "Regus公式サイト"]
,"信義區基隆路一段":["Section 1, Keelung Road, Xinyi District", "信義区基隆路一段"]
,"虛擬辦公室官網未列價格，需洽詢":["Virtual office prices are not listed on the website; contact for a quote", "バーチャルオフィスの価格はサイトに未掲載、要問い合わせ"]
,"JustCo 官網":["JustCo website", "JustCo公式サイト"]
,"全方位商務中心":["All-Round Business Center", "全方位ビジネスセンター"]
,"中山區南京東路二段等多據點":["Multiple locations incl. Section 2, Nanjing East Road, Zhongshan District", "中山区南京東路二段など複数拠点"]
,"未公開價格，需洽詢":["Price not published; contact for a quote", "価格非公開、要問い合わせ"]
,"比月費更重要的四件事":["Four things that matter more than the monthly fee", "月額料金より大切な4つのこと"]
,"首期總額：直接問「簽約當天第一次總共要付多少」，包含押金、第一期費用與任何設定費。":["First payment: ask directly how much you pay in total on signing day, including the deposit, the first period and any setup fee.", "初回支払総額：「契約当日に最初に支払う総額はいくらか」を直接確認しましょう。保証金・初回分・設定費を含みます。"]
,"含不含稅：看到未稅價格，要再加 5% 營業稅才能和含稅價比較。":["Tax: add the 5% business tax to any pre-tax price before comparing it with tax-inclusive prices.", "税込かどうか：税抜価格は5%の営業税を加えてから税込価格と比較しましょう。"]
,"押金退還條件：押金多少、什麼情況退、多久退，請寫進合約。":["Deposit refund: put the amount, the refund conditions and the refund timing in the contract.", "保証金の返還条件：金額・返還条件・返還時期を契約書に明記しましょう。"]
,"信件服務：有沒有固定人員收件、到件怎麼通知、轉寄郵資怎麼算。":["Mail handling: is there staff on site to receive mail, how are you notified, and how is forwarding postage charged?", "郵便物サービス：常駐スタッフが受け取るか、到着の通知方法、転送郵送料の計算方法を確認しましょう。"]
,"另外，借址登記不是所有營業項目都能辦。簽約前請先把預計登記的營業項目交給業者確認；辰星的可登記行業可以先用":["Also, not every business activity can use a registered address. Before signing, give the provider your planned business activities to confirm; for Morning Stars you can first check with our", "また、すべての営業項目で住所登記ができるわけではありません。契約前に登記予定の営業項目を業者に確認してもらいましょう。辰星で登記できる業種は、まず"]
,"這份比較怎麼做":["How this comparison is made", "この比較の作り方"]
,"只收錄有公開說明借址登記或公司登記地址方案的台北業者。":["We include only Taipei providers that publicly describe a registered address or company registration address plan.", "住所登記または会社登記住所のプランを公開している台北の業者のみ掲載しています。"]
,"每筆價格都回到業者官網、官方 LINE 或公開文章核對，並標示來源。":["Every price is checked against the provider's website, official LINE account or a public article, and the source is listed.", "すべての価格は業者の公式サイト・公式LINE・公開記事で確認し、出典を記載しています。"]
,"辰星商務中心也是比較對象之一，本頁由辰星整理，請把這點列入參考。":["Morning Stars is one of the providers compared, and this page is compiled by Morning Stars—please keep that in mind.", "辰星ビジネスセンターも比較対象の一社であり、本ページは辰星が作成しています。この点をご考慮ください。"]
,"業者發現資料有誤，歡迎透過 LINE @mstars 告知，查證後更正。":["Providers who find an error are welcome to tell us via LINE @mstars; we will verify and correct it.", "掲載内容に誤りがあれば、LINE @mstars までお知らせください。確認のうえ訂正します。"]
,"整理：":["Compiled by: ", "作成："]
,"辰星商務中心營運長 沈傳堯":["Shen Chuan-Yao, COO of Morning Stars", "辰星ビジネスセンター COO 沈傳堯"]
,"想了解辰星的借址登記方案？":["Interested in Morning Stars' registered address plans?", "辰星の住所登記プランについて知りたい方へ"]
,"兩館目前額滿，可以先登記候補；費用與服務內容請看方案頁。":["Both branches are currently full and you can join the waitlist; see the plan page for fees and services.", "両館とも現在満室で、キャンセル待ち登録ができます。料金とサービス内容はプランページをご覧ください。"]
,"作者介紹：沈傳堯":["About the author: Shen Chuan-Yao", "著者紹介：沈傳堯"]
,"辰星商務中心營運長":["COO, Morning Stars Business Center", "辰星ビジネスセンター COO"]
,"／ 作者介紹":[" / About the author", " / 著者紹介"]
,"沈傳堯是辰星商務中心營運長，經營辰星商務中心 5 年。":["Shen Chuan-Yao is the COO of Morning Stars Business Center and has run Morning Stars for 5 years.", "沈傳堯は辰星ビジネスセンターのCOOで、辰星を5年間運営しています。"]
,"辰星信義館於 2021 年開業，目前在台北市信義區經營信義館與世貿館兩個據點。":["The Morning Stars Xinyi Branch opened in 2021; today Morning Stars runs two locations in Xinyi District, Taipei: the Xinyi Branch and the WTC Branch.", "辰星信義館は2021年に開業し、現在は台北市信義区で信義館と世貿館の2拠点を運営しています。"]
,"在金融業與不動產業累積近 20 年經驗。":["Nearly 20 years of experience in the finance and real estate industries.", "金融業界と不動産業界で約20年の経験があります。"]
,"持有租賃住宅管理人員證照。":["Holds a Taiwan rental housing manager license.", "賃貸住宅管理人員の資格を保有しています。"]
,"負責的工作":["Responsibilities", "担当業務"]
,"辰星兩館的日常營運與客戶服務。":["Day-to-day operations and customer service at both Morning Stars branches.", "辰星両館の日常運営と顧客サービス。"]
,"官網最新貼文與說明頁的撰寫與審訂。":["Writing and reviewing the website's articles and guide pages.", "公式サイトの記事と案内ページの執筆・監修。"]
,"文章怎麼寫、怎麼查證":["How articles are written and checked", "記事の書き方と確認方法"]
,"內容來自公開法規、主管機關的說明，以及辰星實際營運遇到的狀況。":["Content is based on published regulations, guidance from the authorities, and situations Morning Stars actually encounters in operation.", "内容は公開されている法令、主管機関の説明、辰星の実際の運営で遭遇した事例に基づいています。"]
,"價格、名額與服務內容，以本站方案頁與即時資料為準；文章裡的數字會標示查證日期。":["Prices, availability and services follow the plan pages and live data on this site; figures in articles show the date they were checked.", "価格・空き状況・サービス内容は本サイトのプランページとリアルタイム情報が優先されます。記事中の数字には確認日を記載します。"]
,"稅務與法律的個案問題，請洽會計師、記帳士或律師。":["For individual tax or legal questions, please consult an accountant, bookkeeper or lawyer.", "個別の税務・法律の問題は、会計士・記帳士・弁護士にご相談ください。"]
,"發現內容有誤，歡迎透過 LINE @mstars 告知；更正後會在文章標示更新日期。":["If you find an error, please tell us via LINE @mstars; corrected articles show the update date.", "誤りを見つけた場合は LINE @mstars までお知らせください。訂正した記事には更新日を記載します。"]
,"借址登記行業檢核":["Registered address business-type check", "住所登記の業種チェック"]
,"信件與包裹代收說明":["Mail and parcel handling", "郵便物・荷物受取のご案内"]
,"所有最新貼文":["All articles", "すべての記事"]
,"有借址登記或辦公空間的問題？":["Questions about registered addresses or office space?", "住所登記やオフィスについてのご質問は？"]
,"加 LINE @mstars 或來電，由專人回覆。":["Add LINE @mstars or call us, and our staff will reply.", "LINE @mstars を追加するか、お電話ください。スタッフが対応します。"]
,"加 LINE 詢問":["Ask on LINE", "LINEで問い合わせ"]
,"文／辰星商務中心營運長 沈傳堯":["By Shen Chuan-Yao, COO of Morning Stars", "文：辰星ビジネスセンター COO 沈傳堯"]
});
Object.assign(T, { // 2026-12-06 會議室預約：已比對到既有客戶（免先付款）時，按鈕改顯示這一句（原本一律「下一步：付款」）
"下一步：完成預約":["Next: Complete booking", "次へ：予約を完了"]
});
Object.assign(T, { // 2026-12-23 方案指南：獨立辦公室兩館價格分開列
"信義館月租 NT$11,000 起":["Xinyi Branch: from NT$11,000 / month", "信義館 月額 NT$11,000〜"],
"世貿館月租 NT$18,000 起":["WTC Branch: from NT$18,000 / month", "世貿館 月額 NT$18,000〜"],
"信義館 NT$11,000 起":["Xinyi: NT$11,000 up", "信義館 NT$11,000〜"],
"世貿館 NT$18,000 起":["WTC: NT$18,000 up", "世貿館 NT$18,000〜"],
"月租，視空間大小而定":["Monthly rent, depending on size", "月額・広さにより異なります"],
"信義館 月 11,000 起":["Xinyi: from $11,000/mo", "信義館 月額11,000〜"],
"世貿館 月 18,000 起":["WTC: from $18,000/mo", "世貿館 月額18,000〜"],
"本頁資訊更新日期：2026 年 12 月 23 日":["Last updated: December 23, 2026", "最終更新日：2026年12月23日"],
"本頁資訊更新日期：2026 年 12 月 25 日":["Last updated: December 25, 2026","最終更新日：2026年12月25日"],
"獨立辦公室｜月租信義館 NT$11,000 起、世貿館 NT$18,000 起（開放候補）→":["Private office | Xinyi from NT$11,000/month, WTC from NT$18,000/month (waiting list open) →", "個室オフィス｜月額 信義館NT$11,000〜・世貿館NT$18,000〜（キャンセル待ち受付中）→"],
"有。辰星的小坪數獨立辦公室最小即適合一人使用，許多租用夥伴就是把它當成自己的獨立工作室——可上鎖、可自由佈置，能專心工作也能接待客戶，月租信義館 NT$11,000 元起、世貿館 NT$18,000 元起。":["Yes. Our smallest private offices are sized for one person, and many members use them as their own independent studio — lockable, freely furnished, great for focused work and client meetings, from NT$11,000 per month at the Xinyi Branch and NT$18,000 per month at the WTC Branch.", "はい。最小の個室オフィスは一人利用にぴったりで、多くの方が自分専用のスタジオとして利用しています。施錠可能・自由にレイアウトでき、集中作業にも来客対応にも最適。月額は信義館 NT$11,000 から、世貿館 NT$18,000 から。"],
"信義館月租 NT$11,000 元起、世貿館月租 NT$18,000 元起，實際金額視空間大小而定，已包含水電管理、辦公桌椅與基本服務。":["From NT$11,000/month at the Xinyi Branch and NT$18,000/month at the WTC Branch; the actual amount depends on size and includes utilities and management, desks and chairs, and basic services.", "月額は信義館NT$11,000〜、世貿館NT$18,000〜。実際の金額は広さにより異なり、水道光熱・管理、デスク・椅子、基本サービスを含みます。"],
"一至八人團隊若需要每天固定使用、可上鎖並能接待客戶的空間，獨立辦公室比共享座位合適。辰星月租信義館 NT$11,000 起、世貿館 NT$18,000 起，包含公共空間、辦公設備與基本服務，實際依館別、坪數及空房狀況報價。":["For teams of one to eight who need daily use of a lockable space where clients can be received, a private office suits better than a shared desk. Morning Stars starts from NT$11,000 per month at the Xinyi Branch and NT$18,000 per month at the WTC Branch, including common areas, office equipment and basic services; the actual quote depends on branch, size and availability.", "1〜8名のチームが毎日利用でき、施錠可能で来客対応もできるスペースが必要なら、シェアデスクより個室オフィスが適しています。辰星は信義館が月額 NT$11,000〜、世貿館が月額 NT$18,000〜、共用スペース・オフィス設備・基本サービスを含み、実際の見積は拠点・広さ・空室状況によります。"],
"事業成長後可升級：共享座位月租 4,500 元起（押金兩個月），1–8 人獨立辦公室月租信義館 11,000 元起、世貿館 18,000 元起":["Upgrade as you grow: shared desks from NT$4,500/month (two months' deposit), private offices for 1–8 people from NT$11,000/month (Xinyi Branch) or NT$18,000/month (WTC Branch)", "事業の成長に合わせてアップグレード可能：シェアデスク月額4,500元〜（保証金2か月分）、1〜8名用個室オフィス月額 信義館11,000元〜・世貿館18,000元〜"],
"事業成長後可彈性升級，從共享座位（月租 4,500 元起、押金兩個月）到 1–8 人獨立辦公室（月租信義館 11,000 元起、世貿館 18,000 元起）。":["Upgrade flexibly as your business grows — from a co-working seat (from NT$4,500/mo plus a two-month deposit) to a 1–8 person private office (from NT$11,000/mo at Xinyi, NT$18,000/mo at WTC).", "事業の成長に合わせて柔軟にアップグレード。コワーキング席（月額4,500〜・保証金2ヶ月分）から1〜8名の個室オフィス（月額 信義館11,000〜・世貿館18,000〜）まで。"],
"資訊更新：2026 年 12 月 23 日":["Updated: December 23, 2026", "更新日：2026年12月23日"]
});
Object.assign(T, { // 2026-12-22 老闆：減少「額滿」、改「開放候補・歡迎洽詢」（各頁常見問題保留一次明說額滿）
"獨立辦公室｜月租 NT$11,000 起（開放候補）→":["Private office | from NT$11,000/month (waiting list open) →", "個室オフィス｜月額NT$11,000〜（キャンセル待ち受付中）→"],
"借址登記｜世貿館年繳 NT$18,000 起（開放候補）→":["Registered address | WTC Branch from NT$18,000/year (waiting list open) →", "登記住所｜世貿館 年額NT$18,000〜（キャンセル待ち受付中）→"],
"開放候補・歡迎洽詢":["Waiting list open · ask us", "キャンセル待ち受付中・お気軽にご相談ください"],
"兩館開放候補・歡迎洽詢":["Waiting list open at both branches · ask us", "両館キャンセル待ち受付中・お気軽にご相談ください"],
"目前名額：兩館借址登記開放候補，歡迎洽詢釋出時間。名額釋出時，候補名單優先通知。":["Availability: the waiting list for registration addresses is open at both branches — ask us about expected openings. When a place becomes available, the waiting list is notified first.", "空き状況：登記住所は両館ともキャンセル待ちを受付中です。空き時期はお気軽にお問い合わせください。空きが出た際は、キャンセル待ちの方へ優先的にご案内します。"],
"共享座位與獨立辦公室兩館開放候補登記，歡迎洽詢。":["The waiting list for dedicated desks and private offices is open at both branches — ask us for details.", "専用デスク・個室オフィスは両館ともキャンセル待ちを受付中です。お気軽にご相談ください。"],
"兩館目前額滿，依候補順序通知":["Both branches are currently full; we notify the waiting list in order", "両館とも現在満室です。キャンセル待ちの順番にご連絡します"],
"目前名額：兩館獨立辦公室與共享座位開放候補登記；名額釋出時，候補名單優先通知。":["Availability: the waiting list for private offices and dedicated desks is open at both branches. When a space becomes available, the waiting list is notified first.", "空き状況：個室オフィス・専用デスクは両館ともキャンセル待ちを受付中です。空きが出た際は、キャンセル待ちの方へ優先的にご案内します。"],
"兩館開放候補登記，歡迎洽詢。":["The waiting list is open at both branches — ask us for details.", "両館ともキャンセル待ちを受付中です。お気軽にご相談ください。"],
"兩館獨立辦公室開放候補登記，歡迎來電 0903-368-856 或加 LINE @mstars 詢問釋出時間。":["The waiting list for private offices is open at both branches. Call 0903-368-856 or add LINE @mstars to ask about expected openings.", "両館の個室オフィスはキャンセル待ちを受付中です。空き時期は 0903-368-856 または LINE @mstars までお問い合わせください。"],
"目前名額：會議室兩館皆可直接預約；借址登記、獨立辦公室與共享座位開放候補登記，歡迎洽詢。":["Availability: meeting rooms at both branches can be booked directly. The waiting list is open for registration addresses, private offices and dedicated desks — ask us for details.", "空き状況：会議室は両館とも直接ご予約いただけます。登記住所・個室オフィス・専用デスクはキャンセル待ちを受付中です。お気軽にご相談ください。"],
"目前名額：會議室兩館皆可直接預約；世貿館借址登記尚有名額，可直接申請；信義館借址、獨立辦公室與共享座位開放候補登記，歡迎洽詢。":["Availability: meeting rooms at both branches can be booked directly. Registration addresses are available at the WTC Branch and you can apply now. The waiting list is open for Xinyi Branch registration addresses, private offices and dedicated desks.", "空き状況：会議室は両館とも直接ご予約いただけます。世貿館の登記住所は空きがあり、直接お申し込みいただけます。信義館の登記住所、個室オフィス、専用デスクはキャンセル待ちを受付中です。"],
"借址登記開放候補，歡迎洽詢":["The waiting list for address registration is open — ask us", "住所登記はキャンセル待ちを受付中です。お気軽にご相談ください"],
"；獨立辦公室開放候補登記，歡迎洽詢。":["; the waiting list for private offices is open — ask us for details.", "。個室オフィスはキャンセル待ちを受付中です。お気軽にご相談ください。"],
"平日 10:00–17:00 歡迎預約參觀，實際走一趟最清楚。借址登記開放候補、暫不安排借址參觀，可先登記候補，有名額會依序通知。":["Visits are welcome by appointment on weekdays 10:00–17:00 — seeing the space is the best way to decide. Address registration is open for waiting-list sign-up and we are not arranging visits for it at the moment; join the waiting list and we will notify you in order when a place opens.", "平日10:00〜17:00にご予約いただければ見学できます。実際にご覧いただくのが一番です。住所登記はキャンセル待ちを受付中で、住所登記の見学は現在ご案内しておりません。先にご登録いただければ、空きが出た際に順番にご連絡します。"],
"目前獨立辦公室與借址登記開放候補":["The waiting list is currently open for private offices and address registration", "現在、個室オフィスと住所登記はキャンセル待ちを受付中です"],
"目前開放候補":["is currently open for waiting-list sign-up", "現在キャンセル待ちを受付中です"],
"同樣開放候補":["is also open for waiting-list sign-up", "同じくキャンセル待ちを受付中です"],
"：信義館借址開放候補；":[": the waiting list for Xinyi address registration is open; ", "：信義館の住所登記はキャンセル待ちを受付中です。"],
"同樣開放候補，歡迎洽詢。":[" also has a waiting list open — ask us for details.", "も同じくキャンセル待ちを受付中です。お気軽にご相談ください。"],
"：目前需先候補，歡迎洽詢釋出時間。":[": you would need to join the waiting list first — ask us about expected openings.", "：現在はキャンセル待ちのご登録が必要です。空き時期はお気軽にお問い合わせください。"],
"（繳 11 送 1，含設址；信義館設址需候補）":[" (pay 11 months, get 1 free; includes registered address — waiting list applies to the Xinyi address)", "（11か月分で12か月利用、登記住所込み。信義館の登記住所はキャンセル待ち）"],
"；年繳 49,500 含設址（信義館設址需候補），":["; the annual plan at NT$49,500 includes the registered address (waiting list applies to the Xinyi address), ", "。年払い49,500元は登記住所込み（信義館の登記住所はキャンセル待ち）で、"],
"目前開放候補登記":["The waiting list is currently open", "現在キャンセル待ちを受付中です"],
"平日 10:00–17:00 歡迎預約參觀。獨立辦公室開放候補登記，最快 2027 年 2 月可能有 1 間釋出（視現有租約而定），先登記候補比較不會錯過。":["Visits are welcome by appointment on weekdays 10:00–17:00. The waiting list for private offices is open; one may become available in February 2027 at the earliest (depending on current leases), so joining early helps you not miss out.", "平日10:00〜17:00に見学予約を受け付けています。個室オフィスはキャンセル待ちを受付中で、早ければ2027年2月に1室空く可能性があります（現在の契約状況によります）。早めのご登録がおすすめです。"],
"兩館借址登記開放候補，歡迎洽詢":["The waiting list for address registration is open at both branches — ask us", "住所登記は両館ともキャンセル待ちを受付中です。お気軽にご相談ください"],
"（兩館開放候補登記，歡迎洽詢）":[" (waiting list open at both branches, enquiries welcome)", "（両館ともキャンセル待ち受付中・お気軽にご相談ください）"],
"獨立辦公室：兩館開放候補。信義館最快 2027 年 2 月可能有 1 間辦公室釋出，視現有租約而定，尚未確定。":["Private offices: waiting list open at both branches. One office at the Xinyi Branch may become available in February 2027 at the earliest, depending on existing leases — not yet confirmed.", "個室オフィス：両館ともキャンセル待ちを受付中です。信義館では早ければ2027年2月に1室空きが出る可能性がありますが、現契約次第のため未確定です。"],
"共享座位：兩館開放候補。":["Dedicated desks: waiting list open at both branches.", "コワーキング席：両館ともキャンセル待ちを受付中です。"],
"年費 18,000 元含稅（平均每月 1,500 元）＋押金 1,500 元，首期 19,500 元；開放候補登記，歡迎洽詢":["NT$18,000/year incl. tax (about NT$1,500/month) + NT$1,500 deposit; first payment NT$19,500. Waiting list open, enquiries welcome", "年額18,000元税込（月平均1,500元）＋保証金1,500元、初回19,500元。キャンセル待ち受付中、お気軽にご相談ください"],
"年費 21,600 元含稅（平均每月 1,800 元）＋押金 1,800 元，首期 23,400 元；開放候補登記，歡迎洽詢":["NT$21,600/year incl. tax (about NT$1,800/month) + NT$1,800 deposit; first payment NT$23,400. Waiting list open, enquiries welcome", "年額21,600元税込（月平均1,800元）＋保証金1,800元、初回23,400元。キャンセル待ち受付中、お気軽にご相談ください"],
"兩館開放候補登記，歡迎洽詢；費用與服務內容請看方案頁。":["The waiting list is open at both branches; see the plan page for fees and services.", "両館ともキャンセル待ちを受付中です。料金とサービス内容はプランページをご覧ください。"],
"，以及多數特許行業，也無法或不建議以借址登記辦理。食品類型公司（製造、批發、零售、進口、網路販售），本中心亦不受理登記。美甲美睫、美容、紋繡刺青、寵物美容、二手車買賣、建設公司與健身教練也不受理，店開在別處或到府服務的也一樣。影音、直播類型的公司世貿館不受理，僅能登記信義館（目前開放候補）。可先用官網的":[", and most licensed industries also cannot, or are not advised to, use address registration. We also do not accept registration of food companies (manufacturing, wholesale, retail, import, online sales). Nail, eyelash and beauty services, permanent make-up and tattoos, pet grooming, used-car sales, property developers and personal fitness trainers are not accepted either, even if the shop is elsewhere or the service is mobile. Video and live-streaming companies are not accepted at the WTC Branch and can only register at the Xinyi Branch (waiting list open). You can first check with the website's ", "、そして多くの許可業種も住所登記はできない、またはおすすめできません。食品関連の会社（製造、卸売、小売、輸入、ネット販売）の登記もお受けしていません。ネイル・まつげ・美容、アートメイク・タトゥー、ペット美容、中古車販売、デベロッパー、パーソナルトレーナーも受け付けておらず、店舗が別の場所にある場合や出張サービスの場合も同様です。映像・ライブ配信関連の会社は世貿館では受け付けておらず、信義館のみ登記できます（キャンセル待ち受付中）。まずはサイトの"]
});
Object.assign(T, { // 2026-12-08 辦公室／座位額滿句、價格頁辰星段
"目前兩館滿租，可登記候補。":["Both branches are currently fully let; waitlist available.", "現在、両拠点とも満室です。キャンセル待ちを受け付けています。"]
,"（目前兩館皆額滿，可登記候補）":[" (currently full at both branches; waitlist available)", "（現在、両拠点とも満室・キャンセル待ち受付中）"]
,"目前共享座位與獨立辦公室兩館皆額滿，可登記候補。":["Shared desks and private offices are currently full at both branches; waitlist available.", "現在、シェアデスク・個室オフィスとも両拠点で満室です。キャンセル待ちを受け付けています。"]
,"本頁由辰星商務中心整理。辰星世貿館借址登記年費 18,000 元含稅（平均每月 1,500 元）＋押金 1,500 元，首期 19,500 元；信義館年費 21,600 元含稅（平均每月 1,800 元）＋押金 1,800 元，首期 23,400 元；兩館目前額滿，可登記候補。":["This page is compiled by Morning Stars. Registered address at the Morning Stars WTC Branch: NT$18,000/year incl. tax (about NT$1,500/month) + NT$1,500 deposit, NT$19,500 upfront; Xinyi Branch: NT$21,600/year incl. tax (about NT$1,800/month) + NT$1,800 deposit, NT$23,400 upfront. Both branches are currently full; waitlist available.", "本ページは辰星商務中心がまとめています。辰星 世貿館の住所登記は年間費用18,000元（税込、月平均約1,500元）＋保証金1,500元、初回19,500元。信義館は年間費用21,600元（税込、月平均約1,800元）＋保証金1,800元、初回23,400元。現在、両拠点とも満員で、キャンセル待ちを受け付けています。"]
});
Object.assign(T, { // 2026-12-17 官網會議室「用 LINE 登入」：有出現按鈕時兩句說明改成「LINE 或 Google 登入」（meeting-room.html mbLCopy）；隱私權政策 LINE 登入段
"＊ 外部客戶請先選好時段再付款，款項核對後正式成立；線上預約限台灣電話；每次最長 3 小時、最短 1 小時、可分段預約。進駐／設址客戶選好時段後，請先用 LINE 或 Google 登入（LINE 請用平常與官方 LINE @mstars 聯絡的帳號；Google 請用留在我們這裡的 Email），即可使用每月贈送時數並直接完成預約；也可以改用官方 LINE 預約。":["* External guests, please choose a slot before paying; the booking is confirmed once payment is verified. Online booking requires a Taiwan phone number. Up to 3 hours and at least 1 hour each time, bookable in segments. Resident / registered-address clients: after choosing a time, log in with LINE or Google (for LINE, use the account you normally use to message our official LINE @mstars; for Google, use the email address we have on file) to use your monthly complimentary hours and confirm right away; you can also book via the official LINE.", "※外部のお客様は、時間帯を選んでからお支払いください。入金確認後に成立します。オンライン予約は台湾の電話番号のみ。1回あたり最長3時間・最短1時間、分割予約も可能。入居・住所登記のお客様は、時間帯を選んだあと LINE または Google でログイン（LINE は普段公式LINE @mstars とやり取りしているアカウント、Google は当センターにご登録のメールアドレスをご利用ください）すると、毎月の無料時間を使ってそのまま予約を確定できます。公式LINEからのご予約も可能です。"]
,"若你是外部客戶，線上送出後會由專員確認時段與付款；若你已是進駐或設址客戶，請在線上預約時先用 LINE 或 Google 登入，或直接用官方 LINE 預約，以便套用每月贈送時數。":["If you are an external customer, a staff member will confirm the time slot and payment after you submit online. If you are already a resident or registered-address customer, please log in with LINE or Google when booking online, or book through the official LINE, so your monthly complimentary hours can be applied.", "外部のお客様はオンライン送信後、担当者が時間帯とお支払いを確認します。入居・住所登記のお客様は、毎月の無料時間を適用できるよう、オンライン予約の際に LINE または Google でログインするか、公式LINEからご予約ください。"]
,"當您於本網站「會議室線上預約」選擇以 LINE 帳號登入時，LINE 會依您同意之範圍提供該帳號之使用者識別碼、顯示名稱與大頭貼；本單位僅使用其中之使用者識別碼與顯示名稱，用以核對您是否為本單位既有客戶，俾提供客戶專屬之預約條件，大頭貼不予使用或保存。本單位不會取得您的 LINE 密碼、電子郵件地址或電話號碼，亦無法讀取您的聊天內容、好友名單或其他 LINE 資料。登入憑證僅於當次預約過程中使用（有效期間約一小時），本單位不予保存；以此方式登入時，使用者識別碼不記錄於預約資料；您之後於官方 LINE 連結該筆預約者，該 LINE 識別碼將記錄於預約，用於傳送預約通知及供您查詢。若該 LINE 帳號未連結本單位客戶資料而您仍完成預約，該 LINE 顯示名稱將記錄於該筆預約，供後續聯繫之用。為使您登入後回到原本畫面，本網站會於您的瀏覽器暫存所選之館別、日期、時段及已填寫之預約資料，於您回到本頁時即刪除，逾 10 分鐘即不再使用。您亦可選擇不使用 LINE 登入，改以一般方式或官方 LINE 預約。":["When you choose to log in with your LINE account in the online meeting-room booking on this website, LINE provides, within the scope you consent to, that account's user identifier, display name and profile picture. We use only the user identifier and display name, to check whether you are an existing client so that client booking terms can be applied; the profile picture is neither used nor stored. We do not obtain your LINE password, email address or phone number, and cannot read your chats, friends list or any other LINE data. The login credential is used only during that booking session (valid for about one hour) and is not stored by us. The user identifier is not recorded with the booking at this login. If you later link the booking in our official LINE, that LINE identifier is recorded with the booking so that we can send you booking notices and let you look it up. If the LINE account is not linked to our client records and you still complete a booking, the LINE display name is recorded with the booking for follow-up contact. So that you can return to where you left off after logging in, this website temporarily stores in your browser the branch, date, time slot and booking details you have entered; they are deleted when you return to the page and are no longer used after 10 minutes. You may also choose not to log in with LINE and book in the usual way or via our official LINE instead.", "本ウェブサイトの「会議室オンライン予約」で LINE アカウントによるログインを選択された場合、LINE はお客様が同意された範囲で当該アカウントのユーザー識別子、表示名およびプロフィール画像を提供します。当方はこのうちユーザー識別子と表示名のみを、ご契約中のお客様かどうかを確認し、お客様向けの予約条件を適用するために利用し、プロフィール画像は利用・保存しません。LINE のパスワード、メールアドレス、電話番号を取得することはなく、トーク内容、友だちリストその他の LINE データを読み取ることもできません。ログイン時の認証情報は当該予約の手続き中にのみ使用し（有効期間は約1時間）、当方では保存しません。このログインではユーザー識別子を予約データに記録しません。後日、公式 LINE で当該予約を連携された場合は、その LINE 識別子を予約に記録し、予約に関するお知らせの送信とご照会のために利用します。当該 LINE アカウントが当方のお客様情報に連携されていない場合でも予約を完了されたときは、今後のご連絡のため、その LINE 表示名を当該予約に記録します。ログイン後に元の画面へ戻れるよう、選択された拠点・日付・時間帯および入力済みの予約内容をお使いのブラウザに一時保存し、本ページに戻った時点で削除します（10分を過ぎると使用しません）。LINE ログインを利用せず、通常の方法または公式LINEからご予約いただくことも可能です。"]
});
Object.assign(T, { // 2026-12-21 借址知識文的內部連結（借址頁、行業檢核頁、價格比較頁）
"哪些行業不能用商務中心借址登記？":["Which businesses can't register at a business center address?","ビジネスセンターの住所で登記できない業種は？"]
,"營業登記和稅籍登記一樣嗎？公司設立後還要辦什麼？":["Is business registration the same as tax registration? What to do after setting up a company","営業登記と税籍登記は同じ？会社設立後に必要な手続き"]
,"延伸閱讀":["Further reading","関連記事"]
,"台北借址登記方案與費用":["Taipei registered address plans and fees","台北の登記住所プランと料金"]
,"想先弄清楚規定再比價，可以先看這三篇：":["Want to understand the rules before comparing prices? Start with these three articles:","料金を比べる前にルールを確認したい方は、まずこの3本をどうぞ："]
});
Object.assign(T, { // 2026-12-23 版面更新：拿掉文字前面的小圖示（字沒有變）、新照片的說明文字
"信義館完整介紹 →":["About Xinyi Branch →","信義館の詳細 →"]
,"世貿館完整介紹 →":["About WTC Branch →","世貿館の詳細 →"]
,"導航前往":["Directions","ナビで行く"]
,"開啟 Google 導航 →":["Open in Google Maps →","Googleマップで開く →"]
,"預約須知":["Booking Notes","予約のご案内"]
,"想先看空間長什麼樣子？":["Want to see the space first?","まずは空間をご覧になりますか？"]
,"離峰優惠：":["Off-Peak Offer: ","オフピーク割引："]
,"容納人數：兩館會議室每間皆可容納 6 至 8 人，適合小型商務會議、面試、顧問諮詢與一對一洽談；如需 10 人以上場地，建議另尋較大型會議空間。":["Capacity: each meeting room at both branches seats 6 to 8 people — ideal for small business meetings, interviews, consultations and one-on-one discussions. For groups of 10 or more, we suggest a larger venue.","収容人数：両館とも会議室は1室あたり6〜8名までご利用いただけます。少人数の商談・面接・コンサルティング・1対1のお打ち合わせに最適です。10名以上の場合は、より大きな会場をご検討ください。"]
,"信件與包裹代收服務完整說明 →":["Full guide to our mail & parcel handling service (Chinese) →","郵便物・宅配便受取サービスの詳細（中国語）→"]
,"會議室費用與計費規則完整說明 →":["Full meeting-room pricing & billing rules (Chinese) →","会議室の料金・計算ルールの詳細（中国語）→"]
,"外來客戶付款方式（兩館會議室）":["Payment for External Guests (Both Branches)","外部のお客様のお支払い方法（両拠点の会議室）"]
,"世貿館會議室":["WTC Branch meeting room","世貿館の会議室"]
,"信義館共用會議桌與獨立辦公室":["Shared meeting table and private offices at the Xinyi Branch","信義館の共用会議テーブルと個室オフィス"]
,"世貿館公共區長桌與玻璃隔間辦公室":["Common-area table and glass-walled offices at the WTC Branch","世貿館の共用エリアのロングテーブルとガラス張りのオフィス"]
,"台北信義區與台北 101 市景":["Taipei 101 and the Xinyi District skyline","台北101と信義区の街並み"]
,"信義館獨立辦公室，窗外是信義區市景":["Private office at the Xinyi Branch with a view of Xinyi District","信義区の街並みが見える信義館の個室オフィス"]
,"世貿館會議室與 75 吋電視":["WTC Branch meeting room with a 75-inch TV","75インチテレビのある世貿館の会議室"]
,"信義館共用會議桌":["Shared meeting table at the Xinyi Branch","信義館の共用会議テーブル"]
,"信義館玻璃隔間辦公室":["Glass-walled office at the Xinyi Branch","信義館のガラス張りオフィス"]
,"世貿館茶水區與置物櫃":["Pantry and lockers at the WTC Branch","世貿館の給湯スペースとロッカー"]
,"世貿館獨立辦公室":["Private office at the WTC Branch","世貿館の個室オフィス"]
,"信義館門面招牌":["Entrance sign at the Xinyi Branch","信義館の入口サイン"]
,"世貿館接待區招牌":["Reception sign at the WTC Branch","世貿館の受付サイン"]
,"世貿館靠窗座位，窗外看得到台北 101":["Window seat at the WTC Branch with a view of Taipei 101","台北101が見える世貿館の窓側席"]
,"借址登記價格比較":["Registered address price comparison", "住所登記の料金比較"]
,"借址登記價格比較 →":["Registered address price comparison →", "住所登記の料金比較 →"]
,"影片導覽":["Video tour", "動画で見学"]
,"兩館影片導覽":["Video tour of both branches", "両拠点の動画"]
,"看 59 秒兩館影片 →":["Watch the 59-second tour →", "59秒の紹介動画を見る →"]
,"想先比價？我們把台北 12 家業者公開的價格和來源整理成一頁，每月重查：":["Comparing prices first? We list the published prices and sources of 12 Taipei providers on one page, rechecked monthly:", "先に料金を比べたい方へ。台北の12社の公開価格と出典を1ページにまとめ、毎月確認しています："]
,"／ 行業檢核":["/ Eligibility check", "／ 業種チェック"]
,"／ 影片導覽":["/ Video tour", "／ 動画で見学"]
,"需要按小時租的會議室？":["Need a meeting room by the hour?", "時間単位の会議室をお探しですか？"]
,"信義館、世貿館各有一間 6–8 人會議室，每小時 400 元、離峰 300 元。":["One 6–8 person meeting room at each branch: NT$400 per hour, NT$300 off-peak.", "信義館・世貿館に6〜8名用の会議室が各1室。1時間400元、オフピークは300元です。"]
,"看會議室空檔與線上預約":["Check availability and book online", "空き状況の確認とオンライン予約"]
,"需要台北信義區的會議室嗎？":["Need a meeting room in Xinyi District, Taipei?", "台北・信義区で会議室が必要ですか？"]
,"世貿館每天 09:00–21:00 都能預約，週末和國定假日整天是離峰價每小時 300 元；信義館開放上班日 10:00–18:00。":["The WTC Branch is bookable every day 09:00–21:00, with the off-peak rate of NT$300 per hour all day on weekends and public holidays. The Xinyi Branch is open on business days 10:00–18:00.", "世貿館は毎日09:00〜21:00に予約でき、週末と祝日は終日オフピーク料金（1時間300元）です。信義館は営業日の10:00〜18:00にご利用いただけます。"]
,"會議室租借與線上預約 →":["Meeting rooms & online booking →", "会議室レンタルとオンライン予約 →"]
,"想找信義區的辦公室？":["Looking for an office in Xinyi District?", "信義区でオフィスをお探しですか？"]
,"1–8 人獨立辦公室，月租已包含公司登記地址。":["Private offices for 1–8 people; the monthly rent includes a registered company address.", "1〜8名用の個室オフィス。月額に会社の登記住所が含まれます。"]
,"看獨立辦公室與費用":["See private offices and pricing", "個室オフィスと料金を見る"]
,"需要台北信義區的辦公室嗎？":["Need an office in Xinyi District, Taipei?", "台北・信義区でオフィスが必要ですか？"]
,"獨立辦公室月租信義館 11,000 元起、世貿館 18,000 元起，押金兩個月，月租包含公司登記地址。兩館開放候補，有空位時依登記順序通知。":["Private offices start at NT$11,000 per month at the Xinyi Branch and NT$18,000 at the WTC Branch, with a two-month deposit; the rent includes a registered company address. Both branches have a waiting list, and we notify you in order when a space opens.", "個室オフィスの月額は信義館11,000元〜、世貿館18,000元〜、保証金は2か月分で、会社の登記住所を含みます。両館ともキャンセル待ちを受け付けており、空きが出たら登録順にご連絡します。"]
,"想知道哪個方案適合您？":["Not sure which plan fits you?", "どのプランが合うか知りたいですか？"]
,"借址登記、辦公室、座位與會議室，一頁看完差別。":["Registered address, offices, desks and meeting rooms compared on one page.", "住所登記・オフィス・座席・会議室の違いを1ページで確認できます。"]
,"看方案比較":["Compare plans", "プランを比較する"]
,"想先看看兩館的環境嗎？":["Want to see both branches first?", "先に両館の様子を見てみませんか？"]
,"信義館近捷運六張犁站，世貿館近捷運台北 101／世貿站，兩館的照片和影片都可以先看。":["The Xinyi Branch is near MRT Liuzhangli Station and the WTC Branch is near MRT Taipei 101/World Trade Center Station. Photos and a video of both are available.", "信義館はMRT六張犁駅、世貿館はMRT台北101／世貿駅の近くです。両館の写真と動画をご覧いただけます。"]
,"影片導覽：59 秒看兩館環境":["Video tour: both branches in 59 seconds", "動画で見学：59秒で見る両館"]
,"信義館與世貿館實景拍攝，影片中的人物為插畫。":["Filmed at our Xinyi and WTC branches; the person in the video is an illustration.", "信義館と世貿館で撮影した実際の様子です。動画の人物はイラストです。"]
,"影片裡說了什麼":["What the video covers", "動画の内容"]
,"兩館實景與位置":["Our two branches", "両館の様子と場所"]
,"看信義館位置與方案 →":["Xinyi Branch location & plans →", "信義館の場所とプラン →"]
,"看世貿館位置與方案 →":["WTC Branch location & plans →", "世貿館の場所とプラン →"]
,"台北市信義區基隆路二段 145 號 10 樓，捷運六張犁站步行約 6 分鐘。":["10F, No. 145, Sec. 2, Keelung Rd., Xinyi Dist., Taipei; about 6 minutes' walk from MRT Liuzhangli Station.", "台北市信義区基隆路二段145号10階、MRT六張犁駅から徒歩約6分。"]
,"台北市信義區基隆路一段 398 號 4 樓，捷運台北 101／世貿站 1 號出口步行約 5 分鐘。":["4F, No. 398, Sec. 1, Keelung Rd., Xinyi Dist., Taipei; about 5 minutes' walk from Exit 1 of MRT Taipei 101/World Trade Center Station.", "台北市信義区基隆路一段398号4階、MRT台北101／世貿駅 1番出口から徒歩約5分。"]
,"月租內含":["Included in rent", "月額に含む"],
"借址登記：兩館目前額滿，可登記候補。":["Address registration: both branches are currently full; you can join the waiting list.", "住所登記：両館とも現在満室です。キャンセル待ちを受け付けています。"],
"會議室兩館都可以直接線上預約，按小時計費；借址登記可以先用 LINE 登記候補。":["Meeting rooms at both branches can be booked online and are charged by the hour; for address registration, you can join the waiting list on LINE.", "会議室は両館ともオンラインで予約でき、時間単位の料金です。住所登記は、LINEでキャンセル待ちにご登録いただけます。"],
"本頁資訊為辰星商務中心營運實務，更新日期 2026-12-24，僅供參考，非稅務或法律意見。｜相關頁面：":["This page reflects Morning Stars Business Center's current practice, last updated 2026-12-24, for reference only and not tax or legal advice. | Related pages: ", "本ページの情報は辰星商務中心の運営実務に基づき、2026-12-24に更新したもので、参考情報であり税務・法律上の助言ではありません。｜関連ページ："],
"資訊更新：2026 年 12 月 24 日":["Updated: December 24, 2026", "更新日：2026年12月24日"]
,"台北信義區，兩個據點":["Two locations in Xinyi District, Taipei", "台北・信義区に2つの拠点"]
,"公司登記地址、辦公室、座位、會議室。":["Registered address, offices, desks and meeting rooms.", "会社の登記住所、オフィス、座席、会議室。"]
,"給公司一個信義區的地址":["A Xinyi District address for your company", "会社に信義区の住所を"]
,"登記要用的文件，我們準備好給您。":["We prepare the documents you need for registration.", "登記に必要な書類はこちらでご用意します。"]
,"信件到了，LINE 通知您":["Mail arrives, LINE lets you know", "郵便が届いたらLINEでお知らせ"]
,"自取、轉寄都可以，也能免費代拆掃描給您看。":["Pick up, forward, or let us open and scan it for you free of charge.", "受け取り・転送のほか、無料で開封スキャンもできます。"]
,"台北 101／世貿站，步行約 5 分鐘；24 小時開放給客戶，下班後來拿信也可以。":["About 5 minutes' walk from Taipei 101/World Trade Center Station; clients have 24-hour access, so you can pick up mail after work.", "台北101／世貿駅から徒歩約5分。お客様は24時間入館でき、仕事帰りに郵便を受け取れます。"]
,"六張犁站，步行約 6 分鐘。":["About 6 minutes' walk from Liuzhangli Station.", "六張犁駅から徒歩約6分。"]
,"一個人到八個人都有":["For one person up to eight", "1名から8名まで"]
,"獨立辦公室的月租，已經包含公司登記地址。":["The rent for a private office already includes a registered company address.", "個室オフィスの月額には会社の登記住所が含まれます。"]
,"開會、面試、談合作":["Meetings, interviews, partnerships", "会議・面接・商談に"]
,"世貿館會議室 6 到 8 人，75 吋電視，週末也能預約。":["The WTC meeting room seats 6 to 8, has a 75-inch TV, and can be booked on weekends.", "世貿館の会議室は6〜8名、75インチテレビ付きで週末も予約できます。"]
,"日常要用的，都在手邊":["Everyday things close at hand", "毎日使うものが手元に"]
,"影印列印、飲水機、冰箱和點心。":["Printer, water dispenser, fridge and snacks.", "プリンター、給水機、冷蔵庫、軽食。"]
,"晚上傳訊息，也會先回":["Message us at night and get a first reply", "夜のメッセージにもまず返信"]
,"AI 先回答您的問題，需要我們處理的再轉給同事。":["AI answers first and passes on anything our team needs to handle.", "まずAIがお答えし、対応が必要なことはスタッフに引き継ぎます。"]
,"第一次開公司也可以問":["Starting your first company? Ask us", "はじめての会社設立もご相談ください"]
,"配合的會計師直接報價，我們不加價、不抽成。":["Our partner accountants quote you directly; we add no markup or commission.", "提携の会計士が直接お見積りします。上乗せや手数料はありません。"]
,"有問題，直接問我們":["Questions? Just ask us", "ご質問はお気軽に"]
,"官方 LINE @mstars，電話 0903-368-856。":["Official LINE @mstars, phone 0903-368-856.", "公式LINE @mstars、電話 0903-368-856。"]
,"離峰優惠":["Off-peak rate","オフピーク料金"]
,"用途限制":["Permitted use","用途の制限"]
,"信義館會議室是開放式空間，上班日 10:00–18:00 開放。需要安靜、談機密或接待外賓，建議選世貿館（獨立隔間，每天 09:00–21:00）。":["The Xinyi Branch meeting room is an open-plan space, open 10:00–18:00 on business days. For quiet or confidential meetings, or outside guests, we suggest the WTC Branch (a separate room, open 09:00–21:00 every day).","信義館の会議室はオープンスペースで、営業日の10:00〜18:00にご利用いただけます。静かな環境や機密の打ち合わせ、来客対応には世貿館（独立した部屋、毎日9:00〜21:00）をおすすめします。"]
  /* 2026-12-25 客戶課程頁、首頁那一段、隱私權政策會員中心、借址頁手機「候補」 */
,"候補":["Waitlist", "キャンセル待ち"]
  /* 2026-12-26 補以前漏掉的短字（檢查工具原本會跳過 4 個字以內的） */
,"表單":["Form", "フォーム"]
,"回到頂端":["Back to top", "トップへ戻る"]
,"公司名稱":["Company name", "会社名"]
,"業者":["Provider", "事業者"]
,"公開價格":["Published price", "公開価格"]
,"來源":["Source", "出典"]
,"直人官網":["Naoto website", "直人の公式サイト"]
,"禾成官網":["HC Business Center website", "禾成の公式サイト"]
,"代表文章":["Selected articles", "代表的な記事"]
  /* 2026-12-26 每堂課一頁（data/courses.json 的字；改中文這裡一起改） */
,"沒來上課也可以先想一想，從最花時間的那件事開始。":["Even if you can't join, it's worth thinking about. Start with whatever takes the most time.", "受講されない方も、一度考えてみてください。いちばん時間のかかる仕事から始めるのがおすすめです。"]
,"每個星期都要重做一次的文書工作，是哪一件？":["Which piece of paperwork do you redo every single week?", "毎週くり返している事務作業は、どれですか。"]
,"客戶最常問的問題，您寫下來了嗎？":["Have you written down the questions customers ask most?", "お客様からよく聞かれる質問を、書き出してありますか。"]
,"要交給 AI 看的檔案裡，有沒有客戶的個人資料？":["Do the files you plan to show AI contain customers' personal data?", "AIに見せるファイルに、お客様の個人情報は入っていませんか。"]
,"這一場報名已截止。":["Sign-up for this session is closed.", "この回のお申し込みは締め切りました。"]
,"下一堂日期還沒定，開放報名時會在官方 LINE 公告 →":["Next class to be scheduled; sign-up will be announced on our official LINE →", "次回の講座の日程は未定です。受付開始は公式LINEでお知らせします →"]
,"看下一堂的內容":["See the next class", "次回の講座の内容を見る"]
,"看下一堂的日期與報名方式":["See dates and how to sign up", "日程と申込方法を見る"]
,"客戶找公司的方式在變，早一點知道，就早一點準備。":["The way customers look for companies is changing. The earlier you know, the earlier you can prepare.", "お客様が会社を探す方法は変わっています。早く知れば、早く準備できます。"]
,"小公司多半沒有行銷部門，這些變化很難自己追。所以這場跟騰雲運算（SkyCloud）合辦，請他們用數據和案例來說明。":["Most small companies have no marketing department, and these changes are hard to follow alone. So we co-hosted this talk with SkyCloud (騰雲運算), who explained it with data and real cases.", "小さな会社の多くにはマーケティング部門がなく、こうした変化を自分で追うのは大変です。そこで騰雲運算（SkyCloud）と共催し、データと事例で説明していただきました。"]
,"AI 會派程式來讀網站，這種程式叫 AI 爬蟲。用產業數據看，它們來不來讀，跟客戶找不找得到您有什麼關係。":["AI services send programs, called AI crawlers, to read websites. We look at industry data on what their visits have to do with whether customers can find you.", "AIはウェブサイトを読むためのプログラム（AIクローラー）を送っています。そのアクセスと、お客様に見つけてもらえるかどうかの関係を、業界データで見ます。"]
,"可以自己先做的三件事":["Three things you can do yourself first", "自分で先にできる3つのこと"]
,"官網、Google 商家和社群上的公司名稱、地址、電話，寫成一樣的。":["Write your company name, address and phone number the same way on your website, Google Business Profile and social media.", "会社名・住所・電話番号を、公式サイト、Googleビジネスプロフィール、SNSで同じ表記にそろえます。"]
,"想讓客戶上網就找得到自家公司的老闆":["Owners who want customers to be able to find their company online", "ネットでお客様に自社を見つけてもらいたい経営者の方"]
,"做得好不好，差別不在會不會用 AI，而是有沒有把話講清楚。這不用會寫程式，也可以練，所以我們把它排成一堂課。":["What makes the difference isn't knowing AI; it's saying clearly what you want. You don't need to code to do that, and it can be practised, so we made it into a class.", "違いが出るのは、AIに詳しいかどうかではなく、やりたいことをはっきり伝えられるかどうかです。プログラミングは不要で、練習もできます。だから、講座にしました。"]
,"把服務、價格、退費規則和常見問題寫成一頁，AI 就能照您的規則回答。":["Write your services, prices, refund rules and common questions on one page, and AI can answer by your rules.", "サービス、料金、返金ルール、よくある質問を1枚にまとめると、AIはそのルールに沿って答えられます。"]
,"自己公司的說明書、第一個小系統、AI 客服規則、公司介紹網頁的草稿":["A guide to your own company, your first small system, AI customer service rules and a draft company web page", "自社の説明書、初めての小さなシステム、お客様対応のAIルール、会社紹介ページの下書き"]
,"自備筆電，並已有 ChatGPT Plus 或 Claude Pro 以上的付費帳號（那是 AI 平台自己的月費）。整理電腦檔案那一段要用 Claude 桌面版，用 ChatGPT 的朋友這一段改成看示範。":["Your own laptop and a paid account, ChatGPT Plus or Claude Pro or above (a monthly fee charged by the AI provider). The part on tidying computer files needs the Claude desktop app; if you use ChatGPT, you watch the demo for that part.", "ご自身のノートパソコンと、ChatGPT PlusまたはClaude Pro以上の有料アカウント（AI提供会社の月額料金です）。パソコンのファイル整理ではClaudeのデスクトップ版を使います。ChatGPTの方は、この部分は実演をご覧いただきます。"]
,"小班 6 位":["Class of 6", "定員6名"]
,"小班 7 位":["Class of 7", "定員7名"]
,"下一場日期還沒定，開放報名時會在官方 LINE 公告 →":["Next date to be set; sign-up will be announced on our official LINE →", "次回の日程は未定です。受付開始は公式LINEでお知らせします →"]
,"看上課資訊與報名方式":["See details and how to sign up", "開催情報と申込方法を見る"]
,"限辰星現有客戶":["For current Morning Stars clients", "辰星をご利用中のお客様限定"]
,"加官方 LINE @mstars →":["Add our official LINE @mstars →", "公式LINE @mstars を追加 →"]
,"已辦過":["Held", "開催済み"]
,"即將開課":["Coming up", "近日開催"]
,"下一堂的日期還沒定":["The next date hasn't been set", "次回の日程は未定です"]
,"開放報名時會用官方 LINE 通知客戶。":["We will let clients know on our official LINE when sign-up opens.", "受付開始は、公式LINEでお客様にお知らせします。"]
,"AI 搜尋講座":["Being Found by Customers in the Age of AI", "AI時代、検索ですぐ見つけてもらうには"]
,"《AI 時代，讓客戶一搜尋就找到你》":["Being Found by Customers in the Age of AI", "AI時代、検索ですぐ見つけてもらうには"]
,"免費（辰星不收任何費用）":["Free (Morning Stars charges nothing)", "無料（辰星は費用をいただきません）"]
,"騰雲運算（SkyCloud）與辰星商務中心合辦":["Co-hosted by SkyCloud (騰雲運算) and Morning Stars", "騰雲運算（SkyCloud）と辰星商務中心の共催"]
,"快速聯絡":["Quick contact", "クイック連絡"]
,"目前名額":["Current availability", "現在の空き状況"]
,"AI 怎麼用、客戶怎麼找到您、公司的帳怎麼看，創業路上遲早會遇到。我們把這些事排成小班課，希望辰星的客戶少走一點冤枉路。":["How to use AI, how customers find you, how to read your company's accounts: every founder meets these sooner or later. We turn them into small classes so that Morning Stars clients can avoid a few wrong turns.", "AIの使い方、お客様に見つけてもらう方法、会社の数字の見方。起業すれば、いつか必ず向き合うことです。辰星のお客様が少しでも回り道をせずに済むよう、少人数の講座にまとめました。"]
,"創業路上，多知道一點，就少走一點冤枉路。":["The more you know early on, the fewer wrong turns you take.", "起業の道では、少し知っているだけで、回り道が減ります。"]
,"辰星的客戶多半是中小微企業，很多老闆一個人要管業務、帳務和客服。有些事不難，只是沒有人先提醒，等出了狀況才知道。":["Most of our clients are small and micro businesses, and many owners handle sales, accounts and customer service on their own. Some things aren't hard; it's just that no one mentioned them until something went wrong.", "辰星のお客様の多くは中小・零細企業で、営業も経理もお客様対応も一人でこなす経営者の方が少なくありません。難しくはないのに、誰も教えてくれず、問題が起きてから知ることもあります。"]
,"所以我們開了這些課。自己做過、走得通的，就拿出來分享；不是我們專長的，就請懂的人來講。":["That is why we run these classes. We share what we have tried and found to work, and for subjects outside our field we invite people who know them well.", "そこで、この講座を始めました。自分たちで試してうまくいったことはお伝えし、専門外のテーマは詳しい方をお招きします。"]
,"每一堂都是小班制，目前一班 6 到 7 位。不只是聽課，也可以隨時提問、聊自己遇到的狀況，大家一起想辦法解決創業路上的困難。":["Every class is small, currently 6 to 7 people. You don't just listen: ask questions at any time, talk about what you are facing, and work through the difficulties of running a business together.", "どの講座も少人数制で、現在は1回6〜7名です。聞くだけでなく、いつでも質問でき、ご自身の状況も話せます。起業の道で出会う困りごとを、みんなで一緒に考えます。"]
,"財務經營":["Finance", "経理・財務"]
,"網路行銷":["Online marketing", "ウェブ集客"]
,"AI 應用":["Using AI", "AI活用"]
,"用日常案例和簡單的表單，練習報銷、報價和現金流三件事。":["Practise three things with everyday cases and simple forms: expense claims, quotes and cash flow.", "身近な事例と簡単な表で、経費精算・見積もり・資金繰りの3つを練習します。"]
,"看這堂課教什麼 →":["See what this class covers →", "この講座の内容を見る →"]
,"AI 從哪裡認識一家公司，又怎麼把它介紹給客戶。":["Where AI learns about a company, and how it introduces that company to customers.", "AIはどこで会社のことを知り、どうお客様に紹介するのか。"]
,"客戶找公司的入口怎麼變":["How customers' starting points are changing", "お客様が会社を探す入口の変化"]
,"AI 爬蟲流量與網站能見度":["AI crawler traffic and website visibility", "AIクローラーのアクセスとサイトの見つかりやすさ"]
,"讓 AI 讀懂、引用您的公司":["Helping AI understand and cite your company", "AIに会社を理解・引用してもらう"]
,"給還不熟 AI 的老闆，從跟 AI 說一句話開始。":["For owners new to AI, starting with a single sentence.", "AIに慣れていない経営者の方へ。AIへのひと言から始めます。"]
,"跟 AI 說一句話":["Say one sentence to AI", "AIにひと言伝える"]
,"給 AI 一份公司說明書":["Give AI a guide to your company", "AIに会社の説明書を渡す"]
,"讓 AI 整理電腦裡的檔案":["Let AI tidy up the files on your computer", "AIにパソコンのファイルを整理してもらう"]
,"做出三樣東西":["Make three things", "3つのものを作る"]
,"目前辦過的課都免費，之後每一堂以公告為準。":["All classes so far have been free. For future classes, please see each announcement.", "これまでの講座はすべて無料です。今後の講座は、各回のご案内をご確認ください。"]
,"目前都在世貿館會議室，之後每一堂以公告為準。":["All classes so far have been held in the WTC Branch meeting room. For future classes, please see each announcement.", "これまではすべて世貿館の会議室で開催しています。今後の講座は、各回のご案内をご確認ください。"]
,"AI 怎麼用、客戶怎麼找到您、公司的帳怎麼看，我們把創業會遇到的事排成小班課，希望大家少走一點冤枉路。":["How to use AI, how customers find you, how to read your accounts: we turn what founders run into into small classes, so you can avoid a few wrong turns.", "AIの使い方、お客様に見つけてもらう方法、会社の数字の見方。起業で出会うことを少人数の講座にまとめました。回り道が少しでも減りますように。"]
,"小班上課，隨時可以提問，大家一起想辦法解決創業路上的困難。課程只開給辰星的客戶。":["Classes are small. Ask questions at any time, and work through the difficulties of running a business together. Open to Morning Stars clients only.", "少人数なので、いつでも質問できます。起業の道で出会う困りごとを、みんなで一緒に考えます。辰星のお客様限定です。"]
,"看每一堂課 →":["See all classes →", "すべての講座を見る →"]
,"帳不必等到報稅才看。這堂課用日常案例和簡單的表單，練習報銷、報價和現金流三件事。":["You don't have to wait until tax time to look at your accounts. This class uses everyday cases and simple forms to practise expense claims, quotes and cash flow.", "会社の数字を見るのは、申告のときだけではもったいない。身近な事例と簡単な表で、経費精算・見積もり・資金繰りの3つを練習します。"]
,"為什麼開這堂課":["Why we ran this class", "この講座を開いた理由"]
,"先算過，才知道這個案子賺不賺錢。":["You only know whether a job makes money once you've worked it out.", "計算してみて初めて、その案件が儲かるかどうかが分かります。"]
,"小公司的帳，常常交出去之後就沒再看。等到要付款了，才發現這個月的錢不夠。":["In small companies, the books are often handed over and never looked at again. Then a payment comes due, and there isn't enough money that month.", "小さな会社では、帳簿を渡したきり見ないことがよくあります。支払いのときになって、今月のお金が足りないと気づきます。"]
,"工作室、接案工作者和小型公司的負責人，不需要變成會計，但有幾個數字要自己看得懂。所以我們請艾博思管理諮詢的陳勝雄教授來講。":["Studio owners, freelancers and heads of small companies don't need to become accountants, but there are a few numbers they should be able to read themselves. So we invited Prof. Chen (陳勝雄) of 艾博思管理諮詢 to teach.", "スタジオの経営者、フリーランス、小さな会社の代表の方が、会計の専門家になる必要はありません。ただ、自分で読めるようになりたい数字がいくつかあります。そこで、艾博思管理諮詢の陳勝雄教授にお願いしました。"]
,"教什麼":["What we teach", "講座の内容"]
,"從代墊、留憑證到核對付款，建立一套簡單的報銷流程，也認識常見的營業稅處理。":["Set up a simple expense process, from paying out of pocket and keeping receipts to checking reimbursements, and learn how common business tax items are handled.", "立替え、証憑の保管、支払いの確認まで、簡単な経費精算の流れを作ります。よくある営業税の処理も学びます。"]
,"把工時、材料和外包費算進報價，試算一筆案子的利潤，知道每個月該看哪些數字。":["Include hours, materials and outsourcing in your quotes, estimate the profit on a job, and know which numbers to check each month.", "作業時間・材料・外注費を見積もりに入れ、案件ごとの利益を試算します。毎月どの数字を見ればよいかも分かります。"]
,"把訂金、尾款和固定支出排進四週的預估表，找出哪一週可能會缺錢。":["Put deposits, final payments and fixed costs into a four-week forecast, and find the week when money might run short.", "手付金・残金・固定費を4週間の予測表に並べ、資金が足りなくなりそうな週を見つけます。"]
,"先問自己三個問題":["Three questions to ask yourself first", "まず自分に聞きたい3つの質問"]
,"沒來上課也可以先想一想。答不出來的那一題，就是該先整理的地方。":["You can think these over even if you weren't in class. The one you can't answer is the place to start.", "講座に参加していなくても、考えてみてください。答えられなかった質問が、最初に整理したいところです。"]
,"這個月有哪些錢是自己先墊的？憑證還在嗎？":["What did you pay for out of your own pocket this month? Do you still have the receipts?", "今月、自分で立て替えたお金はありますか。領収書は残っていますか。"]
,"上一個案子扣掉工時、材料和外包，還剩多少？":["After hours, materials and outsourcing, how much was left from your last job?", "前回の案件は、作業時間・材料・外注費を引くと、いくら残りましたか。"]
,"接下來四週，哪一週要付出去的錢最多？":["In the next four weeks, which week has the most money going out?", "これからの4週間で、支払いが一番多いのはどの週ですか。"]
,"上課資訊":["Who it's for and when", "開催情報"]
,"工作室、接案工作者與小型公司負責人":["Studio owners, freelancers and heads of small companies", "スタジオ経営者、フリーランス、小さな会社の代表の方"]
,"上課方式":["Format", "進め方"]
,"小班制，不只是聽課。隨時可以提問，也歡迎把自己遇到的狀況帶來，大家一起想辦法。":["Small groups, and more than just listening. Ask questions at any time, bring your own situation, and we work on it together. Classes are taught in Mandarin Chinese.", "少人数制で、聞くだけではありません。いつでも質問でき、ご自身の状況も歓迎します。みんなで一緒に考えます。講座は中国語で行います。"]
,"辦過的場次":["Past session", "開催済み"]
,"開過的場次":["Sessions held", "これまでの開催"]
,"下一場":["Next session", "次回"]
,"下一場的日期還沒定。開放報名時會在官方 LINE 公告，限辰星現有客戶。":["The next date hasn't been set. Sign-up will be announced on our official LINE, for current Morning Stars clients.", "次回の日程は未定です。受付開始は公式LINEでお知らせします。辰星をご利用中のお客様限定です。"]
,"報名方式會在官方 LINE 公告，限辰星現有客戶。":["How to sign up will be announced on our official LINE, for current Morning Stars clients.", "お申し込み方法は公式LINEでお知らせします。辰星をご利用中のお客様限定です。"]
,"新公司第一年哪幾個月要報稅？全年報稅行事曆":["Which months does a new company file taxes in its first year? A full-year calendar (in Chinese)", "新会社の1年目、申告は何月？年間の申告カレンダー（中国語）"]
,"剛開公司第一次報營業稅，要注意什麼？":["Filing business tax for the first time: what should a new company watch for? (in Chinese)", "会社を作って初めての営業税申告、注意点は？（中国語）"]
,"新公司要請記帳士或會計師嗎？自己記帳報稅可以嗎？":["Does a new company need a bookkeeper or accountant, or can you do it yourself? (in Chinese)", "新会社に記帳士や会計士は必要？自分で記帳・申告できる？（中国語）"]
,"其他課程":["Other classes", "ほかの講座"]
,"看全部的課程與報名方式":["See all classes and how to join", "すべての講座と申込方法を見る"]
,"現在有些客戶會直接問 AI 該找哪一家。這場講座講的是，AI 從哪裡認識一家公司，又怎麼把它介紹給客戶。":["Some customers now ask AI directly which company to use. This talk is about where AI learns about a company, and how it introduces that company to customers.", "最近は、どの会社に頼めばよいかをAIに直接聞くお客様もいます。このセミナーでは、AIがどこで会社のことを知り、どうお客様に紹介するのかをお話ししました。"]
,"以前想的是怎麼排在搜尋結果的前面。現在有些客戶會先問 ChatGPT 或 Google 的 AI，再決定要聯絡誰。":["It used to be about ranking near the top of search results. Now some customers ask ChatGPT or Google's AI first, and then decide whom to contact.", "以前は、検索結果の上位に出ることを考えていました。今は、先にChatGPTやGoogleのAIに聞いてから、連絡先を決めるお客様もいます。"]
,"AI 搜尋的趨勢，以及客戶從哪裡開始找一家公司。":["Trends in AI search, and where customers start when they look for a company.", "AI検索の動向と、お客様が会社を探し始める場所について。"]
,"看幾個品牌的實際案例，他們怎麼讓 AI 讀懂、引用自己的內容。":["Real cases from several brands, and how they helped AI understand and cite their content.", "いくつかのブランドの実例から、AIに内容を理解・引用してもらう方法を見ます。"]
,"這三件不用花錢，今天就可以開始。":["They cost nothing, and you can start today.", "どれもお金はかかりません。今日から始められます。"]
,"價格、服務範圍和常見問題，用文字寫在網頁上，不要只放在圖片裡。":["Put prices, services and common questions on your website as text, not only inside images.", "料金・サービス範囲・よくある質問は、画像の中だけでなく、文字でウェブページに書きます。"]
,"把客戶會問的話拿去問 ChatGPT 和 Gemini，看有沒有提到您的公司，講得對不對。":["Ask ChatGPT and Gemini the questions your customers would ask. See whether your company comes up, and whether what they say is right.", "お客様が聞きそうなことをChatGPTやGeminiに聞き、自社の名前が出るか、内容が正しいかを確かめます。"]
,"給還不熟 AI 的老闆。從跟 AI 說一句話開始，一步步把表單變成小系統、寫出客服規則、做出一頁公司網頁。":["For owners new to AI. Start with a single sentence, then step by step turn a spreadsheet into a small system, write customer service rules and make a one-page company website.", "AIに慣れていない経営者の方へ。AIへのひと言から始めて、表を小さなシステムにし、お客様対応のルールを書き、会社のページを1枚作るまで、一歩ずつ進めます。"]
,"合約、收款、信件、客服，我們一次整理一件，慢慢變成固定的流程。":["Contracts, payments, mail, customer service: we sorted them out one at a time, and they slowly became fixed routines.", "契約、入金、郵便、お客様対応。一つずつ整理して、少しずつ決まった流れにしてきました。"]
,"講清楚四件事：我是誰、要做什麼、給誰看、要什麼格式。不滿意就追問，不用重來。":["Make four things clear: who I am, what I need, who will read it, and in what format. If you're not happy with the answer, follow up; no need to start over.", "4つのことをはっきり伝えます。自分は誰か、何をしたいか、誰が読むか、どんな形式か。満足できなければ追加で聞けばよく、やり直しは不要です。"]
,"把一張日期、電話、金額都寫得很亂的客戶表，交給 AI 整理成乾淨的新檔。":["Take a customer list with messy dates, phone numbers and amounts, and have AI turn it into a clean new file.", "日付・電話番号・金額の書き方がばらばらな顧客リストを、AIにきれいな新しいファイルへ整理してもらいます。"]
,"把 Excel 變成會搜尋、會標到期日的小網頁；寫出客服規則，再扮演客人測試；做一頁公司介紹網頁。":["Turn an Excel sheet into a small web page that can search and flag due dates; write customer service rules and test them by playing the customer; make a one-page company website.", "Excelを、検索や期限の表示ができる小さなウェブページにします。お客様対応のルールを書き、お客様役になって試します。会社紹介のページも1枚作ります。"]
,"還不熟 AI、每週都有重複文書工作的老闆與行政人員，不需要會寫程式":["Owners and office staff who are new to AI and have repetitive paperwork every week; no coding needed", "AIに慣れておらず、毎週くり返しの事務作業がある経営者・事務担当の方。プログラミングは不要です"]
,"要準備":["What to bring", "準備するもの"]
,"客戶課程":["Client Classes", "お客様向け講座"]
,"／ 客戶課程":["/ Client Classes", "／ お客様向け講座"]
,"替客戶開課":["Classes for our clients", "お客様のための講座"]
,"我們把自己用 AI 整理公司的做法，拿出來教客戶；不是我們專長的，就請懂的人來講。":["We teach clients the way we use AI to organise our own company. For subjects outside our field, we invite people who know them well.", "私たちがAIで社内を整理してきたやり方を、お客様にお伝えしています。専門外のテーマは、詳しい方をお招きします。"]
,"2026 年 11 月到 12 月辦了三堂，都免費，只開給辰星的客戶。":["We held three classes in November and December 2026, all free and only for Morning Stars clients.", "2026年11月から12月に3回開催しました。いずれも無料で、辰星のお客様限定です。"]
,"AI 實務應用小班課":["Practical AI for Small Companies", "AI実務活用・少人数クラス"]
,"AI 時代，讓客戶一搜尋就找到你":["Being Found by Customers in the Age of AI", "AI時代、検索ですぐ見つけてもらうには"]
,"小公司財會與經營管理實務":["Finance and Management for Small Companies", "小さな会社の経理・財務と経営管理"]
,"看我們辦過的課 →":["See our past classes →", "これまでの講座を見る →"]
,"看我們辦過的課":["See our past classes", "これまでの講座を見る"]
,"AI 實務應用小班課的上課現場：學員圍著會議桌，臉部用貼圖遮住":["The practical AI class in session, with participants around the meeting table; faces are covered with stickers", "AI実務活用クラスの様子。会議テーブルを囲む受講者の顔はスタンプで隠しています"]
,"AI 怎麼用、客戶怎麼找到您、公司的帳怎麼看。這些課免費，開給辰星現有的客戶。":["How to use AI, how customers find you, how to read your company's accounts. These classes are free for current Morning Stars clients.", "AIの使い方、お客様に見つけてもらう方法、会社の数字の見方。辰星をご利用中のお客様向けの無料講座です。"]
,"為什麼開課":["Why we run classes", "講座を開く理由"]
,"我們自己也是從零開始用 AI 的。":["We started using AI from zero too.", "私たちも、ゼロからAIを使い始めました。"]
,"合約、收款、信件、客服，我們一件一件整理成固定的流程。做法走得通，就分享給客戶。":["Contracts, payments, mail, customer service: we turned them into fixed routines, one at a time. When something works, we share it with our clients.", "契約、入金、郵便、お客様対応を、一つずつ決まった流れに整えてきました。うまくいったやり方を、お客様にお伝えしています。"]
,"不是我們專長的，就請懂的人來講。AI 搜尋找騰雲運算合辦，財會請艾博思管理諮詢的陳勝雄教授。":["For subjects outside our field, we invite people who know them well. SkyCloud (騰雲運算) co-hosted the AI search talk, and Prof. Chen (陳勝雄) of 艾博思管理諮詢 taught finance.", "専門外のテーマは、詳しい方をお招きします。AI検索は騰雲運算（SkyCloud）との共催、経理・財務は艾博思管理諮詢の陳勝雄教授にお願いしました。"]
,"每堂只收 6 到 7 位，在我們自己的會議室上課，有問題當場就能問。":["Each class has 6 to 7 seats, in our own meeting room, so you can ask questions on the spot.", "毎回6〜7名、私たちの会議室で行います。質問はその場でどうぞ。"]
,"辦過的課":["What we have taught", "これまでの講座"]
,"星期一":["Mon", "月曜日"]
,"星期二":["Tue", "火曜日"]
,"星期三":["Wed", "水曜日"]
,"星期四":["Thu", "木曜日"]
,"星期五":["Fri", "金曜日"]
,"星期六":["Sat", "土曜日"]
,"星期日":["Sun", "日曜日"]
,"主講：陳勝雄教授（艾博思管理諮詢）":["Taught by Prof. Chen (陳勝雄, 艾博思管理諮詢)", "講師：陳勝雄教授（艾博思管理諮詢）"]
,"信義館會議室":["Xinyi Branch meeting room", "信義館の会議室"]
,"名額 7 位":["7 seats", "定員7名"]
,"名額 6 位":["6 seats", "定員6名"]
,"教授依課堂上的提問，隔天就更新了教材。":["The professor updated the materials the next day, based on questions asked in class.", "授業中の質問をもとに、教授が翌日には教材を更新しました。"]
,"學什麼":["What it covers", "学ぶこと"]
,"帶走什麼":["What you take home", "持ち帰るもの"]
,"費用報銷、內控與營業稅":["Expense claims, internal controls and business tax", "経費精算、内部統制、営業税"]
,"成本規劃與財務績效管理":["Cost planning and financial performance", "原価計画と財務業績の管理"]
,"現金流量管理":["Cash flow management", "キャッシュフロー管理"]
,"費用紀錄、成本與利潤試算、四週現金流預估的範本":["Templates for expense records, cost and profit estimates, and a four-week cash flow forecast", "経費記録、原価と利益の試算、4週間の資金繰り予測のテンプレート"]
,"講座，由騰雲運算（SkyCloud）與辰星合辦":["A talk co-hosted by SkyCloud (騰雲運算) and Morning Stars", "騰雲運算（SkyCloud）と辰星の共催セミナー"]
,"AI 搜尋的趨勢，客戶找公司的入口怎麼變":["AI search trends and how customers' starting points are changing", "AI検索の動向と、お客様が会社を探す入口の変化"]
,"AI 爬蟲流量與網站能見度的產業數據":["Industry data on AI crawler traffic and website visibility", "AIクローラーのアクセスとサイトの見つかりやすさに関する業界データ"]
,"品牌怎麼讓 AI 讀懂、引用的實際案例":["Real cases of brands that AI can read and cite", "AIに正しく読まれ、引用されるブランドの実例"]
,"辰星分享自己的做法，學員用自己的帳號實作":["Morning Stars shared its own methods; participants practised with their own accounts", "辰星のやり方をご紹介し、受講者は自分のアカウントで実習"]
,"公告當天就額滿，後面還有人候補。":["It filled up the day it was announced, with more people on the waitlist.", "案内した当日に満席となり、キャンセル待ちも出ました。"]
,"把一件事跟 AI 講清楚":["Explaining a task clearly to AI", "一つの作業をAIに分かりやすく伝える"]
,"寫一份公司說明書，讓 AI 照自己的規則回答":["Writing a company guide so AI answers by your rules", "会社の説明書を書き、自社のルールでAIに答えさせる"]
,"表單變成小系統、AI 客服對話、網頁設計":["Turning a form into a small system, AI customer service, web page design", "表を小さなシステムに、AIのお客様対応、ウェブページ作り"]
,"一份馬上能用的公司工作範本":["A ready-to-use work template for your company", "すぐに使える自社の業務テンプレート"]
,"11/27 AI 實務應用小班課的上課現場，學員的臉用貼圖遮住了":["The practical AI class on 11/27; participants' faces are covered with stickers", "11/27のAI実務活用クラスの様子。受講者の顔はスタンプで隠しています"]
,"下一堂":["Coming up", "次回の講座"]
,"報名截止":["Sign-up closes", "申込締切"]
,"報名已截止，下次開課會在官方 LINE 公告。":["Sign-up is closed. We will announce the next class on our official LINE.", "お申し込みは締め切りました。次回の講座は公式LINEでお知らせします。"]
,"籌備中：用 AI 做行銷":["In preparation: marketing with AI", "準備中：AIを使ったマーケティング"]
,"這是 11/27 課堂上預告過的主題，日期還沒定。開放報名時會用官方 LINE 通知客戶。":["We announced this topic in the 11/27 class; the date hasn't been set. We will let clients know on our official LINE when sign-up opens.", "11/27の講座で予告したテーマです。日程は未定です。受付開始は、公式LINEでお客様にお知らせします。"]
,"用官方 LINE 報名":["Sign up on LINE", "公式LINEで申し込む"]
,"限辰星現有客戶，還有沒有名額以 LINE 回覆為準。":["For current Morning Stars clients. Please check our LINE reply for seats available.", "辰星をご利用中のお客様限定です。空席はLINEの返信でご確認ください。"]
,"主辦":["Host", "主催"]
,"講師":["Speaker", "講師"]
,"內容":["Content", "内容"]
,"怎麼參加":["Who can join and how", "参加方法"]
,"對象":["Who", "対象"]
,"報名":["Sign up", "申込"]
,"地點":["Where", "場所"]
,"辰星現有的客戶。借址登記、共享座位、獨立辦公室的客戶都可以報名。":["Current Morning Stars clients, whether you have a registered address, a dedicated desk or a private office with us.", "辰星をご利用中のお客様。バーチャルオフィス、コワーキング席、個室オフィスのいずれのお客様もお申し込みいただけます。"]
,"2026 年的三堂都免費。":["All three classes in 2026 were free.", "2026年の3回はすべて無料でした。"]
,"開放報名時，我們會在官方 LINE 公告。照公告的格式回覆就能報名，系統會告訴您第幾位。第一次用這個 LINE 聯絡我們的，要先確認公司名稱才算登記。額滿可以排候補。":["We announce sign-up on our official LINE. Reply in the format given and the system tells you your place. If this is your first time contacting us from this LINE account, we confirm your company name before the registration counts. If the class is full, you can join the waitlist.", "受付開始は公式LINEでお知らせします。ご案内の形式で返信すると、何番目かをシステムがお知らせします。そのLINEから初めてご連絡いただく場合は、会社名を確認してから登録となります。満席の場合はキャンセル待ちができます。"]
,"2026 年的三堂都在世貿館會議室。":["All three classes in 2026 were held in the WTC Branch meeting room.", "2026年の3回はすべて世貿館の会議室で行いました。"]
,"還不是辰星的客戶？":["Not a client yet?", "まだ辰星をご利用でない方へ"]
,"課程只開給客戶。想先了解我們，可以從這三個地方開始。":["The classes are for clients only. To get to know us, start with one of these.", "講座はお客様限定です。まずはこちらからご覧ください。"]
,"看方案怎麼選":["How to choose a plan", "プランの選び方"]
,"屬本單位承租客戶者，本單位將以您綁定於本單位官方 LINE 之帳號，預先建立會員資料，俾您首次登入時即可查看所屬公司之服務資訊；您如不需要，得於會員中心刪除會員或透過官方 LINE 請本單位處理，刪除後不會再自動建立。":["If you are a tenant, we create a member record in advance using the LINE account you have linked to our official LINE, so that you can see your company's service information the first time you sign in. If you do not need it, you can delete your membership in the member center or ask us through our official LINE; it will not be created automatically again.", "ご契約中のお客様については、当社公式 LINE に連携済みのアカウントであらかじめ会員情報を作成し、初回ログイン時にご契約会社のサービス情報をご覧いただけるようにしています。ご不要の場合は、会員センターで退会するか、公式 LINE からお申し付けください。退会後に自動で再作成されることはありません。"],
"當您登入本單位之會員中心時，蒐集您個人資料者為辰星商務中心有限公司（信義館）與辰星管理顧問有限公司（世貿館），用以確認會員身分、讓您查詢與辦理承租之服務，以及於候補之品項或新據點有名額時通知您。蒐集之資料為 LINE 或 Google 之顯示名稱與識別碼、電子郵件、電話（您有提供時），以及您於會員中心填寫之需求。":["When you log in to our member centre, your personal data is collected by Morning Stars Business Center Co., Ltd. (辰星商務中心有限公司, Xinyi Branch) and Morning Stars Management Consulting Co., Ltd. (辰星管理顧問有限公司, WTC Branch) to confirm your membership, let you view and manage the services you rent, and notify you when a waitlisted item or a new location has space. We collect your LINE or Google display name and identifier, email address, phone number (if you provide it), and the needs you fill in at the member centre.", "会員センターにログインされた場合、個人データの収集者は辰星商務中心有限公司（信義館）および辰星管理顧問有限公司（世貿館）です。会員であることの確認、ご契約中のサービスの照会・手続き、キャンセル待ちの項目や新拠点に空きが出た際のお知らせに利用します。収集するのは、LINEまたはGoogleの表示名と識別子、メールアドレス、電話番号（ご提供いただいた場合）、会員センターにご記入いただいたご希望です。"]
,"會員資料僅於本單位內部使用，存放於本單位委託之雲端主機，不會提供予其他公司或個人。屬本單位客戶者，於合約期間與依法應保存之期間內保存；其他會員於最後一次登入或往來後滿 24 個月沒有互動，即刪除會員資料。":["Member data is used only within Morning Stars, is stored on the cloud hosting we engage, and is not provided to other companies or individuals. For our clients, it is kept during the contract term and for any period required by law. For other members, it is deleted after 24 months without interaction since the last login or contact.", "会員データは当社内部でのみ利用し、当社が委託するクラウドサーバーに保管します。他の会社や個人に提供することはありません。お客様のデータは、契約期間中および法令で定められた保存期間中保管します。その他の会員のデータは、最後のログインまたはご連絡から24か月間やり取りがない場合に削除します。"]
,"您可隨時於會員中心查看、修改您填寫之需求、撤回同意或刪除會員，亦可透過官方 LINE 請本單位處理。不填寫需求亦可使用會員中心，惟有適合之空位時，本單位無法主動通知您。":["You can view and edit the needs you filled in, withdraw your consent, or delete your membership in the member centre at any time, or ask us to do so through our official LINE. You can use the member centre without filling in your needs, but we will not be able to notify you when a suitable space becomes available.", "ご記入いただいたご希望の確認・修正、同意の撤回、会員の削除は、いつでも会員センターで行えます。公式LINEからご依頼いただくこともできます。ご希望を記入しなくても会員センターは利用できますが、条件に合う空きが出てもお知らせすることができません。"]
});
// 2026-12-27 辦公室新牌價（信義館 11,000 起、世貿館 18,000 起）、兩館大樓不能停車、更新日期
Object.assign(T, {
"本頁資訊為辰星商務中心營運實務，更新日期 2026-12-27。價格皆為含稅價。公司設立由 Simpany 簡單開公司或配合的會計師承辦、記帳可洽 Simpany，皆由承辦方直接收費；個案能否登記以主管機關認定為準。｜相關頁面：":["This page reflects Morning Stars Business Center's current practice, last updated 2026-12-27. All prices include tax. Incorporation is handled by Simpany or our partner accountant, and bookkeeping by Simpany, each charging directly; whether an individual case can register is subject to the authorities' decision. | Related pages: ", "本ページの情報は辰星商務中心の運営実務に基づき、2026-12-27に更新しました。価格はすべて税込です。会社設立はSimpany（簡単開公司）または提携会計士が、記帳はSimpanyが代行し、いずれも代行先が直接請求します。個別案件の登記可否は主管機関の判断によります。｜関連ページ："],
"本頁資訊為辰星商務中心營運實務，更新日期 2026-12-27。價格皆為含稅價。實際檔期以系統顯示為準。｜相關頁面：":["This page reflects Morning Stars Business Center's current practice, last updated 2026-12-27. All prices include tax. Actual availability is as shown in the booking system. | Related pages: ", "本ページの情報は辰星商務中心の運営実務に基づき、2026-12-27 に更新しました。価格はすべて税込です。実際の空き状況はシステムの表示をご確認ください。｜関連ページ："],
"資訊更新：2026 年 12 月 27 日":["Updated: December 27, 2026", "更新日：2026年12月27日"],
"本頁資訊更新日期：2026 年 12 月 27 日":["Last updated: December 27, 2026", "最終更新日：2026年12月27日"],
"本頁價格為含稅價，資訊更新日 2026-12-27。名額與空間狀態可能變動，以現場確認為準。":["Prices on this page include tax; information updated 2026-12-27. Availability and space status may change — please confirm on site.", "本ページの価格は税込、情報更新日は2026-12-27です。空き状況は変わる場合がありますので、現地でご確認ください。"],
"世貿館 18,000 元那一間沒有對外窗，有對外窗的 20,000 元起。":["The NT$18,000 office at the WTC Branch has no exterior window; offices with a window start at NT$20,000 per month.", "世貿館の18,000元の個室には外窓がありません。外窓付きの個室は20,000元〜です。"],
"有對外窗的 20,000 起":["With an exterior window: from NT$20,000", "外窓付きは20,000元〜"],
"大樓不能停車，請停附近的收費停車場":["No parking in the building; please use a paid car park nearby", "ビル内には駐車できません。近くの有料駐車場をご利用ください"],
"兩館的大樓都不能停車，請停附近的收費停車場。信義館正對面就有一處，世貿館可以停對面的台北國際會議中心（TICC）地下停車場，費率以現場公告為準。":["There is no parking in either building; please use a paid car park nearby. There is one directly opposite the Xinyi Branch, and for the WTC Branch you can use the TICC (Taipei International Convention Center) underground car park across the street. Rates are as posted on site.", "両拠点ともビル内には駐車できませんので、近くの有料駐車場をご利用ください。信義館は向かいに1か所あり、世貿館は向かいの台北国際会議センター（TICC）地下駐車場が利用できます。料金は現地の表示をご確認ください。"],
"大樓不能停車，請停附近的收費停車場。對面的台北國際會議中心地下停車場（嘟嘟房世貿站）最近，步行 10 分鐘內另有愛馬屋 101 場等選擇，費率以現場公告為準。":["There is no parking in the building; please use a paid car park nearby. The nearest is the Taipei International Convention Center underground car park across the street (Times Parking World Trade Center Station), and within a 10-minute walk there are others such as iPark 101. Rates are as posted on site.", "ビル内には駐車できませんので、近くの有料駐車場をご利用ください。いちばん近いのは向かいの台北国際会議センター地下駐車場（嘟嘟房世貿站）で、徒歩10分以内に愛馬屋101場などもあります。料金は現地の表示をご確認ください。"],
"大樓不能停車，請停附近的收費停車場。步行 2 分鐘內有俥亭與 USPACE 兩處可以臨時停車；嘉興公園地下停車場每小時約 30 元，費率以現場公告為準。":["There is no parking in the building; please use a paid car park nearby. Within a 2-minute walk there are two for short-term parking, Ezpark and USPACE; the Jiaxing Park underground car park is about NT$30 per hour. Rates are as posted on site.", "ビル内には駐車できませんので、近くの有料駐車場をご利用ください。徒歩2分以内に俥亭とUSPACEの2か所があり、一時駐車できます。嘉興公園地下駐車場は1時間約30元です。料金は現地の表示をご確認ください。"],
"（月租 4,500 元起，押金兩個月）。":[" (from NT$4,500/month, two months' deposit). ", "（月額4,500元〜、保証金2か月分）。"],
"安靜、生活機能完整":["quiet surroundings and convenient amenities", "静かで生活の利便性が高いこと"],
"可以安靜做事":["you can work quietly", "静かに仕事ができる"],
"TICC 地下停車場（嘟嘟房世貿站，約 60 元/時）":["TICC underground car park (Times Parking World Trade Center Station, about NT$60/hour)", "TICC地下駐車場（嘟嘟房世貿站、約60元／時）"]
});
// 2026-12-28 押金說明、行業檢核新增的項目、包裹規則、辦公室對外窗
Object.assign(T, {
"93 項行業":["93 industries", "93 業種"],
"※ 本工具為實務參考，非稅務或法律意見。台灣沒有法律「明文禁止借址登記」；能否通過取決於①目的事業主管機關對特許業是否要求實體場所／專任人員，②國稅局稽徵實務對稅額結構或需實地查核行業的認定。實際個案仍以會計師、記帳士或所屬稽徵機關（辰星兩館為財政部臺北國稅局信義分局）認定為準。資料版本 v2.1（2026-12-27）：收錄 93 項行業，營業項目代碼依 GCIS 代碼表 V8.0（115.06.08）。":["※ This tool is a practical reference, not tax or legal advice. No Taiwanese law explicitly prohibits virtual-office registration; approval depends on (1) whether the competent authority for a licensed industry requires physical premises or full-time staff, and (2) how the tax bureau's audit practice assesses the tax structure or industries requiring on-site inspection. Individual cases are ultimately determined by your accountant, bookkeeper, or the tax office in charge (for both Morning Stars locations: Xinyi Branch, National Taxation Bureau of Taipei). Data version v2.1 (2026-12-27): 93 industries, business codes per GCIS code table V8.0 (2026-06-08).", "※ 本ツールは実務上の参考であり、税務・法律上の助言ではありません。台湾には住所貸し登記を明文で禁止する法律はなく、可否は①許認可業種に対する主管機関の実体場所・専任人員の要求、②税額構造や実地調査が必要な業種に対する国税局の実務判断によります。個別案件は会計士・記帳士または所轄税務機関（辰星両館は財政部台北国税局信義分局）の認定が最終となります。データ版 v2.1（2026-12-27）：93 業種収録、営業項目コードは GCIS コード表 V8.0（115.06.08）準拠。"],
"✅ 一般可以借址登記":["✅ Usually eligible for a registration address", "✅ 通常、住所登記できます"],
"⚠️ 不建議／通常無法借址":["⚠️ Not recommended / usually not possible", "⚠️ おすすめしません／通常は不可"],
"🟡 可以，但需附條件":["🟡 Possible, with conditions", "🟡 可能ですが、条件があります"],
"🟡 需要先確認實際經營方式":["🟡 We need to confirm how the business operates", "🟡 実際の営業形態の確認が必要です"],
"可辦":["Eligible", "可"],
"不建議":["Not recommended", "非推奨"],
"需附條件":["With conditions", "条件付き"],
"需先確認":["To be confirmed", "要確認"],
"可辦的關鍵條件：":["Key conditions: ", "主な条件："],
"補充說明：":["Note: ", "補足："],
"先確認這幾點：":["Please tell us: ", "確認したい点："],
"法規或實務依據":["Legal or practical basis", "法令・実務上の根拠"],
"其他相關項目：":["Related business types: ", "関連する項目："],
"營業項目不同，判定就不同。若上面的判定與您的實際情形不符，請以專員個案確認為準。":["Results differ by business item. If the result above does not match your situation, please rely on our individual confirmation.", "営業項目によって判定は異なります。上記の判定が実際の状況と合わない場合は、個別確認の結果を優先してください。"],
"資料等級：辰星內部政策":["Source: Morning Stars policy", "情報区分：辰星の内部方針"],
"資料等級：2026-12-27 查證":["Source: checked against official sources on 2026-12-27", "情報区分：2026-12-27 に公的資料で確認"],
"資料等級：主管機關公告（GCIS）":["Source: official announcement (GCIS)", "情報区分：主管機関の公告（GCIS）"],
"室內裝潢、油漆、門窗、輕鋼架工程業":["Interior finishing, painting, doors & windows, light steel framing", "内装・塗装・建具・軽量鉄骨工事業"],
"室內裝潢、油漆、門窗、輕鋼架工程業（可辦）":["Interior finishing, painting, doors & windows, light steel framing (eligible)", "内装・塗装・建具・軽量鉄骨工事業（可）"],
"施工都在客戶的案場，可以借址登記。":["All work is done at the client's site, so a registration address can be used.", "工事はすべてお客様の現場で行うため、住所登記できます。"],
"工具與材料不能放在登記地址，並須使用統一發票。營業項目另有營造業（E1 開頭代碼）的，依營造業判定。":["Tools and materials cannot be kept at the registered address, and the company must issue uniform invoices. If the business items also include construction (codes starting with E1), the construction rule applies.", "工具や材料は登記住所に置けず、統一発票の発行が必要です。営業項目に建設業（E1で始まるコード）が含まれる場合は、建設業として判定します。"],
"經濟部營業項目代碼表（非登記前應經許可業務）；涉及固定隔間、天花板等室內裝修的，另依建築物室內裝修管理辦法領登記證":["MOEA business item code table (no permit needed before registration); interior renovation involving fixed partitions or ceilings also requires a certificate under the Regulations for the Management of Interior Renovation of Buildings", "経済部 営業項目コード表（登記前の許可は不要）。固定間仕切りや天井などの内装工事は、別途、建築物室内装修管理弁法に基づく登記証が必要"],
"景觀設計業":["Landscape design", "造園・景観デザイン業"],
"景觀設計業（可辦）":["Landscape design (eligible)", "造園・景観デザイン業（可）"],
"只做設計、不承包施工的，可以借址登記。":["Design-only companies that do not contract for construction can use a registration address.", "設計のみで施工を請け負わない場合は、住所登記できます。"],
"承包造園、景觀或綠化工程屬於專業營造業，不適用借址登記。":["Contracting for garden, landscape or planting works counts as specialised construction and cannot use a registration address.", "造園・景観・緑化工事の請負は専門建設業にあたり、住所登記はご利用いただけません。"],
"經濟部營業項目代碼表（景觀設計業非登記前應經許可業務；庭園、景觀工程專業營造業須先取得許可）":["MOEA business item code table (landscape design needs no permit before registration; garden and landscape construction does)", "経済部 営業項目コード表（景観設計業は登記前の許可は不要。庭園・景観工事の専門建設業は事前の許可が必要）"],
"一般安裝修繕（不用執照的項目）":["General installation and repair (no licence required)", "一般的な設置・修繕（免許不要の項目）"],
"一般安裝修繕（不用執照的項目）（可辦）":["General installation and repair (no licence required) (eligible)", "一般的な設置・修繕（免許不要の項目）（可）"],
"不需要另外領執照的安裝與修繕，工作都在客戶那邊，可以借址登記。":["Installation and repair work that needs no separate licence and is done at the client's site can use a registration address.", "別途免許の要らない設置・修繕で、作業がお客様先で行われる場合は、住所登記できます。"],
"機具與材料不能放在登記地址，並須使用統一發票。營業項目含電器承裝、自來水管承裝、大型空調、排水承裝、燃氣熱水器承裝或營造的，依該項行業判定。":["Equipment and materials cannot be kept at the registered address, and the company must issue uniform invoices. If the business items include licensed electrical, water pipe, large air-conditioning, drainage or gas water-heater work, or construction, the rule for that item applies.", "機材や材料は登記住所に置けず、統一発票の発行が必要です。営業項目に電気工事、水道管工事、大型空調、排水設備、ガス給湯器の設置、または建設業が含まれる場合は、その業種として判定します。"],
"經濟部營業項目代碼表（所列項目非登記前應經許可業務）":["MOEA business item code table (the listed items need no permit before registration)", "経済部 営業項目コード表（記載の項目は登記前の許可は不要）"],
"會議及展覽服務業":["Conference and exhibition services", "会議・展示会サービス業"],
"會議及展覽服務業（可辦）":["Conference and exhibition services (eligible)", "会議・展示会サービス業（可）"],
"展覽與活動在外面的場地舉辦，可以借址登記。":["Exhibitions and events are held at outside venues, so a registration address can be used.", "展示会やイベントは外部の会場で行うため、住所登記できます。"],
"經濟部營業項目代碼表（非登記前應經許可業務）":["MOEA business item code table (no permit needed before registration)", "経済部 営業項目コード表（登記前の許可は不要）"],
"圖書、雜誌、有聲、軟體出版業":["Book, magazine, audio and software publishing", "書籍・雑誌・音声・ソフトウェア出版業"],
"圖書、雜誌、有聲、軟體出版業（可辦）":["Book, magazine, audio and software publishing (eligible)", "書籍・雑誌・音声・ソフトウェア出版業（可）"],
"可以借址登記，庫存請放在別處。":["A registration address can be used. Please keep stock elsewhere.", "住所登記できます。在庫は別の場所に置いてください。"],
"以錄製節目、拍攝影片為主的屬於影音類，只能登記在信義館。":["Companies that mainly record shows or shoot videos count as video businesses and can only register at the Xinyi Branch.", "番組収録や動画撮影が中心の場合は映像関連にあたり、信義館のみ登記できます。"],
"藝文服務業":["Arts and cultural services", "芸術・文化サービス業"],
"藝文服務業（需先確認）":["Arts and cultural services (to be confirmed)", "芸術・文化サービス業（要確認）"],
"需要先確認實際經營方式，簽約前請先與我們聯絡。":["We need to confirm how the business actually operates. Please contact us before signing.", "実際の営業形態を先に確認する必要があります。ご契約の前にお問い合わせください。"],
"展覽或演出在哪裡舉辦。要在登記地址展演、開畫廊或存放作品的，無法借址。":["Where the exhibitions or performances take place. Companies that want to exhibit, run a gallery or store works at the registered address cannot use it.", "展示や公演をどこで行うか。登記住所での展示・公演、ギャラリー運営、作品の保管を希望される場合は、ご利用いただけません。"],
"經濟部營業項目代碼表（非登記前應經許可業務；展演場所須符合都市計畫、建築管理與消防規定）":["MOEA business item code table (no permit needed before registration; venues must meet zoning, building and fire-safety rules)", "経済部 営業項目コード表（登記前の許可は不要。会場は都市計画・建築管理・消防の規定に適合が必要）"],
"演藝活動業":["Performing arts and talent management", "芸能活動・タレントマネジメント業"],
"演藝活動業（需先確認）":["Performing arts and talent management (to be confirmed)", "芸能活動・タレントマネジメント業（要確認）"],
"經紀的是演員、模特兒還是直播主。只能登記在信義館，登記地址不能拍攝、直播、排練或面試。":["Whether you represent actors, models or live streamers. Registration is at the Xinyi Branch only, and no filming, streaming, rehearsals or auditions are allowed at the registered address.", "所属が俳優・モデル・配信者のいずれか。登記は信義館のみで、登記住所での撮影・配信・リハーサル・面接はできません。"],
"影片、電視廣播節目製作發行":["Film, TV and radio programme production and distribution", "映像・テレビ・ラジオ番組の制作・配給"],
"影片、電視廣播節目製作發行（可辦）":["Film, TV and radio programme production and distribution (eligible)", "映像・テレビ・ラジオ番組の制作・配給（可）"],
"影音類可以借址登記，但只能登記在信義館（世貿館不受理影音、直播類），拍攝請另外安排場地。":["Video businesses can use a registration address, but only at the Xinyi Branch (the WTC Branch does not accept video or live-streaming businesses). Please arrange filming elsewhere.", "映像関連は住所登記できますが、信義館のみです（世貿館では映像・ライブ配信関連は受け付けていません）。撮影は別の場所をご手配ください。"],
"限信義館":["Xinyi Branch only", "信義館のみ"],
"廣播業、電視業、頻道事業":["Radio, television and channel operators", "ラジオ・テレビ放送業、チャンネル事業"],
"廣播業、電視業、頻道事業（不建議）":["Radio, television and channel operators (not recommended)", "ラジオ・テレビ放送業、チャンネル事業（非推奨）"],
"須先取得國家通訊傳播委員會（NCC）許可，無法以借址登記辦理。":["A permit from the National Communications Commission (NCC) is required first, so a registration-only address cannot be used.", "国家通訊伝播委員会（NCC）の許可が先に必要なため、住所登記はご利用いただけません。"],
"只製作節目、不經營頻道的，請查「影片製作」。":["If you only produce programmes and do not run a channel, please look up 影片製作 (film production).", "番組制作のみでチャンネルを運営しない場合は、「影片製作」（映像制作）で検索してください。"],
"經濟部營業項目代碼表（登記前應經許可業務）":["MOEA business item code table (permit required before registration)", "経済部 営業項目コード表（登記前に許可が必要な業務）"],
"音樂展演空間業、畫廊":["Live music venues and art galleries", "ライブハウス・ギャラリー"],
"音樂展演空間業、畫廊（不建議）":["Live music venues and art galleries (not recommended)", "ライブハウス・ギャラリー（非推奨）"],
"需要實際場地接待觀眾，無法只用登記地址辦理。":["A real venue for the audience is needed, so a registration-only address cannot be used.", "観客を迎える実際の会場が必要なため、登記住所だけでは手続きできません。"],
"經濟部營業項目代碼表；場所須符合都市計畫、建築管理與消防規定":["MOEA business item code table; venues must meet zoning, building and fire-safety rules", "経済部 営業項目コード表。会場は都市計画・建築管理・消防の規定に適合が必要"],
"特定寵物批發、零售業":["Dog and cat wholesale and retail", "犬・猫の卸売・小売業"],
"特定寵物批發、零售業（不建議）":["Dog and cat wholesale and retail (not recommended)", "犬・猫の卸売・小売業（非推奨）"],
"犬貓買賣與繁殖須先取得許可，並具備合格場所與專任人員，無法以借址登記辦理。":["Selling or breeding dogs and cats requires a permit, approved premises and full-time staff, so a registration-only address cannot be used.", "犬・猫の売買や繁殖には、事前の許可と基準を満たす施設・専任スタッフが必要なため、住所登記はご利用いただけません。"],
"只賣寵物用品或寵物食品的，請查「寵物用品」。":["If you only sell pet supplies or pet food, please look up 寵物用品 (pet supplies).", "ペット用品やペットフードの販売のみの場合は、「寵物用品」（ペット用品）で検索してください。"],
"動物保護法第 22 條；特定寵物業管理辦法":["Animal Protection Act, Art. 22; Regulations for the Management of Specific Pet Businesses", "動物保護法 第22条、特定寵物業管理弁法"],
"汽車路線貨運、貨櫃貨運業":["Route trucking and container haulage", "路線トラック・コンテナ運送業"],
"汽車路線貨運、貨櫃貨運業（不建議）":["Route trucking and container haulage (not recommended)", "路線トラック・コンテナ運送業（非推奨）"],
"須先向監理機關取得汽車貨運業執照，並有自己的車輛與停車場，無法以借址登記辦理。":["A trucking licence from the motor vehicle authority, your own vehicles and a parking lot are required, so a registration-only address cannot be used.", "監理機関の貨物運送業免許と、自社の車両・駐車場が必要なため、住所登記はご利用いただけません。"],
"公路法；汽車運輸業管理規則；經濟部營業項目代碼表（登記前應經許可業務）":["Highway Act; Regulations for Automobile Transportation Operators; MOEA business item code table (permit required before registration)", "公路法、汽車運輸業管理規則、経済部 営業項目コード表（登記前に許可が必要な業務）"],
"美容美髮、瘦身、寵物美容":["Beauty, hair, slimming and pet grooming", "美容・理美容・痩身・ペット美容"],
"美容美髮、瘦身、寵物美容（不建議）":["Beauty, hair, slimming and pet grooming (not recommended)", "美容・理美容・痩身・ペット美容（非推奨）"],
"美甲美睫、美容美髮、瘦身、紋繡刺青與寵物美容需要實際營業場所，本中心不受理；店開在別處或到府服務的也一樣。":["Nail and eyelash services, beauty and hair, slimming, permanent make-up and tattoos, and pet grooming need real business premises, so we do not accept them — even if the shop is elsewhere or the service is mobile.", "ネイル・まつげ、美容・理美容、痩身、アートメイク・タトゥー、ペット美容は実際の営業場所が必要なため、当センターでは受け付けていません。店舗が別の場所にある場合や出張サービスの場合も同様です。"],
"辰星內部政策（2026-12-27）：須有實際營業場所":["Morning Stars policy (2026-12-27): real business premises required", "辰星の内部方針（2026-12-27）：実際の営業場所が必要"],
"新娘秘書、彩妝造型":["Bridal styling and make-up", "ブライダルヘアメイク・メイクアップ"],
"新娘秘書、彩妝造型（需先確認）":["Bridal styling and make-up (to be confirmed)", "ブライダルヘアメイク・メイクアップ（要確認）"],
"有沒有自己的店或工作室、是否使用統一發票。要在登記地址提供服務的，無法借址。":["Whether you have your own shop or studio, and whether you issue uniform invoices. Companies that want to serve clients at the registered address cannot use it.", "ご自身の店舗やスタジオの有無、統一発票を発行するか。登記住所でサービスを提供したい場合は、ご利用いただけません。"],
"化粧品、美容用品、清潔用品批發":["Wholesale of cosmetics, beauty supplies and cleaning products", "化粧品・美容用品・清掃用品の卸売"],
"化粧品、美容用品、清潔用品批發（需先確認）":["Wholesale of cosmetics, beauty supplies and cleaning products (to be confirmed)", "化粧品・美容用品・清掃用品の卸売（要確認）"],
"貨放在哪裡、有沒有出口、有沒有賣殺蟲或環境消毒藥。貨不能放在登記地址，也不能辦理出口。":["Where the goods are stored, whether anything is exported, and whether you sell insecticides or environmental disinfectants. Goods cannot be stored at the registered address, and export filings are not possible here.", "商品の保管場所、輸出の有無、殺虫剤や環境用消毒剤の販売の有無。登記住所に商品を置くこと、輸出の手続きはできません。"],
"經濟部營業項目代碼表（非登記前應經許可業務）；化粧品衛生安全管理法；環境用藥管理法":["MOEA business item code list (no pre-registration permit required); Cosmetic Hygiene and Safety Act; Environmental Agents Control Act", "経済部営業項目コード表（登記前の許可は不要）、化粧品衛生安全管理法、環境用薬管理法"],
"整復推拿、經絡調理、按摩業":["Traditional bodywork and massage", "整体・経絡ケア・マッサージ業"],
"整復推拿、經絡調理、按摩業（需先確認）":["Traditional bodywork and massage (to be confirmed)", "整体・経絡ケア・マッサージ業（要確認）"],
"實際服務的店在哪裡、那裡有沒有辦稅籍登記、是否使用統一發票。要在登記地址提供服務的，無法借址。":["Where the shop is, whether that location has tax registration, and whether you issue uniform invoices. Companies that want to serve clients at the registered address cannot use it.", "実際の店舗の場所、その店舗の税籍登記の有無、統一発票を発行するか。登記住所でサービスを提供したい場合は、ご利用いただけません。"],
"經濟部營業項目代碼表（非登記前應經許可業務）；衛生福利部民俗調理業管理規範（不得涉及醫療行為）":["MOEA business item code table (no permit needed before registration); Ministry of Health and Welfare guidelines on folk therapy (no medical practice)", "経済部 営業項目コード表（登記前の許可は不要）、衛生福利部 民俗調理業管理規範（医療行為は不可）"],
"命理、堪輿":["Fortune telling and feng shui", "占い・風水"],
"命理、堪輿（需先確認）":["Fortune telling and feng shui (to be confirmed)", "占い・風水（要確認）"],
"會不會在登記地址接待客人、是否使用統一發票、是不是以直播為主（直播類只能登記在信義館）。":["Whether you will receive clients at the registered address, whether you issue uniform invoices, and whether you mainly live-stream (live-streaming businesses can only register at the Xinyi Branch).", "登記住所でお客様を迎えるか、統一発票を発行するか、ライブ配信が中心か（配信関連は信義館のみ登記できます）。"],
"經濟部營業項目代碼表（沒有專用代碼，以公司名稱及所營事業預查核定為準）":["MOEA business item code table (no dedicated code; the company name and business item pre-check decides)", "経済部 営業項目コード表（専用コードなし。会社名称・事業目的の事前審査の結果による）"],
"寵物食品及其用品批發、零售業":["Pet food and pet supplies wholesale and retail", "ペットフード・ペット用品の卸売・小売業"],
"寵物食品及其用品批發、零售業（需先確認）":["Pet food and pet supplies wholesale and retail (to be confirmed)", "ペットフード・ペット用品の卸売・小売業（要確認）"],
"貨放在哪裡、有沒有出口、是不是自己製造或分裝。貨不能放在登記地址，也不能辦理出口。":["Where the goods are kept, whether you export, and whether you manufacture or repack. Goods cannot be kept at the registered address, and exporting is not allowed.", "商品の保管場所、輸出の有無、自社で製造・小分けするか。商品は登記住所に置けず、輸出もできません。"],
"經濟部營業項目代碼表（非登記前應經許可業務）；寵物食品業者申報辦法":["MOEA business item code table (no permit needed before registration); reporting regulations for pet food businesses", "経済部 営業項目コード表（登記前の許可は不要）、寵物食品業者申報弁法"],
"環境用藥批發業":["Environmental pesticide wholesale", "環境用薬剤の卸売業"],
"環境用藥批發業（需先確認）":["Environmental pesticide wholesale (to be confirmed)", "環境用薬剤の卸売業（要確認）"],
"賣的是一般環境用藥還是特殊環境用藥、有沒有進出口。部分項目須先領許可執照，並設置專業技術人員。":["Whether you sell general or special environmental agents, and whether you import or export. Some items require a licence and qualified technical staff.", "一般用か特殊用の環境用薬剤か、輸出入の有無。一部の項目は許可証と専門技術者の設置が必要です。"],
"環境用藥管理法":["Environmental Agents Control Act", "環境用薬管理法"],
"家具及裝設品製造業":["Furniture and fixtures manufacturing", "家具・造作品製造業"],
"家具及裝設品製造業（需先確認）":["Furniture and fixtures manufacturing (to be confirmed)", "家具・造作品製造業（要確認）"],
"在哪裡製作、材料與成品放在哪裡。製作和存放都要在別處，登記地址只供公司登記使用。":["Where you manufacture and where materials and finished goods are kept. Both must be elsewhere; the address is for company registration only.", "製作場所と、材料・完成品の保管場所。製作も保管も別の場所で行う必要があり、登記住所は会社登記専用です。"],
"經濟部營業項目代碼表（非登記前應經許可業務）；工廠管理輔導法（達一定規模須辦理工廠登記）":["MOEA business item code table (no permit needed before registration); Factory Management Act (factory registration required above a certain scale)", "経済部 営業項目コード表（登記前の許可は不要）、工廠管理輔導法（一定規模以上は工場登記が必要）"],
"電器承裝、自來水管、冷凍空調、排水、熱水器承裝":["Licensed electrical, water pipe, refrigeration & air-conditioning, drainage and water-heater contractors", "電気・水道管・冷凍空調・排水・給湯器の設備工事業"],
"電器承裝、自來水管、冷凍空調、排水、熱水器承裝（需先確認）":["Licensed electrical, water pipe, refrigeration & air-conditioning, drainage and water-heater contractors (to be confirmed)", "電気・水道管・冷凍空調・排水・給湯器の設備工事業（要確認）"],
"執照或許可是否已經取得、機具放在哪裡。部分項目依規定要有固定營業場所，只借地址多半不適合。":["Whether the licence or permit has been obtained and where equipment is kept. Some items must have fixed business premises, so a registration-only address is usually not suitable.", "免許や許可を取得済みか、機材の保管場所。一部の項目は固定の営業場所が必要なため、住所のみのご利用は多くの場合適していません。"],
"經濟部營業項目代碼表（自來水管承裝商、冷凍空調工程業、下水道用戶排水設備承裝商為登記前應經許可業務）":["MOEA business item code table (water pipe contractors, refrigeration and air-conditioning engineering, and sewer drainage contractors need a permit before registration)", "経済部 営業項目コード表（水道管工事、冷凍空調工事、下水道排水設備工事は登記前に許可が必要な業務）"],
"二手車買賣":["Used-car and used-motorcycle sales", "中古車・中古バイク販売"],
"二手車買賣（不建議）":["Used-car and used-motorcycle sales (not recommended)", "中古車・中古バイク販売（非推奨）"],
"二手車買賣的看車與交車需要實際營業場所，本中心不受理。":["Viewing and handing over used vehicles needs real business premises, so we do not accept this business.", "中古車の現車確認や納車には実際の営業場所が必要なため、当センターでは受け付けていません。"],
"汽機車與零件配備買賣":["Car, motorcycle and parts sales", "自動車・バイク・部品の販売"],
"汽機車與零件配備買賣（需先確認）":["Car, motorcycle and parts sales (to be confirmed)", "自動車・バイク・部品の販売（要確認）"],
"賣的是新車還是零件（二手車不受理）、看車交車的場地與貨放在哪裡、有沒有出口或幫人安裝。":["Whether you sell new vehicles or parts (used vehicles are not accepted), where vehicles are shown and goods are kept, and whether you export or do installation.", "新車か部品か（中古車は受け付けていません）、現車確認・納車の場所と商品の保管場所、輸出や取り付け作業の有無。"],
"運輸承攬、倉儲業":["Freight forwarding and warehousing", "運送取扱・倉庫業"],
"運輸承攬、倉儲業（需先確認）":["Freight forwarding and warehousing (to be confirmed)", "運送取扱・倉庫業（要確認）"],
"貨由誰載、會不會進到登記地址。自己派車或找個人司機載貨，屬於汽車貨運業，無法借址。":["Who carries the goods and whether they come to the registered address. Using your own trucks or individual drivers counts as trucking and cannot use a registration address.", "誰が荷物を運ぶか、登記住所に荷物が入るか。自社の車両や個人ドライバーで運ぶ場合は貨物運送業にあたり、ご利用いただけません。"],
"經濟部營業項目代碼表（航空貨運承攬業、海運承攬運送業為登記前應經許可業務）；公路法":["MOEA business item code table (air and ocean freight forwarding need a permit before registration); Highway Act", "経済部 営業項目コード表（航空・海運の貨物運送取扱業は登記前に許可が必要な業務）、公路法"],
"運動表演、運動比賽業":["Sports performances and competitions", "スポーツ興行・競技大会業"],
"運動表演、運動比賽業（需先確認）":["Sports performances and competitions (to be confirmed)", "スポーツ興行・競技大会業（要確認）"],
"活動是不是都在外面的場地舉辦。營業項目另有運動訓練業或運動場館業的，本中心不受理。":["Whether all events are held at outside venues. We do not accept companies whose business items also include sports training or sports venues.", "イベントをすべて外部の会場で行うか。営業項目にスポーツトレーニング業やスポーツ施設業が含まれる場合は受け付けていません。"],
"住宅及大樓開發租售業":["Residential and building development (property developers)", "住宅・ビル開発分譲業（デベロッパー）"],
"住宅及大樓開發租售業（不建議）":["Residential and building development (property developers) (not recommended)", "住宅・ビル開発分譲業（デベロッパー）（非推奨）"],
"建設公司（自己蓋房子、推案）需要實際營業場所，本中心不受理。推案期間的大額留抵也容易被國稅局列為查核對象。":["Property developers (companies that build and sell their own projects) need real business premises, so we do not accept them. Large input-tax credits during development also tend to draw tax-office reviews.", "デベロッパー（自社で建設・分譲する会社）は実際の営業場所が必要なため、当センターでは受け付けていません。開発期間中の多額の仕入税額の繰越も、国税局の調査対象になりやすい点です。"],
"辰星內部政策（2026-12-27）：須有實際營業場所；營業稅法第39條（溢付稅額之留抵與退還）":["Morning Stars policy (2026-12-27): real business premises required; Business Tax Act, Art. 39 (carry-forward and refund of overpaid tax)", "辰星の内部方針（2026-12-27）：実際の営業場所が必要。営業税法 第39条（過払い税額の繰越と還付）"],
"人力派遣業":["Staffing / temporary worker dispatch", "人材派遣業"],
"人力派遣業（可辦）":["Staffing / temporary worker dispatch (eligible)", "人材派遣業（可）"],
"人力派遣業（IZ12010）本身不是特許行業，可辦理借址登記——這與「就業服務業（人力仲介，I701011）」不同，兩者常被混為一談。":["Staffing (IZ12010) is not a licensed business and can use a registration address. It is different from employment services (job placement, I701011), and the two are often confused.", "人材派遣業（IZ12010）自体は許可業種ではなく、住所登記できます。「就業服務業（人材紹介、I701011）」とは異なりますが、よく混同されます。"],
"自己僱用員工、派到客戶公司上班的，可以借址登記。同時做人力仲介（介紹工作、引進移工）的，依就業服務業判定，無法借址。":["Companies that employ their own staff and send them to clients can use a registration address. If you also do job placement (introducing jobs or bringing in migrant workers), the employment-services rule applies and the address cannot be used.", "自社で雇用したスタッフを取引先に派遣する会社は住所登記できます。人材紹介（職業紹介・外国人労働者の受け入れ）も行う場合は就業服務業として判定し、ご利用いただけません。"],
"GCIS 代碼表 V8.0（IZ12010 未列入登記前應經許可業務清單）":["GCIS code table V8.0 (IZ12010 is not on the list of businesses needing a permit before registration)", "GCIS コード表 V8.0（IZ12010 は登記前に許可が必要な業務リストに含まれない）"],
"運動訓練業":["Sports and fitness training", "スポーツトレーニング業"],
"運動訓練業（不建議）":["Sports and fitness training (not recommended)", "スポーツトレーニング業（非推奨）"],
"運動訓練需要實際的上課與教學場地，借址現場無法提供，不可登記在辰星商務中心；健身教練在別處或到府教課的也一樣。":["Sports training needs a real place for classes, which a registration address cannot provide, so it cannot be registered at Morning Stars. The same applies to personal trainers who teach elsewhere or at clients' homes.", "スポーツトレーニングには実際のレッスン場所が必要で、登記住所では提供できないため、辰星商務中心では登記できません。別の場所や出張で指導するパーソナルトレーナーも同様です。"],
"辰星內部政策（2026-10-16）：須有實際作業或活動場地":["Morning Stars policy (2026-10-16): a real work or activity site is required", "辰星の内部方針（2026-10-16）：実際の作業・活動場所が必要"],
"人力仲介（介紹工作、引進移工）":["Job placement (introducing jobs, bringing in migrant workers)", "人材紹介（職業紹介・外国人労働者の受け入れ）"],
"屬特許業，須私立就業服務機構許可＋固定營業處所＋資本額保證金，純借址無法通過。":["A licensed business: it needs an employment-service permit, fixed premises, and capital and guarantee deposits, so a registration-only address will not pass.", "許可業種です。私立就業服務機構の許可、固定の営業場所、資本金と保証金が必要なため、住所のみでは認められません。"],
"自己僱用員工、派到客戶公司上班的，可以借址登記。":["Companies that employ their own staff and send them to clients can use a registration address.", "自社で雇用したスタッフを取引先に派遣する会社は、住所登記できます。"],
"同時做人力仲介（介紹工作、引進移工）的，依人力仲介判定，無法借址。":["If you also do job placement (introducing jobs or bringing in migrant workers), the job placement rule applies and the address cannot be used.", "人材紹介（職業紹介・外国人労働者の受け入れ）も行う場合は人材紹介として判定し、ご利用いただけません。"],
"美甲美睫、美容、紋繡刺青、寵物美容":["Nails, eyelashes, beauty, permanent make-up, tattoos and pet grooming", "ネイル・まつげ・美容、アートメイク・タトゥー、ペット美容"],
"這類行業需要實際營業場所，本中心不受理；店開在別處或到府服務的也一樣。":["These businesses need real business premises, so we do not accept them — even if the shop is elsewhere or the service is mobile.", "これらの業種は実際の営業場所が必要なため、当センターでは受け付けていません。店舗が別の場所にある場合や出張サービスの場合も同様です。"],
"看車與交車需要實際營業場所，本中心不受理。":["Viewing and handing over vehicles needs real business premises, so we do not accept this business.", "現車確認や納車には実際の営業場所が必要なため、当センターでは受け付けていません。"],
"須有實際作業或活動場地，借址現場無法提供，本中心不受理；健身教練在別處或到府教課的也一樣。":["A real work or activity site is needed, which a registration address cannot provide, so we do not accept this business. The same applies to personal trainers who teach elsewhere or at clients' homes.", "実際の作業・活動場所が必要で、登記住所では提供できないため受け付けていません。別の場所や出張で指導するパーソナルトレーナーも同様です。"],
"建設公司／不動產開發":["Property developers / real-estate development", "デベロッパー／不動産開発"],
"建設公司（自己蓋房子、推案）需要實際營業場所，本中心不受理。":["Property developers (companies that build and sell their own projects) need real business premises, so we do not accept them.", "デベロッパー（自社で建設・分譲する会社）は実際の営業場所が必要なため、当センターでは受け付けていません。"],
"美甲美睫、美容、紋繡刺青、寵物美容、二手車買賣、建設公司、健身教練":["Nails, eyelashes and beauty, permanent make-up and tattoos, pet grooming, used-car sales, property developers, personal fitness trainers", "ネイル・まつげ・美容、アートメイク・タトゥー、ペット美容、中古車販売、デベロッパー、パーソナルトレーナー"],
"：需要實際營業場所，本中心不受理；店開在別處或到府服務的也一樣。":[": real business premises are needed, so we do not accept them, even if the shop is elsewhere or the service is mobile.", "：実際の営業場所が必要なため受け付けていません。店舗が別の場所にある場合や出張サービスの場合も同様です。"],
"包裹與宅配：":["Parcels: ", "小包・宅配便："],
"公司的包裹、宅配可以代收，10 公斤以內、最長邊 60 公分以內，一次最多一箱；收到通知後，請隔天來拿。":["we accept your company's parcels up to 10 kg and 60 cm on the longest side, one box at a time. Please collect them the day after you are notified.", "会社宛ての小包・宅配便は、10kg以内・最長辺60cm以内、一度に1箱までお受け取りします。到着通知の翌日にお引き取りください。"],
"貨到付款：":["Cash on delivery: ", "代金引換："],
"我們不代墊款項，請先付清再寄；租用座位或辦公室的客戶可以先跟我們說。":["we do not pay on your behalf, so please prepay before shipping. Clients renting a desk or office can ask us in advance.", "立替払いはいたしません。先にお支払いを済ませてからお送りください。デスクやオフィスをご利用のお客様は、事前にご相談いただけます。"],
"本頁資訊為辰星商務中心營運實務，更新日期 2026-12-27，僅供參考，非稅務或法律意見。｜相關頁面：":["This page reflects Morning Stars Business Center's current practice, last updated 2026-12-27, for reference only and not tax or legal advice. | Related pages: ", "本ページの情報は辰星商務中心の運営実務に基づき、2026-12-27に更新したもので、参考情報であり税務・法律上の助言ではありません。｜関連ページ："]
});
/* 2026-12-28 名額三種狀態（額滿收候補／有名額候補優先／尚有名額）會出現的每一句，一次收齊＝換狀態時不用改版本號。
   句子的來源＝工具_名額句子.js，兩邊要一起改 */
Object.assign(T, {
"兩館借址登記開放候補，歡迎洽詢。":[" Registration addresses at both branches: waiting list open — ask us for details.", "両館の登記住所はキャンセル待ちを受付中です。お気軽にご相談ください。"],
"兩館借址登記有名額釋出，依候補順序優先，歡迎登記。":[" Registration addresses at both branches: places have opened up and are offered in waiting-list order — you are welcome to sign up.", "両館の登記住所に空きが出ました。キャンセル待ちの順番に優先してご案内します。ぜひご登録ください。"],
"兩館借址登記尚有名額，歡迎洽詢。":[" Registration addresses at both branches: openings available — ask us for details.", "両館の登記住所は空きがあります。お気軽にご相談ください。"],
"兩館獨立辦公室開放候補登記，歡迎洽詢。":[" Private offices at both branches: waiting list open — ask us for details.", "両館の個室オフィスはキャンセル待ちを受付中です。お気軽にご相談ください。"],
"兩館獨立辦公室有名額釋出，依候補順序優先，歡迎登記。":[" Private offices at both branches: places have opened up and are offered in waiting-list order — you are welcome to sign up.", "両館の個室オフィスに空きが出ました。キャンセル待ちの順番に優先してご案内します。ぜひご登録ください。"],
"兩館獨立辦公室尚有名額，歡迎洽詢。":[" Private offices at both branches: openings available — ask us for details.", "両館の個室オフィスは空きがあります。お気軽にご相談ください。"],
"兩館共享座位開放候補登記，歡迎洽詢。":[" Dedicated desks at both branches: waiting list open — ask us for details.", "両館の専用デスクはキャンセル待ちを受付中です。お気軽にご相談ください。"],
"兩館共享座位有名額釋出，依候補順序優先，歡迎登記。":[" Dedicated desks at both branches: places have opened up and are offered in waiting-list order — you are welcome to sign up.", "両館の専用デスクに空きが出ました。キャンセル待ちの順番に優先してご案内します。ぜひご登録ください。"],
"兩館共享座位尚有名額，歡迎洽詢。":[" Dedicated desks at both branches: openings available — ask us for details.", "両館の専用デスクは空きがあります。お気軽にご相談ください。"],
"世貿館借址登記開放候補，歡迎洽詢。":[" Registration addresses at the WTC Branch: waiting list open — ask us for details.", "世貿館の登記住所はキャンセル待ちを受付中です。お気軽にご相談ください。"],
"世貿館借址登記有名額釋出，依候補順序優先，歡迎登記。":[" Registration addresses at the WTC Branch: places have opened up and are offered in waiting-list order — you are welcome to sign up.", "世貿館の登記住所に空きが出ました。キャンセル待ちの順番に優先してご案内します。ぜひご登録ください。"],
"世貿館借址登記尚有名額，歡迎洽詢。":[" Registration addresses at the WTC Branch: openings available — ask us for details.", "世貿館の登記住所は空きがあります。お気軽にご相談ください。"],
"世貿館獨立辦公室開放候補登記，歡迎洽詢。":[" Private offices at the WTC Branch: waiting list open — ask us for details.", "世貿館の個室オフィスはキャンセル待ちを受付中です。お気軽にご相談ください。"],
"世貿館獨立辦公室有名額釋出，依候補順序優先，歡迎登記。":[" Private offices at the WTC Branch: places have opened up and are offered in waiting-list order — you are welcome to sign up.", "世貿館の個室オフィスに空きが出ました。キャンセル待ちの順番に優先してご案内します。ぜひご登録ください。"],
"世貿館獨立辦公室尚有名額，歡迎洽詢。":[" Private offices at the WTC Branch: openings available — ask us for details.", "世貿館の個室オフィスは空きがあります。お気軽にご相談ください。"],
"世貿館共享座位開放候補登記，歡迎洽詢。":[" Dedicated desks at the WTC Branch: waiting list open — ask us for details.", "世貿館の専用デスクはキャンセル待ちを受付中です。お気軽にご相談ください。"],
"世貿館共享座位有名額釋出，依候補順序優先，歡迎登記。":[" Dedicated desks at the WTC Branch: places have opened up and are offered in waiting-list order — you are welcome to sign up.", "世貿館の専用デスクに空きが出ました。キャンセル待ちの順番に優先してご案内します。ぜひご登録ください。"],
"世貿館共享座位尚有名額，歡迎洽詢。":[" Dedicated desks at the WTC Branch: openings available — ask us for details.", "世貿館の専用デスクは空きがあります。お気軽にご相談ください。"],
"信義館借址登記開放候補，歡迎洽詢。":[" Registration addresses at the Xinyi Branch: waiting list open — ask us for details.", "信義館の登記住所はキャンセル待ちを受付中です。お気軽にご相談ください。"],
"信義館借址登記有名額釋出，依候補順序優先，歡迎登記。":[" Registration addresses at the Xinyi Branch: places have opened up and are offered in waiting-list order — you are welcome to sign up.", "信義館の登記住所に空きが出ました。キャンセル待ちの順番に優先してご案内します。ぜひご登録ください。"],
"信義館借址登記尚有名額，歡迎洽詢。":[" Registration addresses at the Xinyi Branch: openings available — ask us for details.", "信義館の登記住所は空きがあります。お気軽にご相談ください。"],
"信義館獨立辦公室開放候補登記，歡迎洽詢。":[" Private offices at the Xinyi Branch: waiting list open — ask us for details.", "信義館の個室オフィスはキャンセル待ちを受付中です。お気軽にご相談ください。"],
"信義館獨立辦公室有名額釋出，依候補順序優先，歡迎登記。":[" Private offices at the Xinyi Branch: places have opened up and are offered in waiting-list order — you are welcome to sign up.", "信義館の個室オフィスに空きが出ました。キャンセル待ちの順番に優先してご案内します。ぜひご登録ください。"],
"信義館獨立辦公室尚有名額，歡迎洽詢。":[" Private offices at the Xinyi Branch: openings available — ask us for details.", "信義館の個室オフィスは空きがあります。お気軽にご相談ください。"],
"信義館共享座位開放候補登記，歡迎洽詢。":[" Dedicated desks at the Xinyi Branch: waiting list open — ask us for details.", "信義館の専用デスクはキャンセル待ちを受付中です。お気軽にご相談ください。"],
"信義館共享座位有名額釋出，依候補順序優先，歡迎登記。":[" Dedicated desks at the Xinyi Branch: places have opened up and are offered in waiting-list order — you are welcome to sign up.", "信義館の専用デスクに空きが出ました。キャンセル待ちの順番に優先してご案内します。ぜひご登録ください。"],
"信義館共享座位尚有名額，歡迎洽詢。":[" Dedicated desks at the Xinyi Branch: openings available — ask us for details.", "信義館の専用デスクは空きがあります。お気軽にご相談ください。"],
"有名額・候補優先":["Openings · waiting list first", "空きあり・キャンセル待ち優先"],
"兩館有名額・候補優先":["Both branches: openings · waiting list first", "両館：空きあり・キャンセル待ち優先"],
"兩館尚有名額":["Both branches: openings available", "両館：空きあり"],
"世貿館開放候補・歡迎洽詢":["WTC Branch: waiting list open · ask us", "世貿館：キャンセル待ち受付中・お気軽にご相談ください"],
"世貿館有名額・候補優先":["WTC Branch: openings · waiting list first", "世貿館：空きあり・キャンセル待ち優先"],
"世貿館尚有名額":["WTC Branch: openings available", "世貿館：空きあり"],
"信義館開放候補・歡迎洽詢":["Xinyi Branch: waiting list open · ask us", "信義館：キャンセル待ち受付中・お気軽にご相談ください"],
"信義館有名額・候補優先":["Xinyi Branch: openings · waiting list first", "信義館：空きあり・キャンセル待ち優先"],
"信義館尚有名額":["Xinyi Branch: openings available", "信義館：空きあり"],
"世貿館開放候補；信義館有名額・候補優先":["WTC Branch: waiting list open; Xinyi Branch: openings, waiting list first", "世貿館はキャンセル待ち受付中、信義館は空きあり（キャンセル待ち優先）"],
"（世貿館開放候補；信義館有名額・候補優先）":[" (WTC Branch: waiting list open; Xinyi Branch: openings, waiting list first)", "（世貿館はキャンセル待ち受付中、信義館は空きあり（キャンセル待ち優先））"],
"世貿館開放候補；信義館尚有名額":["WTC Branch: waiting list open; Xinyi Branch: openings available", "世貿館はキャンセル待ち受付中、信義館は空きあり"],
"（世貿館開放候補；信義館尚有名額）":[" (WTC Branch: waiting list open; Xinyi Branch: openings available)", "（世貿館はキャンセル待ち受付中、信義館は空きあり）"],
"世貿館有名額・候補優先；信義館開放候補":["WTC Branch: openings, waiting list first; Xinyi Branch: waiting list open", "世貿館は空きあり（キャンセル待ち優先）、信義館はキャンセル待ち受付中"],
"（世貿館有名額・候補優先；信義館開放候補）":[" (WTC Branch: openings, waiting list first; Xinyi Branch: waiting list open)", "（世貿館は空きあり（キャンセル待ち優先）、信義館はキャンセル待ち受付中）"],
"（兩館有名額・候補優先）":[" (openings, waiting list first at both branches)", "（両館空きあり（キャンセル待ち優先））"],
"世貿館有名額・候補優先；信義館尚有名額":["WTC Branch: openings, waiting list first; Xinyi Branch: openings available", "世貿館は空きあり（キャンセル待ち優先）、信義館は空きあり"],
"（世貿館有名額・候補優先；信義館尚有名額）":[" (WTC Branch: openings, waiting list first; Xinyi Branch: openings available)", "（世貿館は空きあり（キャンセル待ち優先）、信義館は空きあり）"],
"世貿館尚有名額；信義館開放候補":["WTC Branch: openings available; Xinyi Branch: waiting list open", "世貿館は空きあり、信義館はキャンセル待ち受付中"],
"（世貿館尚有名額；信義館開放候補）":[" (WTC Branch: openings available; Xinyi Branch: waiting list open)", "（世貿館は空きあり、信義館はキャンセル待ち受付中）"],
"世貿館尚有名額；信義館有名額・候補優先":["WTC Branch: openings available; Xinyi Branch: openings, waiting list first", "世貿館は空きあり、信義館は空きあり（キャンセル待ち優先）"],
"（世貿館尚有名額；信義館有名額・候補優先）":[" (WTC Branch: openings available; Xinyi Branch: openings, waiting list first)", "（世貿館は空きあり、信義館は空きあり（キャンセル待ち優先））"],
"（兩館尚有名額）":[" (openings available at both branches)", "（両館空きあり）"],
"信義館的借址登記":["Xinyi Branch address registration ", "信義館の住所登記は"],
"目前有名額、候補優先":["currently has openings, offered to the waiting list first", "現在空きがあり、キャンセル待ちの方を優先してご案内しています"],
"目前名額：":["Availability:", "現在の空き状況："],
"目前名額：會議室兩館皆可直接預約。":["Availability: meeting rooms at both branches can be booked directly.", "空き状況：会議室は両館とも直接ご予約いただけます。"],
"獨立辦公室｜月租信義館 NT$11,000 起、世貿館 NT$18,000 起":["Private office | Xinyi from NT$11,000/month, WTC from NT$18,000/month", "個室オフィス｜月額 信義館NT$11,000〜・世貿館NT$18,000〜"],
"借址登記｜世貿館年繳 NT$18,000 起（有名額・候補優先）→":["Registered address | WTC Branch from NT$18,000/year (openings, waiting list first) →", "登記住所｜世貿館 年額NT$18,000〜（空きあり・キャンセル待ち優先）→"],
"想確認貴公司的個案狀況，或預約參觀兩館？":["Want to check your own case, or book a visit?", "個別のケースのご確認、または見学のご予約をご希望ですか？"],
"可以來電 0903-368-856 或加 LINE @mstars 詢問。":[" Call 0903-368-856 or add LINE @mstars to ask.", "0903-368-856 へのお電話、または LINE @mstars でお問い合わせください。"],
"。設立所需的房屋稅單、地址使用同意書、轉租同意書":[". The house tax bill, address use consent and sublease consent needed for incorporation ", "。設立に必要な家屋税の納税通知書、住所使用同意書、転貸同意書は"],
"先花 1 分鐘確認您的行業能不能設籍，或直接加 LINE 預約參觀。":["Take 1 minute to confirm your industry can register, or add us on LINE to book a visit.", "まず1分で業種の登記可否を確認するか、LINEで見学をご予約ください。"],
"獨立辦公室月租信義館 11,000 元起、世貿館 18,000 元起，押金兩個月，月租包含公司登記地址。":["Private offices start at NT$11,000 per month at the Xinyi Branch and NT$18,000 at the WTC Branch, with a two-month deposit; the rent includes a registered company address.", "個室オフィスの月額は信義館11,000元〜、世貿館18,000元〜、保証金は2か月分で、会社の登記住所を含みます。"],
"目前沒有。世貿館的借址登記目前已額滿（年費 18,000＋押金 1,500＝首期 19,500 含稅），可來電 0903-368-856 或加 LINE @mstars 登記候補，有名額會依登記順序通知。":["Not at the moment. Address registration at the WTC Branch is currently full (annual fee NT$18,000 + NT$1,500 deposit = NT$19,500 first payment, tax included). Call 0903-368-856 or add LINE @mstars to join the waiting list — we notify in order when a place opens.", "現在は空きがありません。世貿館の住所登記は現在満室です（年額18,000＋保証金1,500＝初回19,500元・税込）。0903-368-856 へのお電話または LINE @mstars でキャンセル待ちにご登録いただければ、空きが出た際に登録順にご連絡します。"],
"有。世貿館的借址登記有名額釋出（年費 18,000＋押金 1,500＝首期 19,500 含稅），依候補順序優先，歡迎來電 0903-368-856 或加 LINE @mstars 登記。":["Yes. Places have opened up for address registration at the WTC Branch (annual fee NT$18,000 + NT$1,500 deposit = NT$19,500 first payment, tax included). They are offered in waiting-list order — call 0903-368-856 or add LINE @mstars to sign up.", "はい。世貿館の住所登記に空きが出ました（年額18,000＋保証金1,500＝初回19,500元・税込）。キャンセル待ちの順番に優先してご案内します。0903-368-856 へのお電話または LINE @mstars でご登録ください。"],
"有。世貿館的借址登記目前尚有名額（年費 18,000＋押金 1,500＝首期 19,500 含稅），歡迎來電 0903-368-856 或加 LINE @mstars 預約參觀辦理。":["Yes. The WTC Branch currently has address-registration openings (annual fee NT$18,000 + NT$1,500 deposit = NT$19,500 first payment, tax included). Call 0903-368-856 or add LINE @mstars to book a visit and sign up.", "はい。世貿館の住所登記は現在空きがあります（年額18,000＋保証金1,500＝初回19,500元・税込）。0903-368-856 へのお電話または LINE @mstars で見学予約・お申込みください。"],
"平日 10:00–17:00 歡迎預約參觀，實際走一趟最清楚。借址登記有名額釋出，依候補順序優先，歡迎登記。":["Visits are welcome by appointment on weekdays 10:00–17:00 — seeing it in person is the clearest way. Places have opened up for address registration and are offered in waiting-list order; you are welcome to sign up.", "平日10:00〜17:00に見学予約を受け付けています。実際に来ていただくのが一番わかりやすいです。住所登記に空きが出ました。キャンセル待ちの順番に優先してご案内しますので、ぜひご登録ください。"],
"，以及多數特許行業，也無法或不建議以借址登記辦理。食品類型公司（製造、批發、零售、進口、網路販售），本中心亦不受理登記。美甲美睫、美容、紋繡刺青、寵物美容、二手車買賣、建設公司與健身教練也不受理，店開在別處或到府服務的也一樣。影音、直播類型的公司世貿館不受理，僅能登記信義館（目前有名額・候補優先）。可先用官網的":[", and most licensed industries also cannot, or are not advised to, use address registration. We also do not accept registration of food companies (manufacturing, wholesale, retail, import, online sales). Nail, eyelash and beauty services, permanent make-up and tattoos, pet grooming, used-car sales, property developers and personal fitness trainers are not accepted either, even if the shop is elsewhere or the service is mobile. Video and live-streaming companies are not accepted at the WTC Branch and can only register at the Xinyi Branch (openings, waiting list first). You can first check with the website's ", "、そして多くの許可業種も住所登記はできない、またはおすすめできません。食品関連の会社（製造、卸売、小売、輸入、ネット販売）の登記もお受けしていません。ネイル・まつげ・美容、アートメイク・タトゥー、ペット美容、中古車販売、デベロッパー、パーソナルトレーナーも受け付けておらず、店舗が別の場所にある場合や出張サービスの場合も同様です。映像・ライブ配信関連の会社は世貿館では受け付けておらず、信義館のみ登記できます（空きあり・キャンセル待ち優先）。まずはサイトの"],
"，以及多數特許行業，也無法或不建議以借址登記辦理。食品類型公司（製造、批發、零售、進口、網路販售），本中心亦不受理登記。美甲美睫、美容、紋繡刺青、寵物美容、二手車買賣、建設公司與健身教練也不受理，店開在別處或到府服務的也一樣。影音、直播類型的公司世貿館不受理，僅能登記信義館（目前尚有名額）。可先用官網的":[", and most licensed industries also cannot, or are not advised to, use address registration. We also do not accept registration of food companies (manufacturing, wholesale, retail, import, online sales). Nail, eyelash and beauty services, permanent make-up and tattoos, pet grooming, used-car sales, property developers and personal fitness trainers are not accepted either, even if the shop is elsewhere or the service is mobile. Video and live-streaming companies are not accepted at the WTC Branch and can only register at the Xinyi Branch (openings available). You can first check with the website's ", "、そして多くの許可業種も住所登記はできない、またはおすすめできません。食品関連の会社（製造、卸売、小売、輸入、ネット販売）の登記もお受けしていません。ネイル・まつげ・美容、アートメイク・タトゥー、ペット美容、中古車販売、デベロッパー、パーソナルトレーナーも受け付けておらず、店舗が別の場所にある場合や出張サービスの場合も同様です。映像・ライブ配信関連の会社は世貿館では受け付けておらず、信義館のみ登記できます（空きあり）。まずはサイトの"],
"信義館的借址登記名額目前已額滿（年繳 21,600＋押金 1,800＝首期 23,400 含稅，平均每月約 1,800），可登記候補，有空缺會依序通知。":["Xinyi Branch address registration is currently full (annual NT$21,600 + NT$1,800 deposit = first payment NT$23,400, tax included; about NT$1,800/month on average); you can join the waiting list and we'll notify you in order.", "信義館の住所登記は現在満室です（年払い21,600元＋保証金1,800元＝初回23,400元・税込、月平均約1,800元）。キャンセル待ちに登録いただければ順番にご連絡します。"],
"可以。信義館的借址登記有名額釋出（年繳 21,600＋押金 1,800＝首期 23,400 含稅，平均每月約 1,800），依候補順序優先，歡迎登記。":["Yes. Places have opened up for address registration at the Xinyi Branch (annual NT$21,600 + NT$1,800 deposit = first payment NT$23,400, tax included; about NT$1,800/month on average). They are offered in waiting-list order, and you are welcome to sign up.", "はい。信義館の住所登記に空きが出ました（年払い21,600元＋保証金1,800元＝初回23,400元・税込、月平均約1,800元）。キャンセル待ちの順番に優先してご案内します。ぜひご登録ください。"],
"可以。信義館的借址登記目前尚有名額（年繳 21,600＋押金 1,800＝首期 23,400 含稅，平均每月約 1,800），歡迎預約參觀。":["Yes. The Xinyi Branch currently has address-registration openings (annual NT$21,600 + NT$1,800 deposit = first payment NT$23,400, tax included; about NT$1,800/month on average). You are welcome to book a visit.", "はい。信義館の住所登記は現在空きがあります（年払い21,600元＋保証金1,800元＝初回23,400元・税込、月平均約1,800元）。ぜひ見学をご予約ください。"],
"歡迎來電 0903-368-856 或加 LINE @mstars 洽詢。":[" Call 0903-368-856 or add LINE @mstars to ask.", "0903-368-856 へのお電話または LINE @mstars でお問い合わせください。"],
"借址登記年繳 21,600（平均每月約 1,800），另收押金 1,800，首期 23,400 含稅。":[" Address registration is NT$21,600 per year (about NT$1,800/month) plus a NT$1,800 deposit; the first payment is NT$23,400, tax included.", "住所登記は年払い21,600元（月平均約1,800元）、保証金1,800元、初回23,400元（税込）です。"],
"有名額釋出，依候補順序優先":["Places have opened up, offered in waiting-list order", "空きが出ました。キャンセル待ちの順番に優先してご案内します"],
"，歡迎來電 0903-368-856 登記。":[" — call 0903-368-856 to sign up.", "。0903-368-856 へのお電話でご登録ください。"],
"，歡迎來電 0903-368-856 預約參觀。":[" — call 0903-368-856 to book a visit.", "。0903-368-856 へのお電話で見学をご予約ください。"],
"（年繳 21,600，平均每月約 1,800，另收押金 1,800＝首期 23,400 含稅）。":[" (NT$21,600 per year, about NT$1,800/month, plus a NT$1,800 deposit = NT$23,400 first payment, tax included). ", "（年払い21,600元、月平均約1,800元、保証金1,800元＝初回23,400元・税込）。"],
"（首期 19,500 含稅）。":[" (first payment NT$19,500, tax included). ", "（初回19,500元・税込）。"],
"：有名額釋出時，依候補順序優先。":[": when places open up, they are offered in waiting-list order.", "：空きが出た際は、キャンセル待ちの順番に優先してご案内します。"],
"（繳 11 送 1，含設址；信義館設址有名額・候補優先）":[" (pay 11 months, get 1 free; includes registered address — Xinyi address openings go to the waiting list first)", "（11か月分で12か月利用、登記住所込み。信義館の登記住所は空きあり・キャンセル待ち優先）"],
"；年繳 49,500 含設址（信義館設址有名額・候補優先），":["; the annual plan at NT$49,500 includes the registered address (Xinyi address openings go to the waiting list first), ", "。年払い49,500元は登記住所込み（信義館の登記住所は空きあり・キャンセル待ち優先）で、"],
"；年繳 49,500 含設址，":["; the annual plan at NT$49,500 includes the registered address, ", "。年払い49,500元は登記住所込みで、"],
"平日 10:00–17:00 歡迎預約參觀。獨立辦公室有名額釋出，依候補順序優先，歡迎登記。":["Visits are welcome by appointment on weekdays 10:00–17:00. Private-office places have opened up and are offered in waiting-list order; you are welcome to sign up.", "平日10:00〜17:00に見学予約を受け付けています。個室オフィスに空きが出ました。キャンセル待ちの順番に優先してご案内します。ぜひご登録ください。"],
"平日 10:00–17:00 歡迎預約參觀。獨立辦公室尚有名額，歡迎洽詢。":["Visits are welcome by appointment on weekdays 10:00–17:00. Private offices are available — ask us for details.", "平日10:00〜17:00に見学予約を受け付けています。個室オフィスは空きがあります。お気軽にご相談ください。"],
"信義館最快 2027 年 2 月可能有 1 間辦公室釋出，視現有租約而定，尚未確定。":[" One office at the Xinyi Branch may become available in February 2027 at the earliest, depending on existing leases — not yet confirmed.", "信義館では早ければ2027年2月に1室空きが出る可能性がありますが、現契約次第のため未確定です。"],
"（繳 11 送 1，含設址；世貿館設址需候補）":[" (pay 11 months, get 1 free; includes registered address — waiting list applies to the WTC address)", "（11か月分で12か月利用、登記住所込み。世貿館の登記住所はキャンセル待ち）"],
"（繳 11 送 1，含設址；世貿館設址有名額・候補優先）":[" (pay 11 months, get 1 free; includes registered address — WTC address openings go to the waiting list first)", "（11か月分で12か月利用、登記住所込み。世貿館の登記住所は空きあり・キャンセル待ち優先）"],
"，需設籍可加購（年費 18,000＋押金 1,500＝首期 19,500）；年繳 49,500 已含設址（世貿館設址需候補），":["; if you need to register, you can add it (annual fee NT$18,000 + NT$1,500 deposit = first payment NT$19,500). The annual plan at NT$49,500 already includes the registered address (waiting list applies to the WTC address), ", "。登記が必要な場合は追加できます（年間費用18,000元＋保証金1,500元＝初回19,500元）。年払い49,500元は登記住所込み（世貿館の登記住所はキャンセル待ち）で、"],
"，需設籍可加購（年費 18,000＋押金 1,500＝首期 19,500）；年繳 49,500 已含設址（世貿館設址有名額・候補優先），":["; if you need to register, you can add it (annual fee NT$18,000 + NT$1,500 deposit = first payment NT$19,500). The annual plan at NT$49,500 already includes the registered address (WTC address openings go to the waiting list first), ", "。登記が必要な場合は追加できます（年間費用18,000元＋保証金1,500元＝初回19,500元）。年払い49,500元は登記住所込み（世貿館の登記住所は空きあり・キャンセル待ち優先）で、"],
"世貿館設址需候補":["WTC address: waiting list", "世貿館の登記住所はキャンセル待ち"],
"世貿館設址有名額・候補優先":["WTC address: openings, waiting list first", "世貿館の登記住所は空きあり・キャンセル待ち優先"],
"信義館設址需候補":["Xinyi address: waiting list", "信義館の登記住所はキャンセル待ち"],
"信義館設址有名額・候補優先":["Xinyi address: openings, waiting list first", "信義館の登記住所は空きあり・キャンセル待ち優先"],
"想確認貴公司的個案狀況，或預約參觀？":["Want to check your own case, or book a visit?", "個別のケースのご確認、または見学のご予約をご希望ですか？"],
"平日 10:00–17:00 歡迎預約參觀。獨立辦公室開放候補登記，先登記候補比較不會錯過。":["Visits are welcome by appointment on weekdays 10:00–17:00. The waiting list for private offices is open, and joining early helps you not miss out.", "平日10:00〜17:00に見学予約を受け付けています。個室オフィスはキャンセル待ちを受付中です。早めのご登録がおすすめです。"],
"獨立辦公室：兩館開放候補。":["Private offices: waiting list open at both branches.", "個室オフィス：両館ともキャンセル待ちを受付中です。"],
"會議室兩館都可以直接線上預約，按小時計費。":["Meeting rooms at both branches can be booked online and are charged by the hour.", "会議室は両館ともオンラインで予約でき、時間単位の料金です。"],
"費用與服務內容請看方案頁。":[" See the plan page for fees and services.", "料金とサービス内容はプランページをご覧ください。"],
"年費 18,000 元含稅（平均每月 1,500 元）＋押金 1,500 元，首期 19,500 元；有名額釋出，依候補順序優先，歡迎登記":["NT$18,000/year incl. tax (about NT$1,500/month) + NT$1,500 deposit; first payment NT$19,500. Places have opened up, offered in waiting-list order — sign-ups welcome", "年額18,000元税込（月平均1,500元）＋保証金1,500元、初回19,500元。空きが出ました。キャンセル待ちの順番に優先してご案内します"],
"年費 18,000 元含稅（平均每月 1,500 元）＋押金 1,500 元，首期 19,500 元；尚有名額，歡迎洽詢":["NT$18,000/year incl. tax (about NT$1,500/month) + NT$1,500 deposit; first payment NT$19,500. Openings available, enquiries welcome", "年額18,000元税込（月平均1,500元）＋保証金1,500元、初回19,500元。空きあり、お気軽にご相談ください"],
"年費 21,600 元含稅（平均每月 1,800 元）＋押金 1,800 元，首期 23,400 元；有名額釋出，依候補順序優先，歡迎登記":["NT$21,600/year incl. tax (about NT$1,800/month) + NT$1,800 deposit; first payment NT$23,400. Places have opened up, offered in waiting-list order — sign-ups welcome", "年額21,600元税込（月平均1,800元）＋保証金1,800元、初回23,400元。空きが出ました。キャンセル待ちの順番に優先してご案内します"],
"年費 21,600 元含稅（平均每月 1,800 元）＋押金 1,800 元，首期 23,400 元；尚有名額，歡迎洽詢":["NT$21,600/year incl. tax (about NT$1,800/month) + NT$1,800 deposit; first payment NT$23,400. Openings available, enquiries welcome", "年額21,600元税込（月平均1,800元）＋保証金1,800元、初回23,400元。空きあり、お気軽にご相談ください"],
"本頁由辰星商務中心整理。辰星世貿館借址登記年費 18,000 元含稅（平均每月 1,500 元）＋押金 1,500 元，首期 19,500 元；信義館年費 21,600 元含稅（平均每月 1,800 元）＋押金 1,800 元，首期 23,400 元。":["This page is compiled by Morning Stars. Registered address at the Morning Stars WTC Branch: NT$18,000/year incl. tax (about NT$1,500/month) + NT$1,500 deposit, NT$19,500 upfront; Xinyi Branch: NT$21,600/year incl. tax (about NT$1,800/month) + NT$1,800 deposit, NT$23,400 upfront.", "本ページは辰星商務中心がまとめています。辰星 世貿館の住所登記は年間費用18,000元（税込、月平均約1,500元）＋保証金1,500元、初回19,500元。信義館は年間費用21,600元（税込、月平均約1,800元）＋保証金1,800元、初回23,400元。"],
});
  /* 有「獨立英文頁」的頁面，按 English 直接前往該頁（不做前端翻譯），
     避免同一內容出現兩個英文版本。清單以中文檔名對應 /en/ 下的檔名。 2026-08-07 */
  var EN_PAGES={'':'/en/index.html','index.html':'/en/index.html','light.html':'/en/index.html','dark.html':'/en/index.html','meeting-room.html':'/en/meeting-room.html','virtual-office.html':'/en/virtual-office.html'};
  function enPageForHere(){
    var f=(location.pathname.split('/').pop()||'').toLowerCase();
    if(f==='meeting-room.html'&&(location.search||/^#(booking-wtc|book|mbCal)$/.test(location.hash))) return null;   // 正要訂會議室＝留在這一頁就地翻譯（同 i18n-boot.js）
    return EN_PAGES[f]||null;
  }
  window.setLang=function(l){
    if(l==='en'){ var u=enPageForHere(); if(u){ try{localStorage.setItem('ms_lang','en');}catch(e){} location.href=u; return; } }
    apply(l);
  };
  window.toggleLangMenu=function(e){if(e)e.stopPropagation();var m=document.getElementById('langMenu');if(m)m.classList.toggle('open');};
  document.addEventListener('click',function(e){var m=document.getElementById('langMenu');if(m&&e.target.closest&&!e.target.closest('.langsw'))m.classList.remove('open');});
  function init(){
    var s='zh'; try{s=localStorage.getItem('ms_lang')||'zh';}catch(e){}
    // 記憶語言是英文、且本頁有獨立英文頁 → 直接前往（避免顯示半吊子的前端翻譯版）
    if(s==='en'){ var u=enPageForHere(); if(u && location.pathname.indexOf('/en/')<0){ location.replace(u); return; } }
    collect(); apply(s); watch();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
