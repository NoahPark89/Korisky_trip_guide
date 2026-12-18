window.travelData = window.travelData || {};
var travelData = window.travelData;
travelData["ko"] = {
  "badge": "한국 첫 방문 여행자를 위한 핸드북",
  "heroTitle": "한국의 역동적인 에너지를 경험하세요",
  "heroSubtitle": "한국을 처음 방문하는 여행자를 위한 필수 앱, 교통, 문화, 생존 가이드.",
  "searchPlaceholder": "팁 검색 (예: 지하철, 편의점, 생존 한국어, 화장실, 세관)...",
  "readMore": "자세히 보기",
  "footer": "© 2026 Korisky Trip Guide. 개인 여행 가이드 사이트.",
  "footerCopyright": "All rights reserved. 개인 사이트의 콘텐츠 및 여행 가이드 저작권은 보호받습니다.",
  "footerInquiryLabel": "협찬 · 제휴 문의:",
  "navTips": "여행 팁",
  "navPlanner": "환율 · 일정 · 예산",
  "navDestinations": "지역별 추천 여행지",
  "navBooking": "호텔, 공연티켓 예매",
  "categories": [
    {
      "id": "all",
      "name": "전체 보기"
    },
    {
      "id": "apps",
      "name": "필수 앱"
    },
    {
      "id": "transport",
      "name": "교통 & 결제"
    },
    {
      "id": "convenience",
      "name": "편의시설"
    },
    {
      "id": "korean",
      "name": "생존형 한국어"
    },
    {
      "id": "food",
      "name": "음식 & 문화"
    },
    {
      "id": "entry",
      "name": "입국/비자/세관"
    },
    {
      "id": "emergency",
      "name": "긴급 & 통신"
    }
  ],
  "tips": [
    {
      "id": 1,
      "category": "apps",
      "badge": "필수",
      "title": "구글 맵 대신 네이버 지도 또는 카카오맵 사용",
      "summary": "한국에서는 보안법상 구글 맵의 도보 및 내비게이션 길찾기 기능이 제한됩니다.",
      "detail": "입국 전 'Naver Map' 또는 'KakaoMap'을 설치하세요. 영문 지원은 물론 실시간 지하철 도착 정보와 빠른 환승 출구 번호까지 정확히 안내합니다.",
      "ctaLabel": "지도 링크 보기",
      "image": "./images/tip-map.png",
      "links": [
        {
          "label": "네이버 지도 열기",
          "url": "https://map.naver.com/"
        },
        {
          "label": "카카오맵 열기",
          "url": "https://map.kakao.com/"
        }
      ]
    },
    {
      "id": 2,
      "category": "transport",
      "badge": "교통카드",
      "title": "공항 내 T-money & WOWPASS 구매처 및 약도 안내",
      "summary": "카드 한 장으로 지하철·버스·편의점 결제 해결! 공항 내 정확한 구매·발급 위치를 확인하세요.",
      "detail": "공항 1층 입국장 및 지하 1층 편의점(CU, GS25, 세븐일레븐)에서 T-money를 구매해 현금 충전할 수 있습니다. 외화 환전과 교통카드 기능을 한 번에 쓰려면 WOWPASS 무인 발급기를 이용하세요.",
      "ctaLabel": "약도 & 위치 보기",
      "image": "./images/tip-tmoney.png",
      "locationGuide": {
        "heading": "인천공항 층별 구매·발급 위치 약도",
        "items": [
          {
            "tag": "WOWPASS T1",
            "place": "제1여객터미널 · B1 공항철도 개찰구 앞 & 1F 입국장",
            "desc": "일반열차 개찰구 인근 및 1층 7~8번 게이트 주변 주황색 무인 키오스크"
          },
          {
            "tag": "WOWPASS T2",
            "place": "제2여객터미널 · B1 교통센터",
            "desc": "공항철도 개찰구 맞은편 교통센터 내 위치"
          },
          {
            "tag": "T-money",
            "place": "1F 입국장 및 B1 편의점 (CU · GS25 · 세븐일레븐)",
            "desc": "24시간 계산대 구매 가능 및 지하철역 내 교통카드 자판기에서 현금 충전"
          }
        ]
      },
      "links": [
        {
          "label": "WOWPASS 공식 발급처 지도",
          "url": "https://www.wowpass.io/locations"
        },
        {
          "label": "T-money 공식 안내",
          "url": "https://pay.tmoney.co.kr/"
        },
        {
          "label": "인천공항 층별 안내도",
          "url": "https://www.airport.kr/ap_ko/1461/subview.do"
        }
      ]
    },
    {
      "id": 11,
      "category": "convenience",
      "badge": "편의점 · 현금",
      "title": "편의점 무인결제 & 현금·쓰레기 처리 팁",
      "summary": "도심 편의점 무인결제(키오스크) 이용법, 현금 필요한 순간, 쓰레기통 주의사항을 모았습니다.",
      "detail": "CU·GS25·세븐일레븐 등에서는 바코드를 직접 찍고 결제하는 무인결제 기기가 흔합니다. 교통카드 충전이나 소규모 매장·시장에서는 현금(KRW)이 유용하며, 도심 길가 쓰레기통이 적으므로 포장재·컵은 숙소나 역사 쓰레기통을 이용하는 것이 좋습니다.",
      "ctaLabel": "편의점 이용 팁 보기",
      "image": "./images/tip-convenience-cash.png",
      "locationGuide": {
        "heading": "편의점 무인결제 & 현금·쓰레기 실전 팁",
        "items": [
          {
            "tag": "무인결제",
            "place": "바코드 스캔 → 결제수단 선택 → 카드/현금 결제",
            "desc": "인식이 안 되거나 헷갈리면 직원에게 도움을 요청하세요."
          },
          {
            "tag": "현금 활용",
            "place": "교통카드 충전 · 전통시장 · 소규모 식당",
            "desc": "공항/역/편의점 ATM 이용 시 해외카드 수수료 및 원화/현지화 선택을 확인하세요."
          },
          {
            "tag": "쓰레기 배출",
            "place": "번화가 길가 쓰레기통 부족",
            "desc": "컵·포장지는 들고 이동하다가 숙소 또는 역사 쓰레기통에 버리세요."
          }
        ]
      }
    },
    {
      "id": 12,
      "category": "convenience",
      "badge": "짐 보관 · 체크인",
      "title": "짐 보관 이동동선 & 숙소 체크인 팁",
      "summary": "이동일 캐리어 보관 방법(역사 보관함·숙소 맡기기)과 숙소 체크인·분리배출 안내입니다.",
      "detail": "체크인 전이나 체크아웃 후에는 주요 지하철역·기차역 보관함이나 숙소 프런트 짐 보관 서비스를 활용하면 이동이 수월합니다. 여권·현금·전자기기 등 귀중품은 직접 소지하고, 숙소 체크인/체크아웃 시간과 쓰레기 분리배출 기준을 지켜 주세요.",
      "ctaLabel": "짐 보관 · 체크인 보기",
      "image": "./images/tip-convenience.png",
      "locationGuide": {
        "heading": "짐 보관 및 숙소 이용 체크포인트",
        "items": [
          {
            "tag": "짐 보관",
            "place": "주요 지하철/KTX역 보관함 · 숙소 프런트",
            "desc": "귀중품은 보관함에 넣지 말고 항상 몸에 지니세요."
          },
          {
            "tag": "체크인/아웃",
            "place": "일반적으로 체크인 15시 · 체크아웃 11시 전후",
            "desc": "늦은 밤 도착 시 숙소나 호스트에게 미리 일정을 알리세요."
          },
          {
            "tag": "분리배출",
            "place": "일반쓰레기 · 재활용 · 음식물 구분",
            "desc": "한옥·렌탈 숙소 이용 시 안내된 분리배출 규칙을 따르세요."
          }
        ]
      }
    },
    {
      "id": 13,
      "category": "korean",
      "badge": "생존형 한국어",
      "title": "여행 현장에서 바로 쓰는 생존형 한국어 모음",
      "summary": "인사·사과·주문부터 계산, 맵기 조절, 포장, 화장실, 사진 부탁까지 실전 표현을 담았습니다.",
      "detail": "짧고 정중한 한국어 한마디는 식당·카페·관광지에서 소통을 훨씬 부드럽게 만들어 줍니다.",
      "ctaLabel": "표현 치트시트 보기",
      "image": "./images/tip-korean.png",
      "phraseSheet": {
        "heading": "상황별 생존형 한국어 카드",
        "items": [
          {
            "scene": "기본 인사말",
            "kr": "안녕하세요",
            "pron": "Annyeonghaseyo",
            "meaning": "안녕하세요 (Hello)",
            "tip": "매장에 들어가거나 직원·상대방을 만날 때 가장 기본이 되는 인사말입니다."
          },
          {
            "scene": "사과할 때",
            "kr": "죄송합니다",
            "pron": "Joesonghamnida",
            "meaning": "죄송합니다 (I'm sorry / Excuse me)",
            "tip": "부딪혔거나 길을 막았을 때, 실수나 양해를 구할 때 정중하게 쓸 수 있습니다."
          },
          {
            "scene": "주문할 때",
            "kr": "주문할게요",
            "pron": "Jumunhalgeyo",
            "meaning": "주문할게요 (I'd like to order)",
            "tip": "식당이나 카페에서 직원을 부르거나 메뉴 주문을 시작할 때 편하게 쓰세요."
          },
          {
            "scene": "계산할 때",
            "kr": "계산해 주세요",
            "pron": "Gyesanhae juseyo",
            "meaning": "계산해 주세요 (Bill / Check, please)",
            "tip": "카운터로 가거나 계산을 요청할 때 쓰는 표현입니다."
          },
          {
            "scene": "맵기 조절",
            "kr": "맵지 않게 해 주세요",
            "pron": "Maepji anhge hae juseyo",
            "meaning": "맵지 않게 해 주세요 (Not spicy, please)",
            "tip": "국물·면·떡볶이·양념 메뉴를 주문할 때 맵기를 낮춰 달라고 요청할 때 좋습니다."
          },
          {
            "scene": "포장 요청",
            "kr": "포장해 주세요",
            "pron": "Pojanghae juseyo",
            "meaning": "포장해 주세요 (For takeout / Pack this)",
            "tip": "음료·디저트 테이크아웃이나 남은 음식 포장을 부탁할 때 쓰세요."
          },
          {
            "scene": "화장실 위치",
            "kr": "화장실 어디예요?",
            "pron": "Hwajangsil eodiyeyo?",
            "meaning": "화장실 어디예요? (Where is the restroom?)",
            "tip": "역사·상가·식당에서 화장실 위치를 물을 때 바로 활용할 수 있습니다."
          },
          {
            "scene": "사진 촬영 부탁",
            "kr": "사진 찍어 주실 수 있나요?",
            "pron": "Sajin jjigeo jusil su innayo?",
            "meaning": "사진 찍어 주실 수 있나요? (Could you take a photo?)",
            "tip": "명소에서 사진을 부탁할 때 카메라를 건네며 정중하게 물어볼 수 있습니다."
          }
        ]
      }
    },
    {
      "id": 3,
      "category": "food",
      "badge": "식사·문화·화장실",
      "title": "식당·카페·숙소 에티켓 & 화장실 이용 팁",
      "summary": "팁 문화 없음, 혼밥·주문 기준, 카페·신발 에티켓, 화장실 비밀번호/표기 안내입니다.",
      "detail": "한국 식당에는 팁 문화가 없고 기본 반찬은 호출 벨이나 셀프 코너를 이용하는 경우가 많습니다. 고기·전골류는 2인분 이상 주문 기준이 있을 수 있어 혼밥 시에는 분식·국밥·덮밥·푸드코트가 편합니다. 카페 키오스크·이용시간, 한옥/방의 신발 벗는 문화도 미리 확인하세요. 상가 화장실은 남녀 구분과 출입문 비밀번호 여부를 확인해야 합니다.",
      "ctaLabel": "에티켓·화장실 보기",
      "image": "./images/tip-food.png",
      "locationGuide": {
        "heading": "식당·카페·숙소 및 화장실 체크포인트",
        "items": [
          {
            "tag": "식당/혼밥",
            "place": "팁 없음 · 호출 벨 · 2인 이상 주문 메뉴 유의",
            "desc": "혼밥에는 김밥/분식, 국밥·칼국수, 덮밥·푸드코트 등이 무난합니다."
          },
          {
            "tag": "카페/숙소",
            "place": "키오스크 주문 · 이용시간 · 신발 벗기",
            "desc": "한옥이나 좌식 공간·숙소 입구에서는 신발을 벗는지 확인하세요."
          },
          {
            "tag": "화장실",
            "place": "남/녀 표기 · 상가 비밀번호 · 비치품 확인",
            "desc": "건물 화장실 잠금 비밀번호가 영수증에 적혀 있는 곳도 있습니다."
          }
        ]
      }
    },
    {
      "id": 14,
      "category": "entry",
      "badge": "입국 · 비자 · 세관",
      "title": "입국 체크포인트, 비자 확인 & 세관·면세 안내",
      "summary": "입국 절차와 여권 지참, 체류 비자 확인, 세관 반입·신고 및 면세 쇼핑 핵심입니다.",
      "detail": "출국 전 국적별 비자 및 입국 요건을 확인하고, 입국 후에도 면세(Tax-Free) 쇼핑이나 숙소·본인 확인을 위해 여권을 안전하게 소지하세요. 세관에서는 반입 금지·신고 대상 품목과 면세 한도 규정을 준수해야 합니다.",
      "ctaLabel": "입국·비자·세관 안내",
      "image": "./images/tip-entry.png",
      "locationGuide": {
        "heading": "입국·비자·세관 기본 체크포인트",
        "items": [
          {
            "tag": "입국 체크",
            "place": "입국 심사 & 신분/여권 확인",
            "desc": "택스리펀 및 숙소 체크인 등을 위해 여권 관리에 유의하세요."
          },
          {
            "tag": "비자 확인",
            "place": "무비자/전자여행허가/비자 요건 사전 확인",
            "desc": "항공권 예약 전 체류 가능 자격과 기간을 확인하세요."
          },
          {
            "tag": "세관 & 면세",
            "place": "반입 제한 품목 신고 & 면세 한도 준수",
            "desc": "동식물·축산물 등 반입 금지 품목과 세관 신고 대상 여부를 꼭 확인하세요."
          }
        ]
      },
      "links": [
        {
          "label": "관세청(Korea Customs)",
          "url": "https://www.customs.go.kr/english/main.do"
        },
        {
          "label": "하이코리아(HiKorea)",
          "url": "https://www.hikorea.go.kr/"
        }
      ]
    },
    {
      "id": 4,
      "category": "transport",
      "badge": "공항철도",
      "title": "인천공항 → 서울 시내: 공항철도(AREX) 직통 vs 일반",
      "summary": "밝고 쾌적한 지하 1층 교통센터에서 직통열차와 일반열차 정차역을 비교해 보세요.",
      "detail": "지하 1층 교통센터(Airport Railroad) 표지판을 따라 이동하세요. 직통열차는 서울역까지 무정차 43분, 일반열차는 김포공항·홍대입구·디지털미디어시티(DMC) 등 주요 역에 정차합니다.",
      "ctaLabel": "정차역 비교 보기",
      "image": "./images/tip-arex.png",
      "comparison": {
        "heading": "직통열차 vs 일반열차 정차역 비교",
        "express": {
          "title": "직통열차 (Express)",
          "tag": "43분 · 무정차",
          "meta": "지정좌석제 · 주황색",
          "stops": "정차역: 인천공항 1·2터미널 ↔ 서울역 직행 (중간 정차 없음)."
        },
        "allStop": {
          "title": "일반열차 (All-Stop)",
          "tag": "약 66분 · 14개 역",
          "meta": "T-money 탑승 · 파란색",
          "stops": "정차역: 인천공항 1·2터미널, 운서, 검암, 계양, 김포공항, 마곡나루, 디지털미디어시티(DMC), 홍대입구, 공덕, 서울역 등."
        }
      },
      "links": [
        {
          "label": "공항철도(AREX) 공식 사이트",
          "url": "https://www.arex.or.kr/"
        }
      ]
    },
    {
      "id": 5,
      "category": "apps",
      "badge": "번역 & 택시",
      "title": "파파고, 카카오 T & 외국인 우버(Uber) 활용",
      "summary": "파파고로 메뉴를 번역하고, 카카오 T나 해외 계정·카드로도 편한 Uber로 택시를 호출하세요.",
      "detail": "식당 메뉴판은 파파고 '이미지' 번역 기능으로 바로 읽을 수 있습니다. 한국에서는 Uber가 국내 택시 서비스와 연동되어 외국인 여행자도 해외 계정·카드로 택시 호출이 가능합니다.",
      "ctaLabel": "파파고·카카오T·우버 링크",
      "image": "./images/tip-taxi.png",
      "links": [
        {
          "label": "네이버 파파고(Papago)",
          "url": "https://papago.naver.com/"
        },
        {
          "label": "카카오 T (Google Play)",
          "url": "https://play.google.com/store/apps/details?id=com.kakao.taxi"
        },
        {
          "label": "카카오 T (App Store)",
          "url": "https://apps.apple.com/kr/app/%EC%B9%B4%EC%B9%B4%EC%98%A4-t-%ED%83%9D%EC%8B%9C-%EC%84%B8%EC%B0%A8-%EC%A3%BC%EC%B0%A8-%EB%B0%94%EC%9D%B4%ED%81%AC-%ED%95%AD%EA%B3%B5-%ED%80%B5/id981110422"
        },
        {
          "label": "우버 코리아(Uber Korea)",
          "url": "https://www.uber.com/kr/ko/"
        }
      ]
    },
    {
      "id": 6,
      "category": "emergency",
      "badge": "24시간 지원",
      "title": "관광통역안내전화 1330 활용하기",
      "summary": "24시간 무료 다국어 통역, 관광 안내, 불편 신고 서비스를 제공합니다.",
      "detail": "언어 소통이 어렵거나 길을 잃었을 때 국번 없이 1330으로 전화하세요. 긴급 신고는 경찰 112, 화재 및 구급차는 119입니다.",
      "ctaLabel": "관광청 사이트 이동",
      "image": "./images/tip-1330.png",
      "links": [
        {
          "label": "한국관광공사(Visit Korea 다국어)",
          "url": "https://english.visitkorea.or.kr/"
        }
      ]
    },
    {
      "id": 7,
      "category": "emergency",
      "badge": "1단계 · 공항 통신",
      "title": "입국장 첫 번째 미션: eSIM, 유심(USIM), 포켓와이파이",
      "summary": "인천공항 입국장에 상주하는 SKT·KT·LG U+ 위치 약도와 고객센터 연락처를 확인하세요.",
      "detail": "1) eSIM: 출국 전 온라인 구매 후 공항 와이파이에서 QR 등록. 2) 실물 유심: 입국장 SKT·KT·LG U+ 부스에 여권 제시. 3) 포켓와이파이: 여럿이 쓰기 좋으며 출국 시 반납.",
      "ctaLabel": "통신사 약도 & 연락처",
      "image": "./images/tip-sim.png",
      "locationGuide": {
        "heading": "인천공항 통신사(SKT·KT·LG U+) 위치 및 연락처",
        "items": [
          {
            "tag": "SK Telecom",
            "place": "T1 1F 입국장(2~3번, 12~13번 출구 인근) / T2 1F",
            "desc": "로밍 고객센터: +82-2-6343-9000"
          },
          {
            "tag": "KT 로밍",
            "place": "T1 1F 입국장(4~5번, 9~10번 출구 인근) / T2 1F",
            "desc": "로밍 고객센터: +82-2-2190-0901"
          },
          {
            "tag": "LG U+",
            "place": "T1 1F 입국장(6~8번, 10~11번 출구 인근) / T2 1F",
            "desc": "로밍 고객센터: +82-1544-0010"
          }
        ]
      },
      "links": [
        {
          "label": "SKT 로밍",
          "url": "https://www.skroaming.com/"
        },
        {
          "label": "KT 로밍",
          "url": "https://roaming.kt.com/"
        },
        {
          "label": "LG U+ 로밍",
          "url": "https://www.lguplus.com/ib-roaming/eng/pc/main"
        }
      ]
    },
    {
      "id": 8,
      "category": "transport",
      "badge": "2단계 · 리무진 버스",
      "title": "인천공항 리무진 버스: 주요 도시별 노선·버스번호·승강장",
      "summary": "1층 입국장 승강장에서 서울 주요 거점(명동·홍대·강남) 및 전국 주요 도시로 직행합니다.",
      "detail": "1층 입국장 내부 매표소 또는 외부 무인 발권기에서 목적지 좌석 티켓을 구매한 뒤 해당 승강장 번호로 나가세요. 기사님이 캐리어를 짐칸에 실어줍니다.",
      "ctaLabel": "버스번호 & 승강장 보기",
      "image": "./images/tip-bus.png",
      "locationGuide": {
        "heading": "주요 행선지별 버스 번호 & 제1터미널 1F 승강장",
        "items": [
          {
            "tag": "6001 / 6015번",
            "place": "서울 명동 · 을지로 · 동대문 방면",
            "desc": "T1 1F 5B / 11B 승강장 · 약 15~20분 간격 운행"
          },
          {
            "tag": "6002번",
            "place": "서울 홍대입구 · 신촌 · 종로 방면",
            "desc": "T1 1F 5B 승강장 · 홍대 중심가 직통"
          },
          {
            "tag": "6009 / 6000번",
            "place": "서울 강남역 · 가로수길 · 코엑스 방면",
            "desc": "T1 1F 4A / 7A 승강장 · 올림픽대로 경유"
          },
          {
            "tag": "지방 시외버스",
            "place": "부산 · 대구 · 대전 · 경주 · 속초 등 전국 도시",
            "desc": "T1 1F 11~13번 게이트 승강장 (매표소 좌석 예매 필수)"
          }
        ]
      },
      "links": [
        {
          "label": "인천공항 버스 노선·승강장 조회",
          "url": "https://www.airport.kr/ap_ko/1504/subview.do"
        },
        {
          "label": "시외버스 예매 (버스타고)",
          "url": "https://www.bustago.or.kr/"
        }
      ]
    },
    {
      "id": 10,
      "category": "transport",
      "badge": "2단계 · 렌터카",
      "title": "인천공항 렌터카: 데스크 위치·공식 사이트·국제면허증",
      "summary": "T1 1층 및 T2 지하 1층 데스크에서 차량 인수 가능! 실물 국제운전면허증(IDP) 지참 필수.",
      "detail": "차량 인수 시 '여권 + 자국 운전면허증 + 제네바 협약 국제운전면허증(IDP) 실물 책자' 3가지를 모두 제시해야 합니다. 모바일 면허증이나 사본은 인정되지 않습니다.",
      "ctaLabel": "렌터카 위치 & 예약",
      "image": "./images/tip-rentcar.png",
      "locationGuide": {
        "heading": "인천공항 렌터카 안내 데스크 위치",
        "items": [
          {
            "tag": "제1여객터미널",
            "place": "1F 입국장 동편 (13~14번 게이트 인근)",
            "desc": "롯데렌터카 · SK렌터카 공항 지점 데스크 위치"
          },
          {
            "tag": "제2여객터미널",
            "place": "B1 교통센터 (동편/서편 대합실 인근)",
            "desc": "철도·버스 승차장 인근 렌터카 안내 부스"
          }
        ]
      },
      "links": [
        {
          "label": "인천공항 렌터카 예약",
          "url": "https://www.trip.com/t/mloZug29cX2"
        }
      ]
    },
    {
      "id": 15,
      "category": "transport",
      "badge": "KTX · 기차 예매",
      "title": "KTX 예매하기",
      "summary": "서울역에서 출발하는 주요 지방 KTX 노선(부산·대전·여수·전주)과 바로 예매 링크를 정리했습니다.",
      "detail": "주말·성수기에는 인기 시간대 KTX 좌석이 빨리 매진되는 편이니 미리 예매하는 게 좋습니다. 아래 노선별 링크에서 바로 일정 조회와 예매를 진행할 수 있습니다.",
      "ctaLabel": "KTX 노선·예매 보기",
      "image": "./images/tip-ktx.png",
      "locationGuide": {
        "heading": "서울역 출발 주요 KTX 노선 안내",
        "items": [
          {
            "tag": "서울 → 부산",
            "place": "경부선 KTX · 약 2시간 15분~2시간 45분",
            "desc": "해운대·광안리·자갈치 코스 연결, 주말·연휴 조기 매진 잦음"
          },
          {
            "tag": "서울 → 대전",
            "place": "경부선 KTX · 약 50분~1시간 내외",
            "desc": "성심당·원도심 당일치기나 1박 2일에 가장 많이 이용하는 구간"
          },
          {
            "tag": "서울 → 여수엑스포",
            "place": "전라선 KTX · 약 3시간 내외",
            "desc": "여수 밤바다·해상케이블카 이동 시 직통 열차 시간표 확인 권장"
          },
          {
            "tag": "서울 → 전주",
            "place": "전라선 KTX · 약 1시간 40분~2시간 내외",
            "desc": "전주한옥마을·남부시장 미식 여행 시 가장 편리한 이동 수단"
          }
        ]
      },
      "links": [
        {
          "label": "서울 → 부산 KTX 예매",
          "url": "https://www.trip.com/t/YLxtatC9cX2"
        },
        {
          "label": "서울 → 대전 KTX 예매",
          "url": "https://www.trip.com/t/JrxxGgD9cX2"
        },
        {
          "label": "서울 → 여수 KTX 예매",
          "url": "https://www.trip.com/t/MLO4XHE9cX2"
        },
        {
          "label": "서울 → 전주 KTX 예매",
          "url": "https://www.trip.com/t/e9UyDpE9cX2"
        }
      ]
    }
  ],
  "fx": {
    "title": "실시간 환율 → KRW (원화)",
    "subtitle": "주요 통화별 1단위 기준 원화 환산 및 빠른 계산기",
    "converterLabel": "원화 빠른 환산기",
    "amountPlaceholder": "금액 입력",
    "updatedPrefix": "업데이트:",
    "fallbackNote": "기준 환율 (네트워크 지연 시 대체값)",
    "currencies": {
      "USD": "미국 달러 (USD)",
      "EUR": "유로 (EUR)",
      "JPY": "일본 엔 (JPY)",
      "CNY": "중국 위안 (CNY)",
      "THB": "태국 바트 (THB)",
      "MXN": "멕시코 페소 (MXN)",
      "BRL": "브라질 헤알 (BRL)",
      "SAR": "사우디아라비아 리얄 (SAR)",
      "AED": "아랍에미리트 디르함 (AED)",
      "RUB": "러시아 루블 (RUB)",
      "KZT": "카자흐스탄 텡게 (KZT)",
      "UZS": "우즈베키스탄 숨 (UZS)",
      "MNT": "몽골 투그릭 (MNT)"
    }
  },
  "itineraries": {
    "sectionTitle": "지역별 추천 여행 일정",
    "sectionSubtitle": "서울·부산·강원도(속초·동해안)·제주도·인천(송도·월미도·강화도)·경기 북부·경기 동부(가평·양평)·경기 남부(용인)·전라도(전주한옥마을·미식)·대전(성심당) 일차별 이동 및 예상 요금입니다.",
    "openBtn": "일차별 상세 보기",
    "transitLabel": "대중교통 · 이동 수단",
    "fareLabel": "예상 요금",
    "plans": [
      {
        "id": "seoul-4d",
        "badge": "서울 · 3박 4일",
        "title": "서울 핵심 3박 4일 베스트 일정",
        "summary": "경복궁·북촌한옥마을·인사동, 남산/한강 뷰, 홍대 문화와 명동 먹거리까지 도는 기본 코스.",
        "image": "./images/city-seoul.png",
        "days": [
          {
            "day": "1일차",
            "title": "인천공항 입국 · 교통카드 · 명동 거리",
            "detail": "공항 도착 → 유심/eSIM·티머니 준비 → 공항철도/리무진으로 서울 이동 → 명동 먹거리 탐방.",
            "transit": "공항철도(AREX) 일반열차 또는 공항리무진 버스(6001, 6015번) + 지하철 4호선 명동역",
            "oneWayFare": "공항철도+지하철 약 ₩4,750 / 리무진 약 ₩17,000",
            "image": "./images/seoul-day1-myeongdong.gif"
          },
          {
            "day": "2일차",
            "title": "경복궁 · 북촌한옥마을 · 인사동/익선동",
            "detail": "오전 경복궁 관람 → 북촌 한옥 골목 및 익선동 카페 투어 → 인사동 찻집·소품 산책.",
            "transit": "지하철 3호선(경복궁역·안국역) 또는 서울시내버스(109, 171, 272번)",
            "oneWayFare": "약 ₩1,400~₩1,550",
            "image": "./images/seoul-day2-gyeongbokgung.gif"
          },
          {
            "day": "3일차",
            "title": "홍대 감성거리 · 한강 또는 N서울타워",
            "detail": "홍대 소품샵·맛집 투어 → 한강 공원 산책 또는 N서울타워 야경 감상.",
            "transit": "지하철 2호선(홍대입구역) + 4호선(명동역) 또는 남산순환버스(01A·01B번)",
            "oneWayFare": "약 ₩1,550~₩1,650",
            "image": "./images/seoul-day3-namsan-hanriver.gif"
          },
          {
            "day": "4일차",
            "title": "성수동 투어 · 공항 이동 및 출국",
            "detail": "성수동 카페·팝업 구경 후 공항철도/리무진 버스로 인천공항 이동.",
            "transit": "지하철 2호선(성수역) → 공항철도(AREX) 또는 공항리무진 버스",
            "oneWayFare": "약 ₩4,750~₩17,000",
            "image": "./images/seoul-day4-seongsu.gif"
          }
        ]
      },
      {
        "id": "busan-3d",
        "badge": "부산 · 2박 3일",
        "title": "부산 바다 & 감성 2박 3일 일정",
        "summary": "해운대 블루라인파크 해변열차, 감천문화마을, 자갈치시장 해산물, 광안리 야경 코스.",
        "image": "./images/city-busan.png",
        "days": [
          {
            "day": "1일차",
            "title": "부산 이동 · 해운대 & 블루라인파크",
            "detail": "KTX 또는 항공으로 부산 이동 → 미포~청사포 해변열차 및 해운대 산책.",
            "transit": "KTX(서울역→부산역) + 부산지하철 2호선(해운대역) 또는 급행버스(1003번)",
            "oneWayFare": "KTX 일반실 편도 약 ₩54,400 / 시내 지하철·버스 약 ₩1,500~₩2,100",
            "image": "./images/busan-day1-haeundae.gif"
          },
          {
            "day": "2일차",
            "title": "감천문화마을 & 자갈치·BIFF광장",
            "detail": "알록달록한 감천문화마을 골목 투어 → 자갈치시장 회·해산물과 남포동 먹거리.",
            "transit": "부산지하철 1호선(자갈치역) + 마을버스(사하1-1, 서구2, 2-2번)",
            "oneWayFare": "약 ₩1,500~₩1,600",
            "image": "./images/busan-day2-gamcheon.gif"
          },
          {
            "day": "3일차",
            "title": "광안리 오션뷰 · 귀경 및 출국",
            "detail": "광안대교가 보이는 해변 카페 휴식 → 부산역 KTX 또는 김해공항 이동.",
            "transit": "부산지하철 2호선(광안역) 또는 부산김해경전철",
            "oneWayFare": "약 ₩1,500~₩2,100",
            "image": "./images/busan-day3-gwangalli.gif"
          }
        ]
      },
      {
        "id": "gangwon-3d",
        "badge": "강원도(속초·동해안) · 2박 3일",
        "title": "강원도 속초 & 동해안 2박 3일 일정",
        "summary": "시원한 동해안 바다와 속초중앙시장, 설악산 풍경, 해안 이동을 즐기는 강원도 코스.",
        "image": "./images/city-gangwon.png",
        "days": [
          {
            "day": "1일차",
            "title": "속초해변 · 영금정 · 속초중앙시장",
            "detail": "탁 트인 동해안 속초해변 산책 → 영금정 바다 전망 → 속초중앙시장 닭강정·오징어순대 투어.",
            "transit": "시외/고속버스로 속초 이동 + 속초시내버스(7, 7-1, 9, 9-1번)",
            "oneWayFare": "속초 시내버스 카드 약 ₩1,530 (현금 ₩1,700)",
            "image": "./images/gangwon-day1-sokcho-beach.gif"
          },
          {
            "day": "2일차",
            "title": "설악산 국립공원 & 동해안 해안 이동",
            "detail": "설악산 권금성 케이블카 또는 산책 코스 → 동해안 해변 노선 이동.",
            "transit": "속초시내버스(7번 또는 7-1번 설악산·동해안 방면)",
            "oneWayFare": "약 ₩1,530~₩2,500",
            "image": "./images/gangwon-day2-seoraksan.gif"
          },
          {
            "day": "3일차",
            "title": "동해 바다 산책 · 귀경",
            "detail": "동해안 오션뷰 카페에서 여유로운 아침 → 버스터미널로 이동 후 귀경.",
            "transit": "속초시내버스(7, 7-1번) → 속초시외/고속버스터미널",
            "oneWayFare": "카드 약 ₩1,530",
            "image": "./images/gangwon-day3-east-coast-morning.gif"
          }
        ]
      },
      {
        "id": "jeju-4d",
        "badge": "제주도 · 3박 4일",
        "title": "제주도 자연 & 해안 3박 4일 일정",
        "summary": "성산일출봉, 오름·해변 카페, 흑돼지와 감귤 디저트까지 즐기는 제주 핵심 코스.",
        "image": "./images/city-jeju.png",
        "days": [
          {
            "day": "1일차",
            "title": "제주 도착 & 해안 산책",
            "detail": "제주공항 도착 → 해안 카페와 바다 산책.",
            "transit": "제주공항 출발 시내버스(200번대·300번대) 또는 공항리무진버스(600, 800번)",
            "oneWayFare": "일반버스 카드 약 ₩1,150 / 공항버스 약 ₩1,300~₩5,500",
            "image": "./images/jeju-day1-jeju-coast.gif"
          },
          {
            "day": "2일차",
            "title": "성산일출봉 & 동부 제주",
            "detail": "성산일출봉 분화구 산책 → 섭지코지·동부 해안.",
            "transit": "제주 간선·급행버스(111번, 210번대 성산 방면)",
            "oneWayFare": "일반 약 ₩1,150 / 급행 약 ₩2,000~₩3,000",
            "image": "./images/jeju-day2-seongsan-ilchulbong.gif"
          },
          {
            "day": "3일차",
            "title": "오름/차밭 & 서부 감성 투어",
            "detail": "오름 산책 또는 오설록 티뮤지엄 → 서부 해안 노을과 흑돼지 구이.",
            "transit": "제주 시내·급행버스(150번대·250번대) 또는 공항버스 600번",
            "oneWayFare": "약 ₩1,150~₩4,500",
            "image": "./images/jeju-day3-jeju-sunset.gif"
          },
          {
            "day": "4일차",
            "title": "동문재래시장 · 제주공항 출국",
            "detail": "동문시장에서 한라봉·감귤 간식과 기념품 쇼핑 후 제주공항 이동.",
            "transit": "동문시장 인근 제주시내버스 → 제주국제공항",
            "oneWayFare": "카드 약 ₩1,150 (현금 ₩1,200)",
            "image": "./images/jeju-day4-dongmun-market.gif"
          }
        ]
      },
      {
        "id": "incheon-ganghwa-1n2d",
        "badge": "인천 · 1박 2일",
        "title": "인천(송도·월미도) + 강화도 1박 2일 핵심 코스",
        "summary": "1일차 송도 센트럴파크·차이나타운·월미도 해안과 2일차 강화도(전등사 대웅전·마니산)를 묶은 1박 2일 일정입니다.",
        "image": "./images/incheon-day1-songdo-chinatown.gif",
        "days": [
          {
            "day": "1일차",
            "title": "송도 센트럴파크 · 차이나타운 · 월미도 바다",
            "detail": "차이나타운·송월동 및 송도 센트럴파크 수변 산책 → 월미도 해안 산책로와 대관람차 뷰 감상 → 인천 도심 또는 강화 진입 거점 숙박.",
            "transit": "수도권전철 1호선(인천역)·인천지하철 1호선(센트럴파크역) 및 인천시내버스",
            "oneWayFare": "전철·시내버스 약 ₩1,400~₩1,650 / 구간 택시 약 ₩7,000~₩18,000",
            "image": "./images/incheon-day1-songdo-chinatown.gif"
          },
          {
            "day": "2일차",
            "title": "강화도 전등사 대웅전 · 마니산 → 귀경",
            "detail": "강화도로 이동 → 전등사 대웅전 관람 → 마니산 둘레길·산책 코스 탐방 후 귀경. 강화도 내 스팟 간 버스 배차가 길어 렌터카 또는 강화 구간 택시 활용 권장.",
            "transit": "인천/수도권 방면 광역·시외버스 또는 렌터카 + 강화도 내 구간 택시/차량 이동",
            "oneWayFare": "시외·광역버스 약 ₩2,500~₩5,500 / 강화 내 택시 구간별 약 ₩10,000~₩25,000 / 렌터카 1일 약 ₩45,000~₩80,000",
            "image": "./images/incheon-ganghwa-jeondeungsa-daeungjeon.gif"
          }
        ]
      },
      {
        "id": "incheon-ganghwa-2n3d",
        "badge": "인천 · 2박 3일",
        "title": "인천 도심·해안 + 강화도 여유 2박 3일 코스",
        "summary": "송도·월미도 도심/해안 코스와 강화도 전등사 대웅전·마니산을 이동 피로 없이 여유롭게 즐기는 2박 3일 일정입니다.",
        "image": "./images/incheon-day2-seaside-airport.gif",
        "days": [
          {
            "day": "1일차",
            "title": "송도 센트럴파크 & 차이나타운",
            "detail": "차이나타운 미식·산책 → 저녁 송도 센트럴파크 수변 야경 산책 → 인천 도심 숙박.",
            "transit": "수도권전철 1호선·인천지하철 1호선 또는 시내버스",
            "oneWayFare": "약 ₩1,400~₩1,650",
            "image": "./images/incheon-day1-songdo-chinatown.gif"
          },
          {
            "day": "2일차",
            "title": "월미도 해안 → 강화도 전등사 대웅전",
            "detail": "월미도 바다 산책 후 강화도로 이동 → 전등사 대웅전 관람 및 강화도 해안·카페 휴식 → 강화도 숙박.",
            "transit": "시내버스(2, 15, 45번 등) 및 강화 방면 버스 또는 렌터카",
            "oneWayFare": "버스 약 ₩1,500~₩5,000 / 강화 구간 택시 약 ₩10,000~₩25,000",
            "image": "./images/incheon-ganghwa-jeondeungsa-daeungjeon.gif"
          },
          {
            "day": "3일차",
            "title": "강화도 마니산 산책 · 귀경",
            "detail": "마니산 산책·트레킹으로 여행 마무리 → 인천공항 또는 서울/수도권 복귀.",
            "transit": "강화도 내 버스·택시 또는 렌터카 → 공항철도(AREX)/광역·시외버스 연계",
            "oneWayFare": "버스 약 ₩1,500~₩5,500 / 렌터카 1일 환산 약 ₩45,000~₩80,000",
            "image": "./images/incheon-ganghwa-manisan.gif"
          }
        ]
      },
      {
        "id": "gyeonggi-bukbu-2n3d",
        "badge": "경기 북부 · 2박 3일",
        "title": "경기 북부 전 권역 여유 투어 코스",
        "summary": "일산·파주·동두천·포천 주요 명소를 이동 피로를 줄여 여유롭게 도는 2박 3일 일정입니다.",
        "image": "./images/gyeonggi-bukbu-haengjusanseong-sunset.gif",
        "days": [
          {
            "day": "1일차",
            "title": "고양(일산호수공원·행주산성) · 파주 출발",
            "detail": "일산호수공원 산책 → 행주산성 노을 전망 산책 → 파주출판도시 및 임진각 평화누리 일대 관람 → 파주/고양 숙박.",
            "transit": "전철·버스 또는 렌터카",
            "oneWayFare": "전철·버스 약 ₩2,000~₩4,000 / 구간 택시 약 ₩10,000~₩20,000",
            "image": "./images/gyeonggi-bukbu-haengjusanseong-sunset.gif"
          },
          {
            "day": "2일차",
            "title": "파주 → 동두천 → 포천 이동",
            "detail": "파주 출발(마장호수 출렁다리 연계) → 동두천 니지모리 스튜디오 → 포천 이동 후 포천아트밸리 관람 → 포천 숙박.",
            "transit": "렌터카(48~72시간 기준 약 ₩90,000~₩250,000대 + 유류비·통행료) 또는 버스+외곽 택시",
            "oneWayFare": "렌터카 1일 환산 약 ₩45,000~₩85,000 / 외곽 택시 구간별 약 ₩12,000~₩25,000",
            "image": "./images/pocheon-art-valley.gif"
          },
          {
            "day": "3일차",
            "title": "포천 테라판타지아 · 귀경",
            "detail": "포천 테라판타지아 관람 및 여유로운 카페 타임 → 서울/수도권 복귀.",
            "transit": "렌터카 복귀 또는 광역·시외버스 + 포천 택시",
            "oneWayFare": "광역·시외버스 약 ₩4,000~₩7,000 / 포천 택시 약 ₩12,000~₩25,000",
            "image": "./images/pocheon-terra-fantasia.gif"
          }
        ]
      },
      {
        "id": "gapyeong-1n2d",
        "badge": "경기 동부 · 가평 1박 2일",
        "title": "가평 남이섬·캠핑·수목원 1박 2일 핵심 코스",
        "summary": "남이섬 산책과 캠핑장 숙박, 수목원 자연 코스를 1박 2일에 알차게 담은 가평 단독 일정입니다.",
        "image": "./images/gyeonggi-dongbu-thumbnail.gif",
        "days": [
          {
            "day": "1일차",
            "title": "가평 이동 · 남이섬 산책 · 캠핑장 휴식",
            "detail": "가평 도착 → 남이섬 수변·숲길 산책 → 가평 캠핑장(또는 글램핑·숙소) 체크인 및 저녁 휴식.",
            "transit": "경춘선·ITX-청춘 또는 시외·광역버스 + 가평 구간 택시 또는 렌터카",
            "oneWayFare": "전철·버스 약 ₩2,000~₩7,000 / 구간 택시 약 ₩10,000~₩25,000 / 렌터카 1일 약 ₩45,000~₩85,000",
            "image": "./images/gapyeong-nami-island.gif"
          },
          {
            "day": "2일차",
            "title": "가평 수목원 산책 · 귀경",
            "detail": "오전 가평 수목원 산책 및 자연 감상 → 카페·점심 후 서울/수도권 복귀.",
            "transit": "렌터카 또는 가평 지역 버스·구간 택시 → 경춘선·버스 연계",
            "oneWayFare": "버스·택시 구간별 약 ₩2,000~₩25,000 / 렌터카 1일 환산 약 ₩45,000~₩85,000",
            "image": "./images/gapyeong-arboretum-camping.gif"
          }
        ]
      },
      {
        "id": "gapyeong-2n3d",
        "badge": "경기 동부 · 가평 2박 3일",
        "title": "가평 남이섬·수목원·캠핑 여유 2박 3일 코스",
        "summary": "남이섬, 수목원, 캠핑장 머물기까지 가평의 핵심 자연·휴양 요소를 2박 3일 동안 여유롭게 즐기는 일정입니다.",
        "image": "./images/gyeonggi-dongbu-thumbnail.gif",
        "days": [
          {
            "day": "1일차",
            "title": "가평 도착 · 남이섬 둘러보기 · 숙소 체크인",
            "detail": "가평 이동 → 남이섬 산책로·포토스팟 탐방 → 숙소 체크인 및 여유로운 저녁.",
            "transit": "경춘선·ITX 또는 시외·광역버스/렌터카",
            "oneWayFare": "전철·버스 약 ₩2,000~₩7,500 / 렌터카 1일 약 ₩45,000~₩85,000",
            "image": "./images/gapyeong-nami-island.gif"
          },
          {
            "day": "2일차",
            "title": "가평 수목원 · 캠핑장 스테이",
            "detail": "수목원 산책 → 가평 캠핑장 이동 후 캠핑·야외 휴식 및 저녁 시간.",
            "transit": "렌터카 추천 또는 가평 구간 택시·지역 버스 병행",
            "oneWayFare": "구간 택시 약 ₩10,000~₩25,000 / 렌터카 1일 약 ₩45,000~₩85,000",
            "image": "./images/gapyeong-arboretum-camping.gif"
          },
          {
            "day": "3일차",
            "title": "아침 산책·카페 · 귀경",
            "detail": "캠핑장/숙소 정리 및 인근 수변·숲길 카페 휴식 → 서울/수도권 복귀.",
            "transit": "렌터카 복귀 또는 가평역·터미널 경유 전철·버스",
            "oneWayFare": "전철·버스 약 ₩2,000~₩7,500",
            "image": "./images/gapyeong-arboretum-camping.gif"
          }
        ]
      },
      {
        "id": "yangpyeong-1n2d",
        "badge": "경기 동부 · 양평 1박 2일",
        "title": "양평 팔당댐 자전거 코스 & 펜션 휴식 1박 2일",
        "summary": "팔당~양평 수변 자전거 코스와 강변·산자락 펜션 휴식을 1박 2일에 담은 양평 단독 일정입니다.",
        "image": "./images/yangpyeong-sunset-bridge.gif",
        "days": [
          {
            "day": "1일차",
            "title": "팔당~양평 자전거 코스 · 펜션 체크인",
            "detail": "팔당댐 일대에서 양평 방면으로 이어지는 수변 자전거 코스를 즐기고 강변·산자락 펜션에 체크인해 여유로운 저녁 휴식.",
            "transit": "경의중앙선·KTX 또는 버스·차량 + 수변 자전거 코스 및 펜션 구간 택시·픽업·차량 이동",
            "oneWayFare": "전철·버스 약 ₩2,000~₩6,500 / 자전거 대여·구간 택시 별도(택시 약 ₩8,000~₩22,000)",
            "image": "./images/yangpyeong-paldang-bike.gif"
          },
          {
            "day": "2일차",
            "title": "펜션 아침 휴식 · 카페 · 귀경",
            "detail": "펜션 주변 산책 및 체크아웃 → 인근 카페에서 여유를 즐긴 뒤 서울/수도권 복귀.",
            "transit": "택시·차량 또는 양평역·버스터미널 경유 경의중앙선·버스",
            "oneWayFare": "전철·버스 약 ₩2,000~₩6,500 / 구간 택시 약 ₩8,000~₩22,000",
            "image": "./images/yangpyeong-day2-riverside-cafe.gif"
          }
        ]
      },
      {
        "id": "yongin-1n2d",
        "badge": "경기 남부 · 용인 1박 2일",
        "title": "용인 한국민속촌 & 에버랜드 1박 2일 코스",
        "summary": "전통 한옥·공연이 있는 한국민속촌과 테마파크 에버랜드를 1박 2일로 나누어 여유롭게 즐기는 용인 단독 일정입니다.",
        "image": "./images/yongin-thumbnai.png",
        "days": [
          {
            "day": "1일차",
            "title": "한국민속촌 산책 · 숙소 체크인",
            "detail": "조선시대 마을 골목과 민속 공연을 둘러본 뒤 용인 기흥·에버랜드 인근 호텔/리조트에 체크인해 저녁 휴식.",
            "transit": "분당선·광역버스 연계 + 상갈역·보라매공원 방면 연계 이동 또는 택시",
            "oneWayFare": "버스·전철 약 ₩1,800~₩3,500 / 구간 택시 별도",
            "image": "./images/yongin-day1-folk-village.gif"
          },
          {
            "day": "2일차",
            "title": "에버랜드 종일 투어 · 귀경",
            "detail": "오전부터 에버랜드 어트랙션·퍼레이드·가든 코스를 즐긴 뒤 서울/수도권으로 복귀.",
            "transit": "에버라인(경전철) + 분당선/광역버스 환승 또는 직행 좌석버스",
            "oneWayFare": "대중교통 약 ₩2,000~₩4,200",
            "image": "./images/yongin-day2-everland.gif"
          }
        ]
      },
      {
        "id": "jeolla-3d",
        "badge": "전라도(전주) · 2박 3일",
        "title": "전라도 전주한옥마을 & 미식 2박 3일 일정",
        "summary": "전주한옥마을과 경기전·남부시장, 그리고 '맛의 고장' 전라도 음식 매력을 제대로 즐기는 코스.",
        "image": "./images/city-jeolla.png",
        "days": [
          {
            "day": "1일차",
            "title": "전주한옥마을 산책 & 전주비빔밥 미식",
            "detail": "전통 기와가 이어진 전주한옥마을 골목 탐방 → 전주비빔밥과 정갈한 한정식·전라도 반찬 맛보기.",
            "transit": "전주역 119번 또는 전주시외·고속버스터미널 79번 시내버스 → 한옥마을·전동성당 하차",
            "oneWayFare": "교통카드 약 ₩1,650 (현금 ₩1,700)",
            "image": "./images/jeolla-day1-jeonju-hanok.gif"
          },
          {
            "day": "2일차",
            "title": "경기전 · 전동성당 · 남부시장 야시장",
            "detail": "경기전과 전동성당 둘러보기 → 오목대에서 한옥마을 전경 감상 → 남부시장 먹거리·청년몰 투어.",
            "transit": "전주시내버스(79, 119, 508번 등) 또는 시내 택시",
            "oneWayFare": "버스 카드 약 ₩1,650 / 택시 약 ₩7,000~₩8,000",
            "image": "./images/jeolla-day2-nambu-night-market.gif"
          },
          {
            "day": "3일차",
            "title": "전통 찻집 & 전라도 맛집 마무리",
            "detail": "한옥 찻집에서 차 한 잔 → 전라도 특산 음식 맛본 뒤 역·터미널로 이동.",
            "transit": "전주시내버스(79, 119번) → 전주역 또는 버스터미널",
            "oneWayFare": "교통카드 약 ₩1,650",
            "image": "./images/jeolla-day3-hanok-tea.gif"
          }
        ]
      },
      {
        "id": "daejeon-2d",
        "badge": "대전 · 1박 2일",
        "title": "대전 성심당 & 원도심 1박 2일 일정",
        "summary": "전국구 유명 빵집 '성심당' 빵지순례와 중앙시장 칼국수·두부두루치기, 대청호/엑스포 코스.",
        "image": "./images/city-daejeon.png",
        "days": [
          {
            "day": "1일차",
            "title": "대전 성심당 빵지순례 & 중앙시장 먹방",
            "detail": "대전의 대표 명물 빵집 성심당 방문 → 중앙시장 인근 칼국수·두부두루치기 식사.",
            "transit": "대전지하철 1호선(중앙로역·대전역) 또는 대전시내버스",
            "oneWayFare": "약 ₩1,400~₩1,550",
            "image": "./images/daejeon-day1-sungsimdang.gif"
          },
          {
            "day": "2일차",
            "title": "도심 공원/대청호 산책 & 이동",
            "detail": "도심 공원이나 대청호 방면 이동으로 여유롭게 마무리 → 대전역·복합터미널에서 귀경.",
            "transit": "대전시내버스(101, 311, 606번 등) 및 대전지하철 1호선",
            "oneWayFare": "약 ₩1,400~₩1,550",
            "image": "./images/daejeon-day2-daecheongho.gif"
          }
        ]
      }
    ]
  },
  "destinations": {
    "sectionTitle": "지역별 추천 여행지",
    "sectionSubtitle": "환율·일정·예산 섹션과 분리된 전용 공간에서 서울, 부산, 강원도, 제주도, 인천(송도·월미도·강화도), 경기 북부, 경기 동부(가평·양평), 경기 남부(용인), 전라도, 대전의 일정을 확인해 보세요.",
    "spots": []
  },
  "budget": {
    "sectionTitle": "한국 여행 물가 · 도시별 택시요금 & 예산 계산기",
    "sectionSubtitle": "여행 일수, 여행 스타일, 공항 이동 수단을 고르면 예상 경비를 자동 계산합니다.",
    "daysLabel": "여행 일수 (일)",
    "styleLabel": "1일 여행 스타일",
    "transferLabel": "공항 이동 (왕복 기준)",
    "currencyLabel": "환산 통화 선택",
    "styles": {
      "budget": {
        "label": "가성비 알뜰형",
        "perDayKrw": 85000,
        "desc": "분식·치킨/백반 위주, 지하철·버스 중심"
      },
      "standard": {
        "label": "표준 균형형",
        "perDayKrw": 155000,
        "desc": "일반 식당·카페·입장료·택시 일부 활용"
      },
      "comfort": {
        "label": "여유 프리미엄형",
        "perDayKrw": 260000,
        "desc": "고기·외식 비중 높음, 쇼핑·택시·투어 여유 있게"
      }
    },
    "transfers": {
      "allstop": {
        "label": "공항철도 일반열차 (왕복)",
        "krw": 9500
      },
      "express": {
        "label": "공항철도 직통열차 (왕복)",
        "krw": 22000
      },
      "bus": {
        "label": "공항 리무진 버스 (왕복)",
        "krw": 34000
      }
    },
    "estimatedTotalKrw": "예상 총 경비 (원화)",
    "perDayAvg": "일차별 식비·교통·관광",
    "transferCostLabel": "공항 왕복 이동비",
    "priceBenchmarksTitle": "참고용 현지 평균 물가",
    "benchmarks": [
      {
        "item": "지하철 / 시내버스 기본요금",
        "price": "약 1,400~1,550원"
      },
      {
        "item": "분식·김밥·백반 한 끼",
        "price": "8,000~13,000원"
      },
      {
        "item": "치킨 한 마리 (프랜차이즈 기준)",
        "price": "18,000~24,000원"
      },
      {
        "item": "카페 아메리카노 / 라떼",
        "price": "4,500~6,500원"
      },
      {
        "item": "삼겹살·고기 외식 (1인 기준)",
        "price": "18,000~30,000원"
      }
    ],
    "taxiSectionTitle": "도시별 시내 택시 기본요금 (참고)",
    "taxiNote": "중형택시 기본요금 기준(지자체 요금 조정 및 심야 할증에 따라 달라질 수 있습니다).",
    "taxiFares": [
      {
        "region": "서울 · 인천 · 부산",
        "fare": "4,800원"
      },
      {
        "region": "대구",
        "fare": "4,500원"
      },
      {
        "region": "대전 · 광주 · 제주 · 강원 · 전라",
        "fare": "4,000~4,800원"
      }
    ]
  }
};
