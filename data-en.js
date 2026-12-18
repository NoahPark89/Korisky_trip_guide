window.travelData = window.travelData || {};
var travelData = window.travelData;
travelData["en"] = {
  "badge": "South Korea First-Timer's Handbook",
  "heroTitle": "Experience the Pulse of Korea",
  "heroSubtitle": "Essential survival tips, local apps, and smart hacks for your first trip to South Korea.",
  "searchPlaceholder": "Search tips (e.g., subway, convenience store, survival Korean, restroom, customs)...",
  "readMore": "Read Full Guide",
  "footer": "© 2026 Korisky Trip Guide. Personal travel guide for South Korea.",
  "footerCopyright": "All rights reserved. Personal project content and guides are protected by copyright.",
  "footerInquiryLabel": "Sponsorship & Partnership Inquiries:",
  "navTips": "Travel Tips",
  "navPlanner": "FX · Itinerary · Budget",
  "navDestinations": "Regional Destinations",
  "categories": [
    { "id": "all", "name": "All Tips" },
    { "id": "apps", "name": "Essential Apps" },
    { "id": "transport", "name": "Transport & Payment" },
    { "id": "convenience", "name": "Convenience" },
    { "id": "korean", "name": "Survival Korean" },
    { "id": "food", "name": "Food & Culture" },
    { "id": "entry", "name": "Entry / Visa / Customs" },
    { "id": "emergency", "name": "Emergency & SIM" }
  ],
  "tips": [
    {
      "id": 1,
      "category": "apps",
      "badge": "Essential",
      "title": "Use Naver Map or KakaoMap Instead of Google Maps",
      "summary": "Walking and driving turn-by-turn navigation in Google Maps are restricted in South Korea due to security regulations.",
      "detail": "Install Naver Map or KakaoMap before arriving. They offer English interface options, real-time subway arrival times, and helpful transfer exit numbers.",
      "ctaLabel": "View Map Links",
      "image": "./images/tip-map.png",
      "links": [
        { "label": "Open Naver Map", "url": "https://map.naver.com/" },
        { "label": "Open KakaoMap", "url": "https://map.kakao.com/" }
      ]
    },
    {
      "id": 2,
      "category": "transport",
      "badge": "Transit Card",
      "title": "Where to Buy & Get T-money and WOWPASS at the Airport",
      "summary": "Pay for subways, buses, and convenience stores with one card! Check exact locations inside the airport.",
      "detail": "You can buy a T-money card and top it up with cash in the 1st-floor arrivals area or B1 convenience stores (CU, GS25, 7-Eleven), or use WOWPASS kiosks to combine currency exchange and transit card features.",
      "ctaLabel": "View Map & Locations",
      "image": "./images/tip-tmoney.png",
      "locationGuide": {
        "heading": "Incheon Airport Purchase & Issuance Locations by Floor",
        "items": [
          { "tag": "WOWPASS T1", "place": "Terminal 1 · B1 in front of AREX gates & 1F Arrivals", "desc": "Orange kiosks near All-Stop train gates and around Gates 7–8 on the 1st floor" },
          { "tag": "WOWPASS T2", "place": "Terminal 2 · B1 Transportation Center", "desc": "Located inside the transportation center across from Airport Railroad gates" },
          { "tag": "T-money", "place": "1F Arrivals and B1 Convenience Stores (CU · GS25 · 7-Eleven)", "desc": "Available 24/7 at counters, with cash top-ups at transit card vending machines in subway stations" }
        ]
      },
      "links": [
        { "label": "WOWPASS Official Locations", "url": "https://www.wowpass.io/locations" },
        { "label": "T-money Official Guide", "url": "https://pay.tmoney.co.kr/" },
        { "label": "Incheon Airport Floor Guide", "url": "https://www.airport.kr/ap_ko/1461/subview.do" }
      ]
    },
    {
      "id": 11,
      "category": "convenience",
      "badge": "Convenience · Cash",
      "title": "Self-Checkout Kiosks, Cash Tips & Trash Rules",
      "summary": "How to use convenience store self-checkout kiosks, when cash helps, and street trash tips.",
      "detail": "Self-checkout kiosks are common at CU, GS25, and 7-Eleven: scan items and pay by card or cash. Having some KRW cash is useful for topping up transit cards, traditional markets, and small shops. Since street trash bins are scarce in busy areas, carry cups or wrappers until you reach your accommodation or a station.",
      "ctaLabel": "View Convenience Tips",
      "image": "./images/tip-convenience-cash.png",
      "locationGuide": {
        "heading": "Convenience Store, Cash & Trash Checkpoints",
        "items": [
          { "tag": "Self-Checkout", "place": "Scan barcode → Choose payment method → Pay by card or cash", "desc": "Ask staff for help whenever a barcode fails to scan or you need assistance." },
          { "tag": "Cash (KRW)", "place": "Transit card top-ups · Traditional markets · Small eateries", "desc": "Check ATM fees and currency selection prompts when withdrawing cash." },
          { "tag": "Trash Rules", "place": "Few public bins along busy city streets", "desc": "Hold onto cups and packaging and dispose of them at your lodging or station bins." }
        ]
      }
    },
    {
      "id": 12,
      "category": "convenience",
      "badge": "Luggage · Check-In",
      "title": "Luggage Storage Flow, Check-In & Recycling Tips",
      "summary": "Storing bags on transfer days (station lockers, front desk) and lodging check-in/recycling rules.",
      "detail": "Before check-in or after check-out, lockers at major subway/train stations or front-desk luggage storage make moving around much easier. Always keep passports, cash, and electronics with you, and follow check-in/check-out times and waste sorting rules.",
      "ctaLabel": "View Luggage & Check-In",
      "image": "./images/tip-convenience.png",
      "locationGuide": {
        "heading": "Luggage & Accommodation Checkpoints",
        "items": [
          { "tag": "Luggage", "place": "Major subway/KTX station lockers · Lodging front desk", "desc": "Never leave valuables inside a storage locker; carry them with you." },
          { "tag": "Check-In/Out", "place": "Often check-in around 15:00 · check-out around 11:00", "desc": "Notify your hotel or host in advance if arriving late at night." },
          { "tag": "Recycling", "place": "Separate general waste · recyclables · food waste", "desc": "Follow posted sorting instructions in hanoks or rental stays." }
        ]
      }
    },
    {
      "id": 13,
      "category": "korean",
      "badge": "Survival Korean",
      "title": "Everyday Survival Korean Phrases for Travelers",
      "summary": "Practical phrases for greetings, apologies, ordering, paying, spice level, takeout, restrooms, and photos.",
      "detail": "Short, polite Korean phrases make dining, shopping, and asking for help much smoother.",
      "ctaLabel": "View Phrase Sheet",
      "image": "./images/tip-korean.png",
      "phraseSheet": {
        "heading": "Situation-Based Survival Korean Cards",
        "items": [
          { "scene": "Greeting", "kr": "안녕하세요", "pron": "Annyeonghaseyo", "meaning": "Hello (안녕하세요)", "tip": "The standard polite greeting when walking into a shop or greeting staff." },
          { "scene": "Apologizing", "kr": "죄송합니다", "pron": "Joesonghamnida", "meaning": "I'm sorry / Excuse me (죄송합니다)", "tip": "Use when bumping into someone, blocking a path, or asking for understanding." },
          { "scene": "Ordering", "kr": "주문할게요", "pron": "Jumunhalgeyo", "meaning": "I'd like to order (주문할게요)", "tip": "Helpful when calling staff over or starting your order at a restaurant or cafe." },
          { "scene": "Bill / Check", "kr": "계산해 주세요", "pron": "Gyesanhae juseyo", "meaning": "Bill / Check, please (계산해 주세요)", "tip": "Use at the counter or when asking to pay." },
          { "scene": "Less Spicy", "kr": "맵지 않게 해 주세요", "pron": "Maepji anhge hae juseyo", "meaning": "Not spicy, please (맵지 않게 해 주세요)", "tip": "Useful when ordering soups, noodles, tteokbokki, or sauced dishes." },
          { "scene": "Takeout", "kr": "포장해 주세요", "pron": "Pojanghae juseyo", "meaning": "For takeout / Pack this (포장해 주세요)", "tip": "Use for takeaway drinks/desserts or packing up leftover food." },
          { "scene": "Restroom", "kr": "화장실 어디예요?", "pron": "Hwajangsil eodiyeyo?", "meaning": "Where is the restroom? (화장실 어디예요?)", "tip": "Ready to use at stations, shopping malls, or restaurants." },
          { "scene": "Asking for Photo", "kr": "사진 찍어 주실 수 있나요?", "pron": "Sajin jjigeo jusil su innayo?", "meaning": "Could you take a photo? (사진 찍어 주실 수 있나요?)", "tip": "Polite phrase when handing over your phone or camera at a sight." }
        ]
      }
    },
    {
      "id": 3,
      "category": "food",
      "badge": "Dining · Culture · Restroom",
      "title": "Restaurant, Cafe, Lodging Etiquette & Restroom Tips",
      "summary": "No tipping, 2-serving minimums on some dishes, taking off shoes, and restroom keypads.",
      "detail": "Tipping is not customary in Korea, and side dishes are often requested via a call bell or self-service bar. Barbecue and hot pots sometimes require a 2-serving minimum, so solo diners often prefer kimbap/snacks, gukbap (soup with rice), rice bowls, or food courts.",
      "ctaLabel": "View Etiquette & Restrooms",
      "image": "./images/tip-food.png",
      "locationGuide": {
        "heading": "Dining, Lodging & Restroom Checkpoints",
        "items": [
          { "tag": "Dining/Solo", "place": "No tipping · Call bell · Watch for 2-serving minimums", "desc": "For solo meals, kimbap/snacks, gukbap/kal-guksu, rice bowls, or food courts work easily." },
          { "tag": "Cafe/Lodging", "place": "Order kiosks · Stay limits · Shoes off", "desc": "Check if shoes come off at the entrance of a hanok, seating room, or lodging." },
          { "tag": "Restrooms", "place": "Men/Women signs · Door passcodes · Amenities", "desc": "Passcodes for building restrooms are occasionally printed on your receipt." }
        ]
      }
    },
    {
      "id": 14,
      "category": "entry",
      "badge": "Entry · Visa · Customs",
      "title": "Entry Checkpoints, Visa Check & Customs / Tax-Free Guide",
      "summary": "Arrival steps, carrying your passport, visa verification, and customs/tax-free essentials.",
      "detail": "Check visa and entry requirements for your nationality before flying, and keep your passport safe after arrival for Tax-Free shopping and hotel check-ins.",
      "ctaLabel": "View Entry & Customs",
      "image": "./images/tip-entry.png",
      "locationGuide": {
        "heading": "Entry, Visa & Customs Basics",
        "items": [
          { "tag": "Arrival", "place": "Immigration & identity/passport verification", "desc": "Keep your passport safe for tax refunds and accommodation check-ins." },
          { "tag": "Visa Check", "place": "Confirm visa-free, entry authorization, or visa rules early", "desc": "Verify permitted stay eligibility and duration before booking flights." },
          { "tag": "Customs & Tax-Free", "place": "Declare restricted goods & observe exemption limits", "desc": "Check rules on plant/animal/meat products and customs declaration items." }
        ]
      },
      "links": [
        { "label": "Korea Customs Service", "url": "https://www.customs.go.kr/english/main.do" },
        { "label": "HiKorea", "url": "https://www.hikorea.go.kr/" }
      ]
    },
    {
      "id": 4,
      "category": "transport",
      "badge": "Airport Railroad",
      "title": "Incheon Airport → Seoul: AREX Express vs. All-Stop Train",
      "summary": "Compare express and all-stop train routes from the B1 Transportation Center.",
      "detail": "Follow the B1 Transportation Center (Airport Railroad) signs. The Express Train runs non-stop to Seoul Station in 43 minutes, while the All-Stop Train stops at Gimpo Airport, Hongdae, DMC, and more.",
      "ctaLabel": "Compare Train Stops",
      "image": "./images/tip-arex.png",
      "comparison": {
        "heading": "Express Train vs. All-Stop Train Comparison",
        "express": { "title": "Express Train", "tag": "43 min · Non-stop", "meta": "Reserved seating · Orange", "stops": "Stops: Incheon Terminals 1/2 ↔ Seoul Station direct." },
        "allStop": { "title": "All-Stop Train", "tag": "~66 min · 14 stations", "meta": "T-money tap-in · Blue", "stops": "Stops: Incheon Terminals 1/2, Gimpo Airport, DMC, Hongdae, Seoul Station, etc." }
      },
      "links": [{ "label": "AREX Official Website", "url": "https://www.arex.or.kr/" }]
    },
    {
      "id": 5,
      "category": "apps",
      "badge": "Translation & Taxi",
      "title": "Using Papago, Kakao T & Uber in Korea",
      "summary": "Translate menus with Papago and call taxis via Kakao T or Uber.",
      "detail": "Use Papago's image translation to read Korean menus quickly. In Korea, Uber connects with local taxis and often works with overseas accounts and cards.",
      "ctaLabel": "Papago, Kakao T & Uber Links",
      "image": "./images/tip-taxi.png",
      "links": [
        { "label": "Naver Papago", "url": "https://papago.naver.com/" },
        { "label": "Kakao T (Google Play)", "url": "https://play.google.com/store/apps/details?id=com.kakao.taxi" },
        { "label": "Uber Korea", "url": "https://www.uber.com/kr/ko/" }
      ]
    },
    {
      "id": 6,
      "category": "emergency",
      "badge": "24/7 Support",
      "title": "Use the 1330 Travel & Interpretation Hotline",
      "summary": "24-hour free multilingual interpretation, travel guidance, and complaint assistance.",
      "detail": "Dial 1330 in Korea if you face language barriers or lose your way. For emergencies, dial 112 for police and 119 for fire and ambulance.",
      "ctaLabel": "Visit Korea Tourism Site",
      "image": "./images/tip-1330.png",
      "links": [{ "label": "Visit Korea (Multilingual)", "url": "https://english.visitkorea.or.kr/" }]
    },
    {
      "id": 7,
      "category": "emergency",
      "badge": "Step 1 · Airport Connectivity",
      "title": "First Arrival Mission: eSIM, SIM Card, or Pocket Wi-Fi",
      "summary": "Check SKT, KT, and LG U+ counter locations in Incheon arrivals and support numbers.",
      "detail": "1) eSIM: Buy online before departure and activate via QR code. 2) Physical SIM: Show your passport at SKT, KT, or LG U+. 3) Pocket Wi-Fi: Handy for groups.",
      "ctaLabel": "Carrier Locations & Contacts",
      "image": "./images/tip-sim.png",
      "locationGuide": {
        "heading": "Incheon Airport Carriers (SKT · KT · LG U+)",
        "items": [
          { "tag": "SK Telecom", "place": "T1 1F Arrivals / T2 1F", "desc": "Roaming support: +82-2-6343-9000" },
          { "tag": "KT Roaming", "place": "T1 1F Arrivals / T2 1F", "desc": "Roaming support: +82-2-2190-0901" },
          { "tag": "LG U+", "place": "T1 1F Arrivals / T2 1F", "desc": "Roaming support: +82-1544-0010" }
        ]
      },
      "links": [
        { "label": "SKT Roaming", "url": "https://www.skroaming.com/" },
        { "label": "KT Roaming", "url": "https://roaming.kt.com/" },
        { "label": "LG U+ Roaming", "url": "https://www.lguplus.com/ib-roaming/eng/pc/main" }
      ]
    },
    {
      "id": 8,
      "category": "transport",
      "badge": "Step 2 · Limousine Bus",
      "title": "Incheon Airport Limousine Buses: Routes, Bus Numbers & Stops",
      "summary": "Direct buses from the 1st-floor stops to Seoul (Myeongdong, Hongdae, Gangnam) and cities nationwide.",
      "detail": "Buy a seat ticket at the indoor counter or outdoor kiosks on Floor 1, then head to the matching stop number.",
      "ctaLabel": "View Bus Numbers & Stops",
      "image": "./images/tip-bus.png",
      "locationGuide": {
        "heading": "Key Destinations & T1 1F Stops",
        "items": [
          { "tag": "6001 / 6015", "place": "Myeongdong · Euljiro · Dongdaemun", "desc": "T1 1F Stops 5B / 11B" },
          { "tag": "6002", "place": "Hongdae · Sinchon · Jongno", "desc": "T1 1F Stop 5B" },
          { "tag": "6009 / 6000", "place": "Gangnam · Garosu-gil · COEX", "desc": "T1 1F Stops 4A / 7A" }
        ]
      },
      "links": [
        { "label": "Incheon Airport Bus Guide", "url": "https://www.airport.kr/ap_ko/1504/subview.do" },
        { "label": "Bustago", "url": "https://www.bustago.or.kr/" }
      ]
    },
    {
      "id": 10,
      "category": "transport",
      "badge": "Step 2 · Rental Car",
      "title": "Incheon Airport Rental Cars: Booking, Desks & IDP",
      "summary": "Book rental cars in advance and pick up at T1 Floor 1 / T2 B1 with original IDP.",
      "detail": "Bring your passport, home driver's license, and physical International Driving Permit (IDP).",
      "ctaLabel": "Book Rental Car",
      "image": "./images/tip-rentcar.png",
      "links": [
        { "label": "Book Rental Car (Trip.com)", "url": "https://www.trip.com/t/mloZug29cX2" },
        { "label": "Lotte Rent-a-Car", "url": "https://www.lotterentacar.net/hp/eng/reservation/index.do" },
        { "label": "SK Rent-a-Car", "url": "https://www.skcarrental.com/eng/" }
      ]
    },
    {
      "id": 15,
      "category": "transport",
      "badge": "KTX · Train Booking",
      "title": "Book KTX Trains",
      "summary": "Key KTX routes from Seoul Station (Busan, Daejeon, Yeosu, Jeonju) and direct booking links.",
      "detail": "Popular KTX slots sell out quickly on weekends and peak seasons, so booking early helps.",
      "ctaLabel": "View KTX Routes & Booking",
      "image": "./images/tip-ktx.png",
      "locationGuide": {
        "heading": "Major KTX Routes from Seoul Station",
        "items": [
          { "tag": "Seoul → Busan", "place": "Gyeongbu Line KTX · ~2h 15m–2h 45m", "desc": "Haeundae, Gwangalli, Jagalchi" },
          { "tag": "Seoul → Daejeon", "place": "Gyeongbu Line KTX · ~50m–1h", "desc": "Sungsimdang & old town" },
          { "tag": "Seoul → Yeosu Expo", "place": "Jeolla Line KTX · ~3h", "desc": "Night sea & cable car" },
          { "tag": "Seoul → Jeonju", "place": "Jeolla Line KTX · ~1h 40m–2h", "desc": "Hanok Village & Nambu Market" }
        ]
      },
      "links": [
        { "label": "Book Seoul → Busan KTX", "url": "https://www.trip.com/t/YLxtatC9cX2" },
        { "label": "Book Seoul → Daejeon KTX", "url": "https://www.trip.com/t/JrxxGgD9cX2" },
        { "label": "Book Seoul → Yeosu KTX", "url": "https://www.trip.com/t/MLO4XHE9cX2" },
        { "label": "Book Seoul → Jeonju KTX", "url": "https://www.trip.com/t/e9UyDpE9cX2" }
      ]
    }
  ],
  "fx": {
    "title": "Live Exchange Rates → KRW (Won)",
    "subtitle": "1-unit currency reference in Korean Won and quick converter",
    "converterLabel": "Quick KRW Converter",
    "amountPlaceholder": "Enter amount",
    "updatedPrefix": "Updated:",
    "fallbackNote": "Reference rates",
    "currencies": { "USD": "US Dollar (USD)", "EUR": "Euro (EUR)", "JPY": "Japanese Yen (JPY)", "CNY": "Chinese Yuan (CNY)", "THB": "Thai Baht (THB)", "RUB": "Russian Ruble (RUB)" }
  },
  "itineraries": {
    "sectionTitle": "Recommended Itineraries by Region",
    "sectionSubtitle": "Day-by-day routes for Seoul, Busan, Gangwon, Jeju, Incheon, Northern/Eastern/Southern Gyeonggi (Yongin), Jeolla, and Daejeon.",
    "openBtn": "View Day-by-Day Details",
    "transitLabel": "Public Transit & Transport",
    "fareLabel": "Est. Fare",
    "plans": [
      {
        "id": "yongin-1n2d",
        "badge": "Southern Gyeonggi · Yongin 1N2D",
        "title": "Yongin Korean Folk Village & Everland 1N2D Course",
        "summary": "Korean Folk Village and Everland split across 1 night and 2 days.",
        "image": "./images/yongin-thumbnai.png",
        "days": [
          { "day": "Day 1", "title": "Korean Folk Village · Hotel Check-In", "detail": "Folk performances and hotel check-in.", "transit": "Bundang Line + Sanggal Station bus/taxi", "oneWayFare": "~₩1,800–₩3,500", "image": "./images/yongin-day1-folk-village.gif" },
          { "day": "Day 2", "title": "Everland Full Day · Return", "detail": "Rides, gardens, and parades.", "transit": "EverLine + Bundang Line/bus", "oneWayFare": "~₩2,000–₩4,200", "image": "./images/yongin-day2-everland.gif" }
        ]
      }
    ]
  },
  "destinations": {
    "sectionTitle": "Regional Destinations",
    "sectionSubtitle": "Explore itineraries for Seoul, Busan, Gangwon, Jeju, Incheon, Northern/Eastern/Southern Gyeonggi (Yongin), Jeolla, and Daejeon.",
    "spots": []
  },
  "budget": {
    "sectionTitle": "Korea Travel Prices & Budget Calculator",
    "sectionSubtitle": "Estimate costs by trip length, travel style, and airport transfer.",
    "daysLabel": "Trip Duration (Days)",
    "styleLabel": "Daily Travel Style",
    "transferLabel": "Airport Transfer (Round Trip)",
    "currencyLabel": "Converted Currency",
    "styles": {
      "budget": { "label": "Budget Saver", "perDayKrw": 85000, "desc": "Snacks & transit" },
      "standard": { "label": "Balanced Standard", "perDayKrw": 155000, "desc": "Casual dining & cafes" },
      "comfort": { "label": "Comfort Plus", "perDayKrw": 260000, "desc": "BBQ, taxis & tours" }
    },
    "transfers": {
      "allstop": { "label": "AREX All-Stop", "krw": 9500 },
      "express": { "label": "AREX Express", "krw": 22000 },
      "bus": { "label": "Limousine Bus", "krw": 34000 }
    },
    "estimatedTotalKrw": "Estimated Total (KRW)",
    "perDayAvg": "Daily budget",
    "transferCostLabel": "Airport transfer",
    "priceBenchmarksTitle": "Local Price Benchmarks",
    "benchmarks": [{ "item": "Subway / bus base", "price": "~₩1,400–₩1,550" }],
    "taxiSectionTitle": "Standard Taxi Base Fares",
    "taxiNote": "Reference fares.",
    "taxiFares": [{ "region": "Seoul · Incheon · Busan", "fare": "₩4,800" }]
  }
};
