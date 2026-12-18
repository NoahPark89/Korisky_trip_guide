const langOrder = ["en", "ko", "ja", "th", "es", "ar", "ru", "zh", "fr", "de"];
const langLabels = {
  en: "한국어",
  ko: "日本語",
  ja: "ไทย",
  th: "Español",
  es: "العربية",
  ar: "Русский",
  ru: "中文",
  zh: "Français",
  fr: "Deutsch",
  de: "English"
};

const PARTNER_BANNER_CONFIG = {
  ko: {
    widgetId: "DB22338913",
    width: 728,
    height: 90,
    src: "https://www.trip.com/partners/widgets/DB22338913?Allianceid=11761422&SID=338677557&trip_sub1="
  },
  en: {
    widgetId: "S22338990",
    width: 900,
    height: 200,
    src: "https://www.trip.com/partners/widgets/S22338990?Allianceid=11761422&SID=338677557&trip_sub1="
  },
  ar: {
    widgetId: "S22338990",
    width: 900,
    height: 200,
    src: "https://www.trip.com/partners/widgets/S22338990?Allianceid=11761422&SID=338677557&trip_sub1="
  },
  ja: {
    widgetId: "S22338990",
    width: 900,
    height: 200,
    src: "https://jp.trip.com/partners/widgets/S22338990?Allianceid=11761422&SID=338677557&trip_sub1="
  },
  zh: {
    widgetId: "S22338990",
    width: 900,
    height: 200,
    src: "https://hk.trip.com/partners/widgets/S22338990?Allianceid=11761422&SID=338677557&trip_sub1="
  },
  th: {
    widgetId: "S22338990",
    width: 900,
    height: 200,
    src: "https://th.trip.com/partners/widgets/S22338990?Allianceid=11761422&SID=338677557&trip_sub1="
  },
  ru: {
    widgetId: "S22338990",
    width: 900,
    height: 200,
    src: "https://ru.trip.com/partners/widgets/S22338990?Allianceid=11761422&SID=338677557&trip_sub1="
  },
  de: {
    widgetId: "S22338990",
    width: 900,
    height: 200,
    src: "https://de.trip.com/partners/widgets/S22338990?Allianceid=11761422&SID=338677557&trip_sub1="
  },
  es: {
    widgetId: "S22338990",
    width: 900,
    height: 200,
    src: "https://es.trip.com/partners/widgets/S22338990?Allianceid=11761422&SID=338677557&trip_sub1="
  },
  fr: {
    widgetId: "S22338990",
    width: 900,
    height: 200,
    src: "https://fr.trip.com/partners/widgets/S22338990?Allianceid=11761422&SID=338677557&trip_sub1="
  }
};

function syncPartnerBanner(lang) {
  const frame = document.getElementById("partner-banner-frame");
  const wrap = document.getElementById("partner-banner-wrap");
  if (!frame) return;

  const cfg = PARTNER_BANNER_CONFIG[lang] || PARTNER_BANNER_CONFIG.en;
  frame.dataset.partnerWidget = cfg.widgetId;
  frame.dataset.bannerSize = `${cfg.width}x${cfg.height}`;
  frame.style.width = `${cfg.width}px`;
  frame.style.height = `${cfg.height}px`;

  if (wrap) {
    wrap.style.maxWidth = `${cfg.width + 40}px`;
  }

  if (frame.getAttribute("src") !== cfg.src) {
    frame.setAttribute("src", cfg.src);
  }
}

const defaultNavBookingLabels = {
  ko: "호텔, 공연티켓 예매",
  en: "Hotels & Show Tickets",
  ja: "ホテル・公演チケット予約",
  th: "จองโรงแรมและตั๋วการแสดง",
  es: "Hoteles y entradas",
  ar: "حجز الفنادق وتذاكر العروض",
  ru: "Отели и билеты на шоу",
  zh: "酒店与演出门票预订",
  fr: "Hôtels & Billets de spectacle",
  de: "Hotels & Show-Tickets"
};

let currentView = "tips"; // "tips" | "planner" | "destinations"
let currentLang = "en";
let currentCategory = "all";
let currentItineraryRegion = "all";
let searchQuery = "";

const tipsGrid = document.getElementById("tips-grid");
const categoryContainer = document.getElementById("category-buttons");
const searchInput = document.getElementById("search-input");
const langToggleBtn = document.getElementById("lang-toggle");

