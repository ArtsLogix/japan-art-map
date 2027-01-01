// Step 1.5 (2027-01 edition): run after make_template.py, before generate.py.
// Applies the 2027 festival / exhibition data and year-rollover logic to template.html.
const fs = require('fs');
let h = fs.readFileSync('template.html', 'utf8');
const rep = (a, b) => { const n = h.split(a).length - 1; if (n !== 1) throw new Error(`expected 1, found ${n}: ${a.slice(0, 80)}`); h = h.replace(a, () => b); };
const block = (start, end) => { const s = h.indexOf(start); if (s < 0) throw new Error(start); const e = h.indexOf(end, s) + end.length; return [s, e, h.slice(s, e)]; };
const LK = { en: 'CASE_CONTENT_EN', ko: 'CASE_CONTENT_KO', cn: 'CASE_CONTENT_ZH_CN', tw: 'CASE_CONTENT_ZH_TW' };
const load = (name, end) => { const [s, e, t] = block(`const ${name} = `, end); return { s, e, v: new Function(t + `;return ${name}`)() }; };

// ───────── festivals: confirmed 2027 dates ─────────
const d = (startDate, endDate, x = {}) => ({ startDate, endDate, nextYear: startDate.slice(0, 4), dateText: undefined, dateNote: undefined, ...x });
const UPD = {
  "札幌国際芸術祭（SIAF）": { ja: d("2027-01-16", "2027-02-21", { dateNote: "一部会場は会期が異なります", desc: "3年に一度、札幌市内各所で開かれる国際芸術祭。SIAF2027は札幌を「プラネット・スノー」というひとつの星に見立て、美術館や科学館、地下ギャラリーなど雪の街に点在する会場を巡る。2月4日からは、さっぽろ雪まつり大通会場にも展示が加わる。" }),
    en: { desc: "A triennial international art festival held across Sapporo. SIAF2027 imagines the city as a single planet, “Planet Snow,” with venues ranging from museums and a science centre to an underground gallery. From February 4 it also has a section at the Sapporo Snow Festival's Odori site.", dateNote: "Dates differ at some venues." },
    ko: { desc: "3년마다 삿포로 시내 곳곳에서 열리는 국제예술제입니다. SIAF2027은 삿포로를 ‘플래닛 스노’라는 하나의 별로 보고 미술관, 과학관, 지하 갤러리 등을 잇습니다. 2월 4일부터는 삿포로 눈축제 오도리 회장에도 전시가 더해집니다.", dateNote: "일부 회장은 기간이 다릅니다." },
    cn: { desc: "每三年在札幌市内各处举办的国际艺术节。SIAF2027把札幌想象成一颗名为“Planet Snow”的星球，会场遍及美术馆、科学馆与地下画廊。2月4日起，札幌雪祭大通会场也将加入展示。", dateNote: "部分会场展期不同。" },
    tw: { desc: "每三年在札幌市內各處舉辦的國際藝術祭。SIAF2027把札幌想像成一顆名為「Planet Snow」的星球，會場遍及美術館、科學館與地下藝廊。2月4日起，札幌雪祭大通會場也將加入展示。", dateNote: "部分會場展期不同。" } },
  "さいたま国際芸術祭": { ja: d("2027-10-23", "2027-12-26", { dateNote: "会期は予定" }), en: { dateNote: "Dates are provisional." }, ko: { dateNote: "일정은 예정입니다." }, cn: { dateNote: "展期为暂定。" }, tw: { dateNote: "展期為暫定。" } },
  "中之条ビエンナーレ": { ja: d("2027-09-18", "2027-10-24") },
  "大地の芸術祭": { ja: d("2027-07-17", "2027-11-07") },
  "房総国際芸術祭 アート×ミックス2027": { ja: d("2027-03-06", "2027-05-30", { dateNote: "火・水曜定休（GWを除く）", desc: "千葉県市原市・木更津市・大多喜町を舞台にした新しい国際芸術祭。総合ディレクター北川フラム、総合プロデューサー小林武史のもと、「五感全開、旅する房総 ―みんなの美術工房―」を掲げ、小湊鐵道沿線や旧小学校、城下町を巡りながらアートと音楽・食を楽しむ。" }),
    en: { dateNote: "Closed Tue & Wed (except Golden Week)." }, ko: { dateNote: "화·수요일 휴무(골든위크 제외)." }, cn: { dateNote: "周二、周三休息（黄金周除外）。" }, tw: { dateNote: "週二、週三休息（黃金週除外）。" } },
  "横浜トリエンナーレ": { ja: d("2027-04-23", "2027-09-12", { dateNote: "木曜休場（4/29・9/9を除く）、4/28休場", desc: "2001年開始、日本を代表する国際現代アート展。第9回は「クジラのねむる場所、竜宮からのたより」と題し、横浜美術館を中心に開催。コスミン・コスティナシュとインティ・ゲレロがアーティスティック・ディレクターを務める。" }),
    en: { dateNote: "Closed Thu (except Apr 29 & Sep 9) and Apr 28." }, ko: { dateNote: "목요일(4/29·9/9 제외)과 4/28 휴장." }, cn: { dateNote: "周四（4/29、9/9除外）及4/28休场。" }, tw: { dateNote: "週四（4/29、9/9除外）及4/28休場。" } },
  "森の芸術祭 晴れの国・岡山2027": { ja: d("2027-09-18", "2027-11-23", { desc: "岡山県北部12市町村を舞台にした国際芸術祭の第2回。「プロトピア―前に進む森―」をコンセプトに、長谷川祐子がアートディレクターを務める。作品は津山市・高梁市・新見市・真庭市・鏡野町・勝央町・奈義町に設置され、「食」もテーマのひとつ。" }),
    en: { desc: "The second edition of an international art festival across 12 municipalities in northern Okayama. Art director Yuko Hasegawa sets out the concept “Protopia,” a forest that keeps moving forward. Works are sited in seven municipalities, and food is one of the themes.", dateText: undefined },
    ko: { desc: "오카야마 북부 12개 시정촌을 무대로 한 국제예술제의 두 번째 행사입니다. 하세가와 유코가 아트디렉터를 맡아 ‘프로토피아—앞으로 나아가는 숲’을 콘셉트로 내걸었습니다. 작품은 7개 시정에 설치되며 ‘음식’도 주요 주제입니다.", dateText: undefined },
    cn: { desc: "以冈山北部12个市町村为舞台的国际艺术节第二届。由长谷川祐子担任艺术总监，以“Protopia——向前行进的森林”为概念。作品分布于7个市町，“食”也是主题之一。", dateText: undefined },
    tw: { desc: "以岡山北部12個市町村為舞台的國際藝術祭第二屆。由長谷川祐子擔任藝術總監，以「Protopia——向前行進的森林」為概念。作品分布於7個市町，「食」也是主題之一。", dateText: undefined } },
  "SAGA ARTIST FAIR 2027": { ja: d("2027-02-05", "2027-02-07", { desc: "佐賀城下の長崎街道周辺で開かれる周遊型のアートフェア。第2回となる2027年は、旧酒蔵、寺、地下街など5会場を巡る。入場無料。" }),
    en: { desc: "A walkable art fair around the old Nagasaki Kaido road in Saga's castle town. The second edition spans five venues, including a former sake brewery, a temple, and an underground arcade. Free admission.", dateText: undefined },
    ko: { desc: "사가 성하마을의 옛 나가사키 가도 주변을 걸으며 즐기는 아트페어입니다. 두 번째인 2027년에는 옛 양조장, 사찰, 지하상가 등 5개 회장에서 열립니다. 입장 무료.", dateText: undefined },
    cn: { desc: "在佐贺城下町旧长崎街道一带步行巡游的艺博会。2027年为第二届，共有旧酒藏、寺院、地下街等5处会场。免费入场。", dateText: undefined },
    tw: { desc: "在佐賀城下町舊長崎街道一帶步行巡遊的藝博會。2027年為第二屆，共有舊酒藏、寺院、地下街等5處會場。免費入場。", dateText: undefined } },
  "恵比寿映像祭2026": { rename: "恵比寿映像祭2027", ja: { url: "https://www.yebizo.com/jp/", dateNote: "3階展示室のみ3/22まで", artists: ["クリス・マルケル"], desc: "東京都写真美術館が主催する、映像とアートの国際フェスティバル。2027年の総合テーマは「あそびのルール｜Rules of Play」。光学玩具から現代のゲーム作品までを通して、ルールと自由の関係を探る。展示は無料。" },
    en: { desc: "An international festival of moving image and art organized by the Tokyo Photographic Art Museum. The 2027 theme, “Rules of Play,” runs from optical toys to contemporary games to ask how rules and freedom relate. Exhibitions are free.", dateNote: "3F gallery continues to Mar 22." },
    ko: { name: "에비스 영상제 2027", desc: "도쿄도사진미술관이 주최하는 영상과 예술의 국제 페스티벌입니다. 2027년 주제는 ‘Rules of Play(놀이의 규칙)’로, 광학 장난감부터 현대 게임 작품까지 아우르며 규칙과 자유의 관계를 묻습니다. 전시는 무료입니다.", dateNote: "3층 전시실은 3/22까지." },
    cn: { name: "惠比寿映像祭2027", desc: "由东京都写真美术馆主办的影像与艺术国际节。2027年主题为“Rules of Play（游戏的规则）”，从光学玩具到当代游戏作品，探讨规则与自由的关系。展览免费。", dateNote: "仅3楼展厅展至3/22。" },
    tw: { name: "惠比壽映像祭2027", desc: "由東京都寫真美術館主辦的影像與藝術國際節。2027年主題為「Rules of Play（遊戲的規則）」，從光學玩具到當代遊戲作品，探討規則與自由的關係。展覽免費。", dateNote: "僅3樓展廳展至3/22。" }, t: "Yebisu International Festival for Art & Alternative Visions 2027" },
  "東京建築祭2026": { rename: "東京建築祭2027", ja: { localImg: "images/54_tokyo_kenchikusai_2027.jpg", dateNote: "特別公開は5/22・23", desc: "「建築から、ひとを感じる、まちを知る。」を理念に、普段は入れない都内の建築を公開するイベント。4年目の2027年は新宿エリアが加わり、約165件が参加する予定。特別公開のほか、ガイドツアーやトークもある。" },
    en: { desc: "An architecture festival that opens Tokyo buildings normally closed to the public, guided by the idea of understanding people and cities through architecture. Its fourth edition adds Shinjuku, with around 165 buildings expected to take part, plus guided tours and talks.", dateNote: "Special openings: May 22–23." },
    ko: { name: "도쿄 건축제 2027", desc: "평소 들어가기 어려운 도쿄의 건축을 공개하는 건축축제입니다. 4년째인 2027년에는 신주쿠 지역이 더해져 약 165곳의 건축이 참여할 예정이며, 가이드 투어와 토크도 열립니다.", dateNote: "특별공개는 5/22·23." },
    cn: { name: "东京建筑祭2027", desc: "开放平时难以进入的东京建筑的城市建筑节。第四年的2027年新增新宿区域，预计约165处建筑参与，并设有导览与讲座。", dateNote: "特别开放日为5/22、23。" },
    tw: { name: "東京建築祭2027", desc: "開放平時難以進入的東京建築的城市建築節。第四年的2027年新增新宿區域，預計約165處建築參與，並設有導覽與講座。", dateNote: "特別開放日為5/22、23。" }, t: "TOKYO ARCHITECTURE FESTIVAL 2027" },
  "瀬戸内国際芸術祭": { sub: { ja: ["2026年は会期外プログラム「ART SETOUCHI」を実施。", "会期外にも「ART SETOUCHI」として活動が続く。"], en: [", with ART SETOUCHI programs continuing in 2026.", ", with ART SETOUCHI programs continuing in between."], ko: ["2026년에는 ART SETOUCHI", "그 사이에는 ART SETOUCHI"], cn: ["2026年继续ART SETOUCHI项目", "其间持续开展ART SETOUCHI项目"], tw: ["2026年繼續ART SETOUCHI計畫", "其間持續開展ART SETOUCHI計畫"] } },
  "かみこあにプロジェクト": { tba: 1 }, "原泉アートデイズ！": { tba: 1 }, "Creative Residency in Arita": { tba: 1 },
};
// ───────── new festivals ─────────
const NEW = [
  { ja: { pref: "千葉", name: "空・水・空芸術祭", tagline: "空港と印旛沼のまちで、空と水をめぐる", region: "関東", lat: 35.79, lng: 140.24, slug: "", cat: "地域型芸術祭型", tags: [], travelTags: ["自然・里山", "街歩き"], desc: "成田市・印西市・栄町と千葉県が連携する新しい芸術祭。読みは「そら・みず・くう」。総合ディレクターは北川フラム。成田山の表参道、旧宗像小学校、印旛沼周辺、房総のむらなどを会場に、空港のまちと水辺の風景を巡る。", url: "https://soramizuku.jp/", localImg: "images/82_soramizuku.png", startDate: "2027-03-20", endDate: "2027-05-23", dateNote: "月曜休（祝休日の場合は翌平日）", nextYear: "2027", tokyoHours: 1.5, artists: [] },
    en: { name: "SORA MIZU KU ART FESTIVAL", tagline: "Follow sky and water through an airport city and its marshland.", desc: "A new festival run jointly by Narita, Inzai, Sakae, and Chiba Prefecture, with Fram Kitagawa as general director. Venues include the approach to Naritasan temple, a former elementary school, the Lake Inba area, and the Boso-no-Mura open-air museum.", dateNote: "Closed Mon (or the next weekday if Mon is a holiday)." },
    ko: { name: "소라·미즈·쿠 예술제 (SORA MIZU KU)", tagline: "공항 도시와 인바누마에서 하늘과 물을 따라가다.", desc: "나리타시·인자이시·사카에마치와 지바현이 함께 여는 새로운 예술제입니다. 총괄 디렉터는 기타가와 후람. 나리타산 참배길, 옛 초등학교, 인바누마 주변, 보소노무라 등이 무대입니다.", dateNote: "월요일 휴무(공휴일이면 다음 평일)." },
    cn: { name: "空·水·空艺术祭（SORA MIZU KU）", tagline: "在机场之城与印旛沼，循着天空与水旅行。", desc: "由成田市、印西市、荣町与千叶县共同举办的新艺术节，北川富朗担任总监。会场包括成田山表参道、旧小学、印旛沼周边与房总之村等。", dateNote: "周一休息（遇节假日则顺延至下一工作日）。" },
    tw: { name: "空・水・空藝術祭（SORA MIZU KU）", tagline: "在機場之城與印旛沼，循著天空與水旅行。", desc: "由成田市、印西市、榮町與千葉縣共同舉辦的新藝術祭，北川富朗擔任總監。會場包括成田山表參道、舊小學、印旛沼周邊與房總之村等。", dateNote: "週一休息（遇假日則順延至下一個平日）。" } },
  { ja: { pref: "石川", name: "金沢まちなか芸術祭", tagline: "休館中の21世紀美術館が、金沢の街へ出る", region: "中部", lat: 36.5665, lng: 136.6545, slug: "", cat: "都市型芸術祭型", tags: [], travelTags: ["街歩き", "工芸", "建築"], desc: "金沢21世紀美術館の大規模修繕による休館中、コレクションを街なかで展示する芸術祭。旧日本銀行金沢支店を通年会場とし、季節ごとに異なるエリアでも展開する。ロビーにはオラファー・エリアソンの体験型作品が設置される予定。", url: "https://kanazawa-machigei.jp/", localImg: "images/83_kanazawa_machinaka.png", startDate: "2027-05-22", endDate: "2028-03-31", approximateDate: true, dateText: "2027年5月 — 2028年3月", nextYear: "2027", tokyoHours: 2.5, artists: ["オラファー・エリアソン"] },
    en: { name: "Kanazawa Arts Festival", tagline: "While the 21st Century Museum is closed, its art moves into the city.", desc: "While the 21st Century Museum of Contemporary Art, Kanazawa is closed for major repairs, its collection goes on show around the city centre. The former Bank of Japan branch is the year-round venue, with other areas added by season. An immersive work by Olafur Eliasson is planned for the lobby.", dateText: "May 2027 — March 2028", artists: ["Olafur Eliasson"] },
    ko: { name: "가나자와 마치나카 예술제", tagline: "휴관 중인 21세기미술관이 가나자와 거리로 나오다.", desc: "가나자와 21세기미술관이 대규모 수리로 휴관하는 동안 소장품을 도심에서 선보이는 예술제입니다. 옛 일본은행 가나자와 지점이 상설 회장이며 계절마다 다른 구역에서도 열립니다. 로비에는 올라퍼 엘리아손의 체험형 작품이 설치될 예정입니다.", dateText: "2027년 5월 — 2028년 3월", artists: ["Olafur Eliasson"] },
    cn: { name: "金泽街区艺术祭", tagline: "闭馆中的21世纪美术馆，走进金泽街头。", desc: "金泽21世纪美术馆因大规模修缮闭馆期间，把馆藏带到市中心展出的艺术节。旧日本银行金泽支店为全年会场，并按季节在不同区域展开。大厅计划设置奥拉维尔·埃利亚松的体验型作品。", dateText: "2027年5月 — 2028年3月", artists: ["Olafur Eliasson"] },
    tw: { name: "金澤街區藝術祭", tagline: "閉館中的21世紀美術館，走進金澤街頭。", desc: "金澤21世紀美術館因大規模修繕閉館期間，把館藏帶到市中心展出的藝術祭。舊日本銀行金澤支店為全年會場，並按季節在不同區域展開。大廳計畫設置奧拉弗·埃利亞松的體驗型作品。", dateText: "2027年5月 — 2028年3月", artists: ["Olafur Eliasson"] } },
  { ja: { pref: "岐阜", name: "国際陶磁器フェスティバル美濃", tagline: "やきものの産地で、世界の陶芸に出会う", region: "中部", lat: 35.318, lng: 137.144, slug: "", cat: "産業・工芸連携型", tags: [], travelTags: ["工芸", "建築"], desc: "多治見・瑞浪・土岐・可児を舞台に、1986年から3年に一度開かれる陶磁器の祭典。第14回の中心は、セラミックパークMINOで開かれる国際コンペティション展「国際陶磁器展美濃」。産地巡りと合わせて楽しめる。", url: "https://www.icfmino.com/", localImg: "images/84_ceramics_mino.png", startDate: "2027-10-08", endDate: "2027-11-07", nextYear: "2027", tokyoHours: 2.5, artists: [] },
    en: { name: "International Ceramics Festival Mino", tagline: "Meet the world's ceramics in one of Japan's great pottery regions.", desc: "A triennial ceramics festival held since 1986 across Tajimi, Mizunami, Toki, and Kani. The 14th edition centres on the International Ceramics Exhibition Mino, a competition show at Ceramics Park MINO, and pairs well with a tour of the kiln towns." },
    ko: { name: "국제 도자기 페스티벌 미노", tagline: "도자기 산지에서 세계의 도예를 만나다.", desc: "다지미·미즈나미·도키·가니에서 1986년부터 3년마다 열리는 도자기 축제입니다. 제14회의 중심은 세라믹파크 MINO에서 열리는 국제 공모전 ‘국제도자기전 미노’이며, 산지 여행과 함께 즐기기 좋습니다." },
    cn: { name: "美浓国际陶瓷节", tagline: "在陶瓷产地，遇见世界陶艺。", desc: "自1986年起每三年在多治见、瑞浪、土岐、可儿举办的陶瓷盛会。第14届以陶瓷公园MINO举行的国际竞赛展“国际陶瓷展美浓”为中心，适合搭配产地巡游。" },
    tw: { name: "美濃國際陶瓷節", tagline: "在陶瓷產地，遇見世界陶藝。", desc: "自1986年起每三年在多治見、瑞浪、土岐、可兒舉辦的陶瓷盛會。第14屆以陶瓷公園MINO舉行的國際競賽展「國際陶瓷展美濃」為中心，適合搭配產地巡遊。" } },
  { ja: { pref: "山口", name: "UBE現代日本彫刻展2027", tagline: "湖畔の丘に、野外彫刻が並ぶ", region: "中国・四国", lat: 33.948, lng: 131.283, slug: "", cat: "ミュージアム・拠点型", tags: [], travelTags: ["自然・里山"], desc: "1961年の野外彫刻展に始まる、宇部市の国際コンクール。26の国・地域から寄せられた276点の応募から選ばれた野外彫刻15点と、入選模型30点を、ときわ公園で展示する。", url: "https://sculpture-ubecity.com/", localImg: "images/85_ube_sculpture.jpg", startDate: "2027-10-24", endDate: "2028-05-07", dateNote: "会期中無休（園内施設は火曜休館）", nextYear: "2027", tokyoHours: 4, artists: [] },
    en: { name: "Ube Sculpture Triennale 2027", tagline: "Outdoor sculpture on a hill above the lake.", desc: "An international competition in Ube that traces back to a 1961 open-air sculpture show. Tokiwa Park presents 15 outdoor sculptures and 30 selected models, chosen from 276 entries from 26 countries and regions.", dateNote: "Open daily (indoor facilities closed Tue)." },
    ko: { name: "UBE 현대일본조각전 2027", tagline: "호숫가 언덕에 늘어선 야외 조각.", desc: "1961년 야외조각전에서 시작된 우베시의 국제 공모전입니다. 26개 국가·지역에서 응모한 276점 가운데 뽑힌 야외 조각 15점과 입선 모형 30점을 도키와 공원에서 선보입니다.", dateNote: "기간 중 무휴(공원 내 시설은 화요일 휴관)." },
    cn: { name: "UBE现代日本雕塑展2027", tagline: "湖畔山丘上的户外雕塑。", desc: "源自1961年户外雕塑展的宇部市国际竞赛。从26个国家和地区的276件投稿中选出15件户外雕塑与30件入选模型，在常盘公园展出。", dateNote: "展期无休（园内设施周二闭馆）。" },
    tw: { name: "UBE現代日本雕塑展2027", tagline: "湖畔山丘上的戶外雕塑。", desc: "源自1961年戶外雕塑展的宇部市國際競賽。從26個國家和地區的276件投稿中選出15件戶外雕塑與30件入選模型，在常盤公園展出。", dateNote: "展期無休（園內設施週二閉館）。" } },
];
// ───────── exhibitions ─────────
const M = { // pref, region, lat, lng, tokyoHours, tags, url
  "金沢21世紀美術館": ["石川", "中部", 36.5609, 136.6581, 2.5, ["街歩き", "建築"], "https://www.kanazawa21.jp/exhibition/"],
  "東京都現代美術館": ["東京", "関東", 35.6797, 139.8085, 0, ["街歩き"], "https://www.mot-art-museum.jp/exhibitions/"],
  "森美術館": ["東京", "関東", 35.6605, 139.7292, 0, ["街歩き"], "https://www.mori.art.museum/jp/exhibitions/"],
  "国立新美術館": ["東京", "関東", 35.6653, 139.7264, 0, ["街歩き", "建築"], "https://www.nact.jp/exhibition_and_event/index.html"],
  "アーティゾン美術館": ["東京", "関東", 35.6785, 139.771, 0, ["街歩き"], "https://www.artizon.museum/"],
  "東京国立近代美術館": ["東京", "関東", 35.6906, 139.7547, 0, ["街歩き"], "https://www.momat.go.jp/"],
  "東京オペラシティ アートギャラリー": ["東京", "関東", 35.683, 139.6866, 0, ["街歩き"], "https://www.operacity.jp/ag/"],
  "パナソニック汐留美術館": ["東京", "関東", 35.665, 139.7612, 0, ["建築", "街歩き"], "https://panasonic.co.jp/ew/museum/"],
  "国立西洋美術館": ["東京", "関東", 35.7154, 139.7758, 0, ["建築", "街歩き"], "https://www.nmwa.go.jp/"],
  "ポーラ美術館": ["神奈川", "関東", 35.2567, 139.0213, 2, ["温泉", "自然・里山", "建築"], "https://www.polamuseum.or.jp/"],
  "京都市京セラ美術館": ["京都", "関西", 35.0122, 135.7824, 3, ["街歩き", "建築"], "https://kyotocity-kyocera.museum/"],
  "国立国際美術館": ["大阪", "関西", 34.6916, 135.4916, 2.5, ["街歩き", "建築"], "https://www.nmao.go.jp/"],
  "大阪中之島美術館": ["大阪", "関西", 34.6919, 135.4921, 2.5, ["街歩き", "建築"], "https://nakka-art.jp/"],
  "兵庫県立美術館": ["兵庫", "関西", 34.6996, 135.2181, 3, ["街歩き", "建築"], "https://www.artm.pref.hyogo.jp/"],
  "滋賀県立美術館": ["滋賀", "関西", 34.9706, 135.9433, 3, ["自然・里山"], "https://www.shigamuseum.jp/"],
};
// Dates checked against each museum's own site on 2027-01-01.
const EX = [
  ["金沢21世紀美術館", "今日から明日へ 作品を継承すること", "2026-10-31", "2027-04-18", 5, "2027年5月からの長期休館を前にした、最後の特別展。現代美術の作品を未来へどう受け継ぐかを問う。", "https://www.kanazawa21.jp/data_list.php?g=17&d=1853"],
  ["東京都現代美術館", "ハンス・ハーケ：インフォメーション・フロー", "2027-02-06", "2027-05-16", 5, "権力や経済、環境を問うてきたハンス・ハーケの、アジア初となる大規模回顧展。清澄白河の街歩きと組み合わせたい。", "https://www.mot-art-museum.jp/exhibitions/Haacke/"],
  ["東京都現代美術館", "MOTアニュアル2027 身を通す", "2027-02-20", "2027-05-30", 4, "MOTのグループ展シリーズ。ハンス・ハーケ展と会期が重なる5月16日までなら、一度に見られる。", "https://www.mot-art-museum.jp/exhibitions/mot-annual-2026/"],
  ["東京都現代美術館", "ソ・ドホ展（仮称）", "2027-06-19", "2027-09-26", 5, "布で建築空間を再現する作品などで知られるソ・ドホの、国内で過去最大の個展。展覧会名は仮称。", "https://www.mot-art-museum.jp/exhibitions/dohosuh/"],
  ["東京都現代美術館", "ブライアン・イーノ展（仮称）", "2027-11-03", "2028-03-05", 5, "音楽と視覚芸術を横断するブライアン・イーノの、世界初となる美術館での本格的な回顧展。展覧会名は仮称。", "https://www.mot-art-museum.jp/exhibitions/ENO/"],
  ["森美術館", "世界はあそびでできている：アート・子ども・社会", "2027-04-29", "2027-09-23", 4, "「あそび」からアートと社会を考える展覧会。会期後、館は改修のため休館に入る。", "https://www.mori.art.museum/jp/exhibitions/play/index.html"],
  ["国立新美術館", "国立新美術館 開館20周年記念展（仮称）", "2027-04-21", "2027-07-26", 4, "開館20周年の節目に、全国の国立美術館の所蔵作品で構成する展覧会。黒川紀章の建築と合わせて見たい。展覧会名は仮称。", "https://www.nact.jp/pr/media/Exhibition2027_Ja.pdf"],
  ["国立新美術館", "ギルバート＆ジョージ展（東京）", "2027-09-17", "2027-12-20", 5, "英国の二人組ギルバート＆ジョージの日本で30年ぶりの大規模個展。夏の京都に続く東京会場。", "https://www.nact.jp/exhibition_special/2027/post/"],
  ["アーティゾン美術館", "第61回ヴェネチア・ビエンナーレ日本館帰国展『荒川ナッシュ医｜草の赤ちゃん、月の赤ちゃん／不連続統一体のように』", "2027-06-19", "2027-09-20", 4, "ヴェネチア・ビエンナーレ日本館の展示を、東京で見られる帰国展。", "https://www.artizon.museum/wp-content/uploads/2026/09/ATZ_260925.pdf"],
  ["アーティゾン美術館", "New Objectivity —1960–70年代のアートシーン", "2027-10-16", "2028-01-30", 4, "1960〜70年代のアートシーンを取り上げる企画展。", "https://www.artizon.museum/wp-content/uploads/2026/09/ATZ_260925.pdf"],
  ["東京国立近代美術館", "山口晃 見/世/物", "2027-06-18", "2027-08-29", 5, "山口晃の個展。皇居のほとり、竹橋の散策と合わせて。", "https://www.momat.go.jp/exhibitions/575"],
  ["東京オペラシティ アートギャラリー", "ホー・ツーニェン Mobilis in mobili", "2027-10-09", "2027-12-19", 5, "映像を中心に活動するシンガポールの作家、ホー・ツーニェンの個展。", "https://www.operacity.jp/en/ag/exh/upcoming_exhibitions/"],
  ["パナソニック汐留美術館", "Dancing Bauhaus, Beyond 踊るバウハウス、その先へ（仮）", "2027-07-15", "2027-09-23", 4, "「踊る」を鍵にバウハウスを取り上げる企画展。展覧会名は仮称。", "https://panasonic.co.jp/ew/museum/topics/26.html"],
  ["パナソニック汐留美術館", "女性建築家をテーマとした建築展（名称未定）", "2027-10-16", "2027-12-19", 4, "女性建築家を主題にした建築展。正式名称は未発表。", "https://panasonic.co.jp/ew/museum/topics/26.html"],
  ["国立西洋美術館", "テート美術館 ターナー展——崇高の絵画、現代美術との対話（東京）", "2026-10-24", "2027-02-21", 5, "テート所蔵のターナー作品を、現代美術と並べて見せる大回顧展。ル・コルビュジエの建築も見どころ。", "https://www.nmwa.go.jp/jp/exhibitions/2026turner.html"],
  ["ポーラ美術館", "開館25周年記念 リフレクション—アートは世界を映しだす 印象派から現代美術", "2027-04-27", "2027-11-25", 4, "印象派から現代美術までを「映す」という視点でつなぐ展覧会。箱根の温泉と合わせて。", "https://www.polamuseum.or.jp/exhibition/"],
  ["京都市京セラ美術館", "ラファエル・ザルカ：幾何学、時間、スケートボード", "2027-02-06", "2027-05-05", 5, "幾何学とスケートボードを手がかりにする作家の、日本初となる本格的な個展。京都での新作も加わる。", "https://kyotocity-kyocera.museum/exhibition/20270206-20270505"],
  ["京都市京セラ美術館", "森本啓太：寄せては、返す Closer, Further, Again", "2027-04-24", "2027-05-30", 4, "都市風景を描く森本啓太の大型個展。新作を含む約70点。", "https://kyotocity-kyocera.museum/exhibition"],
  ["京都市京セラ美術館", "ギルバート＆ジョージ展（京都）", "2027-05-26", "2027-08-29", 5, "英国の二人組ギルバート＆ジョージの日本で30年ぶりの大規模個展。秋には東京へ巡回する。", "https://kyotocity-kyocera.museum/exhibition/20270526-20270829"],
  ["国立国際美術館", "ノルトライン＝ヴェストファーレン州立美術館 パウル・クレー あいだの世界", "2027-09-11", "2027-12-26", 5, "ドイツの州立美術館との共同企画。絵画と音楽など、ふたつの世界の「あいだ」からクレーを見る約120点。", "https://www.nmao.go.jp/news/exhibition-schedule2027/2026/23/"],
  ["大阪中之島美術館", "つくる女性の100年", "2027-01-09", "2027-03-22", 4, "およそ100年にわたる日本の女性作家約50名を紹介する展覧会。", "https://nakka-art.jp/exhibition-post/paving-the-way100/"],
  ["大阪中之島美術館", "テート美術館 ターナー展——崇高の絵画、現代美術との対話（大阪）", "2027-03-13", "2027-06-27", 5, "東京から巡回するターナーの大回顧展。中之島の建築散策と合わせて。", "https://nakka-art.jp/exhibition-post/turner2027/"],
  ["大阪中之島美術館", "ウィーン工房", "2027-10-09", "2028-01-10", 5, "デザイン史に残るウィーン工房の活動を、6つの展覧会という切り口でたどる。", "https://nakka-art.jp/membership/"],
  ["兵庫県立美術館", "新！浮世絵展 幕末明治の天才絵師たち", "2027-03-20", "2027-05-23", 4, "浅井コレクションの129点で、幕末から明治の浮世絵を見る。安藤忠雄の建築と水辺も。", "https://www.artm.pref.hyogo.jp/news/press/pdf/press_y261125.pdf"],
  ["滋賀県立美術館", "佐川晃司展 絵画、居場所のこと", "2027-01-15", "2027-03-22", 3, "里山を拠点に描き続ける画家の約50点。緑に囲まれた公園の美術館で見る。", "https://www.shigamuseum.jp/exhibitions/"],
];
const COPY = {
  "アーティゾン美術館": ["京橋・日本橋の街歩きと合わせて見たい展覧会", "Pair it with a walk through Kyobashi and Nihonbashi.", "교바시·니혼바시 산책과 함께 보고 싶은 전시.", "适合与京桥、日本桥散步一起安排的展览。", "適合與京橋、日本橋散步一起安排的展覽。"],
  "東京国立近代美術館": ["皇居のほとり、竹橋で見る近現代美術", "Modern and contemporary art beside the Imperial Palace moat.", "황거 해자 옆에서 만나는 근현대미술.", "在皇居护城河畔欣赏近现代艺术。", "在皇居護城河畔欣賞近現代藝術。"],
  "東京オペラシティ アートギャラリー": ["初台で、じっくり向き合う現代美術", "Contemporary art at an unhurried pace in Hatsudai, west of Shinjuku.", "신주쿠 서쪽 하쓰다이에서 차분히 만나는 현대미술.", "在新宿以西的初台，静心欣赏当代艺术。", "在新宿以西的初台，靜心欣賞當代藝術。"],
  "パナソニック汐留美術館": ["汐留・銀座の建築散歩と合わせて見たい展覧会", "Architecture and design, close to Shiodome and Ginza.", "시오도메·긴자 산책과 함께 즐기는 건축·디자인 전시.", "适合与汐留、银座建筑散步一起安排的展览。", "適合與汐留、銀座建築散步一起安排的展覽。"],
  "国立西洋美術館": ["ル・コルビュジエの建築で見る大型展", "A major exhibition inside Le Corbusier's building in Ueno.", "우에노의 르코르뷔지에 건축에서 보는 대형 전시.", "在上野的勒·柯布西耶建筑中欣赏大型展览。", "在上野的勒·柯比意建築中欣賞大型展覽。"],
  "ポーラ美術館": ["箱根の森と温泉へ、アートを連れて", "Art, forest and hot springs in Hakone.", "하코네의 숲과 온천, 그리고 예술.", "在箱根，把艺术、森林与温泉连成一程。", "在箱根，把藝術、森林與溫泉連成一程。"],
  "大阪中之島美術館": ["中之島の建築と美術館を巡る大阪アート旅", "Build an Osaka art trip around Nakanoshima's museums and architecture.", "나카노시마의 건축과 미술관을 도는 오사카 아트 여행.", "围绕中之岛的建筑与美术馆展开大阪艺术之旅。", "圍繞中之島的建築與美術館展開大阪藝術旅行。"],
  "滋賀県立美術館": ["琵琶湖の南、緑の公園で絵画と過ごす", "Spend time with paintings in a green park south of Lake Biwa.", "비와호 남쪽의 푸른 공원에서 그림과 보내는 시간.", "在琵琶湖以南的绿色公园里与绘画相处。", "在琵琶湖以南的綠色公園裡與繪畫相處。"],
};

