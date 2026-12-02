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
            const safeCaption = `${plan.badge} · ${d.day} · ${d.title}`.replace(/'/g, "\'");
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

if (closeModalBtn) {
  closeModalBtn.addEventListener("click", closeModal);
}
if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
}
