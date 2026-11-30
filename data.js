const travelData = {
  en: {
    badge: "South Korea First-Timer's Handbook",
    heroTitle: "Experience the Pulse of Korea",
    heroSubtitle: "Essential survival tips, local apps, and smart hacks for your first trip to South Korea.",
    searchPlaceholder: "Search tips (e.g., Subway, T-money, WOWPASS, Bus, Rent)...",
    readMore: "Read Full Guide & Map",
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
        image: "https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=800&q=80",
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
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80",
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
        image: "https://images.unsplash.com/photo-1580651315530-69c8e0026377?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 4,
        category: "transport",
        badge: "AIRPORT RAIL",
        title: "Incheon Airport to Seoul: AREX Express vs. All-Stop",
        summary: "Bright, fast, and traffic-free rail connection from B1 Transportation Center to downtown Seoul.",
        detail: "Follow 'Airport Railroad' signs to B1. Express Train reaches Seoul Station non-stop in 43 mins. All-Stop Train stops at Hongik Univ. (Hongdae) and connects to all Seoul Metro lines.",
        image: "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=800&q=80",
        links: [
          { label: "AREX Express Timetable & Booking", url: "https://www.arex.or.kr/" }
        ]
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
      },
      {
        id: 7,
        category: "emergency",
        badge: "STEP 1 · AIRPORT",
        title: "First Stop at Incheon Airport: eSIM, USIM, or Pocket Wi-Fi",
        summary: "Get connected before leaving the terminal—airport Wi-Fi stops once you step outside.",
        detail: "1) eSIM (Fastest): Buy online before flying, connect to free Airport Wi-Fi, scan the QR code, and turn on Data Roaming. 2) Physical USIM: Show your passport at SKT/KT/LG U+ booths in the 1F Arrival Hall for instant installation. 3) Pocket Wi-Fi: Best for groups, though you must carry, charge, and return the router at departure.",
        image: "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 8,
        category: "transport",
        badge: "STEP 2 · LIMOUSINE BUS",
        title: "Airport Limousine Bus: Routes, Bus Numbers & Platforms",
        summary: "Direct buses from 1F Arrival Platforms to Myeongdong, Hongdae, Gangnam, and regional cities.",
        detail: "Buy a ticket at the 1F indoor ticket counter or outdoor kiosk, then step out to your numbered platform. Staff load your luggage underneath.",
        image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=800&q=80",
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
        id: 9,
        category: "transport",
        badge: "STEP 2 · TRAIN",
        title: "AREX Airport Railroad: Express vs. All-Stop Train",
        summary: "Follow signs to B1 Transportation Center to beat Seoul rush-hour traffic.",
        detail: "Express Train (Orange): Non-stop to Seoul Station in 43 mins (reserved seat ticket required). All-Stop Train (Blue): Stops at Hongik Univ. (Hongdae) and connects to Seoul Metro lines—just tap your T-money card.",
        image: "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 10,
        category: "transport",
        badge: "STEP 2 · CAR RENTAL",
        title: "Renting a Car at Incheon Airport: Desks, Map & IDP Rules",
        summary: "Pick up your car at T1 1F or T2 B1. Physical International Driving Permit (IDP) is mandatory.",
        detail: "Present three physical documents at the airport desk: Passport, Home Driver's License, and Geneva Convention International Driving Permit (IDP booklet). Digital copies are strictly rejected.",
        image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=800&q=80",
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
    ]
  },
  ko: {
    badge: "한국 첫 방문 여행자를 위한 핸드북",
    heroTitle: "한국의 역동적인 에너지를 경험하세요",
    heroSubtitle: "한국을 처음 방문하는 여행자를 위한 필수 앱, 교통, 문화, 생존 가이드.",
    searchPlaceholder: "팁 검색 (예: 지하철, 티머니, 와우패스, 리무진, 렌터카)...",
    readMore: "상세 가이드 & 약도 보기",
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
        image: "https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=800&q=80",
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
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80",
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
        image: "https://images.unsplash.com/photo-1580651315530-69c8e0026377?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 4,
        category: "transport",
        badge: "공항철도",
        title: "인천공항 → 서울 시내: 공항철도(AREX) 이용 가이드",
        summary: "밝고 쾌적한 지하 1층 교통센터에서 교통체증 없이 서울역·홍대입구까지 한 번에 이동하세요.",
        detail: "지하 1층 교통센터(Airport Railroad) 표지판을 따라 이동하세요. 직통열차는 서울역까지 무정차 43분, 일반열차는 홍대입구역·김포공항역 등에 정차하며 서울 지하철 전 노선으로 환승됩니다.",
        image: "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=800&q=80",
        links: [
          { label: "공항철도(AREX) 시간표 및 예매", url: "https://www.arex.or.kr/" }
        ]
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
      },
      {
        id: 7,
        category: "emergency",
        badge: "1단계 · 공항 통신",
        title: "입국장 첫 번째 미션: eSIM, 유심(USIM), 포켓와이파이 개통",
        summary: "공항 건물을 나서는 순간 무료 와이파이가 끊기므로 이동 전에 반드시 통신을 연결하세요.",
        detail: "1) eSIM(추천): 출국 전 온라인 구매 후 공항 무료 Wi-Fi에서 QR코드를 스캔하면 1분 만에 개통됩니다. 2) 실물 유심: 1층 입국장 통신사(SKT·KT·LG U+) 부스에 여권을 제시하면 직원이 바로 교체해 줍니다. 3) 포켓와이파이: 여럿이 함께 쓰기 좋지만 출국 시 공항 부스에 반드시 반납해야 합니다.",
        image: "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 8,
        category: "transport",
        badge: "2단계 · 리무진 버스",
        title: "인천공항 리무진 버스: 주요 도시별 노선·버스번호·승강장 안내",
        summary: "1층 입국장 승강장에서 서울 주요 거점(명동·홍대·강남) 및 전국 주요 도시로 직행합니다.",
        detail: "1층 입국장 내부 매표소 또는 외부 무인 발권기에서 목적지 좌석 티켓을 구매한 뒤 해당 승강장 번호로 나가세요. 기사님이 캐리어를 짐칸에 실어줍니다.",
        image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=800&q=80",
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
        id: 9,
        category: "transport",
        badge: "2단계 · 공항철도",
        title: "공항철도(AREX): 직통열차 vs 일반열차 선택 가이드",
        summary: "지하 1층 교통센터로 이동하면 교통체증 없이 정시에 서울 도심으로 들어갈 수 있습니다.",
        detail: "직통열차(주황색): 서울역까지 무정차 43분 소요(별도 지정석 티켓 구매). 일반열차(파란색): 홍대입구역·김포공항역 등에 정차하며 T-money 교통카드를 찍고 바로 탑승해 서울 지하철로 환승하기 좋습니다.",
        image: "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 10,
        category: "transport",
        badge: "2단계 · 렌터카",
        title: "인천공항 렌터카: 데스크 위치·공식 사이트·국제면허증 안내",
        summary: "T1 1층 및 T2 지하 1층 데스크에서 차량 인수 가능! 실물 국제운전면허증(IDP) 지참 필수.",
        detail: "차량 인수 시 '여권 + 자국 운전면허증 + 제네바 협약 국제운전면허증(IDP) 실물 책자' 3가지를 모두 제시해야 합니다. 모바일 면허증이나 사본은 인정되지 않습니다.",
        image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=800&q=80",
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
    ]
  },
  ru: {
    badge: "Путеводитель для тех, кто в Корее впервые",
    heroTitle: "Почувствуйте пульс Кореи",
    heroSubtitle: "Главные советы по выживанию, полезные приложения и лайфхаки для первой поездки в Южную Корею.",
    searchPlaceholder: "Поиск советов (например: метро, T-money, WOWPASS, автобус, авто)...",
    readMore: "Подробнее, схема и ссылки",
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
        image: "https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=800&q=80",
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
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80",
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
        image: "https://images.unsplash.com/photo-1580651315530-69c8e0026377?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 4,
        category: "transport",
        badge: "АЭРОЭКСПРЕСС",
        title: "Из Инчхона в Сеул: поездка на AREX без пробок",
        summary: "Светлый и современный транспортный центр на этаже B1 с прямым выходом к поездам.",
        detail: "Следуйте указателям 'Airport Railroad' на этаж B1. Экспресс идёт до Сеульского вокзала 43 минуты без остановок, обычная электричка удобна для пересадки на Хондэ.",
        image: "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=800&q=80",
        links: [
          { label: "Расписание и билеты AREX", url: "https://www.arex.or.kr/" }
        ]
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
      },
      {
        id: 7,
        category: "emergency",
        badge: "ШАГ 1 · СВЯЗЬ В АЭРОПОРТУ",
        title: "Первым делом в Инчхоне: eSIM, SIM-карта или Pocket Wi-Fi",
        summary: "Бесплатный Wi-Fi работает только внутри терминала — подключите связь до выхода из аэропорта.",
        detail: "1) eSIM (быстрее всего): купите онлайн до вылета, подключитесь к Wi-Fi аэропорта, отсканируйте QR-код и включите роуминг данных. 2) Физическая SIM-карта: покажите паспорт на стойках SKT, KT или LG U+ в зале прилёта (1 этаж) — сотрудник сам установит карту. 3) Pocket Wi-Fi: выгодно для компании, но роутер нужно заряжать и сдать в аэропорту при вылете.",
        image: "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 8,
        category: "transport",
        badge: "ШАГ 2 · АВТОБУС-ЛИМУЗИН",
        title: "Автобусы из Инчхона: маршруты, номера и платформы посадки",
        summary: "Прямые рейсы с 1 этажа в Мёндон, Хондэ, Каннам, а также в Пусан, Тэгу и другие города.",
        detail: "Купите билет с указанием места в кассе или автомате на 1 этаже зала прилёта и выйдите к нужной платформе. Водитель поможет убрать багаж.",
        image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=800&q=80",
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
        id: 9,
        category: "transport",
        badge: "ШАГ 2 · ПОЕЗД AREX",
        title: "Аэроэкспресс AREX: прямой поезд или обычная электричка",
        summary: "Спуститесь на этаж B1 (Transportation Center), чтобы доехать в центр без пробок.",
        detail: "Экспресс (оранжевый): без остановок до Сеульского вокзала за 43 минуты (нужен отдельный билет с местом). Обычный поезд (синий): останавливается на станции Хондэ (Hongik Univ.) и удобен для пересадки на метро — оплата картой T-money.",
        image: "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 10,
        category: "transport",
        badge: "ШАГ 2 · АРЕНДА АВТО",
        title: "Аренда авто в Инчхоне: стойки, схема и ссылки на бронь",
        summary: "Получение авто в T1 (1 этаж) и T2 (B1). Обязательно возьмите бумажное МВУ.",
        detail: "На стойке в аэропорту потребуются три оригинала: загранпаспорт, национальные права и бумажная книжка Международного водительского удостоверения (МВУ Женевской конвенции).",
        image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=800&q=80",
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
    ]
  }
};
