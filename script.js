/**
 * 占卜結果資料庫
 * 你可以在這裡自由修改、新增或刪除占卜結果。
 * 格式要求：包含 name, work, study, love, money, closing 六個屬性。
 */
const fortunesData = [
    {
        name: "大吉 🌟 蒼龍騰飛",
        work: "事業運爆棚！專案推動如有神助，你的領導力將得到眾人認可。",
        study: "思緒清晰如水，無論是複雜的經濟學模型還是難纏的 Python Bug，都能瞬間迎刃而解！",
        love: "桃花旺盛，單身者有機會遇到理想頻率的對象，有伴侶者感情直線升溫。",
        money: "財神爺眷顧，投資眼光精準，近期的財務報表絕對是完美的平衡。",
        closing: "今天是你的主場，放開手腳去闖蕩吧！"
    },
    {
        name: "中吉 🦊 靈狐引路",
        work: "進展順利，遇到小問題也能靠著你的機智與靈活度輕鬆化解。",
        study: "記憶力不錯，適合背誦法規或整理複雜的會計分錄，效率會比平常高很多。",
        love: "展現你的幽默感會帶來好感，不要吝於表達真實的自己。",
        money: "有一筆小小的意外之財，可能是發票中獎或是一筆順利的交易。",
        closing: "保持聰明與彈性，好運自然跟著你。"
    },
    {
        name: "小吉 ✨ 星光指引",
        work: "表現平穩，按部就班就能完成今日目標，是個適合打基礎的好日子。",
        study: "學習進度雖然緩慢但很踏實，今天讀進去的知識會成為日後的重要基石。",
        love: "適合平靜的相處，一杯咖啡、一段簡單的對話就能拉近距離。",
        money: "收支穩定，適合重新檢視自己的預算與記帳習慣。",
        closing: "每一個微小的進步，都在累積未來的奇蹟。"
    },
    {
        name: "吉 🍃 清風徐來",
        work: "職場氣氛融洽，與團隊的溝通特別順暢，適合進行跨部門協作。",
        study: "壓力減輕，今天適合不帶目的地閱讀一些課外讀物或文學小說，會有意外啟發。",
        love: "自然流露的關心最能打動人心，不需刻意安排華麗的約會。",
        money: "財務狀況健康，可以稍微買點好吃的犒賞一下自己的辛勞。",
        closing: "深呼吸，享受當下的寧靜與美好。"
    },
    {
        name: "平 💧 靜水流深",
        work: "例行公事較多，雖然有些枯燥，但這正是展現你穩定度的時候。",
        study: "精神容易分散，建議將大任務拆解成小目標，例如先寫完一半的程式碼就好。",
        love: "感情狀態沒有太大起伏，維持現狀就是最好的安穩。",
        money: "守財為主，近期不宜進行高風險投資，請保護好你的錢包。",
        closing: "耐心是一種美德，平淡也是一種幸福。"
    },
    {
        name: "末吉 🦋 破繭而出",
        work: "會遇到一些挑戰，但這正是你展現實力、獲得經驗值的大好機會。",
        study: "會卡在某個難懂的觀念上（例如複雜的成本計算），但只要撐過去，觀念就會徹底打通。",
        love: "可能會有些小摩擦，但只要坦誠溝通，反而能讓彼此關係更進一步。",
        money: "回收期會比預期長，現在付出的成本未來才會轉化為利潤。",
        closing: "掙扎是為了長出更強壯的翅膀。"
    },
    {
        name: "凶 🌫️ 迷霧漫漫",
        work: "方向感有些模糊，容易做白工。行動前請務必再三確認長官或客戶的需求。",
        study: "容易粗心大意，寫程式可能會漏打分號，或是考試時看錯題目，請多檢查兩遍。",
        love: "容易產生誤會的一天，文字訊息可能無法傳達真實語氣，重要的事情請當面說。",
        money: "容易衝動消費，看到「限時折扣」請先冷靜三分鐘。",
        closing: "大霧之中不宜狂奔，放慢腳步等待視線清晰。"
    },
    {
        name: "大吉 🦅 鳳凰涅槃",
        work: "即將迎來重大突破！過去的努力終於結出碩果，甚至可能獲得意料之外的讚賞。",
        study: "靈感爆發，之前卡關的專案或報告，今天會突然找到最完美的切入點。",
        love: "充滿熱情與浪漫，今天是個適合告白或是給伴侶一個大驚喜的好日子。",
        money: "正財與偏財運皆旺，過去累積的資產正在發揮強大的複利效應。",
        closing: "浴火重生，今天是閃耀的時刻！"
    },
    {
        name: "中吉 🐢 玄武守護",
        work: "地位穩固，你的專業知識為團隊帶來了極大的安定感。",
        study: "打地基的最佳時機，適合回頭複習最基礎的理論與概念，會發現新大陸。",
        love: "忠誠與陪伴是今天的主題，讓對方感受到你堅定不移的支持。",
        money: "穩健的理財策略開始見效，長線投資將為你帶來安定的回報。",
        closing: "強大的防禦力，就是你最好的武器。"
    },
    {
        name: "吉 🐅 祥瑞白虎",
        work: "充滿幹勁！行動力極高，那些一直拖延的待辦事項今天都能一口氣解決。",
        study: "吸收新知速度飛快，適合開始學習一個全新的軟體工具或外語。",
        love: "大膽出擊會有好結果，主動邀請對方參與活動吧！",
        money: "主動出擊能開創新的收入來源，適合接點外包或尋找新的開源機會。",
        closing: "打鐵趁熱，用你的活力感染全世界！"
    }
];

// DOM 元素選取
const homeScreen = document.getElementById('home-screen');
const loadingScreen = document.getElementById('loading-screen');
const resultScreen = document.getElementById('result-screen');
const drawBtn = document.getElementById('draw-btn');
const retryBtn = document.getElementById('retry-btn');

// 結果顯示區的 DOM
const resultTitle = document.getElementById('result-title');
const descWork = document.getElementById('desc-work');
const descStudy = document.getElementById('desc-study');
const descLove = document.getElementById('desc-love');
const descMoney = document.getElementById('desc-money');
const resultClosing = document.getElementById('result-closing');

// 畫面切換函數
function switchScreen(screenToShow) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
        screen.classList.add('hidden');
    });
    screenToShow.classList.remove('hidden');
    // 延遲一點點加入 active 以觸發 CSS 動畫
    setTimeout(() => {
        screenToShow.classList.add('active');
    }, 10);
}

// 抽取運勢邏輯
function drawFortune() {
    // 1. 隱藏首頁，顯示載入動畫
    switchScreen(loadingScreen);

    // 2. 隨機選取一個結果
    const randomIndex = Math.floor(Math.random() * fortunesData.length);
    const result = fortunesData[randomIndex];

    // 3. 模擬思考/特效時間 (1.5秒) 後顯示結果
    setTimeout(() => {
        // 更新結果內容
        resultTitle.textContent = result.name;
        descWork.textContent = result.work;
        descStudy.textContent = result.study;
        descLove.textContent = result.love;
        descMoney.textContent = result.money;
        resultClosing.textContent = result.closing;

        // 切換到結果畫面
        switchScreen(resultScreen);
    }, 1500);
}

// 綁定按鈕事件
drawBtn.addEventListener('click', drawFortune);

retryBtn.addEventListener('click', () => {
    // 返回首頁
    switchScreen(homeScreen);
});