function switchView(viewName, shouldScroll = false) {
  const validViews = ["tips", "planner", "destinations"];
  currentView = validViews.includes(viewName) ? viewName : "tips";

  const tipsSection = document.getElementById("tips-view");
  const plannerSection = document.getElementById("planner-view");
  const destinationsSection = document.getElementById("destinations-view");

  if (tipsSection) {
    tipsSection.classList.toggle("hidden", currentView !== "tips");
  }
  if (plannerSection) {
    plannerSection.classList.toggle("hidden", currentView !== "planner");
  }
  if (destinationsSection) {
    destinationsSection.classList.toggle("hidden", currentView !== "destinations");
  }

  document.querySelectorAll(".view-nav-btn").forEach((btn) => {
    const active = btn.dataset.view === currentView;
    btn.className = active
      ? "view-nav-btn group flex items-center gap-2.5 px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl text-xs sm:text-sm font-black bg-gradient-to-r from-rose-600 to-rose-500 text-white shadow-md shadow-rose-500/25 scale-[1.02] transition-all duration-300"
      : "view-nav-btn group flex items-center gap-2.5 px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl text-xs sm:text-sm font-bold bg-[#FAF8F5] text-slate-700 hover:bg-rose-50/80 hover:text-rose-600 border border-stone-200/80 transition-all duration-300";
  });

  if (shouldScroll) {
    const targetMap = {
      tips: tipsSection,
      planner: plannerSection,
      destinations: destinationsSection
    };
    const targetEl = targetMap[currentView];
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  if (window.AOS) {
    window.AOS.refresh();
  }
}

function renderPage() {
  if (typeof travelData === "undefined") {
    console.error("travelData is not defined. Check data.js for syntax errors.");
    return;
  }

  const data = travelData[currentLang] || travelData.en;

  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";

  const heroTitleEl = document.getElementById("hero-title");
  const heroSubtitleEl = document.getElementById("hero-subtitle");
  if (heroTitleEl) heroTitleEl.textContent = data.heroTitle;
  if (heroSubtitleEl) heroSubtitleEl.textContent = data.heroSubtitle;
  if (searchInput) searchInput.placeholder = data.searchPlaceholder;

  const navTipsLabelEl = document.querySelector("#nav-btn-tips .view-nav-label");
  const navPlannerLabelEl = document.querySelector("#nav-btn-planner .view-nav-label");
  const navDestLabelEl = document.querySelector("#nav-btn-destinations .view-nav-label");
  const navBookingLabelEl = document.querySelector("#nav-btn-booking [data-i18n='navBooking']");
  if (navTipsLabelEl && data.navTips) navTipsLabelEl.textContent = data.navTips;
  if (navPlannerLabelEl && data.navPlanner) navPlannerLabelEl.textContent = data.navPlanner;
  if (navDestLabelEl && data.navDestinations) navDestLabelEl.textContent = data.navDestinations;
  if (navBookingLabelEl) {
    navBookingLabelEl.textContent =
      data.navBooking || defaultNavBookingLabels[currentLang] || defaultNavBookingLabels.en;
  }

  if (langToggleBtn) {
    langToggleBtn.textContent = langLabels[currentLang] || "한국어";
  }
  updateLangButtons();
  syncPartnerBanner(currentLang);

  const heroBadge = document.getElementById("hero-badge");
  if (heroBadge && data.badge) heroBadge.textContent = data.badge;

  const footerText = document.getElementById("footer-text");
  if (footerText && data.footer) footerText.textContent = data.footer;

  const footerCopyright = document.getElementById("footer-copyright");
  if (footerCopyright && data.footerCopyright) footerCopyright.textContent = data.footerCopyright;

  const footerInquiryLabel = document.getElementById("footer-inquiry-label");
  if (footerInquiryLabel && data.footerInquiryLabel) footerInquiryLabel.textContent = data.footerInquiryLabel;

  if (categoryContainer) {
    categoryContainer.innerHTML = data.categories
      .map(
        (cat) => `
        <button 
          type="button"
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

  renderFxSection();
  renderItinerariesSection();
  renderBudgetCalculator();
  syncModalCloseButtonLabel();
  switchView(currentView, false);

  if (window.AOS) {
    window.AOS.refresh();
  }
}

function selectCategory(catId) {
  currentCategory = catId;
  renderPage();
}

function selectItineraryRegion(regionId) {
  currentItineraryRegion = regionId || "all";
  renderItinerariesSection();
  if (window.AOS) {
    window.AOS.refresh();
  }
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const lightbox = document.getElementById("photo-lightbox");
    if (lightbox && !lightbox.classList.contains("hidden")) {
      closePhotoLightbox();
      return;
    }
    if (modal && !modal.classList.contains("hidden")) {
      closeModal();
    }
    return;
  }

  const key = (e.key || "").toUpperCase();
  const isDevToolsShortcut =
    key === "F12" ||
    (e.ctrlKey && e.shiftKey && ["I", "J", "C", "K"].includes(key)) ||
    (e.metaKey && e.altKey && ["I", "J", "C"].includes(key)) ||
    ((e.ctrlKey || e.metaKey) && ["U", "S"].includes(key));

  if (isDevToolsShortcut) {
    e.preventDefault();
    e.stopPropagation();
  }
});

document.addEventListener("contextmenu", (e) => {
  const target = e.target;
  const isEditable =
    target &&
    (target.tagName === "INPUT" ||
      target.tagName === "TEXTAREA" ||
      target.isContentEditable);
  if (!isEditable) {
    e.preventDefault();
  }
});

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
      btn.className = "lang-btn px-2 sm:px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-bold bg-rose-600 text-white shadow-sm transition-all whitespace-nowrap";
    } else {
      btn.className = "lang-btn px-2 sm:px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-bold text-slate-600 hover:text-rose-600 transition-all whitespace-nowrap";
    }
  });
}

renderPage();
fetchLiveRates();