// apply CASES
{
  const { s, e, v } = load('CASES', '\n];');
  for (const [n, u] of Object.entries(UPD)) {
    const c = v.find(c => c.name === n); if (!c) throw new Error('no case ' + n);
    Object.assign(c, u.ja || {}); if (u.rename) c.name = u.rename;
    if (u.sub) { if (!c.desc.includes(u.sub.ja[0])) throw new Error('sub ja'); c.desc = c.desc.replace(...u.sub.ja); }
    if (u.tba) { delete c.dateText; c.nextYear = "未発表"; }
  }
  v.push(...NEW.map(x => x.ja));
  const cats = new Set(v.slice(0, 82).map(c => c.cat)); NEW.forEach(x => { if (!cats.has(x.ja.cat)) throw new Error('cat ' + x.ja.cat + [...cats]); });
  h = h.slice(0, s) + 'const CASES = [\n' + v.map(c => '  ' + JSON.stringify(c)).join(',\n') + '\n];' + h.slice(e);
}
for (const [k, cn] of Object.entries(LK)) {
  const { s, e, v } = load(cn, '\n};');
  for (const [n, u] of Object.entries(UPD)) {
    const o = v[n]; if (!o) throw new Error(k + n);
    Object.assign(o, u[k] || {});
    if (u.sub) { if (!o.desc.includes(u.sub[k][0])) throw new Error('sub ' + k); o.desc = o.desc.replace(...u.sub[k]); }
    if (u.tba) delete o.dateText;
    if (u.rename) { v[u.rename] = o; delete v[n]; }
  }
  NEW.forEach(x => v[x.ja.name] = x[k]);
  h = h.slice(0, s) + `const ${cn} = ` + JSON.stringify(v, null, 2) + ';' + h.slice(e);
}
{
  const { s, e, v } = load('CASE_TRANSLATIONS', '\n};');
  for (const [n, u] of Object.entries(UPD)) if (u.rename) { v.en[u.rename] = { name: u.t }; delete v.en[n]; }
  NEW.forEach(x => v.en[x.ja.name] = { name: x.en.name });
  h = h.slice(0, s) + 'const CASE_TRANSLATIONS = ' + JSON.stringify(v, null, 2) + ';' + h.slice(e);
}
{
  const { s, e, v } = load('EXHIBITION_CASES', '}];');
  const keep = v.filter(c => c.endDate >= "2027-01-01");
  const add = EX.map(([m, name, a, b, score, desc, src]) => { const [pref, region, lat, lng, hr, tags, url] = M[m];
    return { pref, name, tagline: (COPY[m] || [""])[0], region, lat, lng, slug: "", cat: "ミュージアム・拠点型", tags: [], travelTags: tags, desc, url: src.endsWith(".pdf") || src.includes("/membership/") || src.includes("/en/ag/") ? url : src, localImg: "", startDate: a, endDate: b, nextYear: a.slice(0, 4), tokyoHours: hr, artists: [], contentType: "exhibition", museum: m, venue: "", artTripScore: score, sourceUrl: src }; });
  keep.forEach(c => { if (c.name === "森万里子：All That Shines") { c.name = "森万里子：燦燦"; c.url = "https://www.mori.art.museum/jp/exhibitions/marikomori/index.html"; } });
  const all = [...keep, ...add]; console.log('exhibitions', keep.length, '+', add.length, '=', all.length);
  h = h.slice(0, s) + 'const EXHIBITION_CASES = ' + JSON.stringify(all) + ';' + h.slice(e);
  ['ja', 'en', 'ko', '"zh-cn"', '"zh-tw"'].forEach((l, i) => rep(`    ${l}:{"森美術館":`, `    ${l}:{${Object.entries(COPY).map(([m, t]) => JSON.stringify(m) + ':' + JSON.stringify(t[i])).join(',')},"森美術館":`));
  rep('if (genericCopy) c.tagline = genericCopy;', 'if (genericCopy) { c.tagline = genericCopy; if (LANG !== "ja") c.desc = genericCopy; }');
  rep('c.desc = copy + (LANG === "ja" && c.artTripScore ? ` ART TRIP SCORE ${c.artTripScore}/5。` : "");', 'if (LANG !== "ja") c.desc = copy;');
  const F = 82 + NEW.length;
  rep('ART FESTIVALS <span>82</span>', `ART FESTIVALS <span id="count-festival">${F}</span>`);
  rep('EXHIBITIONS <span>24</span>', `EXHIBITIONS <span id="count-exhibition">${all.length}</span>`);
  rep('<span>82 FESTIVALS + 24 EXHIBITIONS</span>', `<span id="count-summary">${F} FESTIVALS + ${all.length} EXHIBITIONS</span>`);
}
rep('LAST UPDATED · 2026.09', 'LAST UPDATED · 2027.01');

