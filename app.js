const langOrder = ["en", "ko", "ru"];
const langLabels = {
  en: "한국어",   // en -> ko로 전환
  ko: "Русский",  // ko -> ru로 전환
  ru: "English"   // ru -> en로 전환
};

let currentLang = "en";
let currentCategory = "all";
let searchQuery = "";

const tipsGrid = document.getElementById("tips-grid");
const categoryContainer = document.getElementById("category-buttons");
const searchInput = document.getElementById("search-input");
const langToggleBtn = document.getElementById("lang-toggle");

const modal = document.getElementById("tip-modal");
const modalImg = document.getElementById("modal-img");
const modalBadge = document.getElementById("modal-badge");
const modalTitle = document.getElementById("modal-title");
const modalDetail = document.getElementById("modal-detail");
const closeModalBtn = document.getElementById("close-modal");

function getReadMoreLabel(lang) {
  if (travelData?.[lang]?.readMore) return travelData[lang].readMore;
  if (lang === "ko") return "자세히 보기";
  if (lang === "ru") return "Подробнее";
  return "Read Full Guide";
}

function renderPage() {
  if (typeof travelData === "undefined") {
    console.error("travelData is not defined. Check data.js for syntax errors.");
    return;
  }

  const data = travelData[currentLang] || travelData.en;

  document.documentElement.lang = currentLang;
  document.getElementById("hero-title").textContent = data.heroTitle;
  document.getElementById("hero-subtitle").textContent = data.heroSubtitle;
  searchInput.placeholder = data.searchPlaceholder;
  langToggleBtn.textContent = langLabels[currentLang] || "한국어";

  const heroBadge = document.getElementById("hero-badge");
  if (heroBadge && data.badge) heroBadge.textContent = data.badge;

  const footerText = document.getElementById("footer-text");
  if (footerText && data.footer) footerText.textContent = data.footer;

  categoryContainer.innerHTML = data.categories
    .map(
      (cat) => `
      <button 
        onclick="selectCategory('${cat.id}')"
        class="px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
          currentCategory === cat.id
            ? "bg-rose-600 text-white shadow-lg shadow-rose-500/30 scale-105"
            : "bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700"
        }">
        ${cat.name}
      </button>
    `
    )
    .join("");

  const filteredTips = data.tips.filter((tip) => {
    const matchesCat = currentCategory === "all" || tip.category === currentCategory;
    const matchesSearch =
      tip.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tip.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tip.detail.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const readMoreText = getReadMoreLabel(currentLang);

  tipsGrid.innerHTML = filteredTips
    .map(
      (tip, index) => `
      <article 
        onclick="openModal(${tip.id})"
        data-aos="fade-up" 
        data-aos-delay="${index * 80}"
        class="group cursor-pointer bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-rose-500/10 hover:border-rose-500/50 transition-all duration-300 flex flex-col">
        <div class="relative h-56 overflow-hidden">
          <img 
            src="${tip.image}" 
            alt="${tip.title}" 
            class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
            loading="lazy"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
          <span class="absolute top-4 left-4 bg-rose-600/90 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full tracking-wider">
            ${tip.badge}
          </span>
        </div>
        <div class="p-6 flex-1 flex flex-col justify-between">
          <div>
            <h3 class="text-xl font-bold text-white mb-2 group-hover:text-rose-400 transition-colors">
              ${tip.title}
            </h3>
            <p class="text-slate-400 text-sm leading-relaxed">
              ${tip.summary}
            </p>
          </div>
          <div class="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-rose-400">
            <span>${readMoreText}</span>
            <span class="transform group-hover:translate-x-1 transition-transform">→</span>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function selectCategory(catId) {
  currentCategory = catId;
  renderPage();
}

function openModal(tipId) {
  const data = travelData[currentLang] || travelData.en;
  const tip = data.tips.find((t) => t.id === tipId);
  if (!tip) return;

  modalImg.src = tip.image;
  modalBadge.textContent = tip.badge;
  modalTitle.textContent = tip.title;
  modalDetail.textContent = tip.detail;

  const extraBox = document.getElementById("modal-extra");
  const linksBox = document.getElementById("modal-links");

  // 약도 / 위치 / 버스 리스트 렌더링
  if (tip.locationGuide) {
    extraBox.innerHTML = `
      <div class="bg-slate-950/90 border border-slate-800 rounded-2xl p-4">
        <div class="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-wider mb-2">
          <span>📍 ${tip.locationGuide.heading}</span>
        </div>
        <div class="space-y-2 text-xs sm:text-sm text-slate-300">
          ${tip.locationGuide.items
            .map(
              (item) => `
            <div class="flex items-start gap-2.5 bg-slate-900/80 p-2.5 rounded-xl border border-slate-800/80">
              <span class="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold text-xs shrink-0">${item.tag}</span>
              <div>
                <div class="font-semibold text-white">${item.place}</div>
                <div class="text-slate-400 text-xs mt-0.5">${item.desc}</div>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `;
    extraBox.classList.remove("hidden");
  } else {
    extraBox.innerHTML = "";
    extraBox.classList.add("hidden");
  }

  // 공식 사이트 / 지도 링크 버튼 렌더링
  if (tip.links && tip.links.length > 0) {
    linksBox.innerHTML = tip.links
      .map(
        (link) => `
        <a href="${link.url}" target="_blank" rel="noopener noreferrer"
           class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-rose-600 text-white border border-slate-700 hover:border-rose-500 transition-colors">
          <span>${link.label}</span>
          <span>↗</span>
        </a>
      `
      )
      .join("");
    linksBox.classList.remove("hidden");
  } else {
    linksBox.innerHTML = "";
    linksBox.classList.add("hidden");
  }

  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeModal() {
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderPage();
});

langToggleBtn.addEventListener("click", () => {
  const nextIndex = (langOrder.indexOf(currentLang) + 1) % langOrder.length;
  currentLang = langOrder[nextIndex];
  renderPage();
});

closeModalBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

renderPage();
