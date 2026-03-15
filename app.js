const chapters = [
  {
    id: "macro",
    label: "宏觀轉型",
    colorClass: "sunrise",
    title: "宏觀教育轉型與蘭潭國小的戰略定位",
    intro:
      "在少子化、數位科技成長與極端氣候變遷交疊下，蘭潭國小並未採取單點式改良，而是建立一套互鎖的教育生態圈。",
    bullets: [
      "以天文科學教育、科學專題研究、生態教育、創意發明作為校本特色四大主軸。",
      "與嘉義市「人文第一、科技相佐、精緻創新、國際視野」政策深度接軌。",
      "從中型都會小學轉型為雲嘉南地區具代表性的科學與生態教育樞紐。"
    ],
    quote:
      "蘭潭國小的競爭力，在於把特色課程、校園空間與社會影響力做成一個完整系統。 "
  },
  {
    id: "space",
    label: "空間重構",
    colorClass: "coral",
    title: "空間教育學的實踐：危老活化與校園新生",
    intro:
      "蘭潭國小把建築視為第三位老師，透過潭心樓與蘭星樓重建，將安全、彈性與自然共融轉化為可感知的學習環境。",
    bullets: [
      "潭心樓原為校內最老舊校舍，經耐震疑慮評估後獲教育部補助重建。",
      "蘭星樓於 2025 年 8 月 21 日正式啟用，總經費達 6,476 萬餘元。",
      "STAR 代表 Safety、Transformation、Accessibility、Relationship，對應安全感、彈性學習、教育平權與自然共榮。"
    ],
    quote:
      "蘭星樓不是複製教室，而是把幼兒教育、空間心理與自然感統一起來。 "
  },
  {
    id: "early",
    label: "幼教扎根",
    colorClass: "pink",
    title: "幼兒教育量能的精緻化與向下扎根",
    intro:
      "蘭星樓啟用後，蘭潭國小的附設幼兒園從既有大中小班延伸到幼幼班，補足 2 至 12 歲的教育連續光譜。",
    bullets: [
      "114 學年度增設 1 班幼幼班，總量能提升至 84 名幼生。",
      "透過精緻化師生比與開放場域，更有利於建立安全依附關係與語言發展。",
      "從托育到初等教育形成縱向銜接，回應少子化與家庭照顧需求。"
    ],
    quote:
      "幼兒教育策略不只是擴班，更是以高品質陪伴換取長期發展優勢。 "
  },
  {
    id: "astronomy",
    label: "天文科學",
    colorClass: "blue",
    title: "雲嘉南天文教育樞紐：從微觀觀測到宇宙視角",
    intro:
      "蘭潭國小長期深耕天文教育，擁有教學用天文台與星象廳，並將觀測、模擬、推廣與研究整合為完整體系。",
    bullets: [
      "天文台自 1987 年啟用，後因設備與結構問題停擺近八年，近年完成現代化升級後重新啟用。",
      "日間進行太陽觀測課程，夜間進行變光星、彗星與小行星等基礎研究。",
      "編號 300150 主帶小行星被正式命名為「蘭潭」，成為天文教育的重要象徵。"
    ],
    quote:
      "這裡不只是在教孩子看星星，而是在幫孩子建立面向宇宙的尺度感。 "
  },
  {
    id: "media",
    label: "媒體傳播",
    colorClass: "gold",
    title: "媒體素養與科普傳播：廣播中的跨域實踐",
    intro:
      "蘭潭國小與嘉樂電台合作，讓學生將抽象的天文知識轉譯為可被大眾理解的聲音內容。",
    bullets: [
      "高年級學生固定參與天文星象節目錄製，訓練口語表達與邏輯轉譯。",
      "COVID-19 期間推出 34 集「天文 Know Idea」，提供護眼、低頻寬的非同步學習方式。",
      "節目橫跨英語、閩南語、歷史、數學、神話與自然科學，展現高度跨學科設計。"
    ],
    quote:
      "真正的跨域，不只是把知識拼在一起，而是把知識說給不同的人都聽得懂。 "
  },
  {
    id: "eco",
    label: "綠色永續",
    colorClass: "green",
    title: "綠色永續校園：環境教育與社群共生",
    intro:
      "蘭潭國小透過親和性圍籬、生態園區、再生能源與模組化課程，把 ESG 與永續發展具體落實在校園日常。",
    bullets: [
      "2010 年以「綠色蘭潭希望永續」榮獲教育永續發展獎，為雲嘉南首校。",
      "拆除水泥圍牆後，校園成為森林式開放生態系，涵蓋蝴蝶園、水域區、水保園與堆肥區。",
      "2026 年植樹活動讓六年級與幼兒園共同參與，形成世代傳承與地方依附。"
    ],
    quote:
      "蘭潭國小的生態教育，不只是種樹，而是在培養學生與土地的長期關係。 "
  },
  {
    id: "xr",
    label: "5G XR",
    colorClass: "indigo",
    title: "5G XR 數位共學中心：打破空間界線的沉浸式學習",
    intro:
      "作為教育部示範學校，蘭潭國小以 5G、VR、MR 與專業攝影棚設備，將校內特色課程遠距分享給更多學校。",
    bullets: [
      "建置 5G XR 數位共學中心，具備綠幕攝影棚、4K 攝影機與虛擬引擎工作站。",
      "星象廳課程可透過 360 度環景直播分享給收播端學校。",
      "2024 年推出全英國際教育數位共學課程，帶領學生沉浸式探索多國文化場景。"
    ],
    quote:
      "科技的價值，不只是更炫，而是讓優質課程突破校園邊界。 "
  },
  {
    id: "leadership",
    label: "領航治理",
    colorClass: "teal",
    title: "逆勢突圍的治校領航：少子化下的增班奇蹟",
    intro:
      "在多數學校面臨減班壓力時，蘭潭國小自 109 學年度 22 班成長至 114 學年度 28 班，形成鮮明對比。",
    bullets: [
      "空間美學、專科教室、數位共學、錄音與攝影棚等硬體同步升級。",
      "兼顧天文、生態、食育、運動與人文藝術，建立鮮明辦學品牌。",
      "特色課程系統化後，成功轉化為家長可感知、可認同的教育吸引力。"
    ],
    quote:
      "增班不是結果而已，而是治理、課程、空間與品牌共同運作的外顯指標。 "
  }
];

