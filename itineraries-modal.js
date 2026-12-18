const modal = document.getElementById("tip-modal");
const modalImg = document.getElementById("modal-img");
const modalBadge = document.getElementById("modal-badge");
const modalTitle = document.getElementById("modal-title");
const modalDetail = document.getElementById("modal-detail");
const closeModalBtn = document.getElementById("close-modal");

const KO_ITINERARY_BOOKINGS = {
  "seoul-4d": {
    stay: { label: "숙박 예매하기", url: "https://www.trip.com/t/OJmJPf88cX2" },
    show: { label: "투어 · 공연티켓 예매", url: "https://www.trip.com/t/xv1s3xv8cX2" }
  },
  "busan-3d": {
    stay: { label: "숙박 예매하기", url: "https://www.trip.com/t/7KWc9AC8cX2" },
    show: { label: "투어 · 공연티켓 예매", url: "https://www.trip.com/t/Q09TfDv8cX2" }
  },
  "gangwon-3d": {
    stay: { label: "숙박 예매하기", url: "https://www.trip.com/t/EwtBv2o8cX2" }
  },
  "jeju-4d": {
    stay: { label: "숙박 예매하기", url: "https://www.trip.com/t/NeYX8BB8cX2" },
    show: { label: "투어 · 공연티켓 예매", url: "https://www.trip.com/t/6Px1Guz8cX2" }
  },
  "incheon-ganghwa-1n2d": {
    stay: { label: "숙박 예매하기", url: "https://www.trip.com/t/8ED42DD8cX2" }
  },
  "incheon-ganghwa-2n3d": {
    stay: { label: "숙박 예매하기", url: "https://www.trip.com/t/8ED42DD8cX2" }
  },
  "gyeonggi-bukbu-2n3d": {
    dayBookings: {
      0: [{ city: "고양", label: "고양 숙박 예매하기", url: "https://www.trip.com/t/JTiCcZy8cX2" }],
      1: [
        { city: "파주", label: "파주 숙박 예매하기", url: "https://www.trip.com/t/LPcpCwx8cX2" },
        { city: "포천", label: "포천 숙박 예매하기", url: "https://www.trip.com/t/ioFexBs8cX2" }
      ],
      2: [{ city: "포천", label: "포천 숙박 예매하기", url: "https://www.trip.com/t/ioFexBs8cX2" }]
    }
  },
  "gapyeong-1n2d": {
    stay: { label: "숙박 예매하기", url: "https://www.trip.com/t/IyqHAvq8cX2" }
  },
  "gapyeong-2n3d": {
    stay: { label: "숙박 예매하기", url: "https://www.trip.com/t/IyqHAvq8cX2" }
  },
  "yangpyeong-1n2d": {
    stay: { label: "숙박 예매하기", url: "https://www.trip.com/t/A0ZC7ZWAcX2" }
  },
  "yongin-1n2d": {
    stay: { label: "숙박 예매하기", url: "https://www.trip.com/t/mCvsJo98cX2" },
    show: { label: "투어 · 공연티켓 예매", url: "https://www.trip.com/t/mCvsJo98cX2" }
  },
  "jeolla-3d": {
    stay: { label: "숙박 예매하기", url: "https://www.trip.com/t/2za2yho8cX2" }
  },
  "daejeon-2d": {
    stay: { label: "숙박 예매하기", url: "https://www.trip.com/t/lSGmukp8cX2" }
  }
};

const MULTI_LANG_BOOKING_LABELS = {
  ko: { stay: "숙박 예매하기", show: "투어 · 공연티켓 예매" },
  en: { stay: "Book Stay", show: "Tours & Show Tickets" },
  ja: { stay: "宿泊を予約", show: "ツアー・公演チケット予約" },
  th: { stay: "จองที่พัก", show: "จองทัวร์และตั๋วการแสดง" },
  es: { stay: "Reservar alojamiento", show: "Tours y entradas" },
  ar: { stay: "حجز الإقامة", show: "الجولات وتذاكر العروض" },
  ru: { stay: "Бронировать отель", show: "Туры и билеты на шоу" },
  zh: { stay: "预订住宿", show: "景点门票与演出预订" },
  fr: { stay: "Réserver un hébergement", show: "Excursions et billets" },
  de: { stay: "Unterkunft buchen", show: "Touren & Show-Tickets" }
};

