const FALLBACK_UNIT_TO_KRW = {
  USD: 1385.0,
  EUR: 1505.0,
  JPY: 9.15,
  CNY: 192.0,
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
  "CNY",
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

let selectedDays = 4;
let selectedStyle = "standard";
let selectedTransfer = "allstop";
let selectedFxCurrency = "USD";
let converterAmount = 100;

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