const timelineEvents = [
  { year: "1987", title: "達觀樓天文台啟用", text: "奠定蘭潭國小長期天文教育的硬體基礎。" },
  { year: "2005", title: "星象儀與穹頂星象廳落成", text: "用沉浸式媒介克服天候限制，建立三維空間認知。" },
  { year: "2008", title: "親和性圍籬工程", text: "拆除封閉水泥牆，校園與社區、生態重新連結。" },
  { year: "2010", title: "教育永續發展獎", text: "以綠色蘭潭希望永續專案獲國家級肯定。" },
  { year: "2017", title: "潭心樓重建動土", text: "危老校舍更新，開啟校園硬體現代化進程。" },
  { year: "2020", title: "日環食與巡迴科普", text: "串聯嘉義天文教育聯盟，擴散至 200 所校園與社區。" },
  { year: "2021", title: "天文 Know Idea", text: "疫情期間推出 34 集廣播課程，展現教育韌性。" },
  { year: "2023", title: "教學卓越獎銀質獎", text: "天文特色課程與幼兒園方案雙雙獲獎。" },
  { year: "2025", title: "蘭星樓啟用", text: "STAR 理念正式落地，幼兒教育空間全面升級。" },
  { year: "2026", title: "蝶舞翩翩植樹行動", text: "跨齡種植蝴蝶食草與蜜源植物，強化生態復育。" }
];

