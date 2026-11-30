const travelData = {
  en: {
    badge: "South Korea First-Timer's Handbook",
    heroTitle: "Experience the Pulse of Korea",
    heroSubtitle: "Essential survival tips, local apps, and smart hacks for your first trip to South Korea.",
    searchPlaceholder: "Search tips (e.g., Subway, T-money, Uber, Papago, AREX)...",
    readMore: "Read Full Guide",
    footer: "© 2026 Korisky Trip Guide. Built for travelers exploring South Korea.",
    navTips: "Travel Tips",
    navPlanner: "FX · Itineraries · Budget",
    navDestinations: "Regional Spots",
    categories: [
      { id: "all", name: "All Tips" },
      { id: "apps", name: "Must-Have Apps" },
      { id: "transport", name: "Transport & Money" },
      { id: "food", name: "Food & Culture" },
      { id: "emergency", name: "Emergency & Wi-Fi" }
    ],
    tips: [
      {
        id: 1,
        category: "apps",
        badge: "CRITICAL",
        title: "Ditch Google Maps — Use Naver or KakaoMap",
        summary: "Google Maps walking & driving navigation doesn't work properly in Korea due to local security laws.",
        detail: "Download 'Naver Map' or 'KakaoMap' before landing. Both support full English interfaces, real-time subway arrival times, and exact bus exit numbers.",
        ctaLabel: "Open Guide & Maps",
        image: "./images/tip-map.png",
        links: [
          { label: "Naver Map Web", url: "https://map.naver.com/" },
          { label: "KakaoMap Web", url: "https://map.kakao.com/" }
        ]
      },
      {
        id: 2,
        category: "transport",
        badge: "TRANSIT CARD",
        title: "Where to Buy T-money & WOWPASS at the Airport",
        summary: "Tap once for subways, buses, and convenience stores. Check exact airport kiosk & store locations.",
        detail: "Buy a T-money card at any airport convenience store (CU, GS25, 7-Eleven) and charge it with KRW cash. If you want currency exchange + transit + prepaid debit in one, use a WOWPASS machine.",
        ctaLabel: "View Map & Locations",
        image: "./images/tip-tmoney.png",
        locationGuide: {
          heading: "Incheon Airport Floor Map & Locations",
          items: [
            { tag: "WOWPASS T1", place: "Terminal 1 · B1 Airport Railroad Gate & 1F Arrivals", desc: "Orange self-service kiosks near AREX All-Stop Train entrance & Gate 7/8 area." },
            { tag: "WOWPASS T2", place: "Terminal 2 · B1 Transportation Center", desc: "Located right across from the AREX train ticket gates." },
            { tag: "T-money", place: "1F Arrival Hall & B1 Convenience Stores (CU / GS25 / 7-Eleven)", desc: "Available 24/7 at counters and subway ticket vending machines (cash top-up)." }
          ]
        },
        links: [
          { label: "WOWPASS Official Locations", url: "https://www.wowpass.io/locations" },
          { label: "T-money Official Guide", url: "https://pay.tmoney.co.kr/" },
          { label: "Incheon Airport Map", url: "https://www.airport.kr/ap_en/1461/subview.do" }
        ]
      },
      {
        id: 3,
        category: "food",
        badge: "CULTURE",
        title: "No Tipping & Press the Table Call Bell",
        summary: "Tipping is not practiced in Korea, and side dishes (Banchan) are freely refillable.",
        detail: "Look for a small button on the corner of your restaurant table to call staff. Water and extra side dishes are often self-service—just look for the 'Self (셀프)' bar.",
        ctaLabel: "Read Etiquette Tip",
        image: "./images/tip-food.png"
      },
      {
        id: 4,
        category: "transport",
        badge: "AIRPORT RAIL",
        title: "Incheon Airport to Seoul: AREX Express vs. All-Stop",
        summary: "Bright, fast, and traffic-free rail connection from B1 Transportation Center to downtown Seoul.",
        detail: "Follow 'Airport Railroad' signs to B1. Express Train runs non-stop to Seoul Station in 43 mins, while All-Stop Train stops at major stations including Gimpo Airport, Hongdae, DMC, and Seoul Station.",
        ctaLabel: "Compare Trains & Info",
        image: "./images/tip-arex.png",
        comparison: {
          heading: "Express Train vs. All-Stop Train Stations",
          express: {
            title: "Express Train (직통)",
            tag: "43m · Non-stop",
            meta: "Reserved seat · Orange logo",
            stops: "Stops: Incheon Airport T1/T2 ↔ Seoul Station only (No intermediate stops)."
          },
          allStop: {
            title: "All-Stop Train (일반)",
            tag: "~66m · 14 Stops",
            meta: "T-money tap · Blue logo",
            stops: "Stops: Incheon Airport T1/T2, Unseo, Geomam, Gyeyang, Gimpo Airport, Magongnaru, Digital Media City (DMC), Hongik Univ. (Hongdae), Gongdeok, Seoul Station."
          }
        },
        links: [
          { label: "AREX Official Website", url: "https://www.arex.or.kr/" }
        ]
      },
      {
        id: 5,
        category: "apps",
        badge: "TAXI & TRANSLATE",
        title: "Install Papago, Kakao T & Uber Before Arrival",
        summary: "Papago translates menus; Kakao T and Uber (partnered with UT in Korea) help you catch taxis easily.",
        detail: "Use Papago's 'Image' mode to scan Korean restaurant menus instantly. In Korea, Uber operates with local taxis and supports foreign accounts/cards smoothly alongside Kakao T.",
        ctaLabel: "App Links & Ride Tips",
        image: "./images/tip-taxi.png",
        links: [
          { label: "Naver Papago", url: "https://papago.naver.com/" },
          { label: "Kakao T", url: "https://www.kakaomobility.com/" },
          { label: "Uber Korea", url: "https://www.uber.com/global/en/cities/seoul/" }
        ]
      },
      {
        id: 6,
        category: "emergency",
        badge: "24/7 HELP",
        title: "Dial 1330 for 24/7 Tourist Helpline & Translation",
        summary: "Free multilingual travel assistance, interpretation, and tourist police support.",
        detail: "Call 1330 (no area code needed) anytime for English, Japanese, or Chinese support. For emergencies: Police is 112, Fire & Ambulance is 119.",
        ctaLabel: "Helpline & Visit Korea",
        image: "./images/tip-1330.png",
        links: [
          { label: "Visit Korea (Official Tourism)", url: "https://english.visitkorea.or.kr/" }
        ]
      },
      {
        id: 7,
        category: "emergency",
        badge: "STEP 1 · AIRPORT",
        title: "First Stop at Incheon Airport: eSIM, USIM, or Pocket Wi-Fi",
        summary: "SKT, KT, and LG U+ counters operate at the airport. Check booth locations & support numbers.",
        detail: "1) eSIM (Fastest): Buy online before flying and scan QR via Airport Wi-Fi. 2) Physical USIM: Visit SKT, KT, or LG U+ booths with your passport. 3) Pocket Wi-Fi: Good for groups; return before departure.",
        ctaLabel: "Carrier Map & Contacts",
        image: "./images/tip-sim.png",
        locationGuide: {
          heading: "Incheon Airport Carrier Booths & Contacts",
          items: [
            { tag: "SK Telecom", place: "T1 1F Arrivals (Gate 2–3 & 12–13) / T2 1F", desc: "Roaming Customer Center: +82-2-6343-9000" },
            { tag: "KT Roaming", place: "T1 1F Arrivals (Gate 4–5 & 9–10) / T2 1F", desc: "Roaming Customer Center: +82-2-2190-0901" },
            { tag: "LG U+", place: "T1 1F Arrivals (Gate 6–8 & 10–11) / T2 1F", desc: "Roaming Customer Center: +82-1544-0010" }
          ]
        },
        links: [
          { label: "SKT Roaming", url: "https://www.skroaming.com/" },
          { label: "KT Roaming", url: "https://roaming.kt.com/" },
          { label: "LG U+ Roaming", url: "https://www.lguplus.com/ib-roaming/eng/pc/main" }
        ]
      },
      {
        id: 8,
        category: "transport",
        badge: "STEP 2 · LIMOUSINE BUS",
        title: "Airport Limousine Bus: Routes, Bus Numbers & Platforms",
        summary: "Direct buses from 1F Arrival Platforms to Myeongdong, Hongdae, Gangnam, and regional cities.",
        detail: "Buy a ticket at the 1F indoor ticket counter or outdoor kiosk, then step out to your numbered platform. Staff load your luggage underneath.",
        ctaLabel: "Bus Numbers & Map",
        image: "./images/tip-bus.png",
        locationGuide: {
          heading: "Key Bus Numbers & T1 1F Boarding Gates",
          items: [
            { tag: "Bus 6001 / 6015", place: "Myeongdong · Euljiro · Dongdaemun", desc: "T1 1F Gate 5B / 11B · Runs every 15–20 mins" },
            { tag: "Bus 6002", place: "Hongdae (Hongik Univ.) · Sinchon · Jongno", desc: "T1 1F Gate 5B · Direct to Hongdae main street" },
            { tag: "Bus 6009 / 6000", place: "Gangnam Station · Garosugil · COEX", desc: "T1 1F Gate 4A / 7A · Express via Olympic Highway" },
            { tag: "Intercity Bus", place: "Busan · Daegu · Daejeon · Gyeongju · Sokcho", desc: "T1 1F Gates 11–13 (Buy seat tickets at Bus Ticket Office)" }
          ]
        },
        links: [
          { label: "Incheon Airport Bus Guide", url: "https://www.airport.kr/ap_en/1504/subview.do" },
          { label: "Intercity Bus Booking (Bustago)", url: "https://www.bustago.or.kr/" }
        ]
      },
      {
        id: 10,
        category: "transport",
        badge: "STEP 2 · CAR RENTAL",
        title: "Renting a Car at Incheon Airport: Desks, Map & IDP Rules",
        summary: "Pick up your car at T1 1F or T2 B1. Physical International Driving Permit (IDP) is mandatory.",
        detail: "Present three physical documents at the airport desk: Passport, Home Driver's License, and Geneva Convention International Driving Permit (IDP booklet). Digital copies are strictly rejected.",
        ctaLabel: "Rental Desks & Booking",
        image: "./images/tip-rentcar.png",
        locationGuide: {
          heading: "Airport Rent-a-Car Desk Locations",
          items: [
            { tag: "Terminal 1", place: "1F Arrival Hall (Near Gate 13–14)", desc: "Lotte Rent-a-Car & SK Rent-a-Car counters inside the terminal." },
            { tag: "Terminal 2", place: "B1 Transportation Center (East/West Side)", desc: "Located next to the bus/train waiting hall." }
          ]
        },
        links: [
          { label: "Lotte Rent-a-Car (English)", url: "https://www.lotterentacar.net/hp/eng/reservation/index.do" },
          { label: "SK Rent-a-Car (English)", url: "https://www.skcarrental.com/eng/" }
        ]
      }
    ],
    fx: {
      title: "Live Exchange Rates → KRW",
      subtitle: "Real-time mid-market reference rates for travelers",
      converterLabel: "Quick KRW Converter",
      amountPlaceholder: "Enter amount",
      updatedPrefix: "Updated:",
      fallbackNote: "Reference rate (offline fallback)",
      currencies: {
        USD: "US Dollar (USD)",
        RUB: "Russian Ruble (RUB)",
        KZT: "Kazakhstani Tenge (KZT)",
        UZS: "Uzbekistani Som (UZS)",
        MNT: "Mongolian Tugrik (MNT)"
      }
    },
    itineraries: {
      sectionTitle: "Recommended Itineraries by Region",
      sectionSubtitle: "Explore Seoul, Busan, Gangwon, Jeju, Incheon, Jeolla, and Daejeon. Click any plan for day-by-day details.",
      openBtn: "View Day-by-Day Plan",
      plans: [
        {
          id: "seoul-4d",
          badge: "SEOUL · 3N 4D",
          title: "Seoul Essential 4-Day Highlights",
          summary: "Gyeongbokgung Palace, Bukchon Hanok Village, Namsan/Han River, Hongdae, and Myeongdong.",
          image: "./images/city-seoul.png",
          days: [
            { day: "Day 1", title: "Arrival, T-money & Myeongdong", detail: "Arrive at Incheon Airport → Pick up eSIM/T-money → Ride AREX/Limousine Bus to Seoul → Explore Myeongdong street food.", image: "./images/tip-bus.png" },
            { day: "Day 2", title: "Gyeongbokgung, Bukchon & Insadong", detail: "Morning palace visit → Stroll Bukchon Hanok Village & Ikseon-dong → Tea & crafts in Insadong.", image: "./images/city-seoul.png" },
            { day: "Day 3", title: "Hongdae & Han River / Namsan", detail: "Cafes and indie shops in Hongdae → Sunset along the Han River or N Seoul Tower.", image: "./images/tip-map.png" },
            { day: "Day 4", title: "Seongsu & Airport Departure", detail: "Cafes and trend shops in Seongsu-dong → Head back to Incheon Airport.", image: "./images/tip-arex.png" }
          ]
        },
        {
          id: "busan-3d",
          badge: "BUSAN · 2N 3D",
          title: "Busan Coastal & Culture 3-Day Route",
          summary: "Haeundae Blue Line coastal train, Gamcheon Culture Village, Jagalchi seafood, and Gwangalli.",
          image: "./images/city-busan.png",
          days: [
            { day: "Day 1", title: "Haeundae & Blue Line Park", detail: "Coastal capsule/beach train from Mipo to Cheongsapo → Evening stroll at Haeundae.", image: "./images/city-busan.png" },
            { day: "Day 2", title: "Gamcheon Village & Jagalchi Market", detail: "Colorful hillside alleys in Gamcheon Culture Village → Fresh seafood & snacks at Jagalchi / BIFF Square.", image: "./images/tip-food.png" },
            { day: "Day 3", title: "Gwangalli Bridge View & Departure", detail: "Morning ocean cafe at Gwangalli Beach → Depart via Busan Station or Gimhae Airport.", image: "./images/city-busan.png" }
          ]
        },
        {
          id: "gangwon-3d",
          badge: "GANGWON (SOKCHO & EAST COAST) · 2N 3D",
          title: "Gangwon Sokcho & East Coast 3-Day Route",
          summary: "Crisp East Sea beaches, Seorak mountain scenery, Sokcho Jungang Market, and coastal drives.",
          image: "./images/city-gangwon.png",
          days: [
            { day: "Day 1", title: "Sokcho Beach, Yeonggeumjeong & Jungang Market", detail: "East Sea ocean breeze at Sokcho Beach → Sunset view at Yeonggeumjeong → Fried chicken (Dakgangjeong) & squid sundae at Jungang Market.", image: "./images/city-gangwon.png" },
            { day: "Day 2", title: "Seoraksan National Park & East Coast Drive", detail: "Scenic mountain trails or cable car at Seoraksan → Drive along the East Sea coast (Yangyang / Gangneung).", image: "./images/tip-rentcar.png" },
            { day: "Day 3", title: "East Sea Sunrise & Return", detail: "Morning walk by the East Sea waves and coastal cafe → Return to Seoul or continue east coast travel.", image: "./images/city-gangwon.png" }
          ]
        },
        {
          id: "jeju-4d",
          badge: "JEJU ISLAND · 3N 4D",
          title: "Jeju Island Nature & Coast 4-Day Route",
          summary: "Seongsan Ilchulbong, Udo or East/West coast cafes, hallabong citrus treats, and black pork BBQ.",
          image: "./images/city-jeju.png",
          days: [
            { day: "Day 1", title: "Jeju Arrival & Coastal Drive", detail: "Fly into Jeju (CJU) → Coastal cafe & ocean walk along Yongduam / Hamdeok.", image: "./images/city-jeju.png" },
            { day: "Day 2", title: "Seongsan Ilchulbong & East Jeju", detail: "Sunrise peak & crater walk at Seongsan Ilchulbong → Seopjikoji & emerald beaches.", image: "./images/city-jeju.png" },
            { day: "Day 3", title: "Hallasan / Oreum & West Jeju", detail: "Volcanic oreum hike or Osulloc tea fields → Sunset cafes in Aewol / Hyeopjae.", image: "./images/tip-food.png" },
            { day: "Day 4", title: "Dongmun Market & Flight Out", detail: "Local snacks & souvenirs at Dongmun Traditional Market → Head to Jeju Airport.", image: "./images/city-jeju.png" }
          ]
        },
        {
          id: "incheon-2d",
          badge: "INCHEON · 1N 2D",
          title: "Incheon Chinatown, Songdo & Coastal 2-Day Route",
          summary: "Easy access near the airport: Chinatown & Jajangmyeon, Songdo Central Park, and Wolmido.",
          image: "./images/city-incheon.png",
          days: [
            { day: "Day 1", title: "Incheon Chinatown & Songdo Central Park", detail: "Explore Incheon Chinatown & Songwol-dong Fairy Tale Village → Evening walk & boat ride at Songdo Central Park.", image: "./images/city-incheon.png" },
            { day: "Day 2", title: "Wolmido / Yeongjong Seaside & Airport", detail: "Seaside boardwalk & seafood lunch → Smooth transfer to Incheon International Airport.", image: "./images/tip-arex.png" }
          ]
        },
        {
          id: "jeolla-3d",
          badge: "JEOLLA (JEONJU) · 2N 3D",
          title: "Jeolla Food & Jeonju Hanok Village 3-Day Route",
          summary: "Famous across Korea for rich culinary tradition, Jeonju Hanok Village, Gyeonggijeon, and Nambu Market.",
          image: "./images/city-jeolla.png",
          days: [
            { day: "Day 1", title: "Jeonju Hanok Village & Bibimbap Feast", detail: "Stroll over 700 traditional hanok roofs in Jeonju Hanok Village → Enjoy authentic Jeonju bibimbap and local makgeolli/side dishes.", image: "./images/city-jeolla.png" },
            { day: "Day 2", title: "Gyeonggijeon, Omokdae & Nambu Market", detail: "Visit historic Gyeonggijeon Shrine & Jeondong Cathedral → View the village from Omokdae → Night market food at Nambu Market.", image: "./images/tip-food.png" },
            { day: "Day 3", title: "Jeolla Gourmet Finale & Return", detail: "Morning bakery/cafe stop and local specialty shopping → Return to Seoul or travel onward.", image: "./images/city-jeolla.png" }
          ]
        },
        {
          id: "daejeon-2d",
          badge: "DAEJEON · 1N 2D",
          title: "Daejeon Sungsimdang Bakery & City 2-Day Route",
          summary: "Central KTX hub known for iconic bakery Sungsimdang, Jungang Market, and Daecheongho / Expo spots.",
          image: "./images/city-daejeon.png",
          days: [
            { day: "Day 1", title: "Sungsimdang Bread Tour & Jungang Market", detail: "Visit Daejeon's famous bakery Sungsimdang (fried soboro & baguette) → Taste local kalguksu / dubu-duruchigi near Jungang Market.", image: "./images/city-daejeon.png" },
            { day: "Day 2", title: "Hanbat Arboretum / Daecheongho & Departure", detail: "Relaxing morning walk in Daejeon's green parks or Daecheongho lakeside → Easy KTX/train departure.", image: "./images/tip-map.png" }
          ]
        }
      ]
    },
 destinations: {
      sectionTitle: "Recommended Destinations by Region",
      sectionSubtitle: "Explore regional itineraries across Seoul, Busan, Gangwon, Jeju, Incheon, Jeolla, and Daejeon.",
      spots: []
    
    },
        {
          region: "Seoul",
          title: "Gyeongbokgung · Bukchon · Hongdae · Myeongdong",
          desc: "Royal palaces, traditional hanok alleys, river & tower views, youth cafes, and night markets.",
          image: "./images/city-seoul.png"
        },
        {
          region: "Busan",
          title: "Haeundae · Blue Line · Gamcheon · Jagalchi",
          desc: "Coastal train rides, colorful hillside village, fresh seafood market, and Gwangalli beach night views.",
          image: "./images/city-busan.png"
        },
        {
          region: "Gangwon (Sokcho & East Coast)",
          title: "Sokcho Beach · Seoraksan · East Sea Coast",
          desc: "Clear East Sea beaches, mountain peaks, Sokcho Jungang Market, and scenic coastal roads.",
          image: "./images/city-gangwon.png"
        },
        {
          region: "Jeju Island",
          title: "Seongsan Ilchulbong · Oreums · Aewol / Hyeopjae",
          desc: "Volcanic crater peaks, emerald waters, citrus treats, and island coastal cafes.",
          image: "./images/city-jeju.png"
        },
        {
          region: "Incheon",
          title: "Chinatown · Songdo Central Park · Wolmido",
          desc: "Convenient coastal gateway near the airport with historic streets and waterfront parks.",
          image: "./images/city-incheon.png"
        },
        {
          region: "Jeolla (Jeonju)",
          title: "Jeonju Hanok Village · Gyeonggijeon · Nambu Market",
          desc: "Renowned for vibrant food culture, bibimbap, banchan spreads, and traditional hanok streets.",
          image: "./images/city-jeolla.png"
        },
        {
          region: "Daejeon",
          title: "Sungsimdang Bakery · Jungang Market · Daecheongho",
          desc: "Famous for bakery Sungsimdang, comforting local noodles/tofu dishes, and easy KTX access.",
          image: "./images/city-daejeon.png"
        }
      ]
    },
    budget: {
      sectionTitle: "Korea Prices, Taxi Fares & Budget Calculator",
      sectionSubtitle: "Estimate your trip cost by days, travel style, and airport transfer.",
      daysLabel: "Trip Duration (Days)",
      styleLabel: "Daily Travel Style",
      transferLabel: "Airport Transfer (Round-Trip)",
      currencyLabel: "Display Currency",
      styles: {
        budget: { label: "Value / Backpacker", perDayKrw: 85000, desc: "Street food, chicken/casual diners, subway, self-service cafes" },
        standard: { label: "Standard Comfort", perDayKrw: 155000, desc: "Restaurants, cafes, attraction tickets, occasional taxi" },
        comfort: { label: "Relaxed / Plus", perDayKrw: 260000, desc: "BBQ/fine dining, extra shopping, taxis & tours" }
      },
      transfers: {
        allstop: { label: "AREX All-Stop (Round-Trip)", krw: 9500 },
        express: { label: "AREX Express (Round-Trip)", krw: 22000 },
        bus: { label: "Airport Limousine Bus (Round-Trip)", krw: 34000 }
      },
      estimatedTotalKrw: "Estimated Total (KRW)",
      perDayAvg: "Daily activity/food/transit",
      transferCostLabel: "Airport transfer",
      priceBenchmarksTitle: "Typical Local Prices (Reference)",
      benchmarks: [
        { item: "Subway / City Bus Base Fare", price: "~₩1,400–₩1,550" },
        { item: "Casual Meal / Kimbap / Bibimbap", price: "₩8,000–₩13,000" },
        { item: "Korean Fried Chicken (1 whole)", price: "₩18,000–₩24,000" },
        { item: "Cafe Americano / Latte", price: "₩4,500–₩6,500" },
        { item: "Korean BBQ Dinner (per person)", price: "₩18,000–₩30,000" }
      ],
      taxiSectionTitle: "City Taxi Base Fares by Region (Reference)",
      taxiNote: "Standard medium taxi base fares (subject to local municipal updates & late-night surcharges).",
      taxiFares: [
        { region: "Seoul · Incheon · Busan", fare: "₩4,800" },
        { region: "Daegu", fare: "₩4,500" },
        { region: "Daejeon · Gwangju · Jeju · Gangwon · Jeolla", fare: "₩4,000–₩4,800" }
      ]
    }
  },
  ko: {
    badge: "한국 첫 방문 여행자를 위한 핸드북",
    heroTitle: "한국의 역동적인 에너지를 경험하세요",
    heroSubtitle: "한국을 처음 방문하는 여행자를 위한 필수 앱, 교통, 문화, 생존 가이드.",
    searchPlaceholder: "팁 검색 (예: 지하철, 티머니, 우버, 파파고, 공항철도)...",
    readMore: "자세히 보기",
    footer: "© 2026 Korisky Trip Guide. 한국 여행자를 위한 실전 가이드.",
    navTips: "여행 팁",
    navPlanner: "환율 · 일정 · 예산",
    navDestinations: "지역별 추천 여행지",
    categories: [
      { id: "all", name: "전체 보기" },
      { id: "apps", name: "필수 앱" },
      { id: "transport", name: "교통 & 결제" },
      { id: "food", name: "음식 & 문화" },
      { id: "emergency", name: "긴급 & 통신" }
    ],
    tips: [
      {
        id: 1,
        category: "apps",
        badge: "필수",
        title: "구글 맵 대신 네이버 지도 또는 카카오맵 사용",
        summary: "한국에서는 보안법상 구글 맵의 도보 및 내비게이션 길찾기 기능이 제한됩니다.",
        detail: "입국 전 'Naver Map' 또는 'KakaoMap'을 설치하세요. 영문 지원은 물론 실시간 지하철 도착 정보와 빠른 환승 출구 번호까지 정확히 안내합니다.",
        ctaLabel: "지도 링크 보기",
        image: "./images/tip-map.png",
        links: [
          { label: "네이버 지도 열기", url: "https://map.naver.com/" },
          { label: "카카오맵 열기", url: "https://map.kakao.com/" }
        ]
      },
      {
        id: 2,
        category: "transport",
        badge: "교통카드",
        title: "공항 내 T-money & WOWPASS 구매처 및 약도 안내",
        summary: "카드 한 장으로 지하철·버스·편의점 결제 해결! 공항 내 정확한 구매·발급 위치를 확인하세요.",
        detail: "공항 1층 입국장 및 지하 1층 편의점(CU, GS25, 세븐일레븐)에서 T-money를 구매해 현금 충전할 수 있습니다. 외화 환전과 교통카드 기능을 한 번에 쓰려면 WOWPASS 무인 발급기를 이용하세요.",
        ctaLabel: "약도 & 위치 보기",
        image: "./images/tip-tmoney.png",
        locationGuide: {
          heading: "인천공항 층별 구매·발급 위치 약도",
          items: [
            { tag: "WOWPASS T1", place: "제1여객터미널 · B1 공항철도 개찰구 앞 & 1F 입국장", desc: "일반열차 개찰구 인근 및 1층 7~8번 게이트 주변 주황색 무인 키오스크" },
            { tag: "WOWPASS T2", place: "제2여객터미널 · B1 교통센터", desc: "공항철도 개찰구 맞은편 교통센터 내 위치" },
            { tag: "T-money", place: "1F 입국장 및 B1 편의점 (CU · GS25 · 세븐일레븐)", desc: "24시간 계산대 구매 가능 및 지하철역 내 교통카드 자판기에서 현금 충전" }
          ]
        },
        links: [
          { label: "WOWPASS 공식 발급처 지도", url: "https://www.wowpass.io/locations" },
          { label: "T-money 공식 안내", url: "https://pay.tmoney.co.kr/" },
          { label: "인천공항 층별 안내도", url: "https://www.airport.kr/ap_ko/1461/subview.do" }
        ]
      },
      {
        id: 3,
        category: "food",
        badge: "식사 에티켓",
        title: "팁(Tip) 문화 없음 & 테이블 호출 벨 활용",
        summary: "한국 식당에는 팁 문화가 없으며, 기본 반찬은 대부분 무료로 리필됩니다.",
        detail: "직원을 부를 땐 테이블 모서리의 호출 벨을 누르세요. 물과 추가 반찬은 '셀프(Self)' 코너에서 직접 가져다 먹는 경우가 많습니다.",
        ctaLabel: "에티켓 상세 보기",
        image: "./images/tip-food.png"
      },
      {
        id: 4,
        category: "transport",
        badge: "공항철도",
        title: "인천공항 → 서울 시내: 공항철도(AREX) 직통 vs 일반",
        summary: "밝고 쾌적한 지하 1층 교통센터에서 직통열차와 일반열차 정차역을 비교해 보세요.",
        detail: "지하 1층 교통센터(Airport Railroad) 표지판을 따라 이동하세요. 직통열차는 서울역까지 무정차 43분, 일반열차는 김포공항·홍대입구·디지털미디어시티(DMC) 등 주요 역에 정차합니다.",
        ctaLabel: "정차역 비교 보기",
        image: "./images/tip-arex.png",
        comparison: {
          heading: "직통열차 vs 일반열차 정차역 비교",
          express: {
            title: "직통열차 (Express)",
            tag: "43분 · 무정차",
            meta: "지정좌석제 · 주황색",
            stops: "정차역: 인천공항 1·2터미널 ↔ 서울역 직행 (중간 정차 없음)."
          },
          allStop: {
            title: "일반열차 (All-Stop)",
            tag: "약 66분 · 14개 역",
            meta: "T-money 탑승 · 파란색",
            stops: "정차역: 인천공항 1·2터미널, 운서, 검암, 계양, 김포공항, 마곡나루, 디지털미디어시티(DMC), 홍대입구, 공덕, 서울역 등."
          }
        },
        links: [
          { label: "공항철도(AREX) 공식 사이트", url: "https://www.arex.or.kr/" }
        ]
      },
      {
        id: 5,
        category: "apps",
        badge: "번역 & 택시",
        title: "파파고, 카카오 T & 외국인 우버(Uber) 활용",
        summary: "파파고로 메뉴를 번역하고, 카카오 T나 해외 계정·카드로도 편한 Uber로 택시를 호출하세요.",
        detail: "식당 메뉴판은 파파고 '이미지' 번역 기능으로 바로 읽을 수 있습니다. 한국에서는 Uber가 국내 택시 서비스와 연동되어 외국인 여행자도 해외 계정·카드로 택시 호출이 가능합니다.",
        ctaLabel: "파파고·카카오T·우버 링크",
        image: "./images/tip-taxi.png",
        links: [
          { label: "네이버 파파고(Papago)", url: "https://papago.naver.com/" },
          { label: "카카오 T", url: "https://www.kakaomobility.com/" },
          { label: "우버 코리아(Uber Korea)", url: "https://www.uber.com/kr/ko/" }
        ]
      },
      {
        id: 6,
        category: "emergency",
        badge: "24시간 지원",
        title: "관광통역안내전화 1330 활용하기",
        summary: "24시간 무료 다국어 통역, 관광 안내, 불편 신고 서비스를 제공합니다.",
        detail: "언어 소통이 어렵거나 길을 잃었을 때 국번 없이 1330으로 전화하세요. 긴급 신고는 경찰 112, 화재 및 구급차는 119입니다.",
        ctaLabel: "관광청 사이트 이동",
        image: "./images/tip-1330.png",
        links: [
          { label: "한국관광공사(Visit Korea 다국어)", url: "https://english.visitkorea.or.kr/" }
        ]
      },
      {
        id: 7,
        category: "emergency",
        badge: "1단계 · 공항 통신",
        title: "입국장 첫 번째 미션: eSIM, 유심(USIM), 포켓와이파이",
        summary: "인천공항 입국장에 상주하는 SKT·KT·LG U+ 위치 약도와 고객센터 연락처를 확인하세요.",
        detail: "1) eSIM: 출국 전 온라인 구매 후 공항 와이파이에서 QR 등록. 2) 실물 유심: 입국장 SKT·KT·LG U+ 부스에 여권 제시. 3) 포켓와이파이: 여럿이 쓰기 좋으며 출국 시 반납.",
        ctaLabel: "통신사 약도 & 연락처",
        image: "./images/tip-sim.png",
        locationGuide: {
          heading: "인천공항 통신사(SKT·KT·LG U+) 위치 및 연락처",
          items: [
            { tag: "SK Telecom", place: "T1 1F 입국장(2~3번, 12~13번 출구 인근) / T2 1F", desc: "로밍 고객센터: +82-2-6343-9000" },
            { tag: "KT 로밍", place: "T1 1F 입국장(4~5번, 9~10번 출구 인근) / T2 1F", desc: "로밍 고객센터: +82-2-2190-0901" },
            { tag: "LG U+", place: "T1 1F 입국장(6~8번, 10~11번 출구 인근) / T2 1F", desc: "로밍 고객센터: +82-1544-0010" }
          ]
        },
        links: [
          { label: "SKT 로밍", url: "https://www.skroaming.com/" },
          { label: "KT 로밍", url: "https://roaming.kt.com/" },
          { label: "LG U+ 로밍", url: "https://www.lguplus.com/ib-roaming/eng/pc/main" }
        ]
      },
      {
        id: 8,
        category: "transport",
        badge: "2단계 · 리무진 버스",
        title: "인천공항 리무진 버스: 주요 도시별 노선·버스번호·승강장",
        summary: "1층 입국장 승강장에서 서울 주요 거점(명동·홍대·강남) 및 전국 주요 도시로 직행합니다.",
        detail: "1층 입국장 내부 매표소 또는 외부 무인 발권기에서 목적지 좌석 티켓을 구매한 뒤 해당 승강장 번호로 나가세요. 기사님이 캐리어를 짐칸에 실어줍니다.",
        ctaLabel: "버스번호 & 승강장 보기",
        image: "./images/tip-bus.png",
        locationGuide: {
          heading: "주요 행선지별 버스 번호 & 제1터미널 1F 승강장",
          items: [
            { tag: "6001 / 6015번", place: "서울 명동 · 을지로 · 동대문 방면", desc: "T1 1F 5B / 11B 승강장 · 약 15~20분 간격 운행" },
            { tag: "6002번", place: "서울 홍대입구 · 신촌 · 종로 방면", desc: "T1 1F 5B 승강장 · 홍대 중심가 직통" },
            { tag: "6009 / 6000번", place: "서울 강남역 · 가로수길 · 코엑스 방면", desc: "T1 1F 4A / 7A 승강장 · 올림픽대로 경유" },
            { tag: "지방 시외버스", place: "부산 · 대구 · 대전 · 경주 · 속초 등 전국 도시", desc: "T1 1F 11~13번 게이트 승강장 (매표소 좌석 예매 필수)" }
          ]
        },
        links: [
          { label: "인천공항 버스 노선·승강장 조회", url: "https://www.airport.kr/ap_ko/1504/subview.do" },
          { label: "시외버스 예매 (버스타고)", url: "https://www.bustago.or.kr/" }
        ]
      },
      {
        id: 10,
        category: "transport",
        badge: "2단계 · 렌터카",
        title: "인천공항 렌터카: 데스크 위치·공식 사이트·국제면허증",
        summary: "T1 1층 및 T2 지하 1층 데스크에서 차량 인수 가능! 실물 국제운전면허증(IDP) 지참 필수.",
        detail: "차량 인수 시 '여권 + 자국 운전면허증 + 제네바 협약 국제운전면허증(IDP) 실물 책자' 3가지를 모두 제시해야 합니다. 모바일 면허증이나 사본은 인정되지 않습니다.",
        ctaLabel: "렌터카 위치 & 예약",
        image: "./images/tip-rentcar.png",
        locationGuide: {
          heading: "인천공항 렌터카 안내 데스크 위치",
          items: [
            { tag: "제1여객터미널", place: "1F 입국장 동편 (13~14번 게이트 인근)", desc: "롯데렌터카 · SK렌터카 공항 지점 데스크 위치" },
            { tag: "제2여객터미널", place: "B1 교통센터 (동편/서편 대합실 인근)", desc: "철도·버스 승차장 인근 렌터카 안내 부스" }
          ]
        },
        links: [
          { label: "롯데렌터카 공식 사이트", url: "https://www.lotterentacar.net/hp/eng/reservation/index.do" },
          { label: "SK렌터카 공식 사이트", url: "https://www.skcarrental.com/eng/" }
        ]
      }
    ],
    fx: {
      title: "실시간 환율 → KRW (원화)",
      subtitle: "주요 통화별 1단위 기준 원화 환산 및 빠른 계산기",
      converterLabel: "원화 빠른 환산기",
      amountPlaceholder: "금액 입력",
      updatedPrefix: "업데이트:",
      fallbackNote: "기준 환율 (네트워크 지연 시 대체값)",
      currencies: {
        USD: "미국 달러 (USD)",
        RUB: "러시아 루블 (RUB)",
        KZT: "카자흐스탄 텡게 (KZT)",
        UZS: "우즈베키스탄 숨 (UZS)",
        MNT: "몽골 투그릭 (MNT)"
      }
    },
    itineraries: {
      sectionTitle: "지역별 추천 여행 일정",
      sectionSubtitle: "서울·부산 외에 강원도(속초·동해안), 제주도, 인천, 전라도(전주한옥마을·미식), 대전(성심당) 코스까지 담았습니다.",
      openBtn: "일차별 상세 보기",
      plans: [
        {
          id: "seoul-4d",
          badge: "서울 · 3박 4일",
          title: "서울 핵심 3박 4일 베스트 일정",
          summary: "경복궁·북촌한옥마을·인사동, 남산/한강 뷰, 홍대 문화와 명동 먹거리까지 도는 기본 코스.",
          image: "./images/city-seoul.png",
          days: [
            { day: "1일차", title: "인천공항 입국 · 교통카드 · 명동 거리", detail: "공항 도착 → 유심/eSIM·티머니 준비 → 공항철도/리무진으로 서울 이동 → 명동 먹거리 탐방.", image: "./images/tip-bus.png" },
            { day: "2일차", title: "경복궁 · 북촌한옥마을 · 인사동/익선동", detail: "오전 경복궁 관람 → 북촌 한옥 골목 및 익선동 카페 투어 → 인사동 찻집·소품 산책.", image: "./images/city-seoul.png" },
            { day: "3일차", title: "홍대 감성거리 · 한강 또는 N서울타워", detail: "홍대 소품샵·맛집 투어 → 한강 공원 산책 또는 N서울타워 야경 감상.", image: "./images/tip-map.png" },
            { day: "4일차", title: "성수동 투어 · 공항 이동 및 출국", detail: "성수동 카페·팝업 구경 후 공항철도/리무진 버스로 인천공항 이동.", image: "./images/tip-arex.png" }
          ]
        },
        {
          id: "busan-3d",
          badge: "부산 · 2박 3일",
          title: "부산 바다 & 감성 2박 3일 일정",
          summary: "해운대 블루라인파크 해변열차, 감천문화마을, 자갈치시장 해산물, 광안리 야경 코스.",
          image: "./images/city-busan.png",
          days: [
            { day: "1일차", title: "해운대 & 블루라인파크 해변열차", detail: "미포~청사포 해변열차 탑승 → 해운대 해변 산책 및 맛집 탐방.", image: "./images/city-busan.png" },
            { day: "2일차", title: "감천문화마을 & 자갈치·BIFF광장", detail: "알록달록한 감천문화마을 골목 투어 → 자갈치시장 회·해산물과 남포동 먹거리.", image: "./images/tip-food.png" },
            { day: "3일차", title: "광안리 오션뷰 · 귀경 및 출국", detail: "광안대교가 보이는 해변 카페 휴식 → 부산역 KTX 또는 김해공항 이동.", image: "./images/city-busan.png" }
          ]
        },
        {
          id: "gangwon-3d",
          badge: "강원도(속초·동해안) · 2박 3일",
          title: "강원도 속초 & 동해안 2박 3일 일정",
          summary: "시원한 동해안 바다와 속초중앙시장, 설악산 풍경, 해안 드라이브를 즐기는 강원도 코스.",
          image: "./images/city-gangwon.png",
          days: [
            { day: "1일차", title: "속초해변 · 영금정 · 속초중앙시장", detail: "탁 트인 동해안 속초해변 산책 → 영금정 바다 전망 → 속초중앙시장 닭강정·오징어순대 투어.", image: "./images/city-gangwon.png" },
            { day: "2일차", title: "설악산 국립공원 & 동해안 해안 드라이브", detail: "설악산 권금성 케이블카 또는 계곡·산책 코스 → 푸른 동해안을 따라 이어지는 해안 드라이브.", image: "./images/tip-rentcar.png" },
            { day: "3일차", title: "동해 일출/바다 산책 · 귀경", detail: "동해안 오션뷰 카페에서 여유로운 아침 → 서울 또는 영동권 이동.", image: "./images/city-gangwon.png" }
          ]
        },
        {
          id: "jeju-4d",
          badge: "제주도 · 3박 4일",
          title: "제주도 자연 & 해안 3박 4일 일정",
          summary: "성산일출봉, 오름·해변 카페, 흑돼지와 감귤 디저트까지 즐기는 제주 핵심 코스.",
          image: "./images/city-jeju.png",
          days: [
            { day: "1일차", title: "제주 도착 & 북부 해안 산책", detail: "제주공항 도착 → 용두암 또는 함덕·협재 해변 산책과 해안 카페.", image: "./images/city-jeju.png" },
            { day: "2일차", title: "성산일출봉 & 동부 제주", detail: "성산일출봉 분화구 산책 → 섭지코지·우도/성산 일대 바다 풍경.", image: "./images/city-jeju.png" },
            { day: "3일차", title: "오름/차밭 & 서부 감성 투어", detail: "오름 산책 또는 오설록 티뮤지엄 → 애월·협재 노을 명소와 흑돼지 구이.", image: "./images/tip-food.png" },
            { day: "4일차", title: "동문재래시장 · 제주공항 출국", detail: "동문시장에서 한라봉·감귤 간식과 기념품 쇼핑 후 제주공항 이동.", image: "./images/city-jeju.png" }
          ]
        },
        {
          id: "incheon-2d",
          badge: "인천 · 1박 2일",
          title: "인천 차이나타운 & 송도 1박 2일 일정",
          summary: "공항과 가까워 입국 첫날이나 출국 전날 붙이기 좋은 인천 차이나타운·송도·월미도 코스.",
          image: "./images/city-incheon.png",
          days: [
            { day: "1일차", title: "인천 차이나타운 & 송도 센트럴파크", detail: "차이나타운 짜장면·공갈빵과 송월동 동화마을 구경 → 저녁 송도 센트럴파크 야경 산책.", image: "./images/city-incheon.png" },
            { day: "2일차", title: "월미도/영종 바다 · 인천공항 이동", detail: "바닷가 산책 및 해물 칼국수/조개구이 식사 → 인천국제공항으로 편리하게 이동.", image: "./images/tip-arex.png" }
          ]
        },
        {
          id: "jeolla-3d",
          badge: "전라도(전주) · 2박 3일",
          title: "전라도 전주한옥마을 & 미식 2박 3일 일정",
          summary: "전주한옥마을과 경기전·남부시장, 그리고 '맛의 고장' 전라도 음식 매력을 제대로 즐기는 코스.",
          image: "./images/city-jeolla.png",
          days: [
            { day: "1일차", title: "전주한옥마을 산책 & 전주비빔밥 미식", detail: "전통 기와가 이어진 전주한옥마을 골목 탐방 → 전주비빔밥과 정갈한 한정식·전라도 반찬 맛보기.", image: "./images/city-jeolla.png" },
            { day: "2일차", title: "경기전 · 전동성당 · 남부시장 야시장", detail: "경기전과 전동성당 둘러보기 → 오목대에서 한옥마을 전경 감상 → 남부시장 먹거리·청년몰 투어.", image: "./images/tip-food.png" },
            { day: "3일차", title: "전통 찻집 & 전라도 맛집 마무리", detail: "한옥 찻집에서 모과차·쌍화차 한 잔 → 전라도 특산 음식 맛본 뒤 귀경.", image: "./images/city-jeolla.png" }
          ]
        },
        {
          id: "daejeon-2d",
          badge: "대전 · 1박 2일",
          title: "대전 성심당 & 원도심 1박 2일 일정",
          summary: "전국구 유명 빵집 '성심당' 빵지순례와 중앙시장 칼국수·두부두루치기, 대청호/엑스포 코스.",
          image: "./images/city-daejeon.png",
          days: [
            { day: "1일차", title: "대전 성심당 빵지순례 & 중앙시장 먹방", detail: "대전의 대표 명물 빵집 성심당 방문(튀김소보로·판타스틱 등) → 중앙시장 인근 칼국수·두부두루치기 식사.", image: "./images/city-daejeon.png" },
            { day: "2일차", title: "한밭수목원/대청호 산책 & 이동", detail: "도심 공원이나 대청호 드라이브로 여유롭게 마무리 → 대전역·복합터미널에서 이동.", image: "./images/tip-map.png" }
          ]
        }
      ]
    },
    destinations: {
      sectionTitle: "지역별 추천 여행지",
      sectionSubtitle: "환율·일정·예산 섹션과 분리된 전용 공간에서 서울, 부산, 강원도, 제주도, 인천, 전라도, 대전의 대표 명소를 확인해 보세요.",
      spots: [
        {
          region: "서울",
          title: "경복궁 · 북촌한옥마을 · 홍대 · 명동",
          desc: "고궁과 한옥 골목, 한강·남산 전망, 홍대 감성 거리와 명동 야시장까지 다채로운 도심 여행지.",
          image: "./images/city-seoul.png"
        },
        {
          region: "부산",
          title: "해운대 · 블루라인파크 · 감천문화마을 · 자갈치",
          desc: "해변열차와 푸른 바다, 알록달록한 감천문화마을, 싱싱한 해산물과 광안대교 야경.",
          image: "./images/city-busan.png"
        },
        {
          region: "강원도 (속초 · 동해안)",
          title: "속초해변 · 속초중앙시장 · 설악산 · 동해안",
          desc: "시원한 동해안 바다와 해안 드라이브, 속초중앙시장 먹거리와 설악산 풍경이 어우러진 권역.",
          image: "./images/city-gangwon.png"
        },
        {
          region: "제주도",
          title: "성산일출봉 · 오름 · 애월/협재 · 동문시장",
          desc: "성산일출봉과 오름 자연, 에메랄드빛 해안 카페와 흑돼지·감귤 특산물을 즐기는 섬 여행.",
          image: "./images/city-jeju.png"
        },
        {
          region: "인천",
          title: "차이나타운 · 송월동 동화마을 · 송도 센트럴파크",
          desc: "공항과 가까워 이동이 편리하고 차이나타운·송도 공원·바닷가 코스를 함께 묶기 좋은 도시.",
          image: "./images/city-incheon.png"
        },
        {
          region: "전라도 (전주)",
          title: "전주한옥마을 · 경기전 · 남부시장",
          desc: "전주한옥마을과 전통 골목, 그리고 한국에서도 손꼽히는 전라도 미식·반찬·비빔밥의 매력.",
          image: "./images/city-jeolla.png"
        },
        {
          region: "대전",
          title: "성심당 · 중앙시장 · 한밭수목원/대청호",
          desc: "전국적으로 유명한 빵집 '성심당'과 칼국수·두부두루치기 등 로컬 미식이 가득한 중부권 거점.",
          image: "./images/city-daejeon.png"
        }
      ]
    },
    budget: {
      sectionTitle: "한국 여행 물가 · 도시별 택시요금 & 예산 계산기",
      sectionSubtitle: "여행 일수, 여행 스타일, 공항 이동 수단을 고르면 예상 경비를 자동 계산합니다.",
      daysLabel: "여행 일수 (일)",
      styleLabel: "1일 여행 스타일",
      transferLabel: "공항 이동 (왕복 기준)",
      currencyLabel: "환산 통화 선택",
      styles: {
        budget: { label: "가성비 알뜰형", perDayKrw: 85000, desc: "분식·치킨/백반 위주, 지하철·버스 중심" },
        standard: { label: "표준 균형형", perDayKrw: 155000, desc: "일반 식당·카페·입장료·택시 일부 활용" },
        comfort: { label: "여유 프리미엄형", perDayKrw: 260000, desc: "고기·외식 비중 높음, 쇼핑·택시·투어 여유 있게" }
      },
      transfers: {
        allstop: { label: "공항철도 일반열차 (왕복)", krw: 9500 },
        express: { label: "공항철도 직통열차 (왕복)", krw: 22000 },
        bus: { label: "공항 리무진 버스 (왕복)", krw: 34000 }
      },
      estimatedTotalKrw: "예상 총 경비 (원화)",
      perDayAvg: "일차별 식비·교통·관광",
      transferCostLabel: "공항 왕복 이동비",
      priceBenchmarksTitle: "참고용 현지 평균 물가",
      benchmarks: [
        { item: "지하철 / 시내버스 기본요금", price: "약 1,400~1,550원" },
        { item: "분식·김밥·백반 한 끼", price: "8,000~13,000원" },
        { item: "치킨 한 마리 (프랜차이즈 기준)", price: "18,000~24,000원" },
        { item: "카페 아메리카노 / 라떼", price: "4,500~6,500원" },
        { item: "삼겹살·고기 외식 (1인 기준)", price: "18,000~30,000원" }
      ],
      taxiSectionTitle: "도시별 시내 택시 기본요금 (참고)",
      taxiNote: "중형택시 기본요금 기준(지자체 요금 조정 및 심야 할증에 따라 달라질 수 있습니다).",
      taxiFares: [
        { region: "서울 · 인천 · 부산", fare: "4,800원" },
        { region: "대구", fare: "4,500원" },
        { region: "대전 · 광주 · 제주 · 강원 · 전라", fare: "4,000~4,800원" }
      ]
    }
  },
  ru: {
    badge: "Путеводитель для тех, кто в Корее впервые",
    heroTitle: "Почувствуйте пульс Кореи",
    heroSubtitle: "Главные советы по выживанию, полезные приложения и лайфхаки для первой поездки в Южную Корею.",
    searchPlaceholder: "Поиск советов (например: метро, T-money, Uber, Papago, AREX)...",
    readMore: "Подробнее",
    footer: "© 2026 Korisky Trip Guide. Практический гид для путешественников по Южной Корее.",
    navTips: "Советы",
    navPlanner: "Курсы · Маршруты · Бюджет",
    navDestinations: "Места по регионам",
    categories: [
      { id: "all", name: "Все советы" },
      { id: "apps", name: "Нужные приложения" },
      { id: "transport", name: "Транспорт и оплата" },
      { id: "food", name: "Еда и культура" },
      { id: "emergency", name: "Связь и экстренные службы" }
    ],
    tips: [
      {
        id: 1,
        category: "apps",
        badge: "ВАЖНО",
        title: "Вместо Google Maps — Naver Map или KakaoMap",
        summary: "В Южной Корее навигация пешком и на авто в Google Maps работает ограниченно.",
        detail: "Скачайте 'Naver Map' или 'KakaoMap' до прилёта. В обоих есть английский интерфейс, расписание метро в реальном времени и точные номера выходов.",
        ctaLabel: "Ссылки на карты",
        image: "./images/tip-map.png",
        links: [
          { label: "Открыть Naver Map", url: "https://map.naver.com/" },
          { label: "Открыть KakaoMap", url: "https://map.kakao.com/" }
        ]
      },
      {
        id: 2,
        category: "transport",
        badge: "ТРАНСПОРТНАЯ КАРТА",
        title: "Где купить T-money и WOWPASS в аэропорту Инчхон",
        summary: "Единая карта для метро, автобусов и магазинов. Схема расположения киосков и магазинов в терминалах.",
        detail: "Купите карту T-money в круглосуточном магазине (CU, GS25, 7-Eleven) и пополните наличными вонами (KRW). Для обмена валюты и проезда по одной карте используйте терминалы WOWPASS.",
        ctaLabel: "Схема и точки продаж",
        image: "./images/tip-tmoney.png",
        locationGuide: {
          heading: "Схема точек покупки в аэропорту Инчхон",
          items: [
            { tag: "WOWPASS T1", place: "Терминал 1 · B1 вход в метро AREX и 1 этаж (зал прилёта)", desc: "Оранжевые киоски у турникетов обычного поезда AREX и рядом с выходами 7–8." },
            { tag: "WOWPASS T2", place: "Терминал 2 · B1 Транспортный центр", desc: "Напротив турникетов аэроэкспресса AREX." },
            { tag: "T-money", place: "Магазины CU, GS25, 7-Eleven на 1 и B1 этажах", desc: "Круглосуточная продажа на кассе и пополнение наличными в автоматах метро." }
          ]
        },
        links: [
          { label: "Карта киосков WOWPASS", url: "https://www.wowpass.io/locations" },
          { label: "Официальный сайт T-money", url: "https://pay.tmoney.co.kr/" },
          { label: "Схема терминалов Инчхона", url: "https://www.airport.kr/ap_en/1461/subview.do" }
        ]
      },
      {
        id: 3,
        category: "food",
        badge: "ЭТИКЕТ",
        title: "Без чаевых и кнопка вызова официанта на столе",
        summary: "В Корее не принято оставлять чаевые, а закуски (панчхан) часто бесплатные.",
        detail: "Чтобы позвать персонал, нажмите кнопку на краю стола. Вода и добавка закусок во многих местах самообслуживанием — ищите стойку 'Self (셀프)'.",
        ctaLabel: "Читать правило этикета",
        image: "./images/tip-food.png"
      },
      {
        id: 4,
        category: "transport",
        badge: "АЭРОЭКСПРЕСС",
        title: "Из Инчхона в Сеул: экспресс AREX или электричка",
        summary: "Светлый транспортный центр на этаже B1: сравните остановки экспресса и обычного поезда.",
        detail: "Спуститесь на этаж B1 к указателям 'Airport Railroad'. Экспресс идёт до Сеульского вокзала 43 минуты без остановок, а обычная электричка останавливается на крупных станциях.",
        ctaLabel: "Сравнение поездов",
        image: "./images/tip-arex.png",
        comparison: {
          heading: "Остановки: экспресс vs обычная электричка",
          express: {
            title: "Экспресс (Express)",
            tag: "43 мин · Без остановок",
            meta: "Фиксированное место · Оранжевый",
            stops: "Остановки: Инчхон T1/T2 ↔ Сеульский вокзал (без промежуточных станций)."
          },
          allStop: {
            title: "Обычный поезд (All-Stop)",
            tag: "~66 мин · 14 станций",
            meta: "Оплата T-money · Синий",
            stops: "Остановки: Инчхон T1/T2, Унсо, Комам, Кейян, Кимпхо (аэропорт), Магоннару, DMC, Хондэ (Hongik Univ.), Кондок, Сеульский вокзал."
          }
        },
        links: [
          { label: "Сайт AREX", url: "https://www.arex.or.kr/" }
        ]
      },
      {
        id: 5,
        category: "apps",
        badge: "ПЕРЕВОД И ТАКСИ",
        title: "Установите Papago, Kakao T и Uber заранее",
        summary: "Papago переводит меню; для вызова такси в Корее также работает Uber с иностранными аккаунтами.",
        detail: "Используйте режим 'Image' в Papago для перевода меню. В Южной Корее Uber работает совместно с местными такси и удобно поддерживает зарубежные аккаунты и карты.",
        ctaLabel: "Ссылки на приложения",
        image: "./images/tip-taxi.png",
        links: [
          { label: "Naver Papago", url: "https://papago.naver.com/" },
          { label: "Kakao T", url: "https://www.kakaomobility.com/" },
          { label: "Uber Korea", url: "https://www.uber.com/global/en/cities/seoul/" }
        ]
      },
      {
        id: 6,
        category: "emergency",
        badge: "24/7 ПОМОЩЬ",
        title: "Горячая линия для туристов 1330 — круглосуточно",
        summary: "Бесплатная многоязычная справочная, помощь с переводом и поддержка туристов.",
        detail: "Звоните 1330 без кода города в любое время. В экстренных случаях: полиция — 112, пожарная и скорая помощь — 119.",
        ctaLabel: "Сайт туризма Кореи",
        image: "./images/tip-1330.png",
        links: [
          { label: "Visit Korea (Официальный портал)", url: "https://english.visitkorea.or.kr/" }
        ]
      },
      {
        id: 7,
        category: "emergency",
        badge: "ШАГ 1 · СВЯЗЬ В АЭРОПОРТУ",
        title: "Первым делом в Инчхоне: eSIM, SIM-карта или Pocket Wi-Fi",
        summary: "Стойки SKT, KT и LG U+ в аэропорту: расположение в залах и контакты поддержки.",
        detail: "1) eSIM: купите онлайн и отсканируйте QR по Wi-Fi аэропорта. 2) Физическая SIM: обратитесь на стойки SKT, KT или LG U+ с паспортом. 3) Pocket Wi-Fi: удобно для группы, сдаётся при вылете.",
        ctaLabel: "Схема связей и контакты",
        image: "./images/tip-sim.png",
        locationGuide: {
          heading: "Стойки операторов и контакты в аэропорту Инчхон",
          items: [
            { tag: "SK Telecom", place: "T1 1 этаж (рядом с выходами 2–3 и 12–13) / T2 1 этаж", desc: "Поддержка роуминга: +82-2-6343-9000" },
            { tag: "KT Roaming", place: "T1 1 этаж (рядом с выходами 4–5 и 9–10) / T2 1 этаж", desc: "Поддержка роуминга: +82-2-2190-0901" },
            { tag: "LG U+", place: "T1 1 этаж (рядом с выходами 6–8 и 10–11) / T2 1 этаж", desc: "Поддержка роуминга: +82-1544-0010" }
          ]
        },
        links: [
          { label: "Роуминг SKT", url: "https://www.skroaming.com/" },
          { label: "Роуминг KT", url: "https://roaming.kt.com/" },
          { label: "Роуминг LG U+", url: "https://www.lguplus.com/ib-roaming/eng/pc/main" }
        ]
      },
      {
        id: 8,
        category: "transport",
        badge: "ШАГ 2 · АВТОБУС-ЛИМУЗИН",
        title: "Автобусы из Инчхона: маршруты, номера и платформы посадки",
        summary: "Прямые рейсы с 1 этажа в Мёндон, Хондэ, Каннам, а также в Пусан, Тэгу и другие города.",
        detail: "Купите билет с указанием места в кассе или автомате на 1 этаже зала прилёта и выйдите к нужной платформе. Водитель поможет убрать багаж.",
        ctaLabel: "Номера и платформы",
        image: "./images/tip-bus.png",
        locationGuide: {
          heading: "Номера автобусов и платформы (Терминал 1, 1 этаж)",
          items: [
            { tag: "№ 6001 / 6015", place: "Мёндон · Ыльджиро · Тондэмун", desc: "T1 1 этаж, выходы 5B / 11B · интервал 15–20 мин" },
            { tag: "№ 6002", place: "Хондэ (Hongik Univ.) · Синчхон · Чонно", desc: "T1 1 этаж, выход 5B · прямой рейс до района Хондэ" },
            { tag: "№ 6009 / 6000", place: "Каннам · Каросугиль · COEX", desc: "T1 1 этаж, выходы 4A / 7A · быстрый маршрут" },
            { tag: "Межгород", place: "Пусан · Тэгу · Тэджон · Кёнджу · Сокчо", desc: "T1 1 этаж, выходы 11–13 (билеты в междугородней кассе)" }
          ]
        },
        links: [
          { label: "Маршруты автобусов аэропорта", url: "https://www.airport.kr/ap_en/1504/subview.do" },
          { label: "Междугородние автобусы (Bustago)", url: "https://www.bustago.or.kr/" }
        ]
      },
      {
        id: 10,
        category: "transport",
        badge: "ШАГ 2 · АРЕНДА АВТО",
        title: "Аренда авто в Инчхоне: стойки, схема и ссылки на бронь",
        summary: "Получение авто в T1 (1 этаж) и T2 (B1). Обязательно возьмите бумажное МВУ.",
        detail: "На стойке в аэропорту потребуются три оригинала: загранпаспорт, национальные права и бумажная книжка Международного водительского удостоверения (МВУ Женевской конвенции).",
        ctaLabel: "Стойки проката и бронь",
        image: "./images/tip-rentcar.png",
        locationGuide: {
          heading: "Расположение стоек проката авто в аэропорту",
          items: [
            { tag: "Терминал 1", place: "1 этаж, зал прилёта (рядом с выходами 13–14)", desc: "Стойки Lotte Rent-a-Car и SK Rent-a-Car внутри терминала." },
            { tag: "Терминал 2", place: "B1 Транспортный центр (восточное/западное крыло)", desc: "Рядом с залом ожидания автобусов и поездов." }
          ]
        },
        links: [
          { label: "Lotte Rent-a-Car (Официальный сайт)", url: "https://www.lotterentacar.net/hp/eng/reservation/index.do" },
          { label: "SK Rent-a-Car (Официальный сайт)", url: "https://www.skcarrental.com/eng/" }
        ]
      }
    ],
    fx: {
      title: "Курсы валют к KRW (онлайн)",
      subtitle: "Актуальные ориентиры для пересчёта в корейские воны",
      converterLabel: "Быстрый конвертер в KRW",
      amountPlaceholder: "Введите сумму",
      updatedPrefix: "Обновлено:",
      fallbackNote: "Базовый курс (резерв при офлайне)",
      currencies: {
        USD: "Доллар США (USD)",
        RUB: "Российский рубль (RUB)",
        KZT: "Казахстанский тенге (KZT)",
        UZS: "Узбекский сум (UZS)",
        MNT: "Монгольский тугрик (MNT)"
      }
    },
    itineraries: {
      sectionTitle: "Маршруты по регионам Кореи",
      sectionSubtitle: "Сеул, Пусан, Канвондо (Сокчо и восточное побережье), Чеджу, Инчхон, Чолла (Чонджу) и Тэджон.",
      openBtn: "Открыть план по дням",
      plans: [
        {
          id: "seoul-4d",
          badge: "СЕУЛ · 3 НОЧИ / 4 ДНЯ",
          title: "Базовый маршрут по Сеулу за 4 дня",
          summary: "Дворцы, ханоки Букчона, река Хан / Намсан, Хондэ и уличная еда Мёндона.",
          image: "./images/city-seoul.png",
          days: [
            { day: "День 1", title: "Прилёт, карта проезда и Мёндон", detail: "Инчхон → связь и T-money → AREX или автобус в Сеул → вечер в Мёндоне.", image: "./images/tip-bus.png" },
            { day: "День 2", title: "Кёнбоккун, Букчон и Инсадон", detail: "Дворец Кёнбоккун → деревня ханоков Букчон и Иксондон → чайные в Инсадоне.", image: "./images/city-seoul.png" },
            { day: "День 3", title: "Хондэ и река Хан / Намсан", detail: "Хондэ → закат у реки Хан или башня N Seoul Tower.", image: "./images/tip-map.png" },
            { day: "День 4", title: "Сонсудон и выезд в аэропорт", detail: "Кафе и шоурумы Сонсудона → выезд в аэропорт Инчхон.", image: "./images/tip-arex.png" }
          ]
        },
        {
          id: "busan-3d",
          badge: "ПУСАН · 2 НОЧИ / 3 ДНЯ",
          title: "Пусан: побережье и колорит за 3 дня",
          summary: "Хэундэ и береговой поезд, деревня Камчхон, рынок Чагальчхи и Кваналли.",
          image: "./images/city-busan.png",
          days: [
            { day: "День 1", title: "Хэундэ и Blue Line Park", detail: "Береговой поезд от Мипо до Чхонсапхо → прогулка у моря в Хэундэ.", image: "./images/city-busan.png" },
            { day: "День 2", title: "Камчхон и рынок Чагальчхи", detail: "Яркие улочки деревни Камчхон → морепродукты и уличная еда у Чагальчхи.", image: "./images/tip-food.png" },
            { day: "День 3", title: "Кваналли и отъезд", detail: "Вид на мост Кваналли → поезд KTX или вылет из Кимхэ.", image: "./images/city-busan.png" }
          ]
        },
        {
          id: "gangwon-3d",
          badge: "КАНВОНДО (СОКЧО) · 2 НОЧИ / 3 ДНЯ",
          title: "Канвондо: Сокчо и Восточное море за 3 дня",
          summary: "Восточное побережье, рынок Сокчо, горы Сораксан и прибрежные маршруты.",
          image: "./images/city-gangwon.png",
          days: [
            { day: "День 1", title: "Пляж Сокчо, Ёнгымджон и рынок", detail: "Восточное море у пляжа Сокчо → виды у Ёнгымджон → курица такканджон и кальмар на рынке Сокчо.", image: "./images/city-gangwon.png" },
            { day: "День 2", title: "Сораксан и трасса вдоль моря", detail: "Горы Сораксан → живописная дорога вдоль Восточного моря.", image: "./images/tip-rentcar.png" },
            { day: "День 3", title: "Утро у моря и возвращение", detail: "Кофе с видом на море → возвращение в Сеул или поездка дальше.", image: "./images/city-gangwon.png" }
          ]
        },
        {
          id: "jeju-4d",
          badge: "ОСТРОВ ЧЕДЖУ · 3 НОЧИ / 4 ДНЯ",
          title: "Остров Чеджу: природа и берега за 4 дня",
          summary: "Сонсан Ильчульбон, вулканические орымы, западные пляжи и чёрная свинина.",
          image: "./images/city-jeju.png",
          days: [
            { day: "День 1", title: "Прилёт на Чеджу и побережье", detail: "Прилёт в аэропорт Чеджу → прогулка у моря и кафе.", image: "./images/city-jeju.png" },
            { day: "День 2", title: "Пик Сонсан Ильчульбон и восток", detail: "Подъём на Сонсан Ильчульбон → мыс Сопджикоджи и восточное побережье.", image: "./images/city-jeju.png" },
            { day: "День 3", title: "Орымы/чайные поля и запад", detail: "Орымы или чайные плантации Осуллок → закат на западе и корейское BBQ.", image: "./images/tip-food.png" },
            { day: "День 4", title: "Рынок Тонмун и вылет", detail: "Мандарины и сувениры на рынке Тонмун → аэропорт Чеджу.", image: "./images/city-jeju.png" }
          ]
        },
        {
          id: "incheon-2d",
          badge: "ИНЧХОН · 1 НОЧЬ / 2 ДНЯ",
          title: "Инчхон: Чайнатаун и Сондо за 2 дня",
          summary: "Удобно рядом с аэропортом: Чайнатаун, парк Сондо и набережная Вольмидо.",
          image: "./images/city-incheon.png",
          days: [
            { day: "День 1", title: "Чайнатаун и парк Сондо", detail: "Чайнатаун и деревня сказок Сонвольдон → вечер в парке Сондо.", image: "./images/city-incheon.png" },
            { day: "День 2", title: "Побережье и аэропорт Инчхон", detail: "Прогулка у моря → удобный трансфер в аэропорт Инчхон.", image: "./images/tip-arex.png" }
          ]
        },
        {
          id: "jeolla-3d",
          badge: "ЧОЛЛА (ЧОНДЖУ) · 2 НОЧИ / 3 ДНЯ",
          title: "Чолла: деревня ханоков Чонджу и кухня за 3 дня",
          summary: "Регион славится богатой кухней, деревней ханоков Чонджу, Кёнгиджон и рынком Намбу.",
          image: "./images/city-jeolla.png",
          days: [
            { day: "День 1", title: "Ханок-деревня Чонджу и пибимпап", detail: "Прогулка по кварталу ханоков Чонджу → знаменитый чонджуский пибимпап и закуски.", image: "./images/city-jeolla.png" },
            { day: "День 2", title: "Кёнгиджон, Омокдэ и рынок Намбу", detail: "Кёнгиджон и собор Чондон → вид с холма Омокдэ → рынок Намбу.", image: "./images/tip-food.png" },
            { day: "День 3", title: "Чайная церемония и возвращение", detail: "Традиционный чай → возвращение в Сеул.", image: "./images/city-jeolla.png" }
          ]
        },
        {
          id: "daejeon-2d",
          badge: "ТЭДЖОН · 1 НОЧЬ / 2 ДНЯ",
          title: "Тэджон: пекарня Сонсимдан и город за 2 дня",
          summary: "Знаменитая пекарня Сонсимдан, центральный рынок, калькуксу и озеро Тэчхонхо.",
          image: "./images/city-daejeon.png",
          days: [
            { day: "День 1", title: "Пекарня Сонсимдан и рынок", detail: "Знаменитая пекарня Сонсимдан → лапша калькуксу и тубу туручхиги у центрального рынка.", image: "./images/city-daejeon.png" },
            { day: "День 2", title: "Парки / Тэчхонхо и отъезд", detail: "Прогулка в парке или у озера Тэчхонхо → удобный выезд на поезде KTX.", image: "./images/tip-map.png" }
          ]
        }
      ]
    },
    destinations: {
      sectionTitle: "Рекомендуемые места по регионам",
      sectionSubtitle: "Отдельный раздел с ключевыми точками в Сеуле, Пусане, Канвондо, Чеджу, Инчхоне, Чолла и Тэджоне.",
      spots: [
        {
          region: "Сеул",
          title: "Кёнбоккун · Букчон · Хондэ · Мёндон",
          desc: "Дворцы, кварталы ханоков, виды на город и реку, молодёжный Хондэ и уличная еда Мёндона.",
          image: "./images/city-seoul.png"
        },
        {
          region: "Пусан",
          title: "Хэундэ · Blue Line · Камчхон · Чагальчхи",
          desc: "Прибрежный поезд, цветная деревня Камчхон, рынок морепродуктов и мост Кваналли.",
          image: "./images/city-busan.png"
        },
        {
          region: "Канвондо (Сокчо)",
          title: "Пляж Сокчо · Рынок Сокчо · Сораксан",
          desc: "Восточное побережье, морские виды, рынок с закусками и горы Сораксан.",
          image: "./images/city-gangwon.png"
        },
        {
          region: "Остров Чеджу",
          title: "Сонсан Ильчульбон · Орымы · Эволь/Хёпчжэ",
          desc: "Вулканические вершины, бирюзовое море, цитрусовые лакомства и чёрная свинина.",
          image: "./images/city-jeju.png"
        },
        {
          region: "Инчхон",
          title: "Чайнатаун · Парк Сондо · Вольмидо",
          desc: "Удобное направление рядом с аэропортом с историческими улочками и парками у воды.",
          image: "./images/city-incheon.png"
        },
        {
          region: "Чолла (Чонджу)",
          title: "Ханок-деревня Чонджу · Кёнгиджон · Намбу",
          desc: "Регион богатой корейской кухни, традиционных ханоков и колоритных рынков.",
          image: "./images/city-jeolla.png"
        },
        {
          region: "Тэджон",
          title: "Пекарня Сонсимдан · Центральный рынок · Тэчхонхо",
          desc: "Знаменитая пекарня Сонсимдан, блюда из лапши и тофу и удобное сообщение по Корее.",
          image: "./images/city-daejeon.png"
        }
      ]
    },
    budget: {
      sectionTitle: "Цены в Корее, такси по городам и бюджет",
      sectionSubtitle: "Выберите дни, темп поездки и трансфер из аэропорта для расчёта.",
      daysLabel: "Дней в поездке",
      styleLabel: "Стиль поездки (в день)",
      transferLabel: "Трансфер из аэропорта (туда-обратно)",
      currencyLabel: "Валюта пересчёта",
      styles: {
        budget: { label: "Эконом", perDayKrw: 85000, desc: "Уличная еда, курица/простые кафе, метро и автобусы" },
        standard: { label: "Стандарт", perDayKrw: 155000, desc: "Рестораны, кофейни, билеты, иногда такси" },
        comfort: { label: "Комфорт", perDayKrw: 260000, desc: "BBQ и рестораны, больше покупок и такси" }
      },
      transfers: {
        allstop: { label: "Обычный поезд AREX (туда-обратно)", krw: 9500 },
        express: { label: "Экспресс AREX (туда-обратно)", krw: 22000 },
        bus: { label: "Автобус-лимузин (туда-обратно)", krw: 34000 }
      },
      estimatedTotalKrw: "Итого примерно (KRW)",
      perDayAvg: "Расходы по дням",
      transferCostLabel: "Трансфер (туда-обратно)",
      priceBenchmarksTitle: "Ориентировочные цены в Корее",
      benchmarks: [
        { item: "Проезд в метро / автобусе", price: "~₩1,400–₩1,550" },
        { item: "Обед в простом кафе / кимпаб", price: "₩8,000–₩13,000" },
        { item: "Корейская курица (целая порция)", price: "₩18,000–₩24,000" },
        { item: "Кофе (американо / латте)", price: "₩4,500–₩6,500" },
        { item: "Ужин с корейским BBQ (на человека)", price: "₩18,000–₩30,000" }
      ],
      taxiSectionTitle: "Базовый тариф такси по городам (ориентир)",
      taxiNote: "Базовый тариф обычного такси (завит от региона и ночной наценки).",
      taxiFares: [
        { region: "Сеул · Инчхон · Пусан", fare: "₩4,800" },
        { region: "Тэгу", fare: "₩4,500" },
        { region: "Тэджон · Кванджу · Чеджу · Канвондо · Чолла", fare: "₩4,000–₩4,800" }
      ]
    }
  }
};
