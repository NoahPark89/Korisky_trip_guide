const travelData = {
  en: {
    badge: "South Korea First-Timer's Handbook",
    heroTitle: "Experience the Pulse of Korea",
    heroSubtitle: "Essential survival tips, local apps, and smart hacks for your first trip to South Korea.",
    searchPlaceholder: "Search tips (e.g., Subway, T-money, Uber, Papago, AREX)...",
    readMore: "Read Full Guide",
    footer: "© 2026 Korisky Trip Guide. Personal travel guide for South Korea.",
    footerCopyright: "All rights reserved. Personal project content and guides are protected by copyright.",
    footerInquiryLabel: "Sponsorship & Partnership Inquiries:",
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
          { label: "Kakao T (Google Play)", url: "https://play.google.com/store/apps/details?id=com.kakao.taxi" },
          { label: "Kakao T (App Store)", url: "https://apps.apple.com/kr/app/%EC%B9%B4%EC%B9%B4%EC%98%A4-t-%ED%83%9D%EC%8B%9C-%EC%84%B8%EC%B0%A8-%EC%A3%BC%EC%B0%A8-%EB%B0%94%EC%9D%B4%ED%81%AC-%ED%95%AD%EA%B3%B5-%ED%80%B5/id981110422" },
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
        EUR: "Euro (EUR)",
        JPY: "Japanese Yen (JPY)",
        THB: "Thai Baht (THB)",
        MXN: "Mexican Peso (MXN)",
        BRL: "Brazilian Real (BRL)",
        SAR: "Saudi Riyal (SAR)",
        AED: "UAE Dirham (AED)",
        RUB: "Russian Ruble (RUB)",
        KZT: "Kazakhstani Tenge (KZT)",
        UZS: "Uzbekistani Som (UZS)",
        MNT: "Mongolian Tugrik (MNT)"
      }
    },
    itineraries: {
      sectionTitle: "Recommended Itineraries by Region",
      sectionSubtitle: "Explore Seoul, Busan, Gangwon, Jeju, Incheon, Jeolla, and Daejeon with public transit routes and one-way fares.",
      openBtn: "View Day-by-Day Plan",
      transitLabel: "Public Transit",
      fareLabel: "Est. One-Way Fare",
      plans: [
        {
          id: "seoul-4d",
          badge: "SEOUL · 3N 4D",
          title: "Seoul Essential 4-Day Highlights",
          summary: "Gyeongbokgung Palace, Bukchon Hanok Village, Namsan/Han River, Hongdae, and Myeongdong.",
          image: "./images/city-seoul.png",
          days: [
            { day: "Day 1", title: "Arrival, T-money & Myeongdong", detail: "Arrive at Incheon Airport → Pick up eSIM/T-money → Ride AREX or Limousine Bus into Seoul → Explore Myeongdong street food.", transit: "AREX All-Stop / Airport Limousine Bus (6001, 6015) + Subway Line 4 (Myeongdong Stn.)", oneWayFare: "~₩4,750 (AREX+Subway) / ~₩17,000 (Bus)", image: "./images/seoul-day1-myeongdong.gif" },
            { day: "Day 2", title: "Gyeongbokgung, Bukchon & Insadong", detail: "Morning palace visit → Stroll Bukchon Hanok Village & Ikseon-dong → Tea & crafts in Insadong.", transit: "Subway Line 3 (Gyeongbokgung Stn. / Anguk Stn.) or Seoul City Bus (109, 171, 272)", oneWayFare: "~₩1,400–₩1,550", image: "./images/seoul-day2-gyeongbokgung.gif" },
            { day: "Day 3", title: "Hongdae & Han River / Namsan", detail: "Cafes and indie shops in Hongdae → Sunset along the Han River or N Seoul Tower.", transit: "Subway Line 2 (Hongik Univ. Stn.) + Line 4 (Myeongdong Stn.) or City Bus (01A/01B Namsan)", oneWayFare: "~₩1,550–₩1,650", image: "./images/seoul-day3-namsan-hanriver.gif" },
            { day: "Day 4", title: "Seongsu & Airport Departure", detail: "Cafes and trend shops in Seongsu-dong → Head back to Incheon Airport.", transit: "Subway Line 2 (Seongsu Stn.) → AREX or Airport Limousine Bus to Incheon Airport", oneWayFare: "~₩4,750–₩17,000", image: "./images/seoul-day4-seongsu.gif" }
          ]
        },
        {
          id: "busan-3d",
          badge: "BUSAN · 2N 3D",
          title: "Busan Coastal & Culture 3-Day Route",
          summary: "Haeundae Blue Line coastal train, Gamcheon Culture Village, Jagalchi seafood, and Gwangalli.",
          image: "./images/city-busan.png",
          days: [
            { day: "Day 1", title: "Arrival & Haeundae / Blue Line", detail: "Arrive via KTX or flight → Head to Haeundae & Mipo/Cheongsapo coastal area.", transit: "KTX (Seoul Stn. → Busan Stn.) + Busan Subway Line 2 (Haeundae Stn.) or Bus 1003", oneWayFare: "KTX ~₩54,400 / Local Metro & Bus ~₩1,500–₩2,100", image: "./images/busan-day1-haeundae.gif" },
            { day: "Day 2", title: "Gamcheon Village & Jagalchi Market", detail: "Colorful hillside alleys in Gamcheon Culture Village → Fresh seafood & snacks at Jagalchi / BIFF Square.", transit: "Busan Subway Line 1 (Jagalchi Stn.) + Local Bus (Saha 1-1, Seo-gu 2, 2-2)", oneWayFare: "~₩1,500–₩1,600", image: "./images/busan-day2-gamcheon.gif" },
            { day: "Day 3", title: "Gwangalli Bridge View & Departure", detail: "Morning ocean cafe at Gwangalli Beach → Depart via Busan Station or Gimhae Airport.", transit: "Busan Subway Line 2 (Gwangan Stn.) or Busan-Gimhae Light Rail", oneWayFare: "~₩1,500–₩2,100", image: "./images/busan-day3-gwangalli.gif" }
          ]
        },
        {
          id: "gangwon-3d",
          badge: "GANGWON (SOKCHO & EAST COAST) · 2N 3D",
          title: "Gangwon Sokcho & East Coast 3-Day Route",
          summary: "Crisp East Sea beaches, Seorak mountain scenery, Sokcho Jungang Market, and coastal routes.",
          image: "./images/city-gangwon.png",
          days: [
            { day: "Day 1", title: "Sokcho Beach, Yeonggeumjeong & Jungang Market", detail: "East Sea ocean breeze at Sokcho Beach → Sunset view at Yeonggeumjeong → Fried chicken & squid sundae at Jungang Market.", transit: "Intercity/Express Bus to Sokcho + Sokcho City Bus (7, 7-1, 9, 9-1)", oneWayFare: "Sokcho City Bus ~₩1,530 (Card) / ~₩1,700 (Cash)", image: "./images/gangwon-day1-sokcho-beach.gif" },
            { day: "Day 2", title: "Seoraksan National Park & East Coast", detail: "Scenic mountain trails or cable car at Seoraksan → Ride coastal buses along the East Sea.", transit: "Sokcho City Bus (7 or 7-1 toward Seoraksan / East Coast routes)", oneWayFare: "~₩1,530–₩2,500", image: "./images/gangwon-day2-seoraksan.gif" },
            { day: "Day 3", title: "East Sea Sunrise & Return", detail: "Morning walk by the East Sea waves and coastal cafe → Return via intercity bus or train.", transit: "Sokcho City Bus (7, 7-1) → Intercity Bus Terminal", oneWayFare: "~₩1,530 (City Bus)", image: "./images/gangwon-day3-east-coast-morning.gif" }
          ]
        },
        {
          id: "jeju-4d",
          badge: "JEJU ISLAND · 3N 4D",
          title: "Jeju Island Nature & Coast 4-Day Route",
          summary: "Seongsan Ilchulbong, Udo or East/West coast cafes, hallabong citrus treats, and black pork BBQ.",
          image: "./images/city-jeju.png",
          days: [
            { day: "Day 1", title: "Jeju Arrival & Coastal Walk", detail: "Fly into Jeju (CJU) → Coastal cafe & ocean walk along Jeju City coast.", transit: "Jeju City Bus (200-series / 300-series) or Airport Limousine (600, 800)", oneWayFare: "~₩1,150–₩5,500", image: "./images/jeju-day1-jeju-coast.gif" },
            { day: "Day 2", title: "Seongsan Ilchulbong & East Jeju", detail: "Sunrise peak & crater walk at Seongsan Ilchulbong → Seopjikoji & east coast.", transit: "Jeju Trunk/Express Bus (111, 210-series toward Seongsan)", oneWayFare: "~₩1,150–₩3,000", image: "./images/jeju-day2-seongsan-ilchulbong.gif" },
            { day: "Day 3", title: "Hallasan / Oreum & West Jeju", detail: "Volcanic oreum or Osulloc tea fields → Sunset cafes & black pork dinner.", transit: "Jeju Bus (150-series / 250-series / Airport Bus 600)", oneWayFare: "~₩1,150–₩4,500", image: "./images/jeju-day3-jeju-sunset.gif" },
            { day: "Day 4", title: "Dongmun Market & Flight Out", detail: "Local snacks & souvenirs at Dongmun Traditional Market → Head to Jeju Airport.", transit: "Jeju City Bus from Dongmun Market to Jeju Airport (CJU)", oneWayFare: "~₩1,150 (Card) / ~₩1,200 (Cash)", image: "./images/jeju-day4-dongmun-market.gif" }
          ]
        },
        {
          id: "incheon-2d",
          badge: "INCHEON · 1N 2D",
          title: "Incheon Chinatown, Songdo & Coastal 2-Day Route",
          summary: "Easy access near the airport: Chinatown & Jajangmyeon, Songdo Central Park, and Wolmido.",
          image: "./images/city-incheon.png",
          days: [
            { day: "Day 1", title: "Incheon Chinatown & Songdo Central Park", detail: "Explore Incheon Chinatown & Songwol-dong Fairy Tale Village → Evening walk at Songdo Central Park.", transit: "Seoul Subway Line 1 (Incheon Stn.) + Incheon Subway Line 1 (Central Park Stn.) or Bus", oneWayFare: "~₩1,400–₩1,650", image: "./images/incheon-day1-songdo-chinatown.gif" },
            { day: "Day 2", title: "Wolmido / Yeongjong Seaside & Airport", detail: "Seaside walk & seafood lunch → Smooth transfer to Incheon International Airport.", transit: "Incheon Bus (2, 15, 45) + AREX or Airport Bus to Incheon Airport", oneWayFare: "~₩1,500–₩4,500", image: "./images/incheon-day2-seaside-airport.gif" }
          ]
        },
        {
          id: "jeolla-3d",
          badge: "JEOLLA (JEONJU) · 2N 3D",
          title: "Jeolla Food & Jeonju Hanok Village 3-Day Route",
          summary: "Famous across Korea for rich culinary tradition, Jeonju Hanok Village, Gyeonggijeon, and Nambu Market.",
          image: "./images/city-jeolla.png",
          days: [
            { day: "Day 1", title: "Jeonju Hanok Village & Bibimbap Feast", detail: "Stroll traditional hanok roofs in Jeonju Hanok Village → Enjoy authentic Jeonju bibimbap and local dishes.", transit: "Jeonju City Bus from Jeonju Station (Bus 119) or Bus Terminal (Bus 79) to Hanok Village", oneWayFare: "~₩1,650 (Card) / ~₩1,700 (Cash)", image: "./images/jeolla-day1-jeonju-hanok.gif" },
            { day: "Day 2", title: "Gyeonggijeon, Omokdae & Nambu Market", detail: "Visit Gyeonggijeon Shrine & Jeondong Cathedral → View the village from Omokdae → Night market at Nambu Market.", transit: "Jeonju City Bus (79, 119, 508, etc.) or Local Taxi", oneWayFare: "Bus ~₩1,650 / Taxi ~₩7,000–₩8,000", image: "./images/jeolla-day2-nambu-night-market.gif" },
            { day: "Day 3", title: "Jeolla Gourmet Finale & Return", detail: "Morning traditional tea & local specialty shopping → Return to Seoul or travel onward.", transit: "Jeonju City Bus (79, 119) → Jeonju Station / Intercity Terminal", oneWayFare: "~₩1,650 (Card)", image: "./images/jeolla-day3-hanok-tea.gif" }
          ]
        },
        {
          id: "daejeon-2d",
          badge: "DAEJEON · 1N 2D",
          title: "Daejeon Sungsimdang Bakery & City 2-Day Route",
          summary: "Central KTX hub known for iconic bakery Sungsimdang, Jungang Market, and Daecheongho / Expo spots.",
          image: "./images/city-daejeon.png",
          days: [
            { day: "Day 1", title: "Sungsimdang Bread Tour & Jungang Market", detail: "Visit Daejeon's famous bakery Sungsimdang → Taste local kalguksu / dubu-duruchigi near Jungang Market.", transit: "Daejeon Subway Line 1 (Jungangno Stn. / Daejeon Stn.) or Daejeon City Bus", oneWayFare: "~₩1,400–₩1,550", image: "./images/daejeon-day1-sungsimdang.gif" },
            { day: "Day 2", title: "Hanbat Arboretum / Daecheongho & Departure", detail: "Relaxing morning walk in city parks or Daecheongho → Easy KTX/train departure.", transit: "Daejeon City Bus (101, 311, 606, etc.) + Daejeon Subway Line 1", oneWayFare: "~₩1,400–₩1,550", image: "./images/daejeon-day2-daecheongho.gif" }
          ]
        }
      ]
    },
    destinations: {
      sectionTitle: "Recommended Destinations by Region",
      sectionSubtitle: "Explore regional itineraries across Seoul, Busan, Gangwon, Jeju, Incheon, Jeolla, and Daejeon.",
      spots: []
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
    footer: "© 2026 Korisky Trip Guide. 개인 여행 가이드 사이트.",
    footerCopyright: "All rights reserved. 개인 사이트의 콘텐츠 및 여행 가이드 저작권은 보호받습니다.",
    footerInquiryLabel: "협찬 · 제휴 문의:",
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
          { label: "카카오 T (Google Play)", url: "https://play.google.com/store/apps/details?id=com.kakao.taxi" },
          { label: "카카오 T (App Store)", url: "https://apps.apple.com/kr/app/%EC%B9%B4%EC%B9%B4%EC%98%A4-t-%ED%83%9D%EC%8B%9C-%EC%84%B8%EC%B0%A8-%EC%A3%BC%EC%B0%A8-%EB%B0%94%EC%9D%B4%ED%81%AC-%ED%95%AD%EA%B3%B5-%ED%80%B5/id981110422" },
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
        EUR: "유로 (EUR)",
        JPY: "일본 엔 (JPY)",
        THB: "태국 바트 (THB)",
        MXN: "멕시코 페소 (MXN)",
        BRL: "브라질 헤알 (BRL)",
        SAR: "사우디아라비아 리얄 (SAR)",
        AED: "아랍에미리트 디르함 (AED)",
        RUB: "러시아 루블 (RUB)",
        KZT: "카자흐스탄 텡게 (KZT)",
        UZS: "우즈베키스탄 숨 (UZS)",
        MNT: "몽골 투그릭 (MNT)"
      }
    },
    itineraries: {
      sectionTitle: "지역별 추천 여행 일정",
      sectionSubtitle: "서울·부산·강원도(속초·동해안)·제주도·인천·전라도(전주한옥마을·미식)·대전(성심당) 일차별 대중교통 및 편도 예상 요금입니다.",
      openBtn: "일차별 상세 보기",
      transitLabel: "대중교통 이동",
      fareLabel: "예상 편도 요금",
      plans: [
        {
          id: "seoul-4d",
          badge: "서울 · 3박 4일",
          title: "서울 핵심 3박 4일 베스트 일정",
          summary: "경복궁·북촌한옥마을·인사동, 남산/한강 뷰, 홍대 문화와 명동 먹거리까지 도는 기본 코스.",
          image: "./images/city-seoul.png",
          days: [
            { day: "1일차", title: "인천공항 입국 · 교통카드 · 명동 거리", detail: "공항 도착 → 유심/eSIM·티머니 준비 → 공항철도/리무진으로 서울 이동 → 명동 먹거리 탐방.", transit: "공항철도(AREX) 일반열차 또는 공항리무진 버스(6001, 6015번) + 지하철 4호선 명동역", oneWayFare: "공항철도+지하철 약 ₩4,750 / 리무진 약 ₩17,000", image: "./images/seoul-day1-myeongdong.gif" },
            { day: "2일차", title: "경복궁 · 북촌한옥마을 · 인사동/익선동", detail: "오전 경복궁 관람 → 북촌 한옥 골목 및 익선동 카페 투어 → 인사동 찻집·소품 산책.", transit: "지하철 3호선(경복궁역·안국역) 또는 서울시내버스(109, 171, 272번)", oneWayFare: "약 ₩1,400~₩1,550", image: "./images/seoul-day2-gyeongbokgung.gif" },
            { day: "3일차", title: "홍대 감성거리 · 한강 또는 N서울타워", detail: "홍대 소품샵·맛집 투어 → 한강 공원 산책 또는 N서울타워 야경 감상.", transit: "지하철 2호선(홍대입구역) + 4호선(명동역) 또는 남산순환버스(01A·01B번)", oneWayFare: "약 ₩1,550~₩1,650", image: "./images/seoul-day3-namsan-hanriver.gif" },
            { day: "4일차", title: "성수동 투어 · 공항 이동 및 출국", detail: "성수동 카페·팝업 구경 후 공항철도/리무진 버스로 인천공항 이동.", transit: "지하철 2호선(성수역) → 공항철도(AREX) 또는 공항리무진 버스", oneWayFare: "약 ₩4,750~₩17,000", image: "./images/seoul-day4-seongsu.gif" }
          ]
        },
        {
          id: "busan-3d",
          badge: "부산 · 2박 3일",
          title: "부산 바다 & 감성 2박 3일 일정",
          summary: "해운대 블루라인파크 해변열차, 감천문화마을, 자갈치시장 해산물, 광안리 야경 코스.",
          image: "./images/city-busan.png",
          days: [
            { day: "1일차", title: "부산 이동 · 해운대 & 블루라인파크", detail: "KTX 또는 항공으로 부산 이동 → 미포~청사포 해변열차 및 해운대 산책.", transit: "KTX(서울역→부산역) + 부산지하철 2호선(해운대역) 또는 급행버스(1003번)", oneWayFare: "KTX 일반실 편도 약 ₩54,400 / 시내 지하철·버스 약 ₩1,500~₩2,100", image: "./images/busan-day1-haeundae.gif" },
            { day: "2일차", title: "감천문화마을 & 자갈치·BIFF광장", detail: "알록달록한 감천문화마을 골목 투어 → 자갈치시장 회·해산물과 남포동 먹거리.", transit: "부산지하철 1호선(자갈치역) + 마을버스(사하1-1, 서구2, 2-2번)", oneWayFare: "약 ₩1,500~₩1,600", image: "./images/busan-day2-gamcheon.gif" },
            { day: "3일차", title: "광안리 오션뷰 · 귀경 및 출국", detail: "광안대교가 보이는 해변 카페 휴식 → 부산역 KTX 또는 김해공항 이동.", transit: "부산지하철 2호선(광안역) 또는 부산김해경전철", oneWayFare: "약 ₩1,500~₩2,100", image: "./images/busan-day3-gwangalli.gif" }
          ]
        },
        {
          id: "gangwon-3d",
          badge: "강원도(속초·동해안) · 2박 3일",
          title: "강원도 속초 & 동해안 2박 3일 일정",
          summary: "시원한 동해안 바다와 속초중앙시장, 설악산 풍경, 해안 이동을 즐기는 강원도 코스.",
          image: "./images/city-gangwon.png",
          days: [
            { day: "1일차", title: "속초해변 · 영금정 · 속초중앙시장", detail: "탁 트인 동해안 속초해변 산책 → 영금정 바다 전망 → 속초중앙시장 닭강정·오징어순대 투어.", transit: "시외/고속버스로 속초 이동 + 속초시내버스(7, 7-1, 9, 9-1번)", oneWayFare: "속초 시내버스 카드 약 ₩1,530 (현금 ₩1,700)", image: "./images/gangwon-day1-sokcho-beach.gif" },
            { day: "2일차", title: "설악산 국립공원 & 동해안 해안 이동", detail: "설악산 권금성 케이블카 또는 산책 코스 → 동해안 해변 노선 이동.", transit: "속초시내버스(7번 또는 7-1번 설악산·동해안 방면)", oneWayFare: "약 ₩1,530~₩2,500", image: "./images/gangwon-day2-seoraksan.gif" },
            { day: "3일차", title: "동해 바다 산책 · 귀경", detail: "동해안 오션뷰 카페에서 여유로운 아침 → 버스터미널로 이동 후 귀경.", transit: "속초시내버스(7, 7-1번) → 속초시외/고속버스터미널", oneWayFare: "카드 약 ₩1,530", image: "./images/gangwon-day3-east-coast-morning.gif" }
          ]
        },
        {
          id: "jeju-4d",
          badge: "제주도 · 3박 4일",
          title: "제주도 자연 & 해안 3박 4일 일정",
          summary: "성산일출봉, 오름·해변 카페, 흑돼지와 감귤 디저트까지 즐기는 제주 핵심 코스.",
          image: "./images/city-jeju.png",
          days: [
            { day: "1일차", title: "제주 도착 & 해안 산책", detail: "제주공항 도착 → 해안 카페와 바다 산책.", transit: "제주공항 출발 시내버스(200번대·300번대) 또는 공항리무진버스(600, 800번)", oneWayFare: "일반버스 카드 약 ₩1,150 / 공항버스 약 ₩1,300~₩5,500", image: "./images/jeju-day1-jeju-coast.gif" },
            { day: "2일차", title: "성산일출봉 & 동부 제주", detail: "성산일출봉 분화구 산책 → 섭지코지·동부 해안.", transit: "제주 간선·급행버스(111번, 210번대 성산 방면)", oneWayFare: "일반 약 ₩1,150 / 급행 약 ₩2,000~₩3,000", image: "./images/jeju-day2-seongsan-ilchulbong.gif" },
            { day: "3일차", title: "오름/차밭 & 서부 감성 투어", detail: "오름 산책 또는 오설록 티뮤지엄 → 서부 해안 노을과 흑돼지 구이.", transit: "제주 시내·급행버스(150번대·250번대) 또는 공항버스 600번", oneWayFare: "약 ₩1,150~₩4,500", image: "./images/jeju-day3-jeju-sunset.gif" },
            { day: "4일차", title: "동문재래시장 · 제주공항 출국", detail: "동문시장에서 한라봉·감귤 간식과 기념품 쇼핑 후 제주공항 이동.", transit: "동문시장 인근 제주시내버스 → 제주국제공항", oneWayFare: "카드 약 ₩1,150 (현금 ₩1,200)", image: "./images/jeju-day4-dongmun-market.gif" }
          ]
        },
        {
          id: "incheon-2d",
          badge: "인천 · 1박 2일",
          title: "인천 차이나타운 & 송도 1박 2일 일정",
          summary: "공항과 가까워 입국 첫날이나 출국 전날 붙이기 좋은 인천 차이나타운·송도·월미도 코스.",
          image: "./images/city-incheon.png",
          days: [
            { day: "1일차", title: "인천 차이나타운 & 송도 센트럴파크", detail: "차이나타운 짜장면·공갈빵과 송월동 동화마을 구경 → 저녁 송도 센트럴파크 야경 산책.", transit: "수도권전철 1호선(인천역) + 인천지하철 1호선(센트럴파크역) 또는 시내버스", oneWayFare: "약 ₩1,400~₩1,650", image: "./images/incheon-day1-songdo-chinatown.gif" },
            { day: "2일차", title: "월미도/영종 바다 · 인천공항 이동", detail: "바닷가 산책 및 식사 → 인천국제공항으로 편리하게 이동.", transit: "인천시내버스(2, 15, 45번) + 공항철도(AREX) 또는 공항버스", oneWayFare: "약 ₩1,500~₩4,500", image: "./images/incheon-day2-seaside-airport.gif" }
          ]
        },
        {
          id: "jeolla-3d",
          badge: "전라도(전주) · 2박 3일",
          title: "전라도 전주한옥마을 & 미식 2박 3일 일정",
          summary: "전주한옥마을과 경기전·남부시장, 그리고 '맛의 고장' 전라도 음식 매력을 제대로 즐기는 코스.",
          image: "./images/city-jeolla.png",
          days: [
            { day: "1일차", title: "전주한옥마을 산책 & 전주비빔밥 미식", detail: "전통 기와가 이어진 전주한옥마을 골목 탐방 → 전주비빔밥과 정갈한 한정식·전라도 반찬 맛보기.", transit: "전주역 119번 또는 전주시외·고속버스터미널 79번 시내버스 → 한옥마을·전동성당 하차", oneWayFare: "교통카드 약 ₩1,650 (현금 ₩1,700)", image: "./images/jeolla-day1-jeonju-hanok.gif" },
            { day: "2일차", title: "경기전 · 전동성당 · 남부시장 야시장", detail: "경기전과 전동성당 둘러보기 → 오목대에서 한옥마을 전경 감상 → 남부시장 먹거리·청년몰 투어.", transit: "전주시내버스(79, 119, 508번 등) 또는 시내 택시", oneWayFare: "버스 카드 약 ₩1,650 / 택시 약 ₩7,000~₩8,000", image: "./images/jeolla-day2-nambu-night-market.gif" },
            { day: "3일차", title: "전통 찻집 & 전라도 맛집 마무리", detail: "한옥 찻집에서 차 한 잔 → 전라도 특산 음식 맛본 뒤 역·터미널로 이동.", transit: "전주시내버스(79, 119번) → 전주역 또는 버스터미널", oneWayFare: "교통카드 약 ₩1,650", image: "./images/jeolla-day3-hanok-tea.gif" }
          ]
        },
        {
          id: "daejeon-2d",
          badge: "대전 · 1박 2일",
          title: "대전 성심당 & 원도심 1박 2일 일정",
          summary: "전국구 유명 빵집 '성심당' 빵지순례와 중앙시장 칼국수·두부두루치기, 대청호/엑스포 코스.",
          image: "./images/city-daejeon.png",
          days: [
            { day: "1일차", title: "대전 성심당 빵지순례 & 중앙시장 먹방", detail: "대전의 대표 명물 빵집 성심당 방문 → 중앙시장 인근 칼국수·두부두루치기 식사.", transit: "대전지하철 1호선(중앙로역·대전역) 또는 대전시내버스", oneWayFare: "약 ₩1,400~₩1,550", image: "./images/daejeon-day1-sungsimdang.gif" },
            { day: "2일차", title: "도심 공원/대청호 산책 & 이동", detail: "도심 공원이나 대청호 방면 이동으로 여유롭게 마무리 → 대전역·복합터미널에서 귀경.", transit: "대전시내버스(101, 311, 606번 등) 및 대전지하철 1호선", oneWayFare: "약 ₩1,400~₩1,550", image: "./images/daejeon-day2-daecheongho.gif" }
          ]
        }
      ]
    },
    destinations: {
      sectionTitle: "지역별 추천 여행지",
      sectionSubtitle: "환율·일정·예산 섹션과 분리된 전용 공간에서 서울, 부산, 강원도, 제주도, 인천, 전라도, 대전의 일정을 확인해 보세요.",
      spots: []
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
  ja: {
    badge: "初めての韓国旅行ハンドブック",
    heroTitle: "韓国のリアルな鼓動を感じよう",
    heroSubtitle: "初めての韓国旅行に役立つ必須アプリ、交通、マナー、現地ハックをまとめました。",
    searchPlaceholder: "ヒントを検索（例：地下鉄、T-money、Uber、Papago、AREX）...",
    readMore: "詳細を見る",
    footer: "© 2026 Korisky Trip Guide. 個人運営の韓国旅行ガイドサイト。",
    footerCopyright: "All rights reserved. 個人サイトに掲載されたコンテンツおよびガイドの著作権は保護されています。",
    footerInquiryLabel: "協賛・提携に関するお問い合わせ:",
    navTips: "旅行のヒント",
    navPlanner: "為替・日程・予算",
    navDestinations: "地域別おすすめ",
    categories: [
      { id: "all", name: "すべて見る" },
      { id: "apps", name: "必須アプリ" },
      { id: "transport", name: "交通・決済" },
      { id: "food", name: "グルメ・文化" },
      { id: "emergency", name: "通信・緊急連絡" }
    ],
    tips: [
      {
        id: 1,
        category: "apps",
        badge: "重要",
        title: "GoogleマップよりNaver Map・KakaoMapがおすすめ",
        summary: "韓国ではセキュリティ規定の影響で、Googleマップの徒歩・車ルート案内が制限されます。",
        detail: "渡航前に「Naver Map」または「KakaoMap」をインストールしましょう。英語表示に対応し、地下鉄の到着情報や便利な出口番号も確認できます。",
        ctaLabel: "地図リンクを見る",
        image: "./images/tip-map.png",
        links: [
          { label: "Naver Map Web", url: "https://map.naver.com/" },
          { label: "KakaoMap Web", url: "https://map.kakao.com/" }
        ]
      },
      {
        id: 2,
        category: "transport",
        badge: "交通カード",
        title: "空港でのT-money＆WOWPASS購入場所・案内",
        summary: "1枚で地下鉄・バス・コンビニ決済に対応。空港内の販売・発行場所をチェックしましょう。",
        detail: "空港コンビニ（CU、GS25、7-Eleven）でT-moneyを購入してKRW現金でチャージできます。両替と交通・決済を一体化したい場合はWOWPASS端末が便利です。",
        ctaLabel: "場所・マップを見る",
        image: "./images/tip-tmoney.png",
        locationGuide: {
          heading: "仁川空港の購入・発行スポット案内",
          items: [
            { tag: "WOWPASS T1", place: "第1ターミナル · B1空港鉄道改札付近＆1F到着ロビー", desc: "一般列車改札付近や1F 7〜8番ゲート付近のオレンジ色の端末" },
            { tag: "WOWPASS T2", place: "第2ターミナル · B1交通センター", desc: "空港鉄道改札の向かい側エリア" },
            { tag: "T-money", place: "1F到着ロビー＆B1コンビニ（CU・GS25・7-Eleven）", desc: "24時間レジで購入可能、地下鉄駅の券売機で現金チャージ" }
          ]
        },
        links: [
          { label: "WOWPASS 設置場所", url: "https://www.wowpass.io/locations" },
          { label: "T-money 公式サイト", url: "https://pay.tmoney.co.kr/" },
          { label: "仁川空港フロアガイド", url: "https://www.airport.kr/ap_en/1461/subview.do" }
        ]
      },
      {
        id: 3,
        category: "food",
        badge: "食事マナー",
        title: "チップ不要＆テーブルの呼び出しベルを活用",
        summary: "韓国にチップの習慣はなく、おかず（パンチャン）はおかわりできるお店が多いです。",
        detail: "店員さんを呼ぶときはテーブル端の呼び出しボタンを押しましょう。水や追加のおかずは「Self（셀프）」コーナーでセルフサービスの場合もあります。",
        ctaLabel: "マナー詳細を見る",
        image: "./images/tip-food.png"
      },
      {
        id: 4,
        category: "transport",
        badge: "空港鉄道",
        title: "仁川空港〜ソウル市内：AREX直通列車 vs 一般列車",
        summary: "B1交通センターからソウル中心部へ快適アクセス。停車駅と所要時間を比較しましょう。",
        detail: "B1の「Airport Railroad」案内へ進みます。直通列車はソウル駅までノンストップ43分、一般列車は金浦空港・弘大入口・DMCなどの主要駅に停車します。",
        ctaLabel: "列車比較を見る",
        image: "./images/tip-arex.png",
        comparison: {
          heading: "直通列車 vs 一般列車の停車駅比較",
          express: {
            title: "直通列車（Express）",
            tag: "43分・ノンストップ",
            meta: "座席指定・オレンジ",
            stops: "停車駅：仁川空港T1/T2 ↔ ソウル駅のみ（途中停車なし）。"
          },
          allStop: {
            title: "一般列車（All-Stop）",
            tag: "約66分・14駅",
            meta: "T-money利用・ブルー",
            stops: "停車駅：仁川空港T1/T2、雲西、黔岩、桂陽、金浦空港、麻谷ナル、DMC、弘大入口、孔徳、ソウル駅ほか。"
          }
        },
        links: [
          { label: "AREX 公式サイト", url: "https://www.arex.or.kr/" }
        ]
      },
      {
        id: 5,
        category: "apps",
        badge: "翻訳＆タクシー",
        title: "Papago・Kakao T・Uberを事前に準備",
        summary: "Papagoでメニューを翻訳し、Kakao Tや韓国で提携運行するUberでタクシーを呼べます。",
        detail: "Papagoの「画像」翻訳で韓国語メニューをすぐ確認できます。韓国ではUberが現地タクシーと連携しており、海外アカウントやカードでも利用しやすいです。",
        ctaLabel: "アプリリンクを見る",
        image: "./images/tip-taxi.png",
        links: [
          { label: "Naver Papago", url: "https://papago.naver.com/" },
          { label: "Kakao T (Google Play)", url: "https://play.google.com/store/apps/details?id=com.kakao.taxi" },
          { label: "Kakao T (App Store)", url: "https://apps.apple.com/kr/app/%EC%B9%B4%EC%B9%B4%EC%98%A4-t-%ED%83%9D%EC%8B%9C-%EC%84%B8%EC%B0%A8-%EC%A3%BC%EC%B0%A8-%EB%B0%94%EC%9D%B4%ED%81%AC-%ED%95%AD%EA%B3%B5-%ED%80%B5/id981110422" },
          { label: "Uber Korea", url: "https://www.uber.com/global/en/cities/seoul/" }
        ]
      },
      {
        id: 6,
        category: "emergency",
        badge: "24時間対応",
        title: "観光案内・通訳ホットライン「1330」",
        summary: "24時間無料の多言語観光案内、通訳サポート、トラブル相談が利用できます。",
        detail: "困ったときは市外局番なしで1330へ電話できます。緊急時は警察112、消防・救急119へ連絡してください。",
        ctaLabel: "Visit Korea へ",
        image: "./images/tip-1330.png",
        links: [
          { label: "Visit Korea 公式サイト", url: "https://english.visitkorea.or.kr/" }
        ]
      },
      {
        id: 7,
        category: "emergency",
        badge: "STEP 1 · 空港通信",
        title: "仁川空港到着後の通信手段：eSIM・USIM・Wi-Fi",
        summary: "SKT・KT・LG U+のカウンター位置とローミング連絡先を確認しましょう。",
        detail: "1) eSIM：出発前に購入し空港Wi-FiでQR設定。2) 実物USIM：パスポート持参で各社ブースへ。3) ポケットWi-Fi：グループ向けで帰国時に返却。",
        ctaLabel: "カウンター案内を見る",
        image: "./images/tip-sim.png",
        locationGuide: {
          heading: "仁川空港キャリアブース＆連絡先",
          items: [
            { tag: "SK Telecom", place: "T1 1F到着（2〜3・12〜13番出口付近）/ T2 1F", desc: "ローミングセンター：+82-2-6343-9000" },
            { tag: "KT Roaming", place: "T1 1F到着（4〜5・9〜10番出口付近）/ T2 1F", desc: "ローミングセンター：+82-2-2190-0901" },
            { tag: "LG U+", place: "T1 1F到着（6〜8・10〜11番出口付近）/ T2 1F", desc: "ローミングセンター：+82-1544-0010" }
          ]
        },
        links: [
          { label: "SKT ローミング", url: "https://www.skroaming.com/" },
          { label: "KT ローミング", url: "https://roaming.kt.com/" },
          { label: "LG U+ ローミング", url: "https://www.lguplus.com/ib-roaming/eng/pc/main" }
        ]
      },
      {
        id: 8,
        category: "transport",
        badge: "STEP 2 · リムジンバス",
        title: "空港リムジンバス：路線番号・乗り場案内",
        summary: "1F到着乗り場から明洞・弘大・江南や地方都市へ直通バスが運行しています。",
        detail: "1Fのチケットカウンターまたは券売機で乗車券を購入し、指定の乗り場から乗車します。大きな荷物は係員がトランクへ積み込みます。",
        ctaLabel: "バス番号・乗り場を見る",
        image: "./images/tip-bus.png",
        locationGuide: {
          heading: "主な路線番号＆第1ターミナル1F乗り場",
          items: [
            { tag: "6001 / 6015番", place: "明洞・乙支路・東大門方面", desc: "T1 1F 5B / 11B乗り場 · 約15〜20分間隔" },
            { tag: "6002番", place: "弘大・新村・鐘路方面", desc: "T1 1F 5B乗り場 · 弘大エリアへ直通" },
            { tag: "6009 / 6000番", place: "江南駅・カロスキル・COEX方面", desc: "T1 1F 4A / 7A乗り場 · 奥林大路経由" },
            { tag: "市外バス", place: "釜山・大邱・大田・慶州・束草など", desc: "T1 1F 11〜13番ゲート付近（窓口で座席券購入）" }
          ]
        },
        links: [
          { label: "仁川空港バス案内", url: "https://www.airport.kr/ap_en/1504/subview.do" },
          { label: "市外バス予約（Bustago）", url: "https://www.bustago.or.kr/" }
        ]
      },
      {
        id: 10,
        category: "transport",
        badge: "STEP 2 · レンタカー",
        title: "仁川空港レンタカー：デスク場所＆国際運転免許証",
        summary: "T1 1F・T2 B1で手続き可能。原本の国際運転免許証（IDP）が必須です。",
        detail: "受取時は「パスポート＋日本の運転免許証＋ジュネーブ条約に基づく国際運転免許証（冊子原本）」の3点が必要です。デジタル表示やコピーは利用できません。",
        ctaLabel: "レンタカー案内を見る",
        image: "./images/tip-rentcar.png",
        locationGuide: {
          heading: "仁川空港レンタカーデスク案内",
          items: [
            { tag: "第1ターミナル", place: "1F到着ロビー（13〜14番ゲート付近）", desc: "Lotte Rent-a-Car・SK Rent-a-Carカウンター" },
            { tag: "第2ターミナル", place: "B1交通センター（東側・西側）", desc: "鉄道・バス乗り場近くのレンタカー案内窓口" }
          ]
        },
        links: [
          { label: "Lotte Rent-a-Car", url: "https://www.lotterentacar.net/hp/eng/reservation/index.do" },
          { label: "SK Rent-a-Car", url: "https://www.skcarrental.com/eng/" }
        ]
      }
    ],
    fx: {
      title: "リアルタイム為替レート → KRW",
      subtitle: "旅行者向けの基準レートとクイック換算ツール",
      converterLabel: "ウォン簡単換算",
      amountPlaceholder: "金額を入力",
      updatedPrefix: "更新:",
      fallbackNote: "基準レート（オフライン時フォールバック）",
      currencies: {
        USD: "米ドル (USD)",
        EUR: "ユーロ (EUR)",
        JPY: "日本円 (JPY)",
        THB: "タイバーツ (THB)",
        MXN: "メキシコペソ (MXN)",
        BRL: "ブラジルレアル (BRL)",
        SAR: "サウジアラビアリヤル (SAR)",
        AED: "UAEディルハム (AED)",
        RUB: "ロシアルーブル (RUB)",
        KZT: "カザフスタンテンゲ (KZT)",
        UZS: "ウズベキスタンスム (UZS)",
        MNT: "モンゴルトゥグルグ (MNT)"
      }
    },
    itineraries: {
      sectionTitle: "地域別おすすめ旅行プラン",
      sectionSubtitle: "ソウル・釜山・江原道・済州島・仁川・全羅道・大田のモデルコースと交通・片道目安運賃です。",
      openBtn: "日別プランを見る",
      transitLabel: "公共交通機関",
      fareLabel: "片道目安運賃",
      plans: [
        {
          id: "seoul-4d",
          badge: "ソウル · 3泊4日",
          title: "ソウル王道3泊4日ハイライト",
          summary: "景福宮・北村韓屋村・仁寺洞、漢江／南山、弘大、明洞グルメを巡る基本コース。",
          image: "./images/city-seoul.png",
          days: [
            { day: "1日目", title: "到着・交通カード・明洞散策", detail: "仁川空港到着 → eSIM/T-money準備 → AREXまたはリムジンバスで市内へ → 明洞で食べ歩き。", transit: "AREX一般列車または空港リムジンバス（6001・6015）＋地下鉄4号線 明洞駅", oneWayFare: "AREX+地下鉄 約₩4,750 / バス 約₩17,000", image: "./images/seoul-day1-myeongdong.gif" },
            { day: "2日目", title: "景福宮・北村韓屋村・仁寺洞／益善洞", detail: "午前に景福宮 → 北村韓屋村と益善洞カフェ → 仁寺洞で雑貨・お茶時間。", transit: "地下鉄3号線（景福宮駅・安国駅）または市内バス（109・171・272）", oneWayFare: "約₩1,400〜₩1,550", image: "./images/seoul-day2-gyeongbokgung.gif" },
            { day: "3日目", title: "弘大＆漢江またはNソウルタワー", detail: "弘大ショッピング＆グルメ → 漢江公園またはNソウルタワーの夜景。", transit: "地下鉄2号線（弘大入口駅）＋4号線（明洞駅）または南山循環バス（01A/01B）", oneWayFare: "約₩1,550〜₩1,650", image: "./images/seoul-day3-namsan-hanriver.gif" },
            { day: "4日目", title: "聖水洞巡り＆帰国移動", detail: "聖水洞のカフェやショップを楽しんだあと仁川空港へ移動。", transit: "地下鉄2号線（聖水駅） → AREXまたは空港リムジンバスで仁川空港へ", oneWayFare: "約₩4,750〜₩17,000", image: "./images/seoul-day4-seongsu.gif" }
          ]
        },
        {
          id: "busan-3d",
          badge: "釜山 · 2泊3日",
          title: "釜山シーサイド＆カルチャー2泊3日",
          summary: "海雲台ブルーラインパーク、甘川文化村、チャガルチ市場の海鮮、広安里ビーチ。",
          image: "./images/city-busan.png",
          days: [
            { day: "1日目", title: "釜山到着＆海雲台・ブルーライン", detail: "KTXまたは飛行機で釜山へ → 尾浦〜青沙浦の海岸列車と海雲台エリア。", transit: "KTX（ソウル駅→釜山駅）＋釜山地下鉄2号線（海雲台駅）またはバス1003", oneWayFare: "KTX 約₩54,400 / 市内地下鉄・バス 約₩1,500〜₩2,100", image: "./images/busan-day1-haeundae.gif" },
            { day: "2日目", title: "甘川文化村＆チャガルチ・BIFF広場", detail: "カラフルな甘川文化村の路地散策 → チャガルチ市場の海鮮と南浦洞グルメ。", transit: "釜山地下鉄1号線（チャガルチ駅）＋マウルバス（沙下1-1・西区2・2-2）", oneWayFare: "約₩1,500〜₩1,600", image: "./images/busan-day2-gamcheon.gif" },
            { day: "3日目", title: "広安里ビュー＆帰路", detail: "広安大橋を望む海辺カフェで休憩 → 釜山駅または金海空港へ。", transit: "釜山地下鉄2号線（広安駅）または釜山-金海軽電鉄", oneWayFare: "約₩1,500〜₩2,100", image: "./images/busan-day3-gwangalli.gif" }
          ]
        },
        {
          id: "gangwon-3d",
          badge: "江原道（束草・東海岸）· 2泊3日",
          title: "江原道 束草＆東海岸2泊3日",
          summary: "東海岸の海、雪岳山、束草中央市場、海岸沿いルートを楽しむプラン。",
          image: "./images/city-gangwon.png",
          days: [
            { day: "1日目", title: "束草海水浴場・永郎湖／永金亭・中央市場", detail: "束草ビーチで海風を感じ、束草中央市場でタッカンジョンやイカスンデを満喫。", transit: "市外/高速バスで束草へ ＋ 束草市内バス（7・7-1・9・9-1）", oneWayFare: "市内バス カード約₩1,530（現金₩1,700）", image: "./images/gangwon-day1-sokcho-beach.gif" },
            { day: "2日目", title: "雪岳山国立公園＆東海岸ルート", detail: "雪岳山の散策やロープウェイ → 東海岸沿いのバス移動。", transit: "束草市内バス（7番または7-1番 雪岳山・東海岸方面）", oneWayFare: "約₩1,530〜₩2,500", image: "./images/gangwon-day2-seoraksan.gif" },
            { day: "3日目", title: "朝の海辺散策＆移動", detail: "オーシャンビューカフェで過ごしたあとバスターミナルから移動。", transit: "束草市内バス（7・7-1） → 市外/高速バスターミナル", oneWayFare: "カード約₩1,530", image: "./images/gangwon-day3-east-coast-morning.gif" }
          ]
        },
        {
          id: "jeju-4d",
          badge: "済州島 · 3泊4日",
          title: "済州島ネイチャー＆コースト3泊4日",
          summary: "城山日出峰、オルムや海辺カフェ、ハルラボン、黒豚BBQを楽しむ4日間。",
          image: "./images/city-jeju.png",
          days: [
            { day: "1日目", title: "済州到着＆海辺ウォーク", detail: "済州空港到着 → 海岸沿いのカフェと散策。", transit: "済州市内バス（200番台・300番台）または空港リムジン（600・800）", oneWayFare: "約₩1,150〜₩5,500", image: "./images/jeju-day1-jeju-coast.gif" },
            { day: "2日目", title: "城山日出峰＆東部エリア", detail: "城山日出峰の散策 → 渉地可支など東部海岸。", transit: "済州幹線・急行バス（111・210番台 城山方面）", oneWayFare: "約₩1,150〜₩3,000", image: "./images/jeju-day2-seongsan-ilchulbong.gif" },
            { day: "3日目", title: "オルム／茶畑＆西部サンセット", detail: "オルムやオソルロック茶畑 → 西部エリアで夕日と黒豚ディナー。", transit: "済州バス（150番台・250番台）または空港バス600番", oneWayFare: "約₩1,150〜₩4,500", image: "./images/jeju-day3-jeju-sunset.gif" },
            { day: "4日目", title: "東門市場＆済州空港へ", detail: "東門市場でお土産や柑橘スイーツを購入 → 済州空港へ。", transit: "東門市場周辺の済州市内バス → 済州国際空港", oneWayFare: "カード約₩1,150（現金₩1,200）", image: "./images/jeju-day4-dongmun-market.gif" }
          ]
        },
        {
          id: "incheon-2d",
          badge: "仁川 · 1泊2日",
          title: "仁川チャイナタウン＆松島1泊2日",
          summary: "空港近くで移動しやすいチャイナタウン、松島セントラルパーク、月尾島コース。",
          image: "./images/city-incheon.png",
          days: [
            { day: "1日目", title: "仁川チャイナタウン＆松島セントラルパーク", detail: "チャイナタウンや松月洞童話村 → 夜は松島セントラルパークを散策。", transit: "地下鉄1号線（仁川駅）＋仁川地下鉄1号線（セントラルパーク駅）またはバス", oneWayFare: "約₩1,400〜₩1,650", image: "./images/incheon-day1-songdo-chinatown.gif" },
            { day: "2日目", title: "海辺エリア＆仁川空港へ", detail: "海辺で過ごしたあと仁川国際空港へスムーズに移動。", transit: "仁川市内バス（2・15・45）＋AREXまたは空港バス", oneWayFare: "約₩1,500〜₩4,500", image: "./images/incheon-day2-seaside-airport.gif" }
          ]
        },
        {
          id: "jeolla-3d",
          badge: "全羅道（全州）· 2泊3日",
          title: "全羅道 全州韓屋村＆グルメ2泊3日",
          summary: "全州韓屋村、慶基殿、南部市場、そして豊かな郷土料理を味わう旅。",
          image: "./images/city-jeolla.png",
          days: [
            { day: "1日目", title: "全州韓屋村＆全州ビビンバ", detail: "全州韓屋村の街並みを散策 → 全州ビビンバと郷土料理を堪能。", transit: "全州駅から119番またはバスターミナルから79番市内バス → 韓屋村方面", oneWayFare: "交通カード約₩1,650（現金₩1,700）", image: "./images/jeolla-day1-jeonju-hanok.gif" },
            { day: "2日目", title: "慶基殿・梧木台＆南部市場", detail: "慶基殿や殿洞聖堂 → 梧木台から眺望 → 南部市場の屋台や青年モール。", transit: "全州市内バス（79・119・508など）またはタクシー", oneWayFare: "バス 約₩1,650 / タクシー 約₩7,000〜₩8,000", image: "./images/jeolla-day2-nambu-night-market.gif" },
            { day: "3日目", title: "伝統茶＆帰路", detail: "韓屋カフェでお茶を楽しんだあと駅・ターミナルへ。", transit: "全州市内バス（79・119） → 全州駅／バスターミナル", oneWayFare: "カード約₩1,650", image: "./images/jeolla-day3-hanok-tea.gif" }
          ]
        },
        {
          id: "daejeon-2d",
          badge: "大田 · 1泊2日",
          title: "大田 聖心堂ベーカリー＆市内1泊2日",
          summary: "有名ベーカリー「聖心堂（ソンシムダン）」、中央市場のカルグクス、大清湖／エキスポ周辺。",
          image: "./images/city-daejeon.png",
          days: [
            { day: "1日目", title: "聖心堂パン巡り＆中央市場", detail: "大田の名店「聖心堂」へ → 中央市場周辺でカルグクスや豆腐ドゥルチギ。", transit: "大田地下鉄1号線（中央路駅・大田駅）または市内バス", oneWayFare: "約₩1,400〜₩1,550", image: "./images/daejeon-day1-sungsimdang.gif" },
            { day: "2日目", title: "公園／大清湖散策＆出発", detail: "市内公園や大清湖周辺でゆったり過ごしたあと大田駅・複合ターミナルへ。", transit: "大田市内バス（101・311・606など）＋大田地下鉄1号線", oneWayFare: "約₩1,400〜₩1,550", image: "./images/daejeon-day2-daecheongho.gif" }
          ]
        }
      ]
    },
    destinations: {
      sectionTitle: "地域別おすすめ旅行先",
      sectionSubtitle: "ソウル・釜山・江原道・済州島・仁川・全羅道・大田のプランを確認できます。",
      spots: []
    },
    budget: {
      sectionTitle: "韓国の物価・都市別タクシー初乗り＆予算計算",
      sectionSubtitle: "日数・旅のスタイル・空港移動手段を選ぶと目安予算を計算できます。",
      daysLabel: "旅行日数（日）",
      styleLabel: "1日のスタイル",
      transferLabel: "空港送迎（往復）",
      currencyLabel: "換算通貨",
      styles: {
        budget: { label: "節約バックパッカー", perDayKrw: 85000, desc: "屋台・チキン・定食、地下鉄やバス中心" },
        standard: { label: "スタンダード快適", perDayKrw: 155000, desc: "レストラン・カフェ・入場料・時々タクシー" },
        comfort: { label: "ゆったりプレミアム", perDayKrw: 260000, desc: "焼肉・外食多め、ショッピングやタクシー活用" }
      },
      transfers: {
        allstop: { label: "AREX一般列車（往復）", krw: 9500 },
        express: { label: "AREX直通列車（往復）", krw: 22000 },
        bus: { label: "空港リムジンバス（往復）", krw: 34000 }
      },
      estimatedTotalKrw: "目安合計（KRW）",
      perDayAvg: "日別食費・交通・観光",
      transferCostLabel: "空港往復交通費",
      priceBenchmarksTitle: "現地の参考価格",
      benchmarks: [
        { item: "地下鉄・市内バス初乗り", price: "約₩1,400〜₩1,550" },
        { item: "カジュアル食事・キンパ・ビビンバ", price: "₩8,000〜₩13,000" },
        { item: "韓国チキン（1羽目安）", price: "₩18,000〜₩24,000" },
        { item: "カフェ アメリカーノ／ラテ", price: "₩4,500〜₩6,500" },
        { item: "韓国BBQディナー（1人目安）", price: "₩18,000〜₩30,000" }
      ],
      taxiSectionTitle: "都市別タクシー初乗り運賃（目安）",
      taxiNote: "中型タクシーの初乗り運賃目安です（改定や深夜割増により変動する場合があります）。",
      taxiFares: [
        { region: "ソウル・仁川・釜山", fare: "₩4,800" },
        { region: "大邱", fare: "₩4,500" },
        { region: "大田・光州・済州・江原・全羅", fare: "₩4,000〜₩4,800" }
      ]
    }
  },
  th: {
    badge: "คู่มือเที่ยวเกาหลีสำหรับมือใหม่",
    heroTitle: "สัมผัสจังหวะชีวิตของเกาหลี",
    heroSubtitle: "ทริคเอาตัวรอด แอปท้องถิ่น การเดินทาง และวัฒนธรรมสำคัญสำหรับทริปแรกในเกาหลีใต้",
    searchPlaceholder: "ค้นหาทริค (เช่น รถไฟฟ้า, T-money, Uber, Papago, AREX)...",
    readMore: "ดูรายละเอียด",
    footer: "© 2026 Korisky Trip Guide เว็บไซต์คู่มือเที่ยวเกาหลีส่วนตัว",
    footerCopyright: "All rights reserved. เนื้อหาและคู่มือในเว็บไซต์ส่วนตัวนี้ได้รับการคุ้มครองลิขสิทธิ์",
    footerInquiryLabel: "ติดต่อสปอนเซอร์และพันธมิตร:",
    navTips: "ทริคท่องเที่ยว",
    navPlanner: "เรทเงิน · แพลน · งบประมาณ",
    navDestinations: "สถานที่แนะนำตามภูมิภาค",
    categories: [
      { id: "all", name: "ทั้งหมด" },
      { id: "apps", name: "แอปที่ต้องมี" },
      { id: "transport", name: "การเดินทาง & การจ่ายเงิน" },
      { id: "food", name: "อาหาร & วัฒนธรรม" },
      { id: "emergency", name: "เน็ต & ฉุกเฉิน" }
    ],
    tips: [
      {
        id: 1,
        category: "apps",
        badge: "สำคัญมาก",
        title: "เลี่ยง Google Maps แล้วใช้ Naver Map หรือ KakaoMap",
        summary: "การนำทางเดินเท้าและขับรถใน Google Maps มีข้อจำกัดในเกาหลีใต้เนื่องจากกฎหมายด้านความปลอดภัย",
        detail: "ดาวน์โหลด 'Naver Map' หรือ 'KakaoMap' ก่อนเดินทาง มีเมนูภาษาอังกฤษ บอกเวลารถไฟใต้ดินเรียลไทม์ และหมายเลขทางออกที่แม่นยำ",
        ctaLabel: "เปิดลิงก์แผนที่",
        image: "./images/tip-map.png",
        links: [
          { label: "Naver Map Web", url: "https://map.naver.com/" },
          { label: "KakaoMap Web", url: "https://map.kakao.com/" }
        ]
      },
      {
        id: 2,
        category: "transport",
        badge: "บัตรโดยสาร",
        title: "จุดซื้อบัตร T-money และ WOWPASS ที่สนามบิน",
        summary: "แตะเดียวใช้ได้ทั้งรถไฟใต้ดิน รถบัส และร้านสะดวกซื้อ พร้อมจุดตั้งตู้และจุดจำหน่ายในสนามบิน",
        detail: "ซื้อบัตร T-money ได้ที่ร้านสะดวกซื้อในสนามบิน (CU, GS25, 7-Eleven) และเติมเงินสดวอน หากต้องการแลกเงิน + ใช้จ่าย + เดินทางในใบเดียว สามารถใช้ตู้ WOWPASS ได้",
        ctaLabel: "ดูจุดตั้งและแผนที่",
        image: "./images/tip-tmoney.png",
        locationGuide: {
          heading: "จุดซื้อและออกบัตรในสนามบินอินชอน",
          items: [
            { tag: "WOWPASS T1", place: "อาคาร 1 · ชั้น B1 ทางเข้า AREX และชั้น 1 ผู้โดยสารขาเข้า", desc: "ตู้สีส้มใกล้ทางเข้า AREX All-Stop และแถวประตู 7–8" },
            { tag: "WOWPASS T2", place: "อาคาร 2 · ชั้น B1 ศูนย์คมนาคม", desc: "อยู่ฝั่งตรงข้ามประตูตรวจตั๋วรถไฟ AREX" },
            { tag: "T-money", place: "ชั้น 1 ผู้โดยสารขาเข้า และชั้น B1 ร้านสะดวกซื้อ (CU / GS25 / 7-Eleven)", desc: "ซื้อได้ที่เคาน์เตอร์ตลอด 24 ชม. และเติมเงินสดที่ตู้สถานีรถไฟใต้ดิน" }
          ]
        },
        links: [
          { label: "จุดตั้งตู้ WOWPASS", url: "https://www.wowpass.io/locations" },
          { label: "เว็บทางการ T-money", url: "https://pay.tmoney.co.kr/" },
          { label: "ผังสนามบินอินชอน", url: "https://www.airport.kr/ap_en/1461/subview.do" }
        ]
      },
      {
        id: 3,
        category: "food",
        badge: "มารยาทบนโต๊ะอาหาร",
        title: "ไม่ต้องให้ทิป และกดปุ่มเรียกพนักงานที่โต๊ะ",
        summary: "ร้านอาหารในเกาหลีไม่มีธรรมเนียมให้ทิป และเครื่องเคียง (บันชัน) เติมได้ในหลายร้าน",
        detail: "กดปุ่มเล็กๆ ที่ขอบโต๊ะเมื่อต้องการเรียกพนักงาน ส่วนน้ำดื่มและเครื่องเคียงเพิ่มเติมมักเป็นแบบบริการตัวเองที่มุม 'Self (셀프)'",
        ctaLabel: "อ่านทริคมารยาท",
        image: "./images/tip-food.png"
      },
      {
        id: 4,
        category: "transport",
        badge: "รถไฟสนามบิน",
        title: "จากสนามบินอินชอนเข้าโซล: AREX ด่วน vs รถไฟธรรมดา",
        summary: "เดินทางจากชั้น B1 เข้าเมืองโซลแบบไม่ติดรถไฟ เปรียบเทียบสถานีจอดของรถไฟด่วนและรถไฟธรรมดา",
        detail: "เดินตามป้าย 'Airport Railroad' ลงไปชั้น B1 รถไฟด่วน (Express) วิ่งตรงถึงสถานีโซลใน 43 นาที ส่วนรถไฟธรรมดา (All-Stop) จอดหลายสถานีหลักรวมถึงสนามบินกิมโปและฮงแด",
        ctaLabel: "เปรียบเทียบรถไฟ",
        image: "./images/tip-arex.png",
        comparison: {
          heading: "เปรียบเทียบสถานีจอด: Express vs All-Stop",
          express: {
            title: "รถไฟด่วน (Express)",
            tag: "43 นาที · ไม่จอดกลางทาง",
            meta: "ระบุที่นั่ง · โลโก้สีส้ม",
            stops: "จอดเฉพาะ: สนามบินอินชอน T1/T2 ↔ สถานีโซล"
          },
          allStop: {
            title: "รถไฟธรรมดา (All-Stop)",
            tag: "~66 นาที · 14 สถานี",
            meta: "แตะ T-money · โลโก้สีฟ้า",
            stops: "จอด: สนามบินอินชอน T1/T2, อุนซอ, กอมอัม, กเยยัง, สนามบินกิมโป, มากกนารู, DMC, ฮงแด (Hongik Univ.), กงด็อก, สถานีโซล"
          }
        },
        links: [
          { label: "เว็บทางการ AREX", url: "https://www.arex.or.kr/" }
        ]
      },
      {
        id: 5,
        category: "apps",
        badge: "แปลภาษา & แท็กซี่",
        title: "ติดตั้ง Papago, Kakao T และ Uber ก่อนเดินทาง",
        summary: "ใช้ Papago สแกนแปลเมนูอาหาร และเรียกแท็กซี่ผ่าน Kakao T หรือ Uber ที่เชื่อมกับแท็กซี่ท้องถิ่นในเกาหลี",
        detail: "ใช้โหมด 'Image' ของ Papago ส่องเมนูภาษาเกาหลีได้ทันที ในเกาหลีใต้ Uber ทำงานร่วมกับแท็กซี่ท้องถิ่นและรองรับบัญชี/บัตรต่างประเทศได้สะดวก",
        ctaLabel: "ลิงก์แอปและทริคเรียกแท็กซี่",
        image: "./images/tip-taxi.png",
        links: [
          { label: "Naver Papago", url: "https://papago.naver.com/" },
          { label: "Kakao T (Google Play)", url: "https://play.google.com/store/apps/details?id=com.kakao.taxi" },
          { label: "Kakao T (App Store)", url: "https://apps.apple.com/kr/app/%EC%B9%B4%EC%B9%B4%EC%98%A4-t-%ED%83%9D%EC%8B%9C-%EC%84%B8%EC%B0%A8-%EC%A3%BC%EC%B0%A8-%EB%B0%94%EC%9D%B4%ED%81%AC-%ED%95%AD%EA%B3%B5-%ED%80%B5/id981110422" },
          { label: "Uber Korea", url: "https://www.uber.com/global/en/cities/seoul/" }
        ]
      },
      {
        id: 6,
        category: "emergency",
        badge: "ช่วยเหลือ 24 ชม.",
        title: "โทร 1330 สายด่วนช่วยเหลือนักท่องเที่ยวและล่ามฟรี",
        summary: "บริการข้อมูลท่องเที่ยว ล่ามหลายภาษา และช่วยเหลือนักท่องเที่ยวตลอด 24 ชั่วโมง",
        detail: "โทร 1330 ได้โดยไม่ต้องกดรหัสพื้นที่ หากเป็นเหตุฉุกเฉิน: ตำรวจโทร 112, ดับเพลิงและรถพยาบาลโทร 119",
        ctaLabel: "ไปที่ Visit Korea",
        image: "./images/tip-1330.png",
        links: [
          { label: "Visit Korea (ทางการ)", url: "https://english.visitkorea.or.kr/" }
        ]
      },
      {
        id: 7,
        category: "emergency",
        badge: "ขั้นตอน 1 · เน็ตสนามบิน",
        title: "จุดแรกที่สนามบินอินชอน: eSIM, ซิมการ์ด หรือ Pocket Wi-Fi",
        summary: "ดูจุดตั้งเคาน์เตอร์และเบอร์ติดต่อของ SKT, KT และ LG U+ ในสนามบิน",
        detail: "1) eSIM: ซื้อออนไลน์ล่วงหน้าและสแกน QR ด้วย Wi-Fi สนามบิน 2) ซิมจริง: ใช้พาสปอร์ตที่บูธ SKT, KT หรือ LG U+ 3) Pocket Wi-Fi: เหมาะสำหรับไปเป็นกลุ่มและคืนก่อนบินกลับ",
        ctaLabel: "ดูจุดตั้งและเบอร์ติดต่อ",
        image: "./images/tip-sim.png",
        locationGuide: {
          heading: "บูธผู้ให้บริการและเบอร์ติดต่อที่สนามบินอินชอน",
          items: [
            { tag: "SK Telecom", place: "T1 ชั้น 1 ขาเข้า (ใกล้ประตู 2–3 และ 12–13) / T2 ชั้น 1", desc: "ศูนย์โรมมิ่ง: +82-2-6343-9000" },
            { tag: "KT Roaming", place: "T1 ชั้น 1 ขาเข้า (ใกล้ประตู 4–5 และ 9–10) / T2 ชั้น 1", desc: "ศูนย์โรมมิ่ง: +82-2-2190-0901" },
            { tag: "LG U+", place: "T1 ชั้น 1 ขาเข้า (ใกล้ประตู 6–8 และ 10–11) / T2 ชั้น 1", desc: "ศูนย์โรมมิ่ง: +82-1544-0010" }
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
        badge: "ขั้นตอน 2 · รถบัสลีมูซีน",
        title: "รถบัสลีมูซีนสนามบิน: สายรถ หมายเลข และชานชาลา",
        summary: "รถบัสตรงจากชั้น 1 ไปยังมยองดง ฮงแด กังนัม และเมืองต่างจังหวัด",
        detail: "ซื้อตั๋วที่เคาน์เตอร์หรือตู้จำหน่ายตั๋วชั้น 1 แล้วเดินออกไปที่หมายเลขชานชาลา พนักงานจะช่วยเก็บกระเป๋าใต้ท้องรถ",
        ctaLabel: "ดูหมายเลขรถและชานชาลา",
        image: "./images/tip-bus.png",
        locationGuide: {
          heading: "หมายเลขรถบัสหลักและชานชาลา T1 ชั้น 1",
          items: [
            { tag: "สาย 6001 / 6015", place: "มยองดง · อึลจีโร · ทงแดมุน", desc: "T1 ชั้น 1 ชานชาลา 5B / 11B · ออกทุก 15–20 นาที" },
            { tag: "สาย 6002", place: "ฮงแด (Hongik Univ.) · ชินชน · จงโน", desc: "T1 ชั้น 1 ชานชาลา 5B · ตรงสู่ย่านฮงแด" },
            { tag: "สาย 6009 / 6000", place: "สถานีกังนัม · คาโรซูกิล · COEX", desc: "T1 ชั้น 1 ชานชาลา 4A / 7A · วิ่งด่วนตามถนนโอลิมปิก" },
            { tag: "รถบัสระหว่างเมือง", place: "ปูซาน · แดกู · แดจอน · คยองจู · ซกโช", desc: "T1 ชั้น 1 ประตู 11–13 (ซื้อตั๋วระบุที่นั่งที่ห้องจำหน่ายตั๋ว)" }
          ]
        },
        links: [
          { label: "คู่มือรถบัสสนามบินอินชอน", url: "https://www.airport.kr/ap_en/1504/subview.do" },
          { label: "จองรถบัสระหว่างเมือง (Bustago)", url: "https://www.bustago.or.kr/" }
        ]
      },
      {
        id: 10,
        category: "transport",
        badge: "ขั้นตอน 2 · เช่ารถ",
        title: "เช่ารถที่สนามบินอินชอน: จุดรับรถและใบขับขี่สากล (IDP)",
        summary: "รับรถได้ที่ T1 ชั้น 1 หรือ T2 ชั้น B1 ต้องใช้ใบขับขี่สากลแบบเล่มกระดาษตัวจริง",
        detail: "ยื่นเอกสารตัวจริง 3 อย่างที่เคาน์เตอร์: พาสปอร์ต, ใบขับขี่ประเทศต้นทาง และใบขับขี่สากลตามอนุสัญญาเจนีวา (เล่มกระดาษ) ไม่รับไฟล์ดิจิทัลหรือสำเนา",
        ctaLabel: "จุดรับรถและการจอง",
        image: "./images/tip-rentcar.png",
        locationGuide: {
          heading: "ตำแหน่งเคาน์เตอร์รถเช่าในสนามบิน",
          items: [
            { tag: "อาคาร 1", place: "ชั้น 1 ผู้โดยสารขาเข้า (ใกล้ประตู 13–14)", desc: "เคาน์เตอร์ Lotte Rent-a-Car และ SK Rent-a-Car ภายในอาคาร" },
            { tag: "อาคาร 2", place: "ชั้น B1 ศูนย์คมนาคม (ฝั่งตะวันออก/ตะวันตก)", desc: "อยู่ใกล้โถงรอรถไฟและรถบัส" }
          ]
        },
        links: [
          { label: "Lotte Rent-a-Car", url: "https://www.lotterentacar.net/hp/eng/reservation/index.do" },
          { label: "SK Rent-a-Car", url: "https://www.skcarrental.com/eng/" }
        ]
      }
    ],
    fx: {
      title: "เรทแลกเปลี่ยนเรียลไทม์ → KRW",
      subtitle: "เรทอ้างอิงสำหรับนักเดินทางและเครื่องคำนวณเงินวอน",
      converterLabel: "แปลงเป็นเงินวอนด่วน",
      amountPlaceholder: "กรอกจำนวนเงิน",
      updatedPrefix: "อัปเดต:",
      fallbackNote: "เรทอ้างอิง (กรณีออฟไลน์)",
      currencies: {
        USD: "ดอลลาร์สหรัฐ (USD)",
        EUR: "ยูโร (EUR)",
        JPY: "เยนญี่ปุ่น (JPY)",
        THB: "บาทไทย (THB)",
        MXN: "เปโซเม็กซิโก (MXN)",
        BRL: "เรียลบราซิล (BRL)",
        SAR: "ริยาลซาอุดีอาระเบีย (SAR)",
        AED: "เดอร์แฮมสหรัฐอาหรับเอมิเรตส์ (AED)",
        RUB: "รูเบิลรัสเซีย (RUB)",
        KZT: "เทงเจคาซัคสถาน (KZT)",
        UZS: "ซอมอุซเบกิสถาน (UZS)",
        MNT: "ทูกรีกมองโกเลีย (MNT)"
      }
    },
    itineraries: {
      sectionTitle: "แผนเที่ยวแนะนำตามภูมิภาค",
      sectionSubtitle: "ดูแพลนเที่ยวโซล ปูซาน คังวอน เชจู อินชอน ชอลลา และแทจอน พร้อมเส้นทางรถสาธารณะและค่าโดยสารเที่ยวเดียวโดยประมาณ",
      openBtn: "ดูแผนรายวัน",
      transitLabel: "รถสาธารณะ",
      fareLabel: "ค่าโดยสารเที่ยวเดียวโดยประมาณ",
      plans: [
        {
          id: "seoul-4d",
          badge: "โซล · 3 คืน 4 วัน",
          title: "ไฮไลต์โซล 4 วันสำหรับมือใหม่",
          summary: "พระราชวังเคียงบก หมู่บ้านฮันอกบุกชอน แม่น้ำฮัน/นัมซาน ฮงแด และสตรีทฟู้ดมยองดง",
          image: "./images/city-seoul.png",
          days: [
            { day: "วันที่ 1", title: "ถึงเกาหลี รับ T-money และเดินเล่นมยองดง", detail: "ถึงอินชอน → เตรียมซิม/T-money → นั่ง AREX หรือรถบัสเข้าโซล → เดินเล่นหาของกินที่มยองดง", transit: "AREX All-Stop หรือรถบัสลีมูซีน (6001, 6015) + รถไฟใต้ดินสาย 4 สถานีมยองดง", oneWayFare: "AREX+ใต้ดิน ~₩4,750 / รถบัส ~₩17,000", image: "./images/seoul-day1-myeongdong.gif" },
            { day: "วันที่ 2", title: "เคียงบกคุง บุกชอน และอินซาดง/อิกซอนดง", detail: "เที่ยวพระราชวังช่วงเช้า → เดินเล่นหมู่บ้านฮันอกบุกชอนและอิกซอนดง → จิบชาและชมงานฝีมือที่อินซาดง", transit: "รถไฟใต้ดินสาย 3 (สถานีเคียงบกคุง / อันกุก) หรือรถเมล์โซล (109, 171, 272)", oneWayFare: "~₩1,400–₩1,550", image: "./images/seoul-day2-gyeongbokgung.gif" },
            { day: "วันที่ 3", title: "ฮงแด และแม่น้ำฮันหรือ N Seoul Tower", detail: "เดินคาเฟ่และร้านเก๋ๆ ที่ฮงแด → ชมวิวพระอาทิตย์ตกริมแม่น้ำฮันหรือ N Seoul Tower", transit: "รถไฟใต้ดินสาย 2 (ฮงแด) + สาย 4 (มยองดง) หรือรถเมล์ขึ้นนัมซาน (01A/01B)", oneWayFare: "~₩1,550–₩1,650", image: "./images/seoul-day3-namsan-hanriver.gif" },
            { day: "วันที่ 4", title: "ซองซูดง และเดินทางกลับสนามบิน", detail: "เดินเล่นคาเฟ่และร้านค้าที่ซองซูดง → เดินทางไปสนามบินอินชอน", transit: "รถไฟใต้ดินสาย 2 (สถานีซองซู) → AREX หรือรถบัสลีมูซีนไปสนามบินอินชอน", oneWayFare: "~₩4,750–₩17,000", image: "./images/seoul-day4-seongsu.gif" }
          ]
        },
        {
          id: "busan-3d",
          badge: "ปูซาน · 2 คืน 3 วัน",
          title: "ปูซานสายทะเลและวัฒนธรรม 3 วัน",
          summary: "รถไฟเลียบชายฝั่งแฮอึนแด หมู่บ้านวัฒนธรรมคัมชอน อาหารทะเลจากัลชี และควังอัลลี",
          image: "./images/city-busan.png",
          days: [
            { day: "วันที่ 1", title: "เดินทางถึงปูซาน & แฮอึนแด / Blue Line", detail: "นั่ง KTX หรือบินมาปูซาน → เที่ยวโซนแฮอึนแดและรถไฟเลียบชายฝั่งมิโพ–ชองซาโพ", transit: "KTX (สถานีโซล→สถานีปูซาน) + รถไฟใต้ดินปูซานสาย 2 (สถานีแฮอึนแด) หรือรถเมล์ 1003", oneWayFare: "KTX ~₩54,400 / รถไฟใต้ดิน·รถเมล์ในเมือง ~₩1,500–₩2,100", image: "./images/busan-day1-haeundae.gif" },
            { day: "วันที่ 2", title: "หมู่บ้านคัมชอน & ตลาดจากัลชี / BIFF", detail: "เดินถ่ายรูปตรอกสีสันสดใสที่หมู่บ้านคัมชอน → กินอาหารทะเลที่จากัลชีและย่านนัมโพดง", transit: "รถไฟใต้ดินปูซานสาย 1 (สถานีจากัลชี) + รถเมล์เล็กท้องถิ่น", oneWayFare: "~₩1,500–₩1,600", image: "./images/busan-day2-gamcheon.gif" },
            { day: "วันที่ 3", title: "วิวสะพานควังอัลลี & เดินทางกลับ", detail: "นั่งคาเฟ่วิวทะเลที่หาดควังอัลลี → เดินทางต่อที่สถานีปูซานหรือสนามบินกิมแฮ", transit: "รถไฟใต้ดินปูซานสาย 2 (สถานีกวังอัน) หรือรถไฟฟ้ารางเบาปูซาน–กิมแฮ", oneWayFare: "~₩1,500–₩2,100", image: "./images/busan-day3-gwangalli.gif" }
          ]
        },
        {
          id: "gangwon-3d",
          badge: "คังวอน (ซกโช & ทะเลตะวันออก) · 2 คืน 3 วัน",
          title: "คังวอน ซกโช และทะเลตะวันออก 3 วัน",
          summary: "ชายหาดทะเลตะวันออก ตลาดกลางซกโช อุทยานซอรัคซาน และเส้นทางเลียบชายฝั่ง",
          image: "./images/city-gangwon.png",
          days: [
            { day: "วันที่ 1", title: "หาดซกโช ยองกึมจอง และตลาดกลางซกโช", detail: "เดินเล่นรับลมทะเลที่หาดซกโช → ชมวิวที่ยองกึมจอง → ชิมไก่ทอดและซุนแดปลาหมึกที่ตลาดกลางซกโช", transit: "รถบัสระหว่างเมืองไปซกโช + รถเมล์ซกโช (7, 7-1, 9, 9-1)", oneWayFare: "รถเมล์ซกโช บัตร ~₩1,530 (เงินสด ₩1,700)", image: "./images/gangwon-day1-sokcho-beach.gif" },
            { day: "วันที่ 2", title: "อุทยานซอรัคซาน & ชายฝั่งทะเลตะวันออก", detail: "เดินชมธรรมชาติหรือขึ้นกระเช้าที่ซอรัคซาน → นั่งรถเลียบชายฝั่งทะเลตะวันออก", transit: "รถเมล์ซกโช (สาย 7 หรือ 7-1 ไปทางซอรัคซาน / ชายฝั่ง)", oneWayFare: "~₩1,530–₩2,500", image: "./images/gangwon-day2-seoraksan.gif" },
            { day: "วันที่ 3", title: "เดินเล่นริมทะเลตอนเช้า & เดินทางกลับ", detail: "แวะคาเฟ่วิวทะเลช่วงเช้า → เดินทางกลับจากสถานีขนส่ง", transit: "รถเมล์ซกโช (สาย 7, 7-1) → สถานีขนส่งซกโช", oneWayFare: "บัตร ~₩1,530", image: "./images/gangwon-day3-east-coast-morning.gif" }
          ]
        },
        {
          id: "jeju-4d",
          badge: "เกาะเชจู · 3 คืน 4 วัน",
          title: "เกาะเชจู ธรรมชาติและชายฝั่ง 4 วัน",
          summary: "ซองซานอิลชุลบลุง โอรึม คาเฟ่ริมทะเล ขนมส้มฮัลลาบง และหมูดำย่าง",
          image: "./images/city-jeju.png",
          days: [
            { day: "วันที่ 1", title: "ถึงเชจู & เดินเล่นริมทะเล", detail: "บินถึงสนามบินเชจู → เดินเล่นริมทะเลและนั่งคาเฟ่", transit: "รถเมล์เชจู (สาย 200 / 300) หรือรถบัสสนามบิน (600, 800)", oneWayFare: "~₩1,150–₩5,500", image: "./images/jeju-day1-jeju-coast.gif" },
            { day: "วันที่ 2", title: "ซองซานอิลชุลบลุง & เชจูฝั่งตะวันออก", detail: "เดินขึ้นซองซานอิลชุลบลุง → เที่ยวซอบจีโคจีและชายฝั่งตะวันออก", transit: "รถเมล์สายหลัก/ด่วนเชจู (111, สาย 210 ไปซองซาน)", oneWayFare: "~₩1,150–₩3,000", image: "./images/jeju-day2-seongsan-ilchulbong.gif" },
            { day: "วันที่ 3", title: "โอรึม/ไร่ชา & เชจูฝั่งตะวันตก", detail: "เดินโอรึมหรือไร่ชาโอซุลลอก → ชมพระอาทิตย์ตกฝั่งตะวันตกและกินหมูดำ", transit: "รถเมล์เชจู (สาย 150 / 250) หรือรถบัสสนามบิน 600", oneWayFare: "~₩1,150–₩4,500", image: "./images/jeju-day3-jeju-sunset.gif" },
            { day: "วันที่ 4", title: "ตลาดดงมุน & บินกลับ", detail: "ซื้อขนมส้มและของฝากที่ตลาดดงมุน → ไปสนามบินเชจู", transit: "รถเมล์เชจูจากตลาดดงมุน → สนามบินนานาชาติเชจู", oneWayFare: "บัตร ~₩1,150 (เงินสด ₩1,200)", image: "./images/jeju-day4-dongmun-market.gif" }
          ]
        },
        {
          id: "incheon-2d",
          badge: "อินชอน · 1 คืน 2 วัน",
          title: "อินชอน ไชน่าทาวน์ และซงโด 2 วัน",
          summary: "เดินทางสะดวกใกล้สนามบิน: ไชน่าทาวน์ สวนซงโดเซ็นทรัลพาร์ค และวอลมีโด",
          image: "./images/city-incheon.png",
          days: [
            { day: "วันที่ 1", title: "ไชน่าทาวน์อินชอน & ซงโดเซ็นทรัลพาร์ค", detail: "เดินเล่นไชน่าทาวน์และหมู่บ้านเทพนิยายซงวอลดง → ชมวิวเย็นที่ซงโดเซ็นทรัลพาร์ค", transit: "รถไฟใต้ดินสาย 1 (สถานีอินชอน) + รถไฟใต้ดินอินชอนสาย 1 (Central Park) หรือรถเมล์", oneWayFare: "~₩1,400–₩1,650", image: "./images/incheon-day1-songdo-chinatown.gif" },
            { day: "วันที่ 2", title: "ชายฝั่งทะเล & ไปสนามบินอินชอน", detail: "เดินเล่นริมทะเล → เดินทางต่อไปยังสนามบินนานาชาติอินชอน", transit: "รถเมล์อินชอน (2, 15, 45) + AREX หรือรถบัสสนามบิน", oneWayFare: "~₩1,500–₩4,500", image: "./images/incheon-day2-seaside-airport.gif" }
          ]
        },
        {
          id: "jeolla-3d",
          badge: "ชอลลา (ชอนจู) · 2 คืน 3 วัน",
          title: "ชอลลา หมู่บ้านฮันอกชอนจูและของอร่อย 3 วัน",
          summary: "โดดเด่นเรื่องอาหารอร่อย หมู่บ้านฮันอกชอนจู คยองกีจอน และตลาดนัมบู",
          image: "./images/city-jeolla.png",
          days: [
            { day: "วันที่ 1", title: "หมู่บ้านฮันอกชอนจู & บิบิมบับต้นตำรับ", detail: "เดินชมหลังคากระเบื้องโบราณในหมู่บ้านฮันอกชอนจู → ลองชิมบิบิมบับชอนจูและสำรับท้องถิ่น", transit: "รถเมล์ชอนจูจากสถานีชอนจู (สาย 119) หรือสถานีขนส่ง (สาย 79) ไปหมู่บ้านฮันอก", oneWayFare: "บัตร ~₩1,650 (เงินสด ₩1,700)", image: "./images/jeolla-day1-jeonju-hanok.gif" },
            { day: "วันที่ 2", title: "คยองกีจอน โอมกแด & ตลาดนัมบู", detail: "ชมคยองกีจอนและโบสถ์ชอนดง → มุมสูงที่โอมกแด → เดินเล่นตลาดนัมบู", transit: "รถเมล์ชอนจู (79, 119, 508) หรือแท็กซี่ในเมือง", oneWayFare: "รถเมล์ ~₩1,650 / แท็กซี่ ~₩7,000–₩8,000", image: "./images/jeolla-day2-nambu-night-market.gif" },
            { day: "วันที่ 3", title: "โรงน้ำชาและเดินทางกลับ", detail: "จิบชาแบบดั้งเดิม → เดินทางไปสถานีรถไฟหรือสถานีขนส่ง", transit: "รถเมล์ชอนจู (79, 119) → สถานีชอนจู / สถานีขนส่ง", oneWayFare: "บัตร ~₩1,650", image: "./images/jeolla-day3-hanok-tea.gif" }
          ]
        },
        {
          id: "daejeon-2d",
          badge: "แทจอน · 1 คืน 2 วัน",
          title: "แทจอน เบเกอรี่ซองซิมดังและตัวเมือง 2 วัน",
          summary: "ตามรอยร้านเบเกอรี่ชื่อดัง 'ซองซิมดัง' ตลาดกลาง คัลกุกซู และทะเลสาบแทชองโฮ",
          image: "./images/city-daejeon.png",
          days: [
            { day: "วันที่ 1", title: "สายเบเกอรี่ซองซิมดัง & ตลาดกลางแทจอน", detail: "แวะร้านเบเกอรี่ซองซิมดัง → กินคัลกุกซูและเต้าหู้ผัดซอสใกล้ตลาดกลาง", transit: "รถไฟใต้ดินแทจอนสาย 1 (สถาน Jungangno / Daejeon) หรือรถเมล์แทจอน", oneWayFare: "~₩1,400–₩1,550", image: "./images/daejeon-day1-sungsimdang.gif" },
            { day: "วันที่ 2", title: "สวนในเมือง/ทะเลสาบแทชองโฮ & เดินทางกลับ", detail: "เดินเล่นพักผ่อนที่สวนหรือทะเลสาบแทชองโฮ → เดินทางกลับที่สถานีแทจอน", transit: "รถเมล์แทจอน (101, 311, 606) และรถไฟใต้ดินสาย 1", oneWayFare: "~₩1,400–₩1,550", image: "./images/daejeon-day2-daecheongho.gif" }
          ]
        }
      ]
    },
    destinations: {
      sectionTitle: "สถานที่แนะนำตามภูมิภาค",
      sectionSubtitle: "ดูแพลนเที่ยวโซล ปูซาน คังวอน เชจู อินชอน ชอลลา และแทจอน",
      spots: []
    },
    budget: {
      sectionTitle: "ค่าครองชีพในเกาหลี ค่าแท็กซี่ และคำนวณงบ",
      sectionSubtitle: "เลือกจำนวนวัน สไตล์การเที่ยว และรถรับส่งสนามบินเพื่อคำนวณงบโดยประมาณ",
      daysLabel: "จำนวนวันเที่ยว (วัน)",
      styleLabel: "สไตล์การเที่ยวต่อวัน",
      transferLabel: "เดินทางไป-กลับสนามบิน",
      currencyLabel: "สกุลเงินที่แสดง",
      styles: {
        budget: { label: "ประหยัด / แบ็กแพ็ก", perDayKrw: 85000, desc: "สตรีทฟู้ด ไก่ทอด ร้านอาหารทั่วไป เน้นรถไฟใต้ดินและรถเมล์" },
        standard: { label: "มาตรฐานสบายๆ", perDayKrw: 155000, desc: "ร้านอาหาร คาเฟ่ ค่าเข้าชม และแท็กซี่บ้างบางช่วง" },
        comfort: { label: "พรีเมียมจัดเต็ม", perDayKrw: 260000, desc: "ปิ้งย่างและร้านอาหาร ช้อปปิ้ง แท็กซี่ และทัวร์สะดวกสบาย" }
      },
      transfers: {
        allstop: { label: "AREX All-Stop (ไป-กลับ)", krw: 9500 },
        express: { label: "AREX Express (ไป-กลับ)", krw: 22000 },
        bus: { label: "รถบัสลีมูซีนสนามบิน (ไป-กลับ)", krw: 34000 }
      },
      estimatedTotalKrw: "งบประมาณรวมโดยประมาณ (KRW)",
      perDayAvg: "ค่ากิน·เที่ยว·เดินทางรายวัน",
      transferCostLabel: "ค่าเดินทางไป-กลับสนามบิน",
      priceBenchmarksTitle: "ราคาสินค้าและบริการอ้างอิง",
      benchmarks: [
        { item: "ค่าโดยสารเริ่มต้นรถไฟใต้ดิน/รถเมล์", price: "~₩1,400–₩1,550" },
        { item: "อาหารจานเดียว / คิมบับ / บิบิมบับ", price: "₩8,000–₩13,000" },
        { item: "ไก่ทอดเกาหลี (ทั้งตัวโดยประมาณ)", price: "₩18,000–₩24,000" },
        { item: "กาแฟ อเมริกาโน่ / ลำเต้", price: "₩4,500–₩6,500" },
        { item: "ปิ้งย่างเกาหลีมื้อเย็น (ต่อคน)", price: "₩18,000–₩30,000" }
      ],
      taxiSectionTitle: "ค่าแท็กซี่เริ่มต้นตามเมือง (อ้างอิง)",
      taxiNote: "ราคาเริ่มต้นแท็กซี่มาตรฐานโดยประมาณ (อาจเปลี่ยนแปลงตามประกาศท้องถิ่นและค่าบริการกลางคืน)",
      taxiFares: [
        { region: "โซล · อินชอน · ปูซาน", fare: "₩4,800" },
        { region: "แดกู", fare: "₩4,500" },
        { region: "แทจอน · กวางจู · เชจู · คังวอน · ชอลลา", fare: "₩4,000–₩4,800" }
      ]
    }
  },
  es: {
    badge: "Guía para quienes viajan a Corea por primera vez",
    heroTitle: "Siente el pulso de Corea",
    heroSubtitle: "Consejos esenciales, apps locales y trucos prácticos para tu primer viaje a Corea del Sur.",
    searchPlaceholder: "Buscar consejos (ej. Metro, T-money, Uber, Papago, AREX)...",
    readMore: "Leer guía completa",
    footer: "© 2026 Korisky Trip Guide. Sitio personal de guías de viaje por Corea del Sur.",
    footerCopyright: "Todos los derechos reservados. El contenido y las guías de este sitio personal están protegidos por derechos de autor.",
    footerInquiryLabel: "Consultas de patrocinio y alianzas:",
    navTips: "Consejos",
    navPlanner: "Tipo de cambio · Rutas · Presupuesto",
    navDestinations: "Destinos por región",
    categories: [
      { id: "all", name: "Ver todo" },
      { id: "apps", name: "Apps esenciales" },
      { id: "transport", name: "Transporte y pagos" },
      { id: "food", name: "Comida y cultura" },
      { id: "emergency", name: "Internet y emergencias" }
    ],
    tips: [
      {
        id: 1,
        category: "apps",
        badge: "CRÍTICO",
        title: "Deja Google Maps — Usa Naver Map o KakaoMap",
        summary: "En Corea del Sur, la navegación a pie y en coche de Google Maps es limitada por normativas locales.",
        detail: "Descarga 'Naver Map' o 'KakaoMap' antes de llegar. Ambas tienen interfaz en inglés, horarios de metro en tiempo real y salidas exactas.",
        ctaLabel: "Abrir enlaces de mapas",
        image: "./images/tip-map.png",
        links: [
          { label: "Naver Map Web", url: "https://map.naver.com/" },
          { label: "KakaoMap Web", url: "https://map.kakao.com/" }
        ]
      },
      {
        id: 2,
        category: "transport",
        badge: "TARJETA DE TRANSPORTE",
        title: "Dónde comprar T-money y WOWPASS en el aeropuerto",
        summary: "Un solo toque para metro, autobuses y tiendas de conveniencia. Revisa puntos en el aeropuerto.",
        detail: "Compra una tarjeta T-money en tiendas de conveniencia (CU, GS25, 7-Eleven) y recárgala con efectivo en KRW. Si buscas cambio + transporte + prepago, usa un quiosco WOWPASS.",
        ctaLabel: "Ver ubicaciones y mapa",
        image: "./images/tip-tmoney.png",
        locationGuide: {
          heading: "Puntos de compra y emisión en el aeropuerto de Incheon",
          items: [
            { tag: "WOWPASS T1", place: "Terminal 1 · B1 acceso AREX y 1.ª planta (llegadas)", desc: "Quioscos naranjas cerca del tren AREX All-Stop y puertas 7–8." },
            { tag: "WOWPASS T2", place: "Terminal 2 · B1 centro de transporte", desc: "Frente a los torniquetes del tren AREX." },
            { tag: "T-money", place: "1.ª planta y B1 tiendas de conveniencia (CU / GS25 / 7-Eleven)", desc: "Venta 24 h en caja y recarga con efectivo en máquinas del metro." }
          ]
        },
        links: [
          { label: "Ubicaciones WOWPASS", url: "https://www.wowpass.io/locations" },
          { label: "Guía oficial T-money", url: "https://pay.tmoney.co.kr/" },
          { label: "Mapa del aeropuerto de Incheon", url: "https://www.airport.kr/ap_en/1461/subview.do" }
        ]
      },
      {
        id: 3,
        category: "food",
        badge: "CULTURA",
        title: "Sin propinas y usa el botón de llamada en la mesa",
        summary: "No se acostumbra dejar propina en Corea y los acompañamientos (banchan) suelen repetirse.",
        detail: "Pulsa el botón en el borde de la mesa para llamar al personal. El agua y los acompañamientos extra suelen estar en la barra 'Self (셀프)'.",
        ctaLabel: "Ver etiqueta local",
        image: "./images/tip-food.png"
      },
      {
        id: 4,
        category: "transport",
        badge: "TREN AEROPUERTO",
        title: "De Incheon a Seúl: AREX Express vs. All-Stop",
        summary: "Conexión directa desde B1 al centro de Seúl. Compara paradas del tren exprés y del regular.",
        detail: "Sigue las señales 'Airport Railroad' hacia B1. El tren Express va directo a la estación de Seúl en 43 min; el All-Stop para en Gimpo, Hongdae, DMC y más.",
        ctaLabel: "Comparar trenes",
        image: "./images/tip-arex.png",
        comparison: {
          heading: "Paradas: Express vs. All-Stop",
          express: {
            title: "Tren Exprés (Express)",
            tag: "43 min · Sin paradas intermedias",
            meta: "Asiento asignado · Logo naranja",
            stops: "Paradas: Incheon T1/T2 ↔ Estación de Seúl únicamente."
          },
          allStop: {
            title: "Tren Regular (All-Stop)",
            tag: "~66 min · 14 estaciones",
            meta: "Tarjeta T-money · Logo azul",
            stops: "Paradas: Incheon T1/T2, Unseo, Geomam, Gyeyang, Aeropuerto de Gimpo, Magongnaru, DMC, Hongdae (Hongik Univ.), Gongdeok, Estación de Seúl."
          }
        },
        links: [
          { label: "Sitio oficial de AREX", url: "https://www.arex.or.kr/" }
        ]
      },
      {
        id: 5,
        category: "apps",
        badge: "TRADUCCIÓN Y TAXI",
        title: "Instala Papago, Kakao T y Uber antes de llegar",
        summary: "Papago traduce menús; Kakao T y Uber (integrado con taxis locales en Corea) facilitan moverse.",
        detail: "Usa el modo 'Image' de Papago para traducir cartas al instante. En Corea, Uber opera con taxis locales y admite cuentas y tarjetas internacionales.",
        ctaLabel: "Enlaces de apps y taxi",
        image: "./images/tip-taxi.png",
        links: [
          { label: "Naver Papago", url: "https://papago.naver.com/" },
          { label: "Kakao T (Google Play)", url: "https://play.google.com/store/apps/details?id=com.kakao.taxi" },
          { label: "Kakao T (App Store)", url: "https://apps.apple.com/kr/app/%EC%B9%B4%EC%B9%B4%EC%98%A4-t-%ED%83%9D%EC%8B%9C-%EC%84%B8%EC%B0%A8-%EC%A3%BC%EC%B0%A8-%EB%B0%94%EC%9D%B4%ED%81%AC-%ED%95%AD%EA%B3%B5-%ED%80%B5/id981110422" },
          { label: "Uber Korea", url: "https://www.uber.com/global/en/cities/seoul/" }
        ]
      },
      {
        id: 6,
        category: "emergency",
        badge: "AYUDA 24/7",
        title: "Llama al 1330 para asistencia e interpretación turística 24/7",
        summary: "Información turística gratuita en varios idiomas, traducción y apoyo al viajero.",
        detail: "Marca 1330 sin prefijo a cualquier hora. Para emergencias: Policía 112, Bomberos y ambulancia 119.",
        ctaLabel: "Ir a Visit Korea",
        image: "./images/tip-1330.png",
        links: [
          { label: "Visit Korea (Oficial)", url: "https://english.visitkorea.or.kr/" }
        ]
      },
      {
        id: 7,
        category: "emergency",
        badge: "PASO 1 · CONEXIÓN",
        title: "Al llegar a Incheon: eSIM, SIM física o Pocket Wi-Fi",
        summary: "Mostradores de SKT, KT y LG U+ en el aeropuerto. Revisa ubicaciones y teléfonos.",
        detail: "1) eSIM: cómprala antes de volar y activa el QR con el Wi-Fi del aeropuerto. 2) SIM física: acude a SKT, KT o LG U+ con tu pasaporte. 3) Pocket Wi-Fi: ideal en grupo, se devuelve al salir.",
        ctaLabel: "Mostradores y contactos",
        image: "./images/tip-sim.png",
        locationGuide: {
          heading: "Mostradores de operadoras y contacto en Incheon",
          items: [
            { tag: "SK Telecom", place: "T1 1.ª planta (puertas 2–3 y 12–13) / T2 1.ª planta", desc: "Centro de roaming: +82-2-6343-9000" },
            { tag: "KT Roaming", place: "T1 1.ª planta (puertas 4–5 y 9–10) / T2 1.ª planta", desc: "Centro de roaming: +82-2-2190-0901" },
            { tag: "LG U+", place: "T1 1.ª planta (puertas 6–8 y 10–11) / T2 1.ª planta", desc: "Centro de roaming: +82-1544-0010" }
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
        badge: "PASO 2 · AUTOBÚS LIMOUSINE",
        title: "Autobuses desde Incheon: rutas, números y andenes",
        summary: "Buses directos desde la 1.ª planta a Myeongdong, Hongdae, Gangnam y ciudades regionales.",
        detail: "Compra tu billete en taquilla o máquina en la 1.ª planta y dirígete al andén indicado. El personal guarda el equipaje en la bodega.",
        ctaLabel: "Números de bus y andenes",
        image: "./images/tip-bus.png",
        locationGuide: {
          heading: "Números de autobús y andenes (Terminal 1, 1.ª planta)",
          items: [
            { tag: "Bus 6001 / 6015", place: "Myeongdong · Euljiro · Dongdaemun", desc: "T1 1.ª planta andenes 5B / 11B · cada 15–20 min" },
            { tag: "Bus 6002", place: "Hongdae (Hongik Univ.) · Sinchon · Jongno", desc: "T1 1.ª planta andén 5B · directo a Hongdae" },
            { tag: "Bus 6009 / 6000", place: "Gangnam · Garosugil · COEX", desc: "T1 1.ª planta andenes 4A / 7A · ruta rápida" },
            { tag: "Interurbano", place: "Busan · Daegu · Daejeon · Gyeongju · Sokcho", desc: "T1 1.ª planta puertas 11–13 (billete con asiento en taquilla)" }
          ]
        },
        links: [
          { label: "Guía de buses de Incheon", url: "https://www.airport.kr/ap_en/1504/subview.do" },
          { label: "Buses interurbanos (Bustago)", url: "https://www.bustago.or.kr/" }
        ]
      },
      {
        id: 10,
        category: "transport",
        badge: "PASO 2 · ALQUILER DE COCHE",
        title: "Alquilar coche en Incheon: mostradores y permiso internacional (IDP)",
        summary: "Recogida en T1 (1.ª planta) o T2 (B1). Es obligatorio llevar el IDP físico.",
        detail: "Presenta tres documentos físicos en el mostrador: pasaporte, licencia de conducir de tu país y el folleto físico del Permiso Internacional de Conducir (IDP, Convención de Ginebra).",
        ctaLabel: "Mostradores y reservas",
        image: "./images/tip-rentcar.png",
        locationGuide: {
          heading: "Ubicación de mostradores de alquiler en el aeropuerto",
          items: [
            { tag: "Terminal 1", place: "1.ª planta llegadas (cerca de puertas 13–14)", desc: "Mostradores de Lotte Rent-a-Car y SK Rent-a-Car." },
            { tag: "Terminal 2", place: "B1 centro de transporte (este/oeste)", desc: "Junto a la zona de espera de trenes y autobuses." }
          ]
        },
        links: [
          { label: "Lotte Rent-a-Car", url: "https://www.lotterentacar.net/hp/eng/reservation/index.do" },
          { label: "SK Rent-a-Car", url: "https://www.skcarrental.com/eng/" }
        ]
      }
    ],
    fx: {
      title: "Tipos de cambio en vivo → KRW",
      subtitle: "Cotizaciones de referencia y conversor rápido a wones",
      converterLabel: "Conversor rápido a KRW",
      amountPlaceholder: "Ingresa el monto",
      updatedPrefix: "Actualizado:",
      fallbackNote: "Tipo de cambio de referencia",
      currencies: {
        USD: "Dólar estadounidense (USD)",
        EUR: "Euro (EUR)",
        JPY: "Yen japonés (JPY)",
        THB: "Baht tailandés (THB)",
        MXN: "Peso mexicano (MXN)",
        BRL: "Real brasileño (BRL)",
        SAR: "Riyal saudí (SAR)",
        AED: "Dírham de los EAU (AED)",
        RUB: "Rublo ruso (RUB)",
        KZT: "Tenge kazajo (KZT)",
        UZS: "Som uzbeko (UZS)",
        MNT: "Tugrik mongol (MNT)"
      }
    },
    itineraries: {
      sectionTitle: "Rutas recomendadas por región",
      sectionSubtitle: "Explora Seúl, Busan, Gangwon, Jeju, Incheon, Jeolla y Daejeon con transporte público y tarifas estimadas de ida.",
      openBtn: "Ver plan día a día",
      transitLabel: "Transporte público",
      fareLabel: "Tarifa ida aprox.",
      plans: [
        {
          id: "seoul-4d",
          badge: "SEÚL · 3N 4D",
          title: "Esenciales de Seúl en 4 días",
          summary: "Palacio Gyeongbokgung, aldea Bukchon, río Han/Namsan, Hongdae y Myeongdong.",
          image: "./images/city-seoul.png",
          days: [
            { day: "Día 1", title: "Llegada, T-money y Myeongdong", detail: "Llegada a Incheon → eSIM/T-money → AREX o bus a Seúl → comida callejera en Myeongdong.", transit: "AREX All-Stop o bus limousine (6001, 6015) + Metro línea 4 (Myeongdong)", oneWayFare: "AREX+Metro ~₩4,750 / Bus ~₩17,000", image: "./images/seoul-day1-myeongdong.gif" },
            { day: "Día 2", title: "Gyeongbokgung, Bukchon e Insadong", detail: "Palacio por la mañana → paseo por Bukchon e Ikseon-dong → té y artesanía en Insadong.", transit: "Metro línea 3 (Gyeongbokgung / Anguk) o buses urbanos (109, 171, 272)", oneWayFare: "~₩1,400–₩1,550", image: "./images/seoul-day2-gyeongbokgung.gif" },
            { day: "Día 3", title: "Hongdae y río Han / Namsan", detail: "Cafés y tiendas en Hongdae → atardecer junto al río Han o N Seoul Tower.", transit: "Metro línea 2 (Hongdae) + línea 4 (Myeongdong) o bus Namsan (01A/01B)", oneWayFare: "~₩1,550–₩1,650", image: "./images/seoul-day3-namsan-hanriver.gif" },
            { day: "Día 4", title: "Seongsu y regreso al aeropuerto", detail: "Cafés y tiendas en Seongsu-dong → traslado al aeropuerto de Incheon.", transit: "Metro línea 2 (Seongsu) → AREX o bus limousine a Incheon", oneWayFare: "~₩4,750–₩17,000", image: "./images/seoul-day4-seongsu.gif" }
          ]
        },
        {
          id: "busan-3d",
          badge: "BUSAN · 2N 3D",
          title: "Ruta costera y cultural de Busan en 3 días",
          summary: "Tren costero Haeundae Blue Line, aldea Gamcheon, mariscos en Jagalchi y Gwangalli.",
          image: "./images/city-busan.png",
          days: [
            { day: "Día 1", title: "Llegada y Haeundae / Blue Line", detail: "Tren KTX o vuelo a Busan → zona costera de Haeundae y Mipo/Cheongsapo.", transit: "KTX (Seúl → Busan) + Metro de Busan línea 2 (Haeundae) o bus 1003", oneWayFare: "KTX ~₩54,400 / Metro y bus local ~₩1,500–₩2,100", image: "./images/busan-day1-haeundae.gif" },
            { day: "Día 2", title: "Aldea Gamcheon y mercado Jagalchi", detail: "Calles coloridas de Gamcheon → mariscos y snacks en Jagalchi / BIFF Square.", transit: "Metro de Busan línea 1 (Jagalchi) + buses locales", oneWayFare: "~₩1,500–₩1,600", image: "./images/busan-day2-gamcheon.gif" },
            { day: "Día 3", title: "Vista de Gwangalli y salida", detail: "Café frente al mar en Gwangalli → salida desde estación Busan o aeropuerto Gimhae.", transit: "Metro de Busan línea 2 (Gwangan) o tren ligero Busan–Gimhae", oneWayFare: "~₩1,500–₩2,100", image: "./images/busan-day3-gwangalli.gif" }
          ]
        },
        {
          id: "gangwon-3d",
          badge: "GANGWON (SOKCHO) · 2N 3D",
          title: "Gangwon: Sokcho y costa este en 3 días",
          summary: "Playas del mar del Este, mercado central de Sokcho, montaña Seorak y rutas costeras.",
          image: "./images/city-gangwon.png",
          days: [
            { day: "Día 1", title: "Playa de Sokcho, Yeonggeumjeong y mercado", detail: "Brisa marina en Sokcho → vistas en Yeonggeumjeong → pollo frito y sundae de calamar en el mercado.", transit: "Bus interurbano a Sokcho + buses urbanos de Sokcho (7, 7-1, 9, 9-1)", oneWayFare: "Bus urbano ~₩1,530 (tarjeta) / ~₩1,700 (efectivo)", image: "./images/gangwon-day1-sokcho-beach.gif" },
            { day: "Día 2", title: "Parque nacional Seoraksan y costa este", detail: "Senderos o teleférico en Seoraksan → recorrido por la costa este.", transit: "Buses urbanos de Sokcho (líneas 7 o 7-1)", oneWayFare: "~₩1,530–₩2,500", image: "./images/gangwon-day2-seoraksan.gif" },
            { day: "Día 3", title: "Mañana junto al mar y regreso", detail: "Paseo matutino junto al mar → regreso desde la terminal de autobuses.", transit: "Buses urbanos de Sokcho (7, 7-1) → Terminal de autobuses", oneWayFare: "Tarjeta ~₩1,530", image: "./images/gangwon-day3-east-coast-morning.gif" }
          ]
        },
        {
          id: "jeju-4d",
          badge: "JEJU · 3N 4D",
          title: "Isla de Jeju: naturaleza y costa en 4 días",
          summary: "Seongsan Ilchulbong, colinas oreum, cafés costeros, hallabong y cerdo negro.",
          image: "./images/city-jeju.png",
          days: [
            { day: "Día 1", title: "Llegada a Jeju y paseo costero", detail: "Vuelo a Jeju → cafeterías y paseo junto al mar.", transit: "Buses de Jeju (series 200 / 300) o bus del aeropuerto (600, 800)", oneWayFare: "~₩1,150–₩5,500", image: "./images/jeju-day1-jeju-coast.gif" },
            { day: "Día 2", title: "Seongsan Ilchulbong y este de Jeju", detail: "Ascenso a Seongsan Ilchulbong → Seopjikoji y costa oriental.", transit: "Buses troncales/exprés de Jeju (111, serie 210 hacia Seongsan)", oneWayFare: "~₩1,150–₩3,000", image: "./images/jeju-day2-seongsan-ilchulbong.gif" },
            { day: "Día 3", title: "Oreum/campos de té y oeste de Jeju", detail: "Paseo por oreum o Osulloc → atardecer al oeste y BBQ de cerdo negro.", transit: "Buses de Jeju (series 150 / 250) o bus 600", oneWayFare: "~₩1,150–₩4,500", image: "./images/jeju-day3-jeju-sunset.gif" },
            { day: "Día 4", title: "Mercado Dongmun y vuelo de salida", detail: "Cítricos y recuerdos en el mercado Dongmun → aeropuerto de Jeju.", transit: "Bus urbano de Jeju desde mercado Dongmun → aeropuerto de Jeju", oneWayFare: "Tarjeta ~₩1,150 (efectivo ₩1,200)", image: "./images/jeju-day4-dongmun-market.gif" }
          ]
        },
        {
          id: "incheon-2d",
          badge: "INCHEON · 1N 2D",
          title: "Incheon: Chinatown y Songdo en 2 días",
          summary: "Cerca del aeropuerto: Chinatown, parque central de Songdo y zona costera.",
          image: "./images/city-incheon.png",
          days: [
            { day: "Día 1", title: "Chinatown de Incheon y Songdo Central Park", detail: "Chinatown y aldea Songwol-dong → paseo nocturno en Songdo Central Park.", transit: "Metro línea 1 (Incheon) + Metro de Incheon línea 1 (Central Park) o bus", oneWayFare: "~₩1,400–₩1,650", image: "./images/incheon-day1-songdo-chinatown.gif" },
            { day: "Día 2", title: "Costa y traslado a Incheon", detail: "Paseo junto al mar → traslado al aeropuerto internacional de Incheon.", transit: "Buses de Incheon (2, 15, 45) + AREX o bus al aeropuerto", oneWayFare: "~₩1,500–₩4,500", image: "./images/incheon-day2-seaside-airport.gif" }
          ]
        },
        {
          id: "jeolla-3d",
          badge: "JEOLLA (JEONJU) · 2N 3D",
          title: "Jeolla: aldea hanok de Jeonju y gastronomía en 3 días",
          summary: "Tradición gastronómica, aldea hanok de Jeonju, Gyeonggijeon y mercado Nambu.",
          image: "./images/city-jeolla.png",
          days: [
            { day: "Día 1", title: "Aldea hanok de Jeonju y bibimbap", detail: "Recorrido por la aldea hanok de Jeonju → bibimbap tradicional y platos locales.", transit: "Bus de Jeonju desde estación Jeonju (119) o terminal (79) a la aldea hanok", oneWayFare: "Tarjeta ~₩1,650 (efectivo ₩1,700)", image: "./images/jeolla-day1-jeonju-hanok.gif" },
            { day: "Día 2", title: "Gyeonggijeon, Omokdae y mercado Nambu", detail: "Gyeonggijeon y catedral Jeondong → mirador Omokdae → mercado nocturno Nambu.", transit: "Buses de Jeonju (79, 119, 508) o taxi local", oneWayFare: "Bus ~₩1,650 / Taxi ~₩7,000–₩8,000", image: "./images/jeolla-day2-nambu-night-market.gif" },
            { day: "Día 3", title: "Casa de té y regreso", detail: "Té tradicional → traslado a la estación o terminal.", transit: "Buses de Jeonju (79, 119) → estación o terminal", oneWayFare: "Tarjeta ~₩1,650", image: "./images/jeolla-day3-hanok-tea.gif" }
          ]
        },
        {
          id: "daejeon-2d",
          badge: "DAEJEON · 1N 2D",
          title: "Daejeon: panadería Sungsimdang y ciudad en 2 días",
          summary: "Famosa panadería Sungsimdang, mercado central, kalguksu y lago Daecheongho.",
          image: "./images/city-daejeon.png",
          days: [
            { day: "Día 1", title: "Ruta de panadería Sungsimdang y mercado central", detail: "Visita a Sungsimdang → kalguksu y tofu duruchigi cerca del mercado central.", transit: "Metro de Daejeon línea 1 (Jungangno / Daejeon) o buses urbanos", oneWayFare: "~₩1,400–₩1,550", image: "./images/daejeon-day1-sungsimdang.gif" },
            { day: "Día 2", title: "Parques / Daecheongho y salida", detail: "Paseo en parque urbano o Daecheongho → salida desde estación Daejeon.", transit: "Buses de Daejeon (101, 311, 606) y metro línea 1", oneWayFare: "~₩1,400–₩1,550", image: "./images/daejeon-day2-daecheongho.gif" }
          ]
        }
      ]
    },
    destinations: {
      sectionTitle: "Destinos recomendados por región",
      sectionSubtitle: "Explora rutas en Seúl, Busan, Gangwon, Jeju, Incheon, Jeolla y Daejeon.",
      spots: []
    },
    budget: {
      sectionTitle: "Precios en Corea, tarifas de taxi y calculadora de presupuesto",
      sectionSubtitle: "Calcula tu presupuesto estimado según días, estilo de viaje y traslado al aeropuerto.",
      daysLabel: "Duración del viaje (días)",
      styleLabel: "Estilo de viaje diario",
      transferLabel: "Traslado al aeropuerto (ida y vuelta)",
      currencyLabel: "Moneda de conversión",
      styles: {
        budget: { label: "Económico / Mochilero", perDayKrw: 85000, desc: "Comida callejera, pollo/menús sencillos, metro y bus" },
        standard: { label: "Estándar cómodo", perDayKrw: 155000, desc: "Restaurantes, cafés, entradas y algún taxi" },
        comfort: { label: "Confort / Plus", perDayKrw: 260000, desc: "BBQ y restaurantes, más compras, taxis y excursiones" }
      },
      transfers: {
        allstop: { label: "AREX All-Stop (ida y vuelta)", krw: 9500 },
        express: { label: "AREX Express (ida y vuelta)", krw: 22000 },
        bus: { label: "Bus limousine aeropuerto (ida y vuelta)", krw: 34000 }
      },
      estimatedTotalKrw: "Total estimado (KRW)",
      perDayAvg: "Comida, transporte y actividades diarias",
      transferCostLabel: "Traslado aeropuerto (ida y vuelta)",
      priceBenchmarksTitle: "Precios locales de referencia",
      benchmarks: [
        { item: "Tarifa base metro / bus urbano", price: "~₩1,400–₩1,550" },
        { item: "Comida casual / kimbap / bibimbap", price: "₩8,000–₩13,000" },
        { item: "Pollo frito coreano (1 entero aprox.)", price: "₩18,000–₩24,000" },
        { item: "Café americano / latte", price: "₩4,500–₩6,500" },
        { item: "Cena de BBQ coreano (por persona)", price: "₩18,000–₩30,000" }
      ],
      taxiSectionTitle: "Tarifa base de taxi por ciudad (referencia)",
      taxiNote: "Tarifa base de taxi mediano estándar (sujeta a cambios locales y recargo nocturno).",
      taxiFares: [
        { region: "Seúl · Incheon · Busan", fare: "₩4,800" },
        { region: "Daegu", fare: "₩4,500" },
        { region: "Daejeon · Gwangju · Jeju · Gangwon · Jeolla", fare: "₩4,000–₩4,800" }
      ]
    }
  },
  ar: {
    badge: "دليل المسافر لأول مرة إلى كوريا الجنوبية",
    heroTitle: "عِش نبض كوريا الجنوبية",
    heroSubtitle: "نصائح أساسية وتطبيقات محلية وحيل ذكية لرحلتك الأولى إلى كوريا الجنوبية.",
    searchPlaceholder: "ابحث عن نصيحة (مثل: المترو، T-money، Uber، Papago، AREX)...",
    readMore: "اقرأ الدليل الكامل",
    footer: "© 2026 Korisky Trip Guide. موقع شخصي لأدلة السفر إلى كوريا الجنوبية.",
    footerCopyright: "جميع الحقوق محفوظة. المحتوى والأدلة في هذا الموقع الشخصي محمية بموجب حقوق النشر.",
    footerInquiryLabel: "استفسارات الرعاية والشراكات:",
    navTips: "نصائح السفر",
    navPlanner: "العملات · الجداول · الميزانية",
    navDestinations: "وجهات حسب المنطقة",
    categories: [
      { id: "all", name: "كل النصائح" },
      { id: "apps", name: "تطبيقات مهمة" },
      { id: "transport", name: "المواصلات والدفع" },
      { id: "food", name: "الطعام والثقافة" },
      { id: "emergency", name: "الإنترنت والطوارئ" }
    ],
    tips: [
      {
        id: 1,
        category: "apps",
        badge: "مهم جداً",
        title: "استخدم Naver Map أو KakaoMap بدلاً من Google Maps",
        summary: "الملاحة للمشي والقيادة في Google Maps محدودة في كوريا بسبب القوانين المحلية.",
        detail: "حمّل تطبيق Naver Map أو KakaoMap قبل الوصول؛ كلاهما يدعم الإنجليزية ويعرض مواعيد المترو الفورية وأرقام المخارج بدقة.",
        ctaLabel: "فتح روابط الخرائط",
        image: "./images/tip-map.png",
        links: [
          { label: "Naver Map Web", url: "https://map.naver.com/" },
          { label: "KakaoMap Web", url: "https://map.kakao.com/" }
        ]
      },
      {
        id: 2,
        category: "transport",
        badge: "بطاقة مواصلات",
        title: "أماكن شراء بطاقة T-money وWOWPASS في المطار",
        summary: "بطاقة واحدة للمترو والحافلات والمتاجر مع مواقع نقاط البيع والأجهزة في المطار.",
        detail: "يمكن شراء بطاقة T-money من متاجر الراحة في المطار (CU, GS25, 7-Eleven) وشحنها نقداً بالوون (KRW)، أو استخدام أجهزة WOWPASS للصرف والدفع والتنقل.",
        ctaLabel: "عرض المواقع والخريطة",
        image: "./images/tip-tmoney.png",
        locationGuide: {
          heading: "نقاط الشراء والإصدار في مطار إنتشون",
          items: [
            { tag: "WOWPASS T1", place: "المبنى 1 · طابق B1 بوابة AREX والطابق 1 للقادمين", desc: "أجهزة برتقالية قرب مدخل قطار AREX العادي والبوابات 7–8." },
            { tag: "WOWPASS T2", place: "المبنى 2 · طابق B1 مركز النقل", desc: "مقابل بوابات قطار AREX." },
            { tag: "T-money", place: "الطابق 1 وB1 متاجر CU / GS25 / 7-Eleven", desc: "متوفرة على مدار الساعة وشحن نقدي من آلات محطات المترو." }
          ]
        },
        links: [
          { label: "مواقع أجهزة WOWPASS", url: "https://www.wowpass.io/locations" },
          { label: "دليل T-money الرسمي", url: "https://pay.tmoney.co.kr/" },
          { label: "خريطة مطار إنتشون", url: "https://www.airport.kr/ap_en/1461/subview.do" }
        ]
      },
      {
        id: 3,
        category: "food",
        badge: "آداب الطعام",
        title: "لا توجد بقشيش واستخدم زر استدعاء الطاولة",
        summary: "البقشيش غير شائع في كوريا، وتتوفر أطباق جانبية (بانشان) في كثير من المطاعم.",
        detail: "اضغط الزر الصغير على حافة الطاولة لنداء الموظف، بينما تكون المياه وبعض الإضافات خدمة ذاتية في ركن 'Self (셀프)'.",
        ctaLabel: "قراءة نصيحة الآداب",
        image: "./images/tip-food.png"
      },
      {
        id: 4,
        category: "transport",
        badge: "قطار المطار",
        title: "من مطار إنتشون إلى سيول: قطار AREX السريع أم العادي؟",
        summary: "ربط سريع من طابق B1 إلى وسط سيول مع مقارنة محطات التوقف.",
        detail: "اتبع لافتات 'Airport Railroad' إلى B1؛ القطار السريع يصل محطة سيول دون توقف في 43 دقيقة، والعادي يتوقف في محطات رئيسية مثل جيمبو وهونغداي.",
        ctaLabel: "مقارنة القطارات",
        image: "./images/tip-arex.png",
        comparison: {
          heading: "مقارنة المحطات: السريع vs العادي",
          express: {
            title: "القطار السريع (Express)",
            tag: "43 دقيقة · دون توقف",
            meta: "مقعد محدد · شعار برتقالي",
            stops: "المحطات: مطار إنتشون T1/T2 ↔ محطة سيول فقط."
          },
          allStop: {
            title: "القطار العادي (All-Stop)",
            tag: "~66 دقيقة · 14 محطة",
            meta: "بطاقة T-money · شعار أزرق",
            stops: "المحطات: مطار إنتشون T1/T2، أونسو، غومام، غييانغ، مطار جيمبو، ماغونغ نارو، DMC، هونغداي، غونغدوك، محطة سيول."
          }
        },
        links: [
          { label: "الموقع الرسمي لـ AREX", url: "https://www.arex.or.kr/" }
        ]
      },
      {
        id: 5,
        category: "apps",
        badge: "الترجمة والتاكسي",
        title: "ثبّت Papago وKakao T وUber قبل الوصول",
        summary: "يترجم Papago القوائم، كما يعمل Uber في كوريا مع سيارات الأجرة المحلية.",
        detail: "استخدم وضع 'Image' في Papago لترجمة قوائم الطعام فوراً، ويتيح Uber في كوريا سهولة الطلب بالحسابات والبطاقات الدولية.",
        ctaLabel: "روابط التطبيقات والتاكسي",
        image: "./images/tip-taxi.png",
        links: [
          { label: "Naver Papago", url: "https://papago.naver.com/" },
          { label: "Kakao T (Google Play)", url: "https://play.google.com/store/apps/details?id=com.kakao.taxi" },
          { label: "Kakao T (App Store)", url: "https://apps.apple.com/kr/app/%EC%B9%B4%EC%B9%B4%EC%98%A4-t-%ED%83%9D%EC%8B%9C-%EC%84%B8%EC%B0%A8-%EC%A3%BC%EC%B0%A8-%EB%B0%94%EC%9D%B4%ED%81%AC-%ED%95%AD%EA%B3%B5-%ED%80%B5/id981110422" },
          { label: "Uber Korea", url: "https://www.uber.com/global/en/cities/seoul/" }
        ]
      },
      {
        id: 6,
        category: "emergency",
        badge: "مساعدة 24/7",
        title: "اتصل بـ 1330 لخط مساعدة وترجمة السياح على مدار الساعة",
        summary: "مساعدة سياحية مجانية بعدة لغات وخدمات ترجمة ودعم للزوار.",
        detail: "اتصل بالرقم 1330 في أي وقت دون رمز منطقة. وللطوارئ: الشرطة 112، والإطفاء والإسعاف 119.",
        ctaLabel: "الانتقال إلى Visit Korea",
        image: "./images/tip-1330.png",
        links: [
          { label: "Visit Korea الرسمي", url: "https://english.visitkorea.or.kr/" }
        ]
      },
      {
        id: 7,
        category: "emergency",
        badge: "الخطوة 1 · الاتصال",
        title: "عند الوصول إلى إنتشون: eSIM أو شريحة SIM أو Pocket Wi-Fi",
        summary: "مواقع مكاتب SKT وKT وLG U+ في المطار وأرقام الدعم.",
        detail: "1) eSIM: اشترها مسبقاً وفعّل رمز QR عبر واي فاي المطار. 2) شريحة فعلية: راجع مكاتب SKT أو KT أو LG U+ مع الجواز. 3) Pocket Wi-Fi: مناسب للمجموعات ويُعاد عند المغادرة.",
        ctaLabel: "مواقع المكاتب والاتصال",
        image: "./images/tip-sim.png",
        locationGuide: {
          heading: "مكاتب شركات الاتصال وأرقامها في مطار إنتشون",
          items: [
            { tag: "SK Telecom", place: "T1 الطابق 1 (قرب البوابات 2–3 و12–13) / T2 الطابق 1", desc: "دعم التجوال: +82-2-6343-9000" },
            { tag: "KT Roaming", place: "T1 الطابق 1 (قرب البوابات 4–5 و9–10) / T2 الطابق 1", desc: "دعم التجوال: +82-2-2190-0901" },
            { tag: "LG U+", place: "T1 الطابق 1 (قرب البوابات 6–8 و10–11) / T2 الطابق 1", desc: "دعم التجوال: +82-1544-0010" }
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
        badge: "الخطوة 2 · حافلة ليموزين",
        title: "حافلات المطار من إنتشون: المسارات والأرقام والأرصفة",
        summary: "حافلات مباشرة من الطابق 1 إلى ميونغدونغ وهونغداي وكانغنام والمدن الأخرى.",
        detail: "اشترِ التذكرة من شباك أو آلة الطابق 1 ثم توجه إلى الرصيف المحدد، وسيتولى الموظفون وضع الأمتعة في الأسفل.",
        ctaLabel: "أرقام الحافلات والأرصفة",
        image: "./images/tip-bus.png",
        locationGuide: {
          heading: "أرقام الحافلات الرئيسية وأرصفة T1 الطابق 1",
          items: [
            { tag: "حافلة 6001 / 6015", place: "ميونغدونغ · أولجيرو · دونغدايمون", desc: "T1 الطابق 1 أرصفة 5B / 11B · كل 15–20 دقيقة" },
            { tag: "حافلة 6002", place: "هونغداي (Hongik Univ.) · شينشون · جونغنو", desc: "T1 الطابق 1 رصيف 5B · مباشرة إلى هونغداي" },
            { tag: "حافلة 6009 / 6000", place: "كانغنام · غاروسوغيل · COEX", desc: "T1 الطابق 1 أرصفة 4A / 7A · طريق سريع" },
            { tag: "بين المدن", place: "بوسان · دايغو · دايجون · غيونغجو · سوكشو", desc: "T1 الطابق 1 بوابات 11–13 (حجز مقعد من الشباك)" }
          ]
        },
        links: [
          { label: "دليل حافلات مطار إنتشون", url: "https://www.airport.kr/ap_en/1504/subview.do" },
          { label: "حجز حافلات بين المدن (Bustago)", url: "https://www.bustago.or.kr/" }
        ]
      },
      {
        id: 10,
        category: "transport",
        badge: "الخطوة 2 · تأجير السيارات",
        title: "استئجار سيارة في مطار إنتشون: المكاتب ورخصة القيادة الدولية",
        summary: "الاستلام في T1 (الطابق 1) أو T2 (طابق B1) مع ضرورة إحضار رخصة القيادة الدولية الورقية.",
        detail: "يلزم تقديم ثلاث وثائق ورقية أصلية: جواز السفر، رخصة بلدك، وكتيب رخصة القيادة الدولية (IDP) وفق اتفاقية جنيف؛ لا تُقبل النسخ الرقمية.",
        ctaLabel: "مكاتب التأجير والحجز",
        image: "./images/tip-rentcar.png",
        locationGuide: {
          heading: "مواقع مكاتب تأجير السيارات في المطار",
          items: [
            { tag: "المبنى 1", place: "الطابق 1 للقادمين (قرب البوابات 13–14)", desc: "مكاتب Lotte Rent-a-Car وSK Rent-a-Car داخل الصالة." },
            { tag: "المبنى 2", place: "طابق B1 مركز النقل (الشرقي/الغربي)", desc: "بالقرب من صالة انتظار القطارات والحافلات." }
          ]
        },
        links: [
          { label: "Lotte Rent-a-Car", url: "https://www.lotterentacar.net/hp/eng/reservation/index.do" },
          { label: "SK Rent-a-Car", url: "https://www.skcarrental.com/eng/" }
        ]
      }
    ],
    fx: {
      title: "أسعار الصرف المباشرة → KRW",
      subtitle: "أسعار مرجعية ومحول سريع إلى الوون الكوري",
      converterLabel: "محول سريع إلى KRW",
      amountPlaceholder: "أدخل المبلغ",
      updatedPrefix: "آخر تحديث:",
      fallbackNote: "سعر مرجعي (احتياطي دون اتصال)",
      currencies: {
        USD: "الدولار الأمريكي (USD)",
        EUR: "اليورو (EUR)",
        JPY: "الين الياباني (JPY)",
        THB: "البات التايلاندي (THB)",
        MXN: "البيزو المكسيكي (MXN)",
        BRL: "الريال البرازيلي (BRL)",
        SAR: "الريال السعودي (SAR)",
        AED: "الدرهم الإماراتي (AED)",
        RUB: "الروبل الروسي (RUB)",
        KZT: "التنغي الكازاخستاني (KZT)",
        UZS: "السوم الأوزبكي (UZS)",
        MNT: "التوغريك المنغولي (MNT)"
      }
    },
    itineraries: {
      sectionTitle: "جداول مقترحة حسب المنطقة",
      sectionSubtitle: "استكشف سيول وبوسان وغانغوون وجيجو وإنتشون وجولا ودايجون مع المواصلات العامة والأسعار التقديرية لاتجاه واحد.",
      openBtn: "عرض الخطة اليومية",
      transitLabel: "المواصلات العامة",
      fareLabel: "تكلفة تقريبية لاتجاه واحد",
      plans: [
        {
          id: "seoul-4d",
          badge: "سيول · 3 ليالٍ / 4 أيام",
          title: "أبرز معالم سيول في 4 أيام",
          summary: "قصر غيونغبوك، قرية بوكشون التراثية، نهر الهان/نامسان، هونغداي وميونغدونغ.",
          image: "./images/city-seoul.png",
          days: [
            { day: "اليوم 1", title: "الوصول وبطاقة T-money وميونغدونغ", detail: "الوصول إلى إنتشون ← شريحة/T-money ← قطار AREX أو حافلة إلى سيول ← جولة في ميونغدونغ.", transit: "قطار AREX العادي أو حافلة ليموزين (6001, 6015) + مترو خط 4 (ميونغدونغ)", oneWayFare: "AREX+مترو ~₩4,750 / حافلة ~₩17,000", image: "./images/seoul-day1-myeongdong.gif" },
            { day: "اليوم 2", title: "غيونغبوك وبوكشون وإنسادونغ", detail: "زيارة القصر صباحاً ← التنزه في بوكشون وإيكسوندونغ ← شاي وحرف في إنسادونغ.", transit: "مترو خط 3 (غيونغبوك / أنغوك) أو حافلات سيول (109, 171, 272)", oneWayFare: "~₩1,400–₩1,550", image: "./images/seoul-day2-gyeongbokgung.gif" },
            { day: "اليوم 3", title: "هونغداي ونهر الهان أو برج نامسان", detail: "مقاهي ومتاجر في هونغداي ← الغروب قرب نهر الهان أو برج N سيول.", transit: "مترو خط 2 (هونغداي) + خط 4 (ميونغدونغ) أو حافلة نامسان (01A/01B)", oneWayFare: "~₩1,550–₩1,650", image: "./images/seoul-day3-namsan-hanriver.gif" },
            { day: "اليوم 4", title: "سونغسو والمغادرة إلى المطار", detail: "مقاهي ومتاجر في سونغسودونغ ← التوجه إلى مطار إنتشون.", transit: "مترو خط 2 (سونغسو) ← AREX أو حافلة المطار إلى إنتشون", oneWayFare: "~₩4,750–₩17,000", image: "./images/seoul-day4-seongsu.gif" }
          ]
        },
        {
          id: "busan-3d",
          badge: "بوسان · ليلتان / 3 أيام",
          title: "مسار بوسان الساحلي والثقافي في 3 أيام",
          summary: "قطار هايونداي الساحلي، قرية غامشيون، مأكولات جاغالتشي البحرية وغوانغالي.",
          image: "./images/city-busan.png",
          days: [
            { day: "اليوم 1", title: "الوصول وهايونداي / Blue Line", detail: "الوصول عبر KTX أو الطيران ← التوجه إلى هايونداي ومسار الساحل.", transit: "KTX (سيول ← بوسان) + مترو بوسان خط 2 (هايونداي) أو حافلة 1003", oneWayFare: "KTX ~₩54,400 / مترو وحافلة محلية ~₩1,500–₩2,100", image: "./images/busan-day1-haeundae.gif" },
            { day: "اليوم 2", title: "قرية غامشيون وسوق جاغالتشي", detail: "أزقة غامشيون الملونة ← مأكولات بحرية ووجبات في جاغالتشي وساحة BIFF.", transit: "مترو بوسان خط 1 (جاغالتشي) + حافلات محلية", oneWayFare: "~₩1,500–₩1,600", image: "./images/busan-day2-gamcheon.gif" },
            { day: "اليوم 3", title: "إطلالة غوانغالي والمغادرة", detail: "مقهى بحري على شاطئ غوانغالي ← المغادرة من محطة بوسان أو مطار غيمهاي.", transit: "مترو بوسان خط 2 (غوانغان) أو قطار بوسان–غيمهاي الخفيف", oneWayFare: "~₩1,500–₩2,100", image: "./images/busan-day3-gwangalli.gif" }
          ]
        },
        {
          id: "gangwon-3d",
          badge: "غانغوون (سوكشو) · ليلتان / 3 أيام",
          title: "غانغوون: سوكشو والساحل الشرقي في 3 أيام",
          summary: "شواطئ البحر الشرقي، سوق سوكشو المركزي، جبال سوراكسان ومسارات الساحل.",
          image: "./images/city-gangwon.png",
          days: [
            { day: "اليوم 1", title: "شاطئ سوكشو ويونغغومجونغ والسوق", detail: "نسمات البحر في شاطئ سوكشو ← إطلالة يونغغومجونغ ← مأكولات السوق المركزي.", transit: "حافلة بين المدن إلى سوكشو + حافلات سوكشو (7, 7-1, 9, 9-1)", oneWayFare: "حافلة المدينة ~₩1,530 (بطاقة) / ~₩1,700 (نقداً)", image: "./images/gangwon-day1-sokcho-beach.gif" },
            { day: "اليوم 2", title: "سوراكسان والساحل الشرقي", detail: "مسارات أو تلفريك سوراكسان ← التنقل على طول الساحل الشرقي.", transit: "حافلات سوكشو (رقم 7 أو 7-1)", oneWayFare: "~₩1,530–₩2,500", image: "./images/gangwon-day2-seoraksan.gif" },
            { day: "اليوم 3", title: "صباح بحري والعودة", detail: "جولة صباحية قرب البحر ← المغادرة من محطة الحافلات.", transit: "حافلات سوكشو (7, 7-1) ← محطة الحافلات", oneWayFare: "بطاقة ~₩1,530", image: "./images/gangwon-day3-east-coast-morning.gif" }
          ]
        },
        {
          id: "jeju-4d",
          badge: "جزيرة جيجو · 3 ليالٍ / 4 أيام",
          title: "جزيرة جيجو: الطبيعة والساحل في 4 أيام",
          summary: "سونغسان إيلشولبونغ، تلال أوروم والمقاهي الساحلية، حمضيات هالابونغ ولحم الخنزير الأسود.",
          image: "./images/city-jeju.png",
          days: [
            { day: "اليوم 1", title: "الوصول إلى جيجو ونزهة ساحلية", detail: "الوصول إلى مطار جيجو ← مقهى ونزهة على الساحل.", transit: "حافلات جيجو (سلسلة 200 / 300) أو حافلة المطار (600, 800)", oneWayFare: "~₩1,150–₩5,500", image: "./images/jeju-day1-jeju-coast.gif" },
            { day: "اليوم 2", title: "سونغسان إيلشولبونغ وشرق جيجو", detail: "صعود سونغسان إيلشولبونغ ← سوبجيكوجي والساحل الشرقي.", transit: "حافلات جيجو (111، سلسلة 210 نحو سونغسان)", oneWayFare: "~₩1,150–₩3,000", image: "./images/jeju-day2-seongsan-ilchulbong.gif" },
            { day: "اليوم 3", title: "أوروم / حقول الشاي وغرب جيجو", detail: "أوروم أو حقول شاي أوسولوك ← غروب الشمس غرباً ومشويات اللحم.", transit: "حافلات جيجو (سلسلة 150 / 250) أو حافلة 600", oneWayFare: "~₩1,150–₩4,500", image: "./images/jeju-day3-jeju-sunset.gif" },
            { day: "اليوم 4", title: "سوق دونغمون والعودة جواً", detail: "حلويات الحمضيات والهدايا من سوق دونغمون ← مطار جيجو.", transit: "حافلة جيجو من سوق دونغمون ← مطار جيجو الدولي", oneWayFare: "بطاقة ~₩1,150 (نقداً ₩1,200)", image: "./images/jeju-day4-dongmun-market.gif" }
          ]
        },
        {
          id: "incheon-2d",
          badge: "إنتشون · ليلة / يومان",
          title: "إنتشون: الحي الصيني وسونغدو في يومين",
          summary: "قريب من المطار: الحي الصيني، منتزه سونغدو المركزي والواجهة البحرية.",
          image: "./images/city-incheon.png",
          days: [
            { day: "اليوم 1", title: "الحي الصيني ومنتزه سونغدو المركزي", detail: "الحي الصيني وقرية سونغوولدونغ ← جولة مسائية في منتزه سونغدو.", transit: "مترو خط 1 (إنتشون) + مترو إنتشون خط 1 (Central Park) أو حافلة", oneWayFare: "~₩1,400–₩1,650", image: "./images/incheon-day1-songdo-chinatown.gif" },
            { day: "اليوم 2", title: "الساحل والتوجه إلى مطار إنتشون", detail: "جولة قرب البحر ← انتقال مريح إلى مطار إنتشون الدولي.", transit: "حافلات إنتشون (2, 15, 45) + AREX أو حافلة المطار", oneWayFare: "~₩1,500–₩4,500", image: "./images/incheon-day2-seaside-airport.gif" }
          ]
        },
        {
          id: "jeolla-3d",
          badge: "جولا (جونجو) · ليلتان / 3 أيام",
          title: "جولا: قرية جونجو التراثية والمأكولات في 3 أيام",
          summary: "مشهورة بالمأكولات، قرية جونجو للهانوك، غيونغغيجون وسوق نامبو.",
          image: "./images/city-jeolla.png",
          days: [
            { day: "اليوم 1", title: "قرية جونجو للهانوك وبيبيمباب", detail: "التنزه بين بيوت الهانوك في جونجو ← تجربة بيبيمباب جونجو والأطباق المحلية.", transit: "حافلة جونجو من محطة جونجو (119) أو المحطة (79) إلى قرية الهانوك", oneWayFare: "بطاقة ~₩1,650 (نقداً ₩1,700)", image: "./images/jeolla-day1-jeonju-hanok.gif" },
            { day: "اليوم 2", title: "غيونغغيجون وأوموكداي وسوق نامبو", detail: "غيونغغيجون وكاتدرائية جوندونغ ← إطلالة أوموكداي ← سوق نامبو.", transit: "حافلات جونجو (79, 119, 508) أو تاكسي محلي", oneWayFare: "حافلة ~₩1,650 / تاكسي ~₩7,000–₩8,000", image: "./images/jeolla-day2-nambu-night-market.gif" },
            { day: "اليوم 3", title: "مقهى شاي تقليدي والعودة", detail: "شاي تقليدي ← الانتقال إلى المحطة.", transit: "حافلات جونجو (79, 119) ← محطة جونجو / المحطة", oneWayFare: "بطاقة ~₩1,650", image: "./images/jeolla-day3-hanok-tea.gif" }
          ]
        },
        {
          id: "daejeon-2d",
          badge: "دايجون · ليلة / يومان",
          title: "دايجون: مخبز سونغسيمدان والمدينة في يومين",
          summary: "مخبز سونغسيمدان الشهير، السوق المركزي، كالغوكسو وبحيرة دايتشونغهو.",
          image: "./images/city-daejeon.png",
          days: [
            { day: "اليوم 1", title: "مخبز سونغسيمدان والسوق المركزي", detail: "زيارة مخبز سونغسيمدان ← كالغوكسو وطبق التوفو قرب السوق المركزي.", transit: "مترو دايجون خط 1 (Jungangno / Daejeon) أو حافلات المدينة", oneWayFare: "~₩1,400–₩1,550", image: "./images/daejeon-day1-sungsimdang.gif" },
            { day: "اليوم 2", title: "الحدائق / دايتشونغهو والمغادرة", detail: "نزهة في حديقة أو بحيرة دايتشونغهو ← المغادرة من محطة دايجون.", transit: "حافلات دايجون (101, 311, 606) ومترو خط 1", oneWayFare: "~₩1,400–₩1,550", image: "./images/daejeon-day2-daecheongho.gif" }
          ]
        }
      ]
    },
    destinations: {
      sectionTitle: "وجهات مقترحة حسب المنطقة",
      sectionSubtitle: "استعرض الجداول في سيول وبوسان وغانغوون وجيجو وإنتشون وجولا ودايجون.",
      spots: []
    },
    budget: {
      sectionTitle: "الأسعار في كوريا وأجرة التاكسي وحاسبة الميزانية",
      sectionSubtitle: "اختر عدد الأيام ونمط السفر وتنقل المطار لتقدير التكلفة.",
      daysLabel: "مدة الرحلة (أيام)",
      styleLabel: "نمط السفر اليومي",
      transferLabel: "تنقل المطار (ذهاب وعودة)",
      currencyLabel: "عملة التحويل",
      styles: {
        budget: { label: "اقتصادي / حقائب ظهر", perDayKrw: 85000, desc: "طعام شارع ودجاج ومطاعم بسيطة، مترو وحافلات" },
        standard: { label: "متوسط مريح", perDayKrw: 155000, desc: "مطاعم ومقاهٍ وتذاكر دخول وتاكسي أحياناً" },
        comfort: { label: "مريح / بلس", perDayKrw: 260000, desc: "مشويات ومطاعم أوسع، تسوق وتاكسي وجولات" }
      },
      transfers: {
        allstop: { label: "قطار AREX العادي (ذهاب وعودة)", krw: 9500 },
        express: { label: "قطار AREX السريع (ذهاب وعودة)", krw: 22000 },
        bus: { label: "حافلة ليموزين المطار (ذهاب وعودة)", krw: 34000 }
      },
      estimatedTotalKrw: "الإجمالي التقديري (KRW)",
      perDayAvg: "مصاريف يومية (طعام وتنقل وأنشطة)",
      transferCostLabel: "تنقل المطار (ذهاب وعودة)",
      priceBenchmarksTitle: "أسعار محلية مرجعية",
      benchmarks: [
        { item: "أجرة بداية المترو / الحافلة", price: "~₩1,400–₩1,550" },
        { item: "وجبة بسيطة / كيمباب / بيبيمباب", price: "₩8,000–₩13,000" },
        { item: "دجاج مقلي كوري (حجم كامل تقريباً)", price: "₩18,000–₩24,000" },
        { item: "قهوة أمريكانو / لاتيه", price: "₩4,500–₩6,500" },
        { item: "عشاء مشويات كورية (للشخص)", price: "₩18,000–₩30,000" }
      ],
      taxiSectionTitle: "أجرة بداية التاكسي حسب المدينة (مرجع)",
      taxiNote: "أجرة البداية للتاكسي المتوسط القياسي (قد تختلف حسب التحديثات المحلية والإضافة الليلية).",
      taxiFares: [
        { region: "سيول · إنتشون · بوسان", fare: "₩4,800" },
        { region: "دايغو", fare: "₩4,500" },
        { region: "دايجون · غوانغجو · جيجو · غانغوون · جولا", fare: "₩4,000–₩4,800" }
      ]
    }
  },
  ru: {
    badge: "Путеводитель для тех, кто в Корее впервые",
    heroTitle: "Почувствуйте пульс Кореи",
    heroSubtitle: "Главные советы по выживанию, полезные приложения и лайфхаки для первой поездки в Южную Корею.",
    searchPlaceholder: "Поиск советов (например: метро, T-money, Uber, Papago, AREX)...",
    readMore: "Подробнее",
    footer: "© 2026 Korisky Trip Guide. Личный путеводитель по Южной Корее.",
    footerCopyright: "Все права защищены. Материалы и путеводители этого личного сайта защищены авторским правом.",
    footerInquiryLabel: "По вопросам спонсорства и сотрудничества:",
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
          { label: "Kakao T (Google Play)", url: "https://play.google.com/store/apps/details?id=com.kakao.taxi" },
          { label: "Kakao T (App Store)", url: "https://apps.apple.com/kr/app/%EC%B9%B4%EC%B9%B4%EC%98%A4-t-%ED%83%9D%EC%8B%9C-%EC%84%B8%EC%B0%A8-%EC%A3%BC%EC%B0%A8-%EB%B0%94%EC%9D%B4%ED%81%AC-%ED%95%AD%EA%B3%B5-%ED%80%B5/id981110422" },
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
        EUR: "Евро (EUR)",
        JPY: "Японская иена (JPY)",
        THB: "Тайский бат (THB)",
        MXN: "Мексиканское песо (MXN)",
        BRL: "Бразильский реал (BRL)",
        SAR: "Саудовский риял (SAR)",
        AED: "Дирхам ОАЭ (AED)",
        RUB: "Российский рубль (RUB)",
        KZT: "Казахстанский тенге (KZT)",
        UZS: "Узбекский сум (UZS)",
        MNT: "Монгольский тугрик (MNT)"
      }
    },
    itineraries: {
      sectionTitle: "Маршруты по регионам Кореи",
      sectionSubtitle: "Сеул, Пусан, Канвондо (Сокчо и восточное побережье), Чеджу, Инчхон, Чолла (Чонджу) и Тэджон с транспортом и ценами в одну сторону.",
      openBtn: "Открыть план по дням",
      transitLabel: "Общественный транспорт",
      fareLabel: "Примерный билет в 1 сторону",
      plans: [
        {
          id: "seoul-4d",
          badge: "СЕУЛ · 3 НОЧИ / 4 ДНЯ",
          title: "Базовый маршрут по Сеулу за 4 дня",
          summary: "Дворцы, ханоки Букчона, река Хан / Намсан, Хондэ и уличная еда Мёндона.",
          image: "./images/city-seoul.png",
          days: [
            { day: "День 1", title: "Прилёт, карта проезда и Мёндон", detail: "Инчхон → связь и T-money → поезд AREX или автобус в Сеул → вечер в Мёндоне.", transit: "Поезд AREX или автобус-лимузин (6001, 6015) + метро (линия 4, ст. Мёндон)", oneWayFare: "AREX+метро ~₩4,750 / автобус ~₩17,000", image: "./images/seoul-day1-myeongdong.gif" },
            { day: "День 2", title: "Кёнбоккун, Букчон и Инсадон", detail: "Дворец Кёнбоккун → деревня ханоков Букчон и Иксондон → чайные в Инсадоне.", transit: "Метро (линия 3, ст. Кёнбоккун / Ангук) или городские автобусы (109, 171, 272)", oneWayFare: "~₩1,400–₩1,550", image: "./images/seoul-day2-gyeongbokgung.gif" },
            { day: "День 3", title: "Хондэ и река Хан / Намсан", detail: "Хондэ → закат у реки Хан или башня N Seoul Tower.", transit: "Метро (линия 2 Хондэ + линия 4 Мёндон) или автобусы Намсана (01A/01B)", oneWayFare: "~₩1,550–₩1,650", image: "./images/seoul-day3-namsan-hanriver.gif" },
            { day: "День 4", title: "Сонсудон и выезд в аэропорт", detail: "Кафе и шоурумы Сонсудона → выезд в аэропорт Инчхон.", transit: "Метро (линия 2, ст. Сонсу) → AREX или автобус в аэропорт Инчхон", oneWayFare: "~₩4,750–₩17,000", image: "./images/seoul-day4-seongsu.gif" }
          ]
        },
        {
          id: "busan-3d",
          badge: "ПУСАН · 2 НОЧИ / 3 ДНЯ",
          title: "Пусан: побережье и колорит за 3 дня",
          summary: "Хэундэ и береговой поезд, деревня Камчхон, рынок Чагальчхи и Кваналли.",
          image: "./images/city-busan.png",
          days: [
            { day: "День 1", title: "Приезд и Хэундэ / Blue Line Park", detail: "Переезд на KTX или самолёте → Хэундэ и прибрежный маршрут Мипо–Чхонсапхо.", transit: "KTX (Сеул → Пусан) + метро Пусана (линия 2, ст. Хэундэ) или автобус 1003", oneWayFare: "KTX ~₩54,400 / метро и автобус ~₩1,500–₩2,100", image: "./images/busan-day1-haeundae.gif" },
            { day: "День 2", title: "Камчхон и рынок Чагальчхи", detail: "Яркие улочки деревни Камчхон → морепродукты и уличная еда у Чагальчхи.", transit: "Метро Пусана (линия 1, ст. Чагальчхи) + местные автобусы", oneWayFare: "~₩1,500–₩1,600", image: "./images/busan-day2-gamcheon.gif" },
            { day: "День 3", title: "Кваналли и отъезд", detail: "Вид на мост Кваналли → поезд KTX или вылет.", transit: "Метро Пусана (линия 2, ст. Кванан) или линия Пусан–Кимхэ", oneWayFare: "~₩1,500–₩2,100", image: "./images/busan-day3-gwangalli.gif" }
          ]
        },
        {
          id: "gangwon-3d",
          badge: "КАНВОНДО (СОКЧО) · 2 НОЧИ / 3 ДНЯ",
          title: "Канвондо: Сокчо и Восточное море за 3 дня",
          summary: "Восточное побережье, рынок Сокчо, горы Сораксан и прибрежные маршруты.",
          image: "./images/city-gangwon.png",
          days: [
            { day: "День 1", title: "Пляж Сокчо, Ёнгымджон и рынок", detail: "Восточное море у пляжа Сокчо → виды у Ёнгымджон → закуски на рынке Сокчо.", transit: "Междугородний автобус до Сокчо + городские автобусы Сокчо (7, 7-1, 9, 9-1)", oneWayFare: "Автобус Сокчо ~₩1,530 (карта) / ~₩1,700 (наличные)", image: "./images/gangwon-day1-sokcho-beach.gif" },
            { day: "День 2", title: "Сораксан и побережье", detail: "Горы Сораксан → поездки вдоль Восточного моря.", transit: "Городские автобусы Сокчо (№ 7 или 7-1)", oneWayFare: "~₩1,530–₩2,500", image: "./images/gangwon-day2-seoraksan.gif" },
            { day: "День 3", title: "Утро у моря и возвращение", detail: "Прогулка у моря → выезд с автовокзала.", transit: "Городские автобусы Сокчо (№ 7, 7-1) → автовокзал", oneWayFare: "~₩1,530", image: "./images/gangwon-day3-east-coast-morning.gif" }
          ]
        },
        {
          id: "jeju-4d",
          badge: "ОСТРОВ ЧЕДЖУ · 3 НОЧИ / 4 ДНЯ",
          title: "Остров Чеджу: природа и берега за 4 дня",
          summary: "Сонсан Ильчульбон, вулканические орымы, западные пляжи и чёрная свинина.",
          image: "./images/city-jeju.png",
          days: [
            { day: "День 1", title: "Прилёт на Чеджу и побережье", detail: "Прилёт в аэропорт Чеджу → прогулка у моря и кафе.", transit: "Городские автобусы Чеджу (200-я/300-я серии) или автобус аэропорта (600, 800)", oneWayFare: "~₩1,150–₩5,500", image: "./images/jeju-day1-jeju-coast.gif" },
            { day: "День 2", title: "Пик Сонсан Ильчульбон и восток", detail: "Подъём на Сонсан Ильчульбон → восточное побережье.", transit: "Автобусы Чеджу (111, 210-я серия в сторону Сонсан)", oneWayFare: "~₩1,150–₩3,000", image: "./images/jeju-day2-seongsan-ilchulbong.gif" },
            { day: "День 3", title: "Орымы/чайные поля и запад", detail: "Орымы или плантации Осуллок → закат на западе и корейское BBQ.", transit: "Автобусы Чеджу (150-я/250-я серии) или автобус 600", oneWayFare: "~₩1,150–₩4,500", image: "./images/jeju-day3-jeju-sunset.gif" },
            { day: "День 4", title: "Рынок Тонмун и вылет", detail: "Мандарины и сувениры на рынке Тонмун → аэропорт Чеджу.", transit: "Городской автобус Чеджу от рынка Тонмун до аэропорта", oneWayFare: "~₩1,150 (карта) / ~₩1,200 (наличные)", image: "./images/jeju-day4-dongmun-market.gif" }
          ]
        },
        {
          id: "incheon-2d",
          badge: "ИНЧХОН · 1 НОЧЬ / 2 ДНЯ",
          title: "Инчхон: Чайнатаун и Сондо за 2 дня",
          summary: "Удобно рядом с аэропортом: Чайнатаун, парк Сондо и набережная Вольмидо.",
          image: "./images/city-incheon.png",
          days: [
            { day: "День 1", title: "Чайнатаун и парк Сондо", detail: "Чайнатаун и деревня сказок Сонвольдон → вечер в парке Сондо.", transit: "Линия 1 метро (ст. Инчхон) + линия метро Инчхона (ст. Central Park) или автобус", oneWayFare: "~₩1,400–₩1,650", image: "./images/incheon-day1-songdo-chinatown.gif" },
            { day: "День 2", title: "Побережье и аэропорт Инчхон", detail: "Прогулка у моря → трансфер в аэропорт Инчхон.", transit: "Автобусы Инчхона (2, 15, 45) + AREX или автобус в аэропорт", oneWayFare: "~₩1,500–₩4,500", image: "./images/incheon-day2-seaside-airport.gif" }
          ]
        },
        {
          id: "jeolla-3d",
          badge: "ЧОЛЛА (ЧОНДЖУ) · 2 НОЧИ / 3 ДНЯ",
          title: "Чолла: деревня ханоков Чонджу и кухня за 3 дня",
          summary: "Регион славится богатой кухней, деревней ханоков Чонджу, Кёнгиджон и рынком Намбу.",
          image: "./images/city-jeolla.png",
          days: [
            { day: "День 1", title: "Ханок-деревня Чонджу и пибимпап", detail: "Прогулка по кварталу ханоков Чонджу → чонджуский пибимпап и закуски.", transit: "Автобус Чонджу от ж/д вокзала (№ 119) или автовокзала (№ 79) до деревни ханоков", oneWayFare: "Карта ~₩1,650 (наличные ₩1,700)", image: "./images/jeolla-day1-jeonju-hanok.gif" },
            { day: "День 2", title: "Кёнгиджон, Омокдэ и рынок Намбу", detail: "Кёнгиджон и собор Чондон → Омокдэ → рынок Намбу.", transit: "Автобусы Чонджу (79, 119, 508) или городское такси", oneWayFare: "Автобус ~₩1,650 / такси ~₩7,000–₩8,000", image: "./images/jeolla-day2-nambu-night-market.gif" },
            { day: "День 3", title: "Чайная церемония и возвращение", detail: "Традиционный чай → переезд на вокзал или автовокзал.", transit: "Автобусы Чонджу (79, 119) → вокзал / автовокзал", oneWayFare: "Карта ~₩1,650", image: "./images/jeolla-day3-hanok-tea.gif" }
          ]
        },
        {
          id: "daejeon-2d",
          badge: "ТЭДЖОН · 1 НОЧЬ / 2 ДНЯ",
          title: "Тэджон: пекарня Сонсимдан и город за 2 дня",
          summary: "Знаменитая пекарня Сонсимдан, центральный рынок, калькуксу и озеро Тэчхонхо.",
          image: "./images/city-daejeon.png",
          days: [
            { day: "День 1", title: "Пекарня Сонсимдан и рынок", detail: "Пекарня Сонсимдан → калькуксу и тубу туручхиги у центрального рынка.", transit: "Метро Тэджона (линия 1, ст. Jungangno / Daejeon) или городские автобусы", oneWayFare: "~₩1,400–₩1,550", image: "./images/daejeon-day1-sungsimdang.gif" },
            { day: "День 2", title: "Парки / Тэчхонхо и отъезд", detail: "Прогулка в парке или у озера Тэчхонхо → выезд со станции Тэджон.", transit: "Городские автобусы Тэджона (101, 311, 606) и метро (линия 1)", oneWayFare: "~₩1,400–₩1,550", image: "./images/daejeon-day2-daecheongho.gif" }
          ]
        }
      ]
    },
    destinations: {
      sectionTitle: "Рекомендуемые места по регионам",
      sectionSubtitle: "Отдельный раздел с маршрутами по Сеулу, Пусану, Канвондо, Чеджу, Инчхону, Чолла и Тэджону.",
      spots: []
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