const sources = [
  ["嘉市蘭潭國小「蘭星樓」嶄新啟用黃敏惠市長：教育扎根融合自然與啟發學習 - 中央社", "https://www.cna.com.tw/postwrite/chi/410230"],
  ["嘉義市蘭潭國小 - 公共電視", "https://shows.pts.org.tw/youth/thumbs_up/2024/ep06.html"],
  ["蘭潭國小改建老舊校舍將新增創客教室 - Chinatimes.com", "https://www.chinatimes.com/realtimenews/20170428004956-260508"],
  ["老舊校舍換新裝嘉義市蘭潭國小「蘭星樓」重獲新生 - ETtoday", "https://www.ettoday.net/news/20250822/3019805.htm"],
  ["嘉義市東區蘭潭國民小學附設幼兒園110學年度招生簡章", "https://icmp-ws.chiayi.gov.tw/Download.ashx?u=LzAwMS9VcGxvYWQvNDMzL3JlbGZpbGUvMTIxOTIvNjA1OTg1LzkxYTY3NzAzLTU1MGMtNDQ2Ni04MzE4LWFjZWRhNTk0MDg5NS5wZGY%3D&n=6Jit5r2t6ZmE5bm8MTEw5a245bm05bqm5oub55Sf57Ch56ugLnBkZg%3D%3D"],
  ["蘭潭國小天文台的望遠鏡", "https://mhups-cloud1.mhups.tp.edu.tw/star/guide/fc7.html"],
  ["雲嘉南天文教育領導者蘭潭國民小學天文台開光 - 嘉義市政府", "https://www.chiayi.gov.tw/News_Content.aspx?n=455&s=368125"],
  ["嘉義市蘭潭國小星象儀落成啟用", "https://www.chiayi.gov.tw/News_Content.aspx?n=455&s=332670"],
  ["嘉市蘭潭國小特色天文課小一新生星象球中看銀河 - 自由時報", "https://news.ltn.com.tw/news/life/breakingnews/4039940"],
  ["天文奇觀「七星連珠」今登場！蘭潭國小天文教育啟發孩子探索宇宙奧秘 - 嘉義市政府", "https://www.chiayi.gov.tw/News_Content.aspx?n=455&s=847776"],
  ["蘭潭國小、幸福幼兒園雙雙榮獲112年教育部教學卓越獎銀質獎 - 嘉義市政府", "https://www.chiayi.gov.tw/News_Content.aspx?n=455&s=796370"],
  ["「天文Know Idea」開始放送停課不停學的新選擇 - 嘉義縣政府新聞行銷處", "https://news.cyhg.gov.tw/News_Content.aspx?n=422&s=210234"],
  ["深耕永續種子蘭潭國小榮獲教育永續發展獎 - 嘉義市政府", "https://www.chiayi.gov.tw/News_Content.aspx?n=455&s=346760"],
  ["蘭潭國小「培花植樹愛地球蝶舞翩翩在蘭潭」植樹活動 - 嘉義市政府", "https://www.chiayi.gov.tw/News_Content.aspx?n=455&s=932145"]
];

const chapterTabs = document.getElementById("chapterTabs");
const chapterStage = document.getElementById("chapterStage");
const timeline = document.getElementById("timeline");
const sourceList = document.getElementById("sourceList");

function renderChapter(activeId) {
  const active = chapters.find((chapter) => chapter.id === activeId) || chapters[0];

  chapterTabs.innerHTML = chapters.map((chapter) => `
    <button class="chapter-tab ${chapter.id === active.id ? "is-active" : ""} ${chapter.colorClass}" data-chapter-id="${chapter.id}" type="button">
      ${chapter.label}
    </button>
  `).join("");

  chapterStage.className = `chapter-stage ${active.colorClass}`;
  chapterStage.innerHTML = `
    <div class="chapter-content">
      <div class="chapter-copy">
        <p class="eyebrow">Chapter Focus</p>
        <h3>${active.title}</h3>
        <p class="chapter-intro">${active.intro}</p>
        <ul class="chapter-points">
          ${active.bullets.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>
      <aside class="chapter-quote">
        <span>關鍵觀察</span>
        <p>${active.quote}</p>
      </aside>
    </div>
  `;

  chapterTabs.querySelectorAll("[data-chapter-id]").forEach((button) => {
    button.addEventListener("click", () => renderChapter(button.dataset.chapterId));
  });
}

function renderTimeline() {
  timeline.innerHTML = timelineEvents.map((event, index) => `
    <article class="timeline-item ${index % 2 === 0 ? "left" : "right"}">
      <div class="timeline-dot"></div>
      <div class="timeline-card">
        <span class="timeline-year">${event.year}</span>
        <h3>${event.title}</h3>
        <p>${event.text}</p>
      </div>
    </article>
  `).join("");
}

function renderSources() {
  sourceList.innerHTML = sources.map(([title, url], index) => `
    <a class="source-card" href="${url}" target="_blank" rel="noreferrer">
      <span>來源 ${index + 1}</span>
      <strong>${title}</strong>
      <em>開啟連結</em>
    </a>
  `).join("");
}

document.querySelectorAll("[data-scroll-target]").forEach((button) => {
  button.addEventListener("click", () => {
    const target = document.getElementById(button.dataset.scrollTarget);
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

renderChapter(chapters[0].id);
renderTimeline();
renderSources();
