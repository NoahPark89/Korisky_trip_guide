const travelData = {
  en: {
    badge: "South Korea First-Timer's Handbook",
    heroTitle: "Experience the Pulse of Korea",
    heroSubtitle: "Essential survival tips, local apps, and smart hacks for your first trip to South Korea.",
    searchPlaceholder: "Search tips (e.g., Subway, T-money, Map, Tipping)...",
    readMore: "Read Full Guide",
    footer: "© 2026 Korisky Trip Guide. Built for travelers exploring South Korea.",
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
        image: "https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 2,
        category: "transport",
        badge: "SMART MOVE",
        title: "Get a T-money or WOWPASS Card at the Airport",
        summary: "One tap pays for subways, buses, taxis, and convenience stores nationwide.",
        detail: "Buy a T-money card at any airport convenience store (CU, GS25, 7-Eleven) and top it up with Korean Won (KRW) cash. If you want currency exchange + transit in one, get a WOWPASS.",
        image: "https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 3,
        category: "food",
        badge: "CULTURE",
        title: "No Tipping & Press the Table Call Bell",
        summary: "Tipping is not practiced in Korea, and side dishes (Banchan) are freely refillable.",
        detail: "Look for a small button on the corner of your restaurant table to call staff. Water and extra side dishes are often self-service—just look for the 'Self (셀프)' bar.",
        image: "https://images.unsplash.com/photo-1580651315530-69c8e0026377?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 4,
        category: "transport",
        badge: "AIRPORT",
        title: "Incheon Airport to Seoul: AREX vs. Limousine Bus",
        summary: "Take the Express Train (43 mins to Seoul Station) or a comfy Airport Bus straight to your hotel.",
        detail: "If your hotel is near a subway hub, take the AREX Express Train. If you have heavy luggage and want door-to-door drop-off in Myeongdong or Gangnam, take the Airport Limousine Bus.",
        image: "https://images.unsplash.com/photo-1546874177-9e664107314e?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 5,
        category: "apps",
        badge: "TAXI & TRANSLATE",
        title: "Install Papago & Kakao T Before Arrival",
        summary: "Papago translates Korean menus via camera; Kakao T hails taxis without language barriers.",
        detail: "Use Papago's 'Image' mode to scan Korean restaurant menus instantly. Link your international credit card or choose 'Pay to Driver' in Kakao T to call a cab anywhere.",
        image: "https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 6,
        category: "emergency",
        badge: "24/7 HELP",
        title: "Dial 1330 for 24/7 Tourist Helpline & Translation",
        summary: "Free multilingual travel assistance, interpretation, and tourist police support.",
        detail: "Call 1330 (no area code needed) anytime for English, Japanese, or Chinese support. For emergencies: Police is 112, Fire & Ambulance is 119.",
        image: "https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },
  ko: {
    badge: "한국 첫 방문 여행자를 위한 핸드북",
    heroTitle: "한국의 역동적인 에너지를 경험하세요",
    heroSubtitle: "한국을 처음 방문하는 여행자를 위한 필수 앱, 교통, 문화, 생존 가이드.",
    searchPlaceholder: "팁 검색 (예: 지하철, 티머니, 지도, 팁 문화)...",
    readMore: "자세히 보기",
    footer: "© 2026 Korisky Trip Guide. 한국 여행자를 위한 실전 가이드.",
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
        image: "https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 2,
        category: "transport",
        badge: "스마트 이동",
        title: "공항 편의점에서 T-money 또는 WOWPASS 구매",
        summary: "카드 한 장으로 전국 지하철, 버스, 택시, 편의점 결제가 모두 가능합니다.",
        detail: "공항 내 CU, GS25, 세븐일레븐에서 교통카드를 구매해 원화 현금으로 충전하세요. 환전과 교통카드 기능을 함께 쓰려면 WOWPASS가 편리합니다.",
        image: "https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 3,
        category: "food",
        badge: "식사 에티켓",
        title: "팁(Tip) 문화 없음 & 테이블 호출 벨 활용",
        summary: "한국 식당에는 팁 문화가 없으며, 기본 반찬은 대부분 무료로 리필됩니다.",
        detail: "직원을 부를 땐 테이블 모서리의 호출 벨을 누르세요. 물과 추가 반찬은 '셀프(Self)' 코너에서 직접 가져다 먹는 경우가 많습니다.",
        image: "https://images.unsplash.com/photo-1580651315530-69c8e0026377?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 4,
        category: "transport",
        badge: "공항 이동",
        title: "인천공항 → 서울 시내: 공항철도(AREX) vs 리무진 버스",
        summary: "서울역까지 43분 직통열차 또는 숙소 앞까지 가는 공항버스를 선택하세요.",
        detail: "지하철 환승이 편한 곳이라면 AREX 직통열차가 가장 빠릅니다. 캐리어가 많고 명동·강남 등 호텔 앞까지 편하게 가려면 공항 리무진 버스를 추천합니다.",
        image: "https://images.unsplash.com/photo-1546874177-9e664107314e?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 5,
        category: "apps",
        badge: "번역 & 택시",
        title: "파파고(Papago) & 카카오 T 사전 설치",
        summary: "파파고 카메라로 한국어 메뉴판을 번역하고, 카카오 T로 목적지를 쉽게 입력하세요.",
        detail: "식당 메뉴판은 파파고 '이미지' 번역 기능으로 스캔하면 바로 읽을 수 있습니다. 택시는 카카오 T에서 '직접 결제'를 선택하면 해외 카드 등록 없이도 호출 가능합니다.",
        image: "https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 6,
        category: "emergency",
        badge: "24시간 지원",
        title: "관광통역안내전화 1330 활용하기",
        summary: "24시간 무료 다국어 통역, 관광 안내, 불편 신고 서비스를 제공합니다.",
        detail: "언어 소통이 어렵거나 길을 잃었을 때 국번 없이 1330으로 전화하세요. 긴급 신고는 경찰 112, 화재 및 구급차는 119입니다.",
        image: "https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },
  ru: {
    badge: "Путеводитель для тех, кто в Корее впервые",
    heroTitle: "Почувствуйте пульс Кореи",
    heroSubtitle: "Главные советы по выживанию, полезные приложения и лайфхаки для первой поездки в Южную Корею.",
    searchPlaceholder: "Поиск советов (например: метро, T-money, карта, чаевые)...",
    readMore: "Подробнее",
    footer: "© 2026 Korisky Trip Guide. Практический гид для путешественников по Южной Корее.",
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
        image: "https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 2,
        category: "transport",
        badge: "УДОБНО",
        title: "Карта T-money или WOWPASS в аэропорту",
        summary: "Одна карта для оплаты метро, автобусов, такси и магазинов по всей стране.",
        detail: "Купите карту T-money в круглосуточном магазине в аэропорту (CU, GS25, 7-Eleven) и пополните наличными вонами (KRW). Для совмещения обмена валюты и проезда подойдёт WOWPASS.",
        image: "https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 3,
        category: "food",
        badge: "ЭТИКЕТ",
        title: "Без чаевых и кнопка вызова официанта на столе",
        summary: "В Корее не принято оставлять чаевые, а закуски (панчхан) часто бесплатные.",
        detail: "Чтобы позвать персонал, нажмите кнопку на краю стола. Вода и добавка закусок во многих местах самообслуживанием — ищите стойку 'Self (셀프)'.",
        image: "https://images.unsplash.com/photo-1580651315530-69c8e0026377?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 4,
        category: "transport",
        badge: "АЭРОПОРТ",
        title: "Из Инчхона в Сеул: экспресс AREX или автобус-лимузин",
        summary: "Экспресс-поезд до Сеульского вокзала за 43 минуты или автобус прямо до отеля.",
        detail: "Если удобно пересаживаться на метро, выбирайте AREX Express. Если много багажа и нужен выезд ближе к отелю (например, в Мёндоне или Каннаме), удобнее автобус-лимузин.",
        image: "https://images.unsplash.com/photo-1546874177-9e664107314e?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 5,
        category: "apps",
        badge: "ПЕРЕВОД И ТАКСИ",
        title: "Установите Papago и Kakao T заранее",
        summary: "Papago переводит меню через камеру, а Kakao T помогает вызвать такси.",
        detail: "Наведите камеру в режиме 'Image' в Papago на корейское меню для мгновенного перевода. В Kakao T можно выбрать оплату водителю или привязать карту для вызова машины.",
        image: "https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 6,
        category: "emergency",
        badge: "24/7 ПОМОЩЬ",
        title: "Горячая линия для туристов 1330 — круглосуточно",
        summary: "Бесплатная многоязычная справочная, помощь с переводом и поддержка туристов.",
        detail: "Звоните 1330 без кода города в любое время. В экстренных случаях: полиция — 112, пожарная и скорая помощь — 119.",
        image: "https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?auto=format&fit=crop&w=800&q=80"
      }
    ]
  }
};
