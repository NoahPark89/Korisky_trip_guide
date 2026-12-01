const langOrder = ["en", "ko", "ja", "th", "es", "ar", "ru"];
const langLabels = {
  en: "한국어",
  ko: "日本語",
  ja: "ไทย",
  th: "Español",
  es: "العربية",
  ar: "Русский",
  ru: "English"
};

const FALLBACK_UNIT_TO_KRW = {
  USD: 1385.0,
  EUR: 1505.0,
  JPY: 9.15,
  THB: 40.5,
  MXN: 72.0,
  BRL: 240.0,
  SAR: 369.3,
  AED: 377.1,
  RUB: 14.5,
  KZT: 2.82,
  UZS: 0.108,
  MNT: 0.405
};

const FX_CODES = [
  "USD",
  "EUR",
  "JPY",
  "THB",
  "MXN",
  "BRL",
  "SAR",
  "AED",
  "RUB",
  "KZT",
  "UZS",
  "MNT"
];

let unitToKrwRates = { ...FALLBACK_UNIT_TO_KRW };
let fxUpdatedText = "";
let fxIsFallback = true;

let currentView = "tips"; // "tips" | "planner" | "destinations"
let currentLang = "en";
let currentCategory = "all";
let searchQuery = "";

let selectedDays = 4;
let selectedStyle = "standard";
let selectedTransfer = "allstop";
let selectedFxCurrency = "USD";
let converterAmount = 100;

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
  if (lang === "ja") return "詳細を見る";
  if (lang === "th") return "ดูรายละเอียด";
  if (lang === "es") return "Leer guía completa";
  if (lang === "ar") return "اقرأ الدليل الكامل";
  if (lang === "ru") return "Подробнее";
  return "Read Full Guide";
}

function getCloseButtonLabel(lang) {
  if (lang === "ko") return "닫기";
  if (lang === "ja") return "閉じる";
  if (lang === "th") return "ปิด";
  if (lang === "es") return "Cerrar";
  if (lang === "ar") return "إغلاق";
  if (lang === "ru") return "Закрыть";
  return "Close";
}

function syncModalCloseButtonLabel() {
  const closeBtn = document.getElementById("modal-close-btn");
  if (closeBtn) {
    closeBtn.textContent = getCloseButtonLabel(currentLang);
  }
}