function getItineraryBookingConfig(plan, lang) {
  const base = KO_ITINERARY_BOOKINGS[plan.id];
  if (!base) return null;
  if (lang === "ko") return base;

  const labels = MULTI_LANG_BOOKING_LABELS[lang] || MULTI_LANG_BOOKING_LABELS.en;
  const localized = {};

  if (base.stay) {
    localized.stay = { label: labels.stay, url: base.stay.url };
  }
  if (base.show) {
    localized.show = { label: labels.show, url: base.show.url };
  }
  if (base.dayBookings) {
    localized.dayBookings = Object.fromEntries(
      Object.entries(base.dayBookings).map(([dayIdx, list]) => [
        dayIdx,
        list.map((item) => ({
          ...item,
          label: `${item.city} · ${labels.stay}`
        }))
      ])
    );
  }
  return localized;
}

function escapeSingleQuote(str) {
  return String(str || "").replace(/'/g, "\\'");
}

function renderStayBookingButton(item, placement, extraKey = "") {
  const safeLabel = escapeSingleQuote(item.label);
  return `
    <a
      href="${item.url}"
      target="_blank"
      rel="noopener noreferrer sponsored"
      onclick="if (typeof gtag === 'function') gtag('event', 'affiliate_click', { provider: 'tripcom', placement: '${placement}', plan_id: '${extraKey}', label: '${safeLabel}' });"
      class="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold bg-[#2577E3] hover:bg-[#1B5FC0] text-white border border-[#1B5FC0] shadow-sm transition-colors">
      <span>${item.label}</span>
      <span>↗</span>
    </a>
  `;
}

function renderShowTicketButton(item, placement, planId = "") {
  const safeLabel = escapeSingleQuote(item.label);
  return `
    <a
      href="${item.url}"
      target="_blank"
      rel="noopener noreferrer sponsored"
      onclick="if (typeof gtag === 'function') gtag('event', 'affiliate_click', { provider: 'tripcom', placement: '${placement}', plan_id: '${planId}', label: '${safeLabel}' });"
      class="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white border border-rose-300 hover:border-rose-600 transition-colors">
      <span>${item.label}</span>
      <span>↗</span>
    </a>
  `;
}

const REGION_FILTERS = [
  {
    id: "all",
    labels: {
      ko: "전체",
      en: "All",
      ja: "すべて",
      th: "ทั้งหมด",
      es: "Todos",
      ar: "الكل",
      ru: "Все",
      zh: "全部",
      fr: "Tout",
      de: "Alle"
    },
    planIds: null
  },
  {
    id: "seoul",
    labels: {
      ko: "서울",
      en: "Seoul",
      ja: "ソウル",
      th: "โซล",
      es: "Seúl",
      ar: "سيول",
      ru: "Сеул",
      zh: "首尔",
      fr: "Séoul",
      de: "Seoul"
    },
    planIds: ["seoul-4d"]
  },
  {
    id: "incheon",
    labels: {
      ko: "인천",
      en: "Incheon",
      ja: "仁川",
      th: "อินชอน",
      es: "Incheon",
      ar: "إنتشون",
      ru: "Инчхон",
      zh: "仁川",
      fr: "Incheon",
      de: "Incheon"
    },
    planIds: ["incheon-ganghwa-1n2d", "incheon-ganghwa-2n3d"]
  },
  {
    id: "gyeonggi",
    labels: {
      ko: "경기도",
      en: "Gyeonggi",
      ja: "京畿道",
      th: "คยองกี",
      es: "Gyeonggi",
      ar: "غيونغي",
      ru: "Кёнгидо",
      zh: "京畿道",
      fr: "Gyeonggi",
      de: "Gyeonggi"
    },
    planIds: [
      "gyeonggi-bukbu-2n3d",
      "gapyeong-1n2d",
      "gapyeong-2n3d",
      "yangpyeong-1n2d",
      "yongin-1n2d"
    ]
  },
  {
    id: "gangwon",
    labels: {
      ko: "강원도",
      en: "Gangwon",
      ja: "江原道",
      th: "คังวอน",
      es: "Gangwon",
      ar: "غانغوون",
      ru: "Канвондо",
      zh: "江原道",
      fr: "Gangwon",
      de: "Gangwon"
    },
    planIds: ["gangwon-3d"]
  },
  {
    id: "chungcheong",
    labels: {
      ko: "충청·대전",
      en: "Chungcheong · Daejeon",
      ja: "忠清・大田",
      th: "ชุงชอง · แทจอน",
      es: "Chungcheong · Daejeon",
      ar: "تشيونغتشونغ · دايجون",
      ru: "Чхунчхон · Тэджон",
      zh: "忠清·大田",
      fr: "Chungcheong · Daejeon",
      de: "Chungcheong · Daejeon"
    },
    planIds: ["daejeon-2d"]
  },
  {
    id: "jeolla",
    labels: {
      ko: "전라도",
      en: "Jeolla",
      ja: "全羅道",
      th: "ชอลลา",
      es: "Jeolla",
      ar: "جولا",
      ru: "Чолладо",
      zh: "全罗道",
      fr: "Jeolla",
      de: "Jeolla"
    },
    planIds: ["jeolla-3d"]
  },
  {
    id: "gyeongsang",
    labels: {
      ko: "경상도·부산",
      en: "Gyeongsang · Busan",
      ja: "慶尚道・釜山",
      th: "คยองซัง · ปูซาน",
      es: "Gyeongsang · Busán",
      ar: "غيونغسانغ · بوسان",
      ru: "Кёнсандо · Пусан",
      zh: "庆尚道·釜山",
      fr: "Gyeongsang · Pusan",
      de: "Gyeongsang · Busan"
    },
    planIds: ["busan-3d"]
  },
  {
    id: "jeju",
    labels: {
      ko: "제주도",
      en: "Jeju",
      ja: "済州島",
      th: "เชจู",
      es: "Jeju",
      ar: "جيجو",
      ru: "Чеджу",
      zh: "济州岛",
      fr: "Jeju",
      de: "Jeju"
    },
    planIds: ["jeju-4d"]
  }
];

function getRegionLabel(regionId, lang) {
  const item = REGION_FILTERS.find((r) => r.id === regionId) || REGION_FILTERS[0];
  return item.labels[lang] || item.labels.en;
}

function getDefaultReadMoreLabel(lang) {
  if (travelData?.[lang]?.readMore) return travelData[lang].readMore;
  if (lang === "ko") return "자세히 보기";
  if (lang === "ja") return "詳細を見る";
  if (lang === "th") return "ดูรายละเอียด";
  if (lang === "es") return "Leer guía completa";
  if (lang === "ar") return "اقرأ الدليل الكامل";
  if (lang === "ru") return "Подробнее";
  if (lang === "zh") return "查看详情";
  if (lang === "fr") return "Lire le guide complet";
  if (lang === "de") return "Vollständigen Guide lesen";
  return "Read Full Guide";
}

function getCloseButtonLabel(lang) {
  if (lang === "ko") return "닫기";
  if (lang === "ja") return "閉じる";
  if (lang === "th") return "ปิด";
  if (lang === "es") return "Cerrar";
  if (lang === "ar") return "إغلاق";
  if (lang === "ru") return "Закрыть";
  if (lang === "zh") return "关闭";
  if (lang === "fr") return "Fermer";
  if (lang === "de") return "Schließen";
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

function renderSouthKoreaMapSvg(lang) {
  const isSelected = (id) => currentItineraryRegion === id;
  const shapeClass = (id) =>
    isSelected(id)
      ? "cursor-pointer transition-all duration-200 fill-rose-500 stroke-rose-900 stroke-[2.5]"
      : "cursor-pointer transition-all duration-200 fill-amber-100/90 hover:fill-rose-200 stroke-slate-600 stroke-[1.6]";
  const badgeBg = (id) => (isSelected(id) ? "#e11d48" : "#1e293b");

  const labelSeoul = getRegionLabel("seoul", lang);
  const labelIncheon = getRegionLabel("incheon", lang);
  const labelGyeonggi = getRegionLabel("gyeonggi", lang);
  const labelGangwon = getRegionLabel("gangwon", lang);
  const labelChungcheong = getRegionLabel("chungcheong", lang);
  const labelJeolla = getRegionLabel("jeolla", lang);
  const labelGyeongsang = getRegionLabel("gyeongsang", lang);
  const labelJeju = getRegionLabel("jeju", lang);

  return `
    <svg viewBox="0 0 360 440" class="w-full max-w-[330px] h-auto mx-auto select-none" role="img" aria-label="South Korea Region Map">
      <rect x="6" y="6" width="348" height="428" rx="24" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1.5" />

      <path d="M112 58 L162 52 L176 88 L172 136 L142 154 L106 144 L92 104 Z" onclick="selectItineraryRegion('gyeonggi')" class="${shapeClass("gyeonggi")}" />
      <path d="M72 96 L96 92 L106 122 L84 134 L66 118 Z" onclick="selectItineraryRegion('incheon')" class="${shapeClass("incheon")}" />
      <circle cx="126" cy="104" r="16" onclick="selectItineraryRegion('seoul')" class="${shapeClass("seoul")}" />
      <path d="M162 52 L238 42 L266 78 L254 142 L198 156 L172 136 L176 88 Z" onclick="selectItineraryRegion('gangwon')" class="${shapeClass("gangwon")}" />
      <path d="M92 152 L142 154 L178 164 L184 218 L142 232 L94 216 L84 182 Z" onclick="selectItineraryRegion('chungcheong')" class="${shapeClass("chungcheong")}" />
      <path d="M184 164 L254 152 L286 196 L272 276 L224 304 L184 274 L184 218 Z" onclick="selectItineraryRegion('gyeongsang')" class="${shapeClass("gyeongsang")}" />
      <path d="M84 226 L142 232 L180 248 L178 326 L124 344 L78 312 L72 264 Z" onclick="selectItineraryRegion('jeolla')" class="${shapeClass("jeolla")}" />
      <ellipse cx="118" cy="394" rx="34" ry="15" onclick="selectItineraryRegion('jeju')" class="${shapeClass("jeju")}" />

      <g onclick="selectItineraryRegion('gangwon')" class="cursor-pointer">
        <rect x="186" y="84" width="68" height="22" rx="11" fill="${badgeBg("gangwon")}" />
        <text x="220" y="99" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">${labelGangwon}</text>
      </g>
      <g onclick="selectItineraryRegion('gyeonggi')" class="cursor-pointer">
        <rect x="114" y="62" width="58" height="20" rx="10" fill="${badgeBg("gyeonggi")}" />
        <text x="143" y="76" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700">${labelGyeonggi}</text>
      </g>
      <g onclick="selectItineraryRegion('incheon')" class="cursor-pointer">
        <rect x="42" y="102" width="54" height="20" rx="10" fill="${badgeBg("incheon")}" />
        <text x="69" y="116" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700">${labelIncheon}</text>
      </g>
      <g onclick="selectItineraryRegion('seoul')" class="cursor-pointer">
        <rect x="102" y="122" width="48" height="20" rx="10" fill="${badgeBg("seoul")}" />
        <text x="126" y="136" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700">${labelSeoul}</text>
      </g>
      <g onclick="selectItineraryRegion('chungcheong')" class="cursor-pointer">
        <rect x="92" y="182" width="84" height="22" rx="11" fill="${badgeBg("chungcheong")}" />
        <text x="134" y="197" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700">${labelChungcheong}</text>
      </g>
      <g onclick="selectItineraryRegion('gyeongsang')" class="cursor-pointer">
        <rect x="190" y="216" width="88" height="22" rx="11" fill="${badgeBg("gyeongsang")}" />
        <text x="234" y="231" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700">${labelGyeongsang}</text>
      </g>
      <g onclick="selectItineraryRegion('jeolla')" class="cursor-pointer">
        <rect x="86" y="274" width="76" height="22" rx="11" fill="${badgeBg("jeolla")}" />
        <text x="124" y="289" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700">${labelJeolla}</text>
      </g>
      <g onclick="selectItineraryRegion('jeju')" class="cursor-pointer">
        <rect x="86" y="383" width="64" height="22" rx="11" fill="${badgeBg("jeju")}" />
        <text x="118" y="398" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700">${labelJeju}</text>
      </g>
    </svg>
  `;
}

function renderPlanBookingBlock(plan, bookingCfg) {
  if (!bookingCfg) return "";

  const stayRow = bookingCfg.stay
    ? `<div class="flex flex-wrap gap-2">${renderStayBookingButton(bookingCfg.stay, "itinerary_card_stay", plan.id)}</div>`
    : "";

  const showRow = bookingCfg.show
    ? `<div class="flex flex-wrap gap-2 pt-1.5 border-t border-rose-200/70">${renderShowTicketButton(bookingCfg.show, "itinerary_card_show", plan.id)}</div>`
    : "";

  if (!stayRow && !showRow) return "";

  return `
    <div class="mt-3 pt-3 border-t border-stone-200/80 space-y-2">
      ${stayRow}
      ${showRow}
    </div>
  `;
}

function renderItinerariesSection() {
  const itinWrap = document.getElementById("itinerary-section");
  const data = travelData[currentLang] || travelData.en;
  if (!itinWrap || !data?.itineraries) return;

  const itin = data.itineraries;
  const transitLabel = itin.transitLabel || "Public Transit";
  const fareLabel = itin.fareLabel || "Est. One-Way Fare";

  const activeFilterObj =
    REGION_FILTERS.find((r) => r.id === currentItineraryRegion) || REGION_FILTERS[0];
  const filteredPlans = activeFilterObj.planIds
    ? itin.plans.filter((plan) => activeFilterObj.planIds.includes(plan.id))
    : itin.plans;

  const filterButtonsHtml = REGION_FILTERS.map((region) => {
    const isActive = region.id === currentItineraryRegion;
    const label = getRegionLabel(region.id, currentLang);
    return `
      <button
        type="button"
        onclick="selectItineraryRegion('${region.id}')"
        class="px-3.5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
          isActive
            ? "bg-rose-600 text-white shadow-sm"
            : "bg-white text-slate-700 hover:bg-rose-50 hover:text-rose-600 border border-stone-200"
        }">
        ${label}
      </button>
    `;
  }).join("");

  itinWrap.innerHTML = `
    <div class="bg-white border border-stone-200/90 rounded-3xl p-6 sm:p-8 shadow-sm">
      <div class="mb-6 text-center sm:text-left">
        <h2 class="text-2xl sm:text-3xl font-black text-slate-900">${itin.sectionTitle}</h2>
        <p class="text-sm text-slate-600 mt-1">${itin.sectionSubtitle}</p>
      </div>

      <div class="mb-8 bg-[#FAF8F5] border border-stone-200/80 rounded-2xl p-4 sm:p-6">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div class="lg:col-span-5">
            ${renderSouthKoreaMapSvg(currentLang)}
          </div>
          <div class="lg:col-span-7 space-y-4">
            <div class="flex flex-wrap gap-2">
              ${filterButtonsHtml}
            </div>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${filteredPlans
          .map((plan) => {
            const bookingCfg = getItineraryBookingConfig(plan, currentLang);
            const planBookingHtml = renderPlanBookingBlock(plan, bookingCfg);

            return `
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
                      .map((d, idx) => {
                        const cardMedia = d.image || plan.image || "./images/city-seoul.png";
                        const dayLinks = bookingCfg?.dayBookings?.[idx] || [];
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
                            ${
                              dayLinks.length > 0
                                ? `<div class="mt-2 pt-2 border-t border-stone-200/70 flex flex-wrap gap-1.5">
                                    ${dayLinks
                                      .map((item) =>
                                        renderStayBookingButton(item, "itinerary_card_day_stay", plan.id)
                                      )
                                      .join("")}
                                  </div>`
                                : ""
                            }
                          </div>
                        `;
                      })
                      .join("")}
                  </div>
                  ${planBookingHtml}
                  <button
                    type="button"
                    onclick="openItineraryModal('${plan.id}')"
                    class="mt-4 w-full py-2.5 px-4 rounded-xl bg-stone-900 hover:bg-rose-600 text-white text-xs sm:text-sm font-bold transition-colors">
                    ${itin.openBtn} →
                  </button>
                </div>
              </div>
            </div>
          `;
          })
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
  const bookingCfg = getItineraryBookingConfig(plan, currentLang);

  if (extraBox) {
    extraBox.innerHTML = `
      <div class="space-y-3.5">
        ${plan.days
          .map((d, idx) => {
            const mediaSrc = d.image || plan.image || "./images/city-seoul.png";
            const safeCaption = escapeSingleQuote(`${plan.badge} · ${d.day} · ${d.title}`);
            const dayLinks = bookingCfg?.dayBookings?.[idx] || [];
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
                  ${
                    dayLinks.length > 0
                      ? `<div class="mt-2.5 pt-2 border-t border-stone-200/80 flex flex-wrap gap-2">
                          ${dayLinks
                            .map((item) =>
                              renderStayBookingButton(item, "itinerary_modal_day_stay", plan.id)
                            )
                            .join("")}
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
    const stayHtml = bookingCfg?.stay
      ? `<div class="w-full flex flex-wrap gap-2">${renderStayBookingButton(bookingCfg.stay, "itinerary_modal_stay", plan.id)}</div>`
      : "";
    const showHtml = bookingCfg?.show
      ? `<div class="w-full pt-3 mt-1 border-t border-rose-200/80 flex flex-wrap gap-2">${renderShowTicketButton(bookingCfg.show, "itinerary_modal_show", plan.id)}</div>`
      : "";

    if (stayHtml || showHtml) {
      linksBox.innerHTML = stayHtml + showHtml;
      linksBox.classList.remove("hidden");
    } else {
      linksBox.innerHTML = "";
      linksBox.classList.add("hidden");
    }
  }

  syncModalCloseButtonLabel();
  modal.classList.remove("hidden");
  modal.classList.add("flex");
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
    const affiliateLinks = tip.links.filter((link) => /trip\.com/i.test(link.url));
    const officialLinks = tip.links.filter((link) => !/trip\.com/i.test(link.url));

    const officialHtml = officialLinks
      .map(
        (link) => `
        <a href="${link.url}" target="_blank" rel="noopener noreferrer"
           class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-stone-100 hover:bg-slate-800 text-slate-800 hover:text-white border border-stone-300 hover:border-slate-800 transition-colors">
          <span>${link.label}</span>
          <span>↗</span>
        </a>
      `
      )
      .join("");

    const affiliateHtml =
      affiliateLinks.length > 0
        ? `
        <div class="w-full pt-3 mt-1 border-t border-sky-200/80">
          <div class="flex flex-wrap gap-2">
            ${affiliateLinks
              .map(
                (link) => `
              <a href="${link.url}" target="_blank" rel="noopener noreferrer sponsored"
                 onclick="if (typeof gtag === 'function') gtag('event', 'affiliate_click', { provider: 'tripcom', tip_id: ${tip.id}, label: '${escapeSingleQuote(link.label)}' });"
                 class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-extrabold bg-[#2577E3] hover:bg-[#1B5FC0] text-white border border-[#1B5FC0] shadow-sm transition-colors">
                <span>${link.label}</span>
                <span>↗</span>
              </a>
            `
              )
              .join("")}
          </div>
        </div>
      `
        : "";

    linksBox.innerHTML = officialHtml + affiliateHtml;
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

if (closeModalBtn) {
  closeModalBtn.addEventListener("click", closeModal);
}
if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
}