// ───────── year-rollover logic ─────────
rep('CASES.push(...EXHIBITION_CASES);', `CASES.push(...EXHIBITION_CASES);

// Ended exhibitions drop out by themselves; ended festivals stay as "next dates TBA".
(function pruneEndedExhibitions() {
  const n = new Date(), p = x => String(x).padStart(2, '0');
  const today = \`\${n.getFullYear()}-\${p(n.getMonth() + 1)}-\${p(n.getDate())}\`;
  for (let i = CASES.length - 1; i >= 0; i--) {
    if (CASES[i].contentType === 'exhibition' && CASES[i].endDate < today) CASES.splice(i, 1);
  }
  const ex = CASES.filter(c => c.contentType === 'exhibition').length, fe = CASES.length - ex;
  const set = (id, t) => { const el = document.getElementById(id); if (el) el.textContent = t; };
  set('count-festival', fe); set('count-exhibition', ex);
  set('count-summary', \`\${fe} FESTIVALS + \${ex} EXHIBITIONS\`);
})();
const LAST_HELD = {
  ja: r => \`次回日程未発表（前回 \${r}）\`, en: r => \`Next dates TBA (last held \${r})\`,
  ko: r => \`다음 일정 미정 (지난 회 \${r})\`, "zh-cn": r => \`下届日期未公布（上届 \${r}）\`, "zh-tw": r => \`下屆日期未公布（上屆 \${r}）\`
}[LANG];`);
rep(`return { key:'ended', label:T.ended };`, `return { key:'ended', label: c.contentType === 'exhibition' ? T.ended : T.noDate };`);
rep(`  return { key:'unknown', label:T.noDate };`, `  // Announced for this year, exact dates not out yet.
  if (Number.isFinite(y) && y === today.getFullYear() && !c.dateText) return { key:'upcoming', label:T.plannedShort(y) };
  return { key:'unknown', label:T.noDate };`);
