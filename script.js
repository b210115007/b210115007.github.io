const translations = {
  zh: {
    brandName: "鍾晴雯",
    brandTag: "雨天逃跑企劃",
    navProfile: "關於",
    navCollection: "資料卡",
    navContact: "聯絡",
    langButton: "EN",
    heroEyebrow: "New Profile / Taipei Edition",
    heroTitle: "鍾晴雯",
    heroLead: "台北不要再下雨了 sos",
    tagBasketball: "打球",
    tagCycling: "騎腳踏車",
    tagRain: "雨天求生",
    tagCoffee: "拿鐵補給",
    ctaContact: "聯絡我",
    ctaExplore: "看資料卡",
    profileEyebrow: "Profile",
    profileTitle: "看似柔軟，其實行程排很滿。",
    profileText1: "晴雯是住在台北的虛構人物。她喜歡把一天切成幾個小劇場：早上看天氣雷達，中午打球，傍晚騎車，晚上把所有靈感塞進筆記本。",
    profileText2: "個性設定是外表甜、反應快、下雨時會立刻進入備戰模式。近期目標是學會穩定三分球，以及找到一條永遠不積水的通勤路線。",
    collectionEyebrow: "Personal Catalog",
    collectionTitle: "晴雯資料卡",
    cardIdentityTitle: "基本資料",
    cardIdentityText: "姓名：鍾晴雯 / 城市：台北 / 狀態：正在等雨停。",
    cardHobbyTitle: "興趣清單",
    cardHobbyText: "打球、騎腳踏車、收集漂亮雨傘、研究巷口咖啡店。",
    cardVibeTitle: "個人風格",
    cardVibeText: "粉色型錄、黑色細線、緞帶標籤、資訊很多但排版要漂亮。",
    cardFunTitle: "近期任務",
    cardFunText: "把台北雨聲剪成 Lo-fi，整理一份「晴天才去」的腳踏車路線。",
    statEnergy: "活力指數",
    statUmbrella: "雨傘收藏",
    statRide: "本月騎乘 km",
    statCafe: "私藏咖啡店",
    timelineEyebrow: "Day Flow",
    timelineTitle: "一日行程像會移動的櫥窗。",
    time1: "查看降雨機率，決定鞋子和心情。",
    time2: "球場熱身，假裝自己不怕太陽。",
    time3: "沿河濱騎車，追一段剛好的晚風。",
    time4: "把今天的荒謬與漂亮瞬間存檔。",
    contactEyebrow: "Contact",
    contactTitle: "想約打球、騎車或一起祈晴？",
    contactText: "以下皆為假資料，可直接替換成你的真實聯絡方式。",
    footerNote: "Made for a brighter Taipei forecast."
  },
  en: {
    brandName: "Ching-Wen Chung",
    brandTag: "Rain escape project",
    navProfile: "Profile",
    navCollection: "Cards",
    navContact: "Contact",
    langButton: "中文",
    heroEyebrow: "New Profile / Taipei Edition",
    heroTitle: "Ching-Wen",
    heroLead: "Taipei, please stop raining. sos.",
    tagBasketball: "Basketball",
    tagCycling: "Cycling",
    tagRain: "Rain survival",
    tagCoffee: "Latte fuel",
    ctaContact: "Contact me",
    ctaExplore: "View cards",
    profileEyebrow: "Profile",
    profileTitle: "Soft at first glance, fully booked in reality.",
    profileText1: "Ching-Wen is a fictional Taipei character who splits each day into tiny scenes: weather radar in the morning, basketball at noon, cycling at dusk, and notes full of stray ideas at night.",
    profileText2: "Her character setting is sweet-looking, quick to react, and instantly tactical when rain starts. Current goals: land steadier three-pointers and find a commute route that never floods.",
    collectionEyebrow: "Personal Catalog",
    collectionTitle: "Ching-Wen Profile Cards",
    cardIdentityTitle: "Basics",
    cardIdentityText: "Name: Ching-Wen Chung / City: Taipei / Status: waiting for the rain to stop.",
    cardHobbyTitle: "Hobbies",
    cardHobbyText: "Basketball, cycling, collecting pretty umbrellas, and scouting neighborhood cafes.",
    cardVibeTitle: "Personal Style",
    cardVibeText: "Pink catalog mood, black hairline borders, ribbon labels, rich details with tidy layout.",
    cardFunTitle: "Current Quests",
    cardFunText: "Turn Taipei rain into lo-fi audio and map cycling routes marked sunny-days-only.",
    statEnergy: "Energy score",
    statUmbrella: "Umbrellas",
    statRide: "Km this month",
    statCafe: "Hidden cafes",
    timelineEyebrow: "Day Flow",
    timelineTitle: "A day arranged like a moving shop window.",
    time1: "Checks the rain forecast and chooses shoes plus mood.",
    time2: "Warms up on court and pretends the sun is harmless.",
    time3: "Rides along the riverside, chasing a perfectly timed breeze.",
    time4: "Archives every ridiculous and beautiful moment of the day.",
    contactEyebrow: "Contact",
    contactTitle: "Basketball, cycling, or a tiny ritual for sunshine?",
    contactText: "All contact details are placeholder data and ready to be replaced.",
    footerNote: "Made for a brighter Taipei forecast."
  }
};