function openPhotoLightbox(src, caption = "") {
  const lightbox = document.getElementById("photo-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  if (!lightbox || !lightboxImg || !src) return;

  lightboxImg.src = src;
  lightboxImg.alt = caption || "Expanded itinerary preview";
  if (lightboxCaption) {
    lightboxCaption.textContent = caption;
    lightboxCaption.classList.toggle("hidden", !caption);
  }
  lightbox.classList.remove("hidden");
  lightbox.classList.add("flex");
}

function closePhotoLightbox() {
  const lightbox = document.getElementById("photo-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  if (!lightbox) return;
  lightbox.classList.add("hidden");
  lightbox.classList.remove("flex");
  if (lightboxImg) {
    lightboxImg.src = "";
  }
}

function formatKrw(num) {
  return "₩" + Math.round(num).toLocaleString("en-US");
}

function formatForeignAmount(krwAmount, code) {
  const rate = unitToKrwRates[code] || FALLBACK_UNIT_TO_KRW[code] || 1;
  const val = krwAmount / rate;
  if (code === "JPY" || code === "UZS" || code === "MNT" || code === "KZT") {
    return `${Math.round(val).toLocaleString("en-US")} ${code}`;
  }
  return `${val.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${code}`;
}

function formatUnitRateLabel(code) {
  const rate = unitToKrwRates[code] || FALLBACK_UNIT_TO_KRW[code] || 1;
  if (rate >= 100) {
    return `1 ${code} ≈ ₩${rate.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
  if (rate >= 1) {
    return `1 ${code} ≈ ₩${rate.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 3 })}`;
  }
  return `1 ${code} ≈ ₩${rate.toLocaleString("en-US", { minimumFractionDigits: 4, maximumFractionDigits: 4 })}`;
}

async function fetchLiveRates() {
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/KRW");
    if (!res.ok) throw new Error("FX HTTP error");
    const json = await res.json();
    const krwPerUnitMap = json?.rates;
    if (!krwPerUnitMap) throw new Error("Invalid FX payload");

    const nextRates = { ...FALLBACK_UNIT_TO_KRW };
    FX_CODES.forEach((code) => {
      const perKrw = krwPerUnitMap[code];
      if (typeof perKrw === "number" && perKrw > 0) {
        nextRates[code] = 1 / perKrw;
      }
    });

    unitToKrwRates = nextRates;
    fxIsFallback = false;
    const now = new Date();
    fxUpdatedText = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    renderFxSection();
    renderBudgetCalculator();
  } catch (err) {
    fxIsFallback = true;
    renderFxSection();
    renderBudgetCalculator();
  }
}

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

function computeConvertedKrw() {
  const convRate = unitToKrwRates[selectedFxCurrency] || FALLBACK_UNIT_TO_KRW[selectedFxCurrency] || 1;
  return (Number(converterAmount) || 0) * convRate;
}

function renderFxSection() {
  const fxWrap = document.getElementById("fx-section");
  const data = travelData[currentLang] || travelData.en;
  if (!fxWrap || !data?.fx) return;

  const fx = data.fx;
  const convertedKrw = computeConvertedKrw();

  fxWrap.innerHTML = `
    <div class="bg-white border border-stone-200/90 rounded-3xl p-6 sm:p-7 shadow-sm">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
        <div>
          <h2 class="text-xl sm:text-2xl font-black text-slate-900">${fx.title}</h2>
          <p class="text-xs sm:text-sm text-slate-600 mt-0.5">${fx.subtitle}</p>
        </div>
        <div class="text-xs font-semibold text-slate-500 bg-stone-100 px-3 py-1.5 rounded-full self-start sm:self-auto">
          ${fxIsFallback ? fx.fallbackNote : `${fx.updatedPrefix} ${fxUpdatedText}`}
        </div>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-6">
        ${FX_CODES
          .map((code) => {
            const isSelected = selectedFxCurrency === code;
            return `
              <button
                type="button"
                onclick="selectFxCurrency('${code}')"
                class="text-left p-3.5 rounded-2xl border transition-all ${
                  isSelected
                    ? "bg-rose-50/90 border-rose-400 shadow-sm"
                    : "bg-[#FAF8F5] border-stone-200 hover:border-rose-300"
                }">
                <div class="text-[11px] font-bold text-slate-500 truncate">${fx.currencies?.[code] || code}</div>
                <div class="text-sm sm:text-base font-black text-slate-900 mt-1">${formatUnitRateLabel(code)}</div>
              </button>
            `;
          })
          .join("")}
      </div>

      <div class="bg-[#FAF8F5] border border-stone-200/80 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div class="text-xs sm:text-sm font-bold text-slate-700">${fx.converterLabel}</div>
        <div class="flex flex-wrap items-center gap-2.5">
          <select
            onchange="selectFxCurrency(this.value)"
            class="px-3 py-2 rounded-xl bg-white border border-stone-300 text-xs sm:text-sm font-bold text-slate-800 focus:outline-none focus:border-rose-500">
            ${FX_CODES
              .map(
                (code) =>
                  `<option value="${code}" ${selectedFxCurrency === code ? "selected" : ""}>${code}</option>`
              )
              .join("")}
          </select>
          <input
            id="fx-converter-input"
            type="number"
            min="0"
            step="any"
            value="${converterAmount}"
            placeholder="${fx.amountPlaceholder}"
            oninput="updateConverterAmount(this.value)"
            class="w-32 sm:w-40 px-3.5 py-2 rounded-xl bg-white border border-stone-300 text-sm font-bold text-slate-900 focus:outline-none focus:border-rose-500"
          />
          <span class="text-slate-400 font-bold">→</span>
          <span id="fx-converter-result" class="text-base sm:text-lg font-black text-rose-600">${formatKrw(convertedKrw)}</span>
        </div>
      </div>
    </div>
  `;
}

function selectFxCurrency(code) {
  if (!FALLBACK_UNIT_TO_KRW[code]) return;
  selectedFxCurrency = code;
  renderFxSection();
  renderBudgetCalculator();
}

function updateConverterAmount(val) {
  converterAmount = val === "" ? 0 : Math.max(0, Number(val) || 0);
  const resultEl = document.getElementById("fx-converter-result");
  if (resultEl) {
    resultEl.textContent = formatKrw(computeConvertedKrw());
  }
}

function renderItinerariesSection() {
  const itinWrap = document.getElementById("itinerary-section");
  const data = travelData[currentLang] || travelData.en;
  if (!itinWrap || !data?.itineraries) return;

  const itin = data.itineraries;
  const transitLabel = itin.transitLabel || "Public Transit";
  const fareLabel = itin.fareLabel || "Est. One-Way Fare";

  itinWrap.innerHTML = `
    <div class="bg-white border border-stone-200/90 rounded-3xl p-6 sm:p-8 shadow-sm">
      <div class="mb-6 text-center sm:text-left">
        <h2 class="text-2xl sm:text-3xl font-black text-slate-900">${itin.sectionTitle}</h2>
        <p class="text-sm text-slate-600 mt-1">${itin.sectionSubtitle}</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${itin.plans
          .map(
            (plan) => `
            <div class="bg-[#FAF8F5] border border-stone-200/90 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
              <div>
                <div class="relative h-44 overflow-hidden bg-stone-100">
                  <img
                    src="${plan.image || "./images/city-seoul.png"}"
                    alt="${plan.title}"
                    class="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <span class="absolute top-3 left-3 bg-white/95 text-rose-700 border border-rose-200 text-xs font-extrabold px-3 py-1 rounded-full shadow-sm">
                    ${plan.badge}
                  </span>
                </div>
                <div class="p-5">
                  <h3 class="text-lg font-bold text-slate-900 mb-1.5">${plan.title}</h3>
                  <p class="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">${plan.summary}</p>
                  <div class="space-y-3 border-t border-stone-200/70 pt-3">
                    ${plan.days
                      .slice(0, 2)
                      .map((d) => {
                        const cardMedia = d.image || plan.image || "./images/city-seoul.png";
                        return `
                          <div class="text-xs text-slate-700 bg-white/90 rounded-xl p-2.5 border border-stone-200/70">
                            <div class="flex items-center gap-3">
                              <img
                                src="${cardMedia}"
                                alt="${d.day}"
                                class="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover shrink-0 border border-stone-200 bg-stone-50"
                                loading="lazy"
                              />
                              <div class="min-w-0">
                                <span class="font-extrabold text-rose-600 mr-1">${d.day}</span>
                                <div class="font-bold text-slate-900 leading-snug">${d.title}</div>
                              </div>
                            </div>
                            ${
                              d.transit
                                ? `<div class="mt-2 text-[11px] text-slate-600 leading-snug"><span class="font-bold text-sky-700">${transitLabel}:</span> ${d.transit}</div>`
                                : ""
                            }
                            ${
                              d.oneWayFare
                                ? `<div class="mt-1 text-[11px] font-bold text-rose-700">${fareLabel}: ${d.oneWayFare}</div>`
                                : ""
                            }
                          </div>
                        `;
                      })
                      .join("")}
                  </div>
                  <button
                    type="button"
                    onclick="openItineraryModal('${plan.id}')"
                    class="mt-5 w-full py-2.5 px-4 rounded-xl bg-stone-900 hover:bg-rose-600 text-white text-xs sm:text-sm font-bold transition-colors">
                    ${itin.openBtn} →
                  </button>
                </div>
              </div>
            </div>
          `
          )
          .join("")}
      </div>
    </div>
  `;
}

function openItineraryModal(planId) {
  const data = travelData[currentLang] || travelData.en;
  const plan = data?.itineraries?.plans?.find((p) => p.id === planId);
  if (!plan || !modal) return;

  if (modalImg) {
    modalImg.src = plan.image || "./images/city-seoul.png";
    modalImg.alt = plan.title;
  }
  if (modalBadge) modalBadge.textContent = plan.badge;
  if (modalTitle) modalTitle.textContent = plan.title;
  if (modalDetail) modalDetail.textContent = plan.summary;

  const extraBox = document.getElementById("modal-extra");
  const linksBox = document.getElementById("modal-links");

  const transitLabel = data?.itineraries?.transitLabel || "Public Transit";
  const fareLabel = data?.itineraries?.fareLabel || "Est. One-Way Fare";

  if (extraBox) {
    extraBox.innerHTML = `
      <div class="space-y-3.5">
        ${plan.days
          .map((d) => {
            const mediaSrc = d.image || plan.image || "./images/city-seoul.png";
            const safeCaption = `${plan.badge} · ${d.day} · ${d.title}`.replace(/'/g, "\\'");
            return `
              <div class="bg-stone-50 border border-stone-200 rounded-2xl p-3.5 sm:p-4 flex flex-col sm:flex-row items-start gap-4">
                <img
                  src="${mediaSrc}"
                  alt="${d.day} - ${d.title}"
                  onclick="event.stopPropagation(); openPhotoLightbox('${mediaSrc}', '${safeCaption}')"
                  class="w-full sm:w-28 h-36 sm:h-28 rounded-xl object-cover shrink-0 border border-stone-200 bg-white cursor-zoom-in hover:opacity-90 transition-opacity shadow-sm"
                  loading="lazy"
                />
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-2 mb-1.5 flex-wrap">
                    <span class="px-2.5 py-0.5 rounded-full bg-rose-600 text-white text-[11px] font-extrabold">${d.day}</span>
                    <span class="font-bold text-slate-900 text-sm">${d.title}</span>
                  </div>
                  <p class="text-xs sm:text-[13px] text-slate-600 leading-relaxed mb-2.5">${d.detail}</p>
                  ${
                    d.transit
                      ? `<div class="text-[11px] text-slate-700 bg-white border border-stone-200/80 rounded-xl px-2.5 py-1.5 mb-1.5">
                          <span class="font-extrabold text-sky-700">${transitLabel}:</span> ${d.transit}
                        </div>`
                      : ""
                  }
                  ${
                    d.oneWayFare
                      ? `<div class="text-[11px] text-rose-700 font-bold bg-rose-50 border border-rose-200/80 rounded-xl px-2.5 py-1 inline-block">
                          ${fareLabel}: ${d.oneWayFare}
                        </div>`
                      : ""
                  }
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
    `;
    extraBox.classList.remove("hidden");
  }

  if (linksBox) {
    linksBox.innerHTML = "";
    linksBox.classList.add("hidden");
  }

  syncModalCloseButtonLabel();
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function renderBudgetCalculator() {
  const budgetWrap = document.getElementById("budget-section");
  const data = travelData[currentLang] || travelData.en;
  if (!budgetWrap || !data?.budget) return;

  const b = data.budget;
  const styleObj = b.styles[selectedStyle] || b.styles.standard;
  const transferObj = b.transfers[selectedTransfer] || b.transfers.allstop;

  const dailySubtotal = selectedDays * styleObj.perDayKrw;
  const totalKrw = dailySubtotal + transferObj.krw;
  const foreignEquivalent = formatForeignAmount(totalKrw, selectedFxCurrency);

  budgetWrap.innerHTML = `
    <div class="bg-white border border-stone-200/90 rounded-3xl p-6 sm:p-8 shadow-sm">
      <div class="mb-6">
        <h2 class="text-2xl sm:text-3xl font-black text-slate-900">${b.sectionTitle}</h2>
        <p class="text-sm text-slate-600 mt-1">${b.sectionSubtitle}</p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2 space-y-5">
          <div>
            <div class="flex items-center justify-between text-xs sm:text-sm font-bold text-slate-800 mb-2">
              <span>${b.daysLabel}</span>
              <span class="text-rose-600 font-black">${selectedDays}</span>
            </div>
            <input
              type="range"
              min="1"
              max="14"
              value="${selectedDays}"
              oninput="selectBudgetDays(this.value)"
              class="w-full accent-rose-600 cursor-pointer"
            />
          </div>

          <div>
            <div class="text-xs sm:text-sm font-bold text-slate-800 mb-2">${b.styleLabel}</div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              ${Object.entries(b.styles)
                .map(([key, st]) => {
                  const active = selectedStyle === key;
                  return `
                    <button
                      type="button"
                      onclick="selectBudgetStyle('${key}')"
                      class="text-left p-3 rounded-2xl border transition-all ${
                        active
                          ? "bg-rose-600 text-white border-rose-600 shadow-sm"
                          : "bg-[#FAF8F5] text-slate-800 border-stone-200 hover:border-rose-300"
                      }">
                      <div class="text-xs sm:text-sm font-extrabold">${st.label}</div>
                      <div class="text-xs mt-0.5 ${active ? "text-rose-100" : "text-rose-600 font-bold"}">${formatKrw(st.perDayKrw)}</div>
                      <div class="text-[11px] mt-1 line-clamp-2 ${active ? "text-white/90" : "text-slate-500"}">${st.desc}</div>
                    </button>
                  `;
                })
                .join("")}
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs sm:text-sm font-bold text-slate-800 mb-1.5">${b.transferLabel}</label>
              <select
                onchange="selectBudgetTransfer(this.value)"
                class="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-stone-300 text-xs sm:text-sm font-bold text-slate-800 focus:outline-none focus:border-rose-500">
                ${Object.entries(b.transfers)
                  .map(
                    ([key, tr]) =>
                      `<option value="${key}" ${selectedTransfer === key ? "selected" : ""}>${tr.label} (${formatKrw(tr.krw)})</option>`
                  )
                  .join("")}
              </select>
            </div>

            <div>
              <label class="block text-xs sm:text-sm font-bold text-slate-800 mb-1.5">${b.currencyLabel}</label>
              <select
                onchange="selectFxCurrency(this.value)"
                class="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-stone-300 text-xs sm:text-sm font-bold text-slate-800 focus:outline-none focus:border-rose-500">
                ${FX_CODES
                  .map(
                    (code) =>
                      `<option value="${code}" ${selectedFxCurrency === code ? "selected" : ""}>${data.fx.currencies?.[code] || code}</option>`
                  )
                  .join("")}
              </select>
            </div>
          </div>

          <div class="bg-[#FAF8F5] border border-stone-200/80 rounded-2xl p-4">
            <div class="text-xs sm:text-sm font-extrabold text-slate-900 mb-1">${b.taxiSectionTitle}</div>
            <p class="text-[11px] text-slate-500 mb-3">${b.taxiNote}</p>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
              ${(b.taxiFares || [])
                .map(
                  (tf) => `
                  <div class="bg-white border border-stone-200/90 rounded-xl p-3">
                    <div class="font-bold text-slate-700">${tf.region}</div>
                    <div class="text-sm font-black text-rose-600 mt-1">${tf.fare}</div>
                  </div>
                `
                )
                .join("")}
            </div>
          </div>
        </div>

        <div class="bg-[#FAF8F5] border border-stone-200 rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <div class="text-xs font-bold text-slate-500 uppercase tracking-wider">${b.estimatedTotalKrw}</div>
            <div class="text-3xl font-black text-rose-600 mt-1">${formatKrw(totalKrw)}</div>
            <div class="text-sm font-extrabold text-slate-800 mt-1">≈ ${foreignEquivalent}</div>

            <div class="mt-4 pt-4 border-t border-stone-200/80 space-y-2 text-xs text-slate-700">
              <div class="flex justify-between">
                <span>${b.perDayAvg} (${selectedDays}d)</span>
                <span class="font-bold">${formatKrw(dailySubtotal)}</span>
              </div>
              <div class="flex justify-between">
                <span>${b.transferCostLabel}</span>
                <span class="font-bold">${formatKrw(transferObj.krw)}</span>
              </div>
            </div>
          </div>

          <div class="mt-5 pt-4 border-t border-stone-200/80">
            <div class="text-xs font-extrabold text-slate-800 mb-2">${b.priceBenchmarksTitle}</div>
            <div class="space-y-1.5 text-xs text-slate-600">
              ${b.benchmarks
                .map(
                  (bm) => `
                  <div class="flex justify-between gap-2">
                    <span class="truncate">${bm.item}</span>
                    <span class="font-bold text-slate-800 shrink-0">${bm.price}</span>
                  </div>
                `
                )
                .join("")}
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function selectBudgetDays(val) {
  selectedDays = Math.min(30, Math.max(1, Number(val) || 4));
  renderBudgetCalculator();
}

function selectBudgetStyle(key) {
  selectedStyle = key;
  renderBudgetCalculator();
}

function selectBudgetTransfer(key) {
  selectedTransfer = key;
  renderBudgetCalculator();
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
  if (navTipsLabelEl && data.navTips) navTipsLabelEl.textContent = data.navTips;
  if (navPlannerLabelEl && data.navPlanner) navPlannerLabelEl.textContent = data.navPlanner;
  if (navDestLabelEl && data.navDestinations) navDestLabelEl.textContent = data.navDestinations;

  if (langToggleBtn) {
    langToggleBtn.textContent = langLabels[currentLang] || "한국어";
  }
  updateLangButtons();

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

function openModal(tipId) {
  const data = travelData[currentLang] || travelData.en;
  const tip = data.tips.find((t) => t.id === tipId);
  if (!tip) return;

  modalImg.src = tip.image;
  modalImg.alt = tip.title;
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

  if (tip.phraseSheet) {
    extraHtml += `
      <div class="bg-stone-50 border border-stone-200 rounded-2xl p-4">
        <div class="flex items-center gap-2 text-rose-600 font-bold text-xs uppercase tracking-wider mb-3">
          <span>💬 ${tip.phraseSheet.heading}</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
          ${tip.phraseSheet.items
            .map(
              (p) => `
            <div class="bg-white p-3 rounded-xl border border-stone-200/80 space-y-1">
              <div class="flex items-center justify-between gap-2">
                <span class="px-2 py-0.5 rounded bg-rose-100 text-rose-700 font-bold text-[11px]">${p.scene}</span>
                <span class="text-[11px] font-semibold text-slate-400">${p.pron}</span>
              </div>
              <div class="text-base font-black text-slate-900">${p.kr}</div>
              <div class="text-xs font-bold text-sky-700">${p.meaning}</div>
              <p class="text-[11px] text-slate-600 leading-relaxed pt-0.5">${p.tip}</p>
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

  syncModalCloseButtonLabel();
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeModal() {
  modal.classList.add("hidden");
  modal.classList.remove("flex");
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

if (closeModalBtn) {
  closeModalBtn.addEventListener("click", closeModal);
}
if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
}

renderPage();
fetchLiveRates();