rep(`if (st.key !== 'upcoming' || !s || s.getFullYear() !== currentYear) return false;`, `if (st.key !== 'upcoming' || (s && s.getFullYear() !== currentYear)) return false;`);
rep(`if (Number.isFinite(y) && y > currentYear) return 'future';
  return 'unknown';`, `if (Number.isFinite(y) && y > currentYear) return 'future';
  if (status.key === 'upcoming') return 'later';
  return 'unknown';`);
rep(`function formatDateRange(c) {
  if (c.dateText) return c.dateText;`, `function formatDateRange(c) {
  const range = formatRawDateRange(c);
  return getEventStatus(c).key === 'ended' && c.contentType !== 'exhibition' ? LAST_HELD(range) : range;
}

function formatRawDateRange(c) {
  if (c.dateText) return c.dateText;`);
rep('${c.dateNote ? `<div class="event-date-note">', `\${c.dateNote && status.key !== 'ended' ? \`<div class="event-date-note">`);
rep(`    .map(name => byName.get(name))
    .filter(Boolean);`, `    .map(name => byName.get(name))
    .filter(c => c && getEventStatus(c).key !== 'ended');`);
rep('month:m => `${m}月に行ける、おすすめの展覧会`', 'month:m => m !== "all" ? `${m}月に行ける、おすすめの展覧会` : "旅先で見たい、おすすめの展覧会"');
rep('やんばる|臨海|港|石巻', 'やんばる|臨海|(?<!空)港|石巻');
rep(`if (aScore !== bScore) return aScore - bScore;`, `if (aScore !== bScore) return aScore - bScore;
      if ((b.c.artTripScore || 0) !== (a.c.artTripScore || 0)) return (b.c.artTripScore || 0) - (a.c.artTripScore || 0);`);