const root = document.documentElement;
const langToggle = document.querySelector("#langToggle");
const themeToggle = document.querySelector("#themeToggle");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let activeLang = localStorage.getItem("cw-lang") || "zh";
let activeTheme = localStorage.getItem("cw-theme") || "light";

function applyLanguage(lang) {
  activeLang = lang;
  root.lang = lang === "zh" ? "zh-Hant" : "en";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    element.textContent = translations[lang][key] || element.textContent;
  });
  localStorage.setItem("cw-lang", lang);

  if (window.gsap && !reduceMotion) {
    gsap.fromTo("[data-i18n]", { y: 8, opacity: 0.45 }, {
      y: 0,
      opacity: 1,
      duration: 0.42,
      ease: "power2.out",
      stagger: 0.008
    });
  }
}

function applyTheme(theme) {
  activeTheme = theme;
  root.dataset.theme = theme;
  localStorage.setItem("cw-theme", theme);
}

function animateCounters() {
  document.querySelectorAll("[data-count]").forEach((counter) => {
    const target = Number(counter.dataset.count);
    const hasScrollTrigger = Boolean(window.ScrollTrigger);
    const update = (value) => {
      counter.textContent = String(Math.round(value));
    };

    if (!window.gsap || reduceMotion) {
      update(target);
      return;
    }

    gsap.fromTo(counter, { innerText: 0 }, {
      innerText: target,
      duration: 1.6,
      ease: "expo.out",
      snap: { innerText: 1 },
      scrollTrigger: hasScrollTrigger ? {
        trigger: counter,
        start: "top 86%",
        once: true
      } : undefined
    });
  });
}

function initGsap() {
  if (!window.gsap || reduceMotion) {
    document.querySelectorAll("[data-animate]").forEach((element) => {
      element.style.opacity = "1";
      element.style.transform = "none";
    });
    return;
  }

  const hasScrollTrigger = Boolean(window.ScrollTrigger);

  if (hasScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  gsap.to(".orbit-art", {
    rotate: 360,
    transformOrigin: "50% 50%",
    duration: 18,
    ease: "none",
    repeat: -1
  });

  gsap.to(".stamp", {
    rotate: 7,
    scale: 1.08,
    duration: 1.3,
    yoyo: true,
    repeat: -1,
    ease: "sine.inOut"
  });

  gsap.to(".portrait-card", {
    y: -16,
    duration: 2.4,
    yoyo: true,
    repeat: -1,
    ease: "sine.inOut"
  });

  gsap.utils.toArray("[data-animate]").forEach((element, index) => {
    gsap.to(element, {
      opacity: 1,
      y: 0,
      duration: 0.84,
      delay: index < 3 ? index * 0.09 : 0,
      ease: "power3.out",
      scrollTrigger: hasScrollTrigger ? {
        trigger: element,
        start: "top 88%",
        once: true
      } : undefined
    });
  });
}

function initTiltCards() {
  if (reduceMotion) return;

  document.querySelectorAll("[data-tilt]").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `rotateX(${y * -8}deg) rotateY(${x * 10}deg) translateY(-4px)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

function initConfettiCanvas() {
  const canvas = document.querySelector("#confettiCanvas");
  const context = canvas.getContext("2d");
  const colors = ["#ff6f9d", "#9edfd2", "#f6d365", "#f28c28", "#ffffff"];
  const particles = Array.from({ length: reduceMotion ? 20 : 86 }, (_, index) => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    size: 3 + Math.random() * 7,
    speed: 0.25 + Math.random() * 1.2,
    drift: Math.sin(index) * 0.7,
    color: colors[index % colors.length],
    spin: Math.random() * Math.PI
  }));

  function resize() {
    const ratio = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * ratio;
    canvas.height = window.innerHeight * ratio;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function draw() {
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    particles.forEach((particle) => {
      particle.y += particle.speed;
      particle.x += particle.drift;
      particle.spin += 0.02;

      if (particle.y > window.innerHeight + 20) {
        particle.y = -20;
        particle.x = Math.random() * window.innerWidth;
      }

      context.save();
      context.translate(particle.x, particle.y);
      context.rotate(particle.spin);
      context.fillStyle = particle.color;
      context.globalAlpha = 0.38;
      context.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size * 0.58);
      context.restore();
    });

    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  draw();
}

langToggle.addEventListener("click", () => {
  applyLanguage(activeLang === "zh" ? "en" : "zh");
});

themeToggle.addEventListener("click", () => {
  applyTheme(activeTheme === "light" ? "dark" : "light");
});

applyTheme(activeTheme);
applyLanguage(activeLang);
initGsap();
animateCounters();
initTiltCards();
initConfettiCanvas();
