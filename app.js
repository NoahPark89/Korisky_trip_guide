const langOrder = ["en", "ko", "ru"];
const langLabels = {
  en: "한국어",
  ko: "Русский",
  ru: "English"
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

function getDefaultReadMoreLabel(lang) {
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
  const heroTitleEl = document.getElementById("hero-title");
  const heroSubtitleEl = document.getElementById("hero-subtitle");
  if (heroTitleEl) heroTitleEl.textContent = data.heroTitle;
  if (heroSubtitleEl) heroSubtitleEl.textContent = data.heroSubtitle;
  if (searchInput) searchInput.placeholder = data.searchPlaceholder;

  // 단일 토글 버튼이 있을 때만 텍스트 갱신 (3개 버튼 방식일 때는 updateLangButtons로 처리)
  if (langToggleBtn) {
    langToggleBtn.textContent = langLabels[currentLang] || "한국어";
  }
  updateLangButtons();

  const heroBadge = document.getElementById("hero-badge");
  if (heroBadge && data.badge) heroBadge.textContent = data.badge;

  const footerText = document.getElementById("footer-text");
  if (footerText && data.footer) footerText.textContent = data.footer;

  if (categoryContainer) {
    categoryContainer.innerHTML = data.categories
      .map(
        (cat) => `
        <button 
          onclick="selectCategory('${cat.id}')"
          class="px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
            currentCategory === cat.id
              ? "bg-rose-600 text-white shadow-md shadow-rose-500/25 scale-105"
              : "bg-white text-slate-700 hover:bg-rose-50 hover:text-rose-600 border border-stone-200 shadow-sm"
          }">
          ${cat.name}
        </button>
      `
      )
      .join("");
  }

  const filteredTips = data.tips.filter((tip) => {
    const matchesCat = currentCategory === "all" || tip.category === currentCategory;
    const matchesSearch =
      tip.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tip.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tip.detail.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const defaultReadMore = getDefaultReadMoreLabel(currentLang);

  if (tipsGrid) {
    tipsGrid.innerHTML = filteredTips
      .map(
        (tip, index) => `
        <article 
          onclick="openModal(${tip.id})"
          data-aos="fade-up" 
          data-aos-delay="${index * 80}"
          class="group cursor-pointer bg-white border border-stone-200/90 rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:border-rose-300 transition-all duration-300 flex flex-col">
          <div class="relative h-56 overflow-hidden">
            <img 
              src="${tip.image}" 
              alt="${tip.title}" 
              class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
              loading="lazy"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
            <span class="absolute top-4 left-4 bg-rose-600 text-white text-xs font-bold px-3 py-1 rounded-full tracking-wider shadow-sm">
              ${tip.badge}
            </span>
          </div>
          <div class="p-6 flex-1 flex flex-col justify-between">
            <div>
              <h3 class="text-xl font-bold text-slate-900 mb-2 group-hover:text-rose-600 transition-colors">
                ${tip.title}
              </h3>
              <p class="text-slate-600 text-sm leading-relaxed">
                ${tip.summary}
              </p>
            </div>
            <div class="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between text-xs font-bold text-rose-600">
              <span>${tip.ctaLabel || defaultReadMore}</span>
              <span class="transform group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </div>
        </article>
      `
      )
      .join("");
  }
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

  let extraHtml = "";

  if (tip.comparison) {
    extraHtml += `
      <div class="bg-stone-50 border border-stone-200 rounded-2xl p-4">
        <div class="text-rose-600 font-bold text-xs uppercase tracking-wider mb-3">
          🚆 ${tip.comparison.heading}
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div class="bg-amber-50 border border-amber-200 rounded-xl p-3.5">
            <div class="flex items-center justify-between mb-1.5">
              <span class="font-extrabold text-amber-900 text-sm">${tip.comparison.express.title}</span>
              <span class="px-2 py-0.5 rounded bg-amber-200/80 text-amber-900 font-bold">${tip.comparison.express.tag}</span>
            </div>
            <p class="text-slate-700 font-medium mb-2">${tip.comparison.express.meta}</p>
            <div class="text-slate-600 leading-relaxed">${tip.comparison.express.stops}</div>
          </div>
          <div class="bg-sky-50 border border-sky-200 rounded-xl p-3.5">
            <div class="flex items-center justify-between mb-1.5">
              <span class="font-extrabold text-sky-900 text-sm">${tip.comparison.allStop.title}</span>
              <span class="px-2 py-0.5 rounded bg-sky-200/80 text-sky-900 font-bold">${tip.comparison.allStop.tag}</span>
            </div>
            <p class="text-slate-700 font-medium mb-2">${tip.comparison.allStop.meta}</p>
            <div class="text-slate-600 leading-relaxed">${tip.comparison.allStop.stops}</div>
          </div>
        </div>
      </div>
    `;
  }

  if (tip.locationGuide) {
    extraHtml += `
      <div class="bg-stone-50 border border-stone-200 rounded-2xl p-4">
        <div class="flex items-center gap-2 text-rose-600 font-bold text-xs uppercase tracking-wider mb-2">
          <span>📍 ${tip.locationGuide.heading}</span>
        </div>
        <div class="space-y-2 text-xs sm:text-sm text-slate-700">
          ${tip.locationGuide.items
            .map(
              (item) => `
            <div class="flex items-start gap-2.5 bg-white p-2.5 rounded-xl border border-stone-200/80">
              <span class="px-2 py-0.5 rounded bg-rose-100 text-rose-700 font-bold text-xs shrink-0">${item.tag}</span>
              <div>
                <div class="font-bold text-slate-900">${item.place}</div>
                <div class="text-slate-600 text-xs mt-0.5">${item.desc}</div>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `;
  }

  if (extraHtml) {
    extraBox.innerHTML = extraHtml;
    extraBox.classList.remove("hidden");
  } else {
    extraBox.innerHTML = "";
    extraBox.classList.add("hidden");
  }

  if (tip.links && tip.links.length > 0) {
    linksBox.innerHTML = tip.links
      .map(
        (link) => `
        <a href="${link.url}" target="_blank" rel="noopener noreferrer"
           class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-stone-100 hover:bg-rose-600 text-slate-800 hover:text-white border border-stone-300 hover:border-rose-600 transition-colors">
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

if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderPage();
  });
}

if (langToggleBtn) {
  langToggleBtn.addEventListener("click", () => {
    const nextIndex = (langOrder.indexOf(currentLang) + 1) % langOrder.length;
    currentLang = langOrder[nextIndex];
    renderPage();
  });
}

function setLanguage(lang) {
  if (!travelData?.[lang]) return;
  currentLang = lang;
  renderPage();
}

function updateLangButtons() {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const isActive = btn.dataset.lang === currentLang;
    if (isActive) {
      btn.className = "lang-btn px-3 py-1 rounded-full text-xs font-bold bg-rose-600 text-white shadow-sm transition-all";
    } else {
      btn.className = "lang-btn px-3 py-1 rounded-full text-xs font-bold text-slate-600 hover:text-rose-600 transition-all";
    }
  });
}

if (closeModalBtn) {
  closeModalBtn.addEventListener("click", closeModal);
}
if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
}

renderPage();