const PICKS = JSON.parse(fs.readFileSync('picks.json', 'utf8'));
rep(`    "すみだ五彩の芸術祭",
    "下呂 Art Discovery 2026",
    "前橋国際芸術祭2026「めぶく。」"`, PICKS.map(p => '    ' + JSON.stringify(p)).join(',\n'));
// The artist lists include past editions, so label them as such.
const AL = h.match(/featuredArtists: ?"[^"]*"/g); console.log(AL);
["主な作家（過去の参加作家を含む）", "Artists (incl. past editions)", "주요 작가(지난 회 참여 작가 포함)", "主要艺术家（含往届）", "主要藝術家（含往屆）"].forEach((t, i) => { h = h.replace(AL[i], `featuredArtists: "${t}"`); });
// Status labels were Japanese-only; use the translated one elsewhere.
rep('label:c.statusLabel || T.annualProgram', `label:(LANG === 'ja' && c.statusLabel) || T.annualProgram`);
// CARTO key (previously patched by hand in the deployed files)
h = h.replace(/(light_(?:nolabels|only_labels)\/\{z\}\/\{x\}\/\{y\}\{r\}\.png)'/g, `$1?key=' + encodeURIComponent(window.CARTO_BASEMAPS_KEY || '')`);
fs.writeFileSync('template.html', h);
