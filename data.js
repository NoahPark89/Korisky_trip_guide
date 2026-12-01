const travelData = {
  "en": {
    "badge": "South Korea First-Timer's Handbook",
    "heroTitle": "Experience the Pulse of Korea",
    "heroSubtitle": "Essential survival tips, local apps, and smart hacks for your first trip to South Korea.",
    "searchPlaceholder": "Search tips (e.g., Subway, Convenience, Survival Korean, Restroom, Customs)...",
    "readMore": "Read Full Guide",
    "footer": "© 2026 Korisky Trip Guide. Personal travel guide for South Korea.",
    "footerCopyright": "All rights reserved. Personal project content and guides are protected by copyright.",
    "footerInquiryLabel": "Sponsorship & Partnership Inquiries:",
    "navTips": "Travel Tips",
    "navPlanner": "FX · Itineraries · Budget",
    "navDestinations": "Regional Spots",
    "categories": [
      {
        "id": "all",
        "name": "All Tips"
      },
      {
        "id": "apps",
        "name": "Must-Have Apps"
      },
      {
        "id": "transport",
        "name": "Transport & Money"
      },
      {
        "id": "convenience",
        "name": "Convenience"
      },
      {
        "id": "korean",
        "name": "Survival Korean"
      },
      {
        "id": "food",
        "name": "Food & Culture"
      },
      {
        "id": "entry",
        "name": "Entry/Visa/Customs"
      },
      {
        "id": "emergency",
        "name": "Emergency & Wi-Fi"
      }
    ],
    "tips": [
      {
        "id": 1,
        "category": "apps",
        "badge": "CRITICAL",
        "title": "Ditch Google Maps — Use Naver or KakaoMap",
        "summary": "Google Maps walking & driving navigation doesn't work properly in Korea due to local security laws.",
        "detail": "Download 'Naver Map' or 'KakaoMap' before landing. Both support full English interfaces, real-time subway arrival times, and exact bus exit numbers.",
        "ctaLabel": "Open Guide & Maps",
        "image": "./images/tip-map.png",
        "links": [
          {
            "label": "Naver Map Web",
            "url": "https://map.naver.com/"
          },
          {
            "label": "KakaoMap Web",
            "url": "https://map.kakao.com/"
          }
        ]
      },
      {
        "id": 2,
        "category": "transport",
        "badge": "TRANSIT CARD",
        "title": "Where to Buy T-money & WOWPASS at the Airport",
        "summary": "Tap once for subways, buses, and convenience stores. Check exact airport kiosk & store locations.",
        "detail": "Buy a T-money card at any airport convenience store (CU, GS25, 7-Eleven) and charge it with KRW cash. If you want currency exchange + transit + prepaid debit in one, use a WOWPASS machine.",
        "ctaLabel": "View Map & Locations",
        "image": "./images/tip-tmoney.png",
        "locationGuide": {
          "heading": "Incheon Airport Floor Map & Locations",
          "items": [
            {
              "tag": "WOWPASS T1",
              "place": "Terminal 1 · B1 Airport Railroad Gate & 1F Arrivals",
              "desc": "Orange self-service kiosks near AREX All-Stop Train entrance & Gate 7/8 area."
            },
            {
              "tag": "WOWPASS T2",
              "place": "Terminal 2 · B1 Transportation Center",
              "desc": "Located right across from the AREX train ticket gates."
            },
            {
              "tag": "T-money",
              "place": "1F Arrival Hall & B1 Convenience Stores (CU / GS25 / 7-Eleven)",
              "desc": "Available 24/7 at counters and subway ticket vending machines (cash top-up)."
            }
          ]
        },
        "links": [
          {
            "label": "WOWPASS Official Locations",
            "url": "https://www.wowpass.io/locations"
          },
          {
            "label": "T-money Official Guide",
            "url": "https://pay.tmoney.co.kr/"
          },
          {
            "label": "Incheon Airport Map",
            "url": "https://www.airport.kr/ap_en/1461/subview.do"
          }
        ]
      },
      {
        "id": 11,
        "category": "convenience",
        "badge": "CONVENIENCE STORE · CASH",
        "title": "Convenience Store Self-Checkout, Cash & Trash Tips",
        "summary": "How self-checkout works at CU/GS25/7-Eleven, when KRW cash helps, and street trash tips.",
        "detail": "Self-checkout kiosks are common in city convenience stores: scan items, pick payment, and tap/insert. Keep some KRW cash for transit top-ups or markets, and carry cups/wrappers to your hotel or station bins when street bins are scarce.",
        "ctaLabel": "See Convenience Tips",
        "image": "./images/tip-convenience-cash.png",
        "locationGuide": {
          "heading": "Convenience Store, Cash & Trash Checklist",
          "items": [
            {
              "tag": "Self-Checkout",
              "place": "Scan barcode → Choose payment → Card / Cash",
              "desc": "Ask staff if a barcode won't scan or if you need help."
            },
            {
              "tag": "Cash (KRW)",
              "place": "Transit card top-up · Traditional markets · Small spots",
              "desc": "Check ATM fees and currency options when withdrawing KRW."
            },
            {
              "tag": "Trash",
              "place": "Few public trash bins along busy streets",
              "desc": "Dispose of cups and packaging at your accommodation or stations."
            }
          ]
        }
      },
      {
        "id": 12,
        "category": "convenience",
        "badge": "LUGGAGE · CHECK-IN",
        "title": "Luggage Storage Flow & Accommodation Check-In Tips",
        "summary": "Storing bags on transit days and key check-in, security, and recycling rules.",
        "detail": "Between check-out and check-in or during city transfers, use station lockers or hotel front-desk storage. Keep passports, cash, and electronics with you, and follow check-in hours and waste sorting rules.",
        "ctaLabel": "Luggage & Check-In Guide",
        "image": "./images/tip-convenience.png",
        "locationGuide": {
          "heading": "Luggage Storage & Stay Checkpoints",
          "items": [
            {
              "tag": "Luggage",
              "place": "Major subway/KTX lockers · Hotel front desk",
              "desc": "Never leave passports, cash, or valuables in storage lockers."
            },
            {
              "tag": "Check-In / Out",
              "place": "Typically ~15:00 check-in · ~11:00 check-out",
              "desc": "Message your stay or host in advance if arriving late at night."
            },
            {
              "tag": "Sorting",
              "place": "General waste · Recyclables · Food waste",
              "desc": "Follow local sorting instructions in hanoks or rentals."
            }
          ]
        }
      },
      {
        "id": 13,
        "category": "korean",
        "badge": "SURVIVAL KOREAN",
        "title": "Instant Survival Korean Phrases for Your Trip",
        "summary": "Greetings, apologies, ordering, paying, less spicy, takeout, restroom, and photo requests.",
        "detail": "A few polite Korean phrases go a long way in restaurants, cafes, shops, and sightseeing spots.",
        "ctaLabel": "Open Phrase Cards",
        "image": "./images/tip-korean.png",
        "phraseSheet": {
          "heading": "On-the-Spot Survival Korean Cards",
          "items": [
            {
              "scene": "Basic Greeting",
              "kr": "안녕하세요",
              "pron": "Annyeonghaseyo",
              "meaning": "Hello",
              "tip": "Polite everyday greeting when entering a shop or greeting staff."
            },
            {
              "scene": "Apology",
              "kr": "죄송합니다",
              "pron": "Joesonghamnida",
              "meaning": "I'm sorry / Excuse me",
              "tip": "Use when bumping into someone, passing tight spots, or apologizing."
            },
            {
              "scene": "Ordering",
              "kr": "주문할게요",
              "pron": "Jumunhalgeyo",
              "meaning": "I'd like to order",
              "tip": "Say this or press the table bell when ready to place your order."
            },
            {
              "scene": "Paying",
              "kr": "계산해 주세요",
              "pron": "Gyesanhae juseyo",
              "meaning": "Check / Bill, please",
              "tip": "Use at the counter or table when you are ready to pay."
            },
            {
              "scene": "Less Spicy",
              "kr": "맵지 않게 해 주세요",
              "pron": "Maepji anhge hae juseyo",
              "meaning": "Please make it not spicy",
              "tip": "Helpful for soups, noodles, tteokbokki, or spicy sauces."
            },
            {
              "scene": "Takeout",
              "kr": "포장해 주세요",
              "pron": "Pojanghae juseyo",
              "meaning": "For takeout / Pack this, please",
              "tip": "Use for takeaway drinks/food or packing leftovers."
            },
            {
              "scene": "Restroom",
              "kr": "화장실 어디예요?",
              "pron": "Hwajangsil eodiyeyo?",
              "meaning": "Where is the restroom?",
              "tip": "Useful in stations, shopping malls, and restaurants."
            },
            {
              "scene": "Photo Request",
              "kr": "사진 찍어 주실 수 있나요?",
              "pron": "Sajin jjigeo jusil su innayo?",
              "meaning": "Could you take a photo for me?",
              "tip": "Polite way to ask someone to take your picture at a spot."
            }
          ]
        }
      },
      {
        "id": 3,
        "category": "food",
        "badge": "ETIQUETTE & RESTROOMS",
        "title": "Dining, Cafe & Stay Etiquette + Restroom Tips",
        "summary": "No tipping, 2-serving minimums/solo dining, cafe & shoe rules, and restroom details.",
        "detail": "There is no tipping in Korea, and side dishes are often self-serve at a 'Self' bar. Some BBQ or hot-pot places require 2+ servings; for solo meals, kimbap, soup/rice (gukbap), noodles, or food courts work well. Check shoe-removal rules in hanoks/rooms, and watch for restroom gender signs or building door passcodes.",
        "ctaLabel": "Etiquette & Restrooms",
        "image": "./images/tip-food.png",
        "locationGuide": {
          "heading": "Food, Cafe, Stay & Restroom Checklist",
          "items": [
            {
              "tag": "Dining / Solo",
              "place": "No tip · Call bell · Watch 2-serving minimums",
              "desc": "Solo-friendly picks: kimbap/bunsik, gukbap, kalguksu, food courts."
            },
            {
              "tag": "Cafe / Stay",
              "place": "Kiosks, stay limits & taking off shoes",
              "desc": "Check entrance shoe areas in hanoks or floor-seating spaces."
            },
            {
              "tag": "Restrooms",
              "place": "Gender signs & building door passcodes",
              "desc": "In some buildings, the restroom passcode is printed on your receipt."
            }
          ]
        }
      },
      {
        "id": 14,
        "category": "entry",
        "badge": "ENTRY · VISA · CUSTOMS",
        "title": "Entry Checkpoints, Visa Basics, Customs & Tax-Free",
        "summary": "Passport handling, visa/entry requirements, customs declaration rules, and tax-free shopping.",
        "detail": "Verify entry/visa rules for your nationality before flying, keep your passport safe for tax-free claims or check-ins, and follow customs rules on restricted/declared items and duty-free allowances.",
        "ctaLabel": "Entry, Visa & Customs",
        "image": "./images/tip-entry.png",
        "locationGuide": {
          "heading": "Entry, Visa & Customs Essentials",
          "items": [
            {
              "tag": "Entry & Passport",
              "place": "Immigration & ID checks",
              "desc": "Keep your passport secure for tax-free shopping and stays."
            },
            {
              "tag": "Visa Check",
              "place": "Confirm visa-free / entry rules & stay length",
              "desc": "Check eligibility for your passport before booking."
            },
            {
              "tag": "Customs & Tax-Free",
              "place": "Declare restricted items & check allowances",
              "desc": "Avoid bringing prohibited food/plant items without declaration."
            }
          ]
        },
        "links": [
          {
            "label": "Korea Customs Service",
            "url": "https://www.customs.go.kr/english/main.do"
          },
          {
            "label": "HiKorea",
            "url": "https://www.hikorea.go.kr/"
          }
        ]
      },
      {
        "id": 4,
        "category": "transport",
        "badge": "AIRPORT RAIL",
        "title": "Incheon Airport to Seoul: AREX Express vs. All-Stop",
        "summary": "Bright, fast, and traffic-free rail connection from B1 Transportation Center to downtown Seoul.",
        "detail": "Follow 'Airport Railroad' signs to B1. Express Train runs non-stop to Seoul Station in 43 mins, while All-Stop Train stops at major stations including Gimpo Airport, Hongdae, DMC, and Seoul Station.",
        "ctaLabel": "Compare Trains & Info",
        "image": "./images/tip-arex.png",
        "comparison": {
          "heading": "Express Train vs. All-Stop Train Stations",
          "express": {
            "title": "Express Train (직통)",
            "tag": "43m · Non-stop",
            "meta": "Reserved seat · Orange logo",
            "stops": "Stops: Incheon Airport T1/T2 ↔ Seoul Station only."
          },
          "allStop": {
            "title": "All-Stop Train (일반)",
            "tag": "~66m · 14 Stops",
            "meta": "T-money tap · Blue logo",
            "stops": "Stops: Incheon T1/T2, Unseo, Geomam, Gyeyang, Gimpo Airport, Magongnaru, DMC, Hongdae, Gongdeok, Seoul Station."
          }
        },
        "links": [
          {
            "label": "AREX Official Website",
            "url": "https://www.arex.or.kr/"
          }
        ]
      },
      {
        "id": 5,
        "category": "apps",
        "badge": "TAXI & TRANSLATE",
        "title": "Install Papago, Kakao T & Uber Before Arrival",
        "summary": "Papago translates menus; Kakao T and Uber help you catch taxis easily.",
        "detail": "Use Papago's 'Image' mode to scan Korean restaurant menus instantly. In Korea, Uber operates with local taxis and supports foreign accounts/cards smoothly alongside Kakao T.",
        "ctaLabel": "App Links & Ride Tips",
        "image": "./images/tip-taxi.png",
        "links": [
          {
            "label": "Naver Papago",
            "url": "https://papago.naver.com/"
          },
          {
            "label": "Kakao T (Google Play)",
            "url": "https://play.google.com/store/apps/details?id=com.kakao.taxi"
          },
          {
            "label": "Kakao T (App Store)",
            "url": "https://apps.apple.com/kr/app/%EC%B9%B4%EC%B9%B4%EC%98%A4-t-%ED%83%9D%EC%8B%9C-%EC%84%B8%EC%B0%A8-%EC%A3%BC%EC%B0%A8-%EB%B0%94%EC%9D%B4%ED%81%AC-%ED%95%AD%EA%B3%B5-%ED%80%B5/id981110422"
          },
          {
            "label": "Uber Korea",
            "url": "https://www.uber.com/global/en/cities/seoul/"
          }
        ]
      },
      {
        "id": 6,
        "category": "emergency",
        "badge": "24/7 HELP",
        "title": "Dial 1330 for 24/7 Tourist Helpline & Translation",
        "summary": "Free multilingual travel assistance, interpretation, and tourist police support.",
        "detail": "Call 1330 (no area code needed) anytime for English, Japanese, or Chinese support. For emergencies: Police is 112, Fire & Ambulance is 119.",
        "ctaLabel": "Helpline & Visit Korea",
        "image": "./images/tip-1330.png",
        "links": [
          {
            "label": "Visit Korea (Official Tourism)",
            "url": "https://english.visitkorea.or.kr/"
          }
        ]
      },
      {
        "id": 7,
        "category": "emergency",
        "badge": "STEP 1 · AIRPORT",
        "title": "First Stop at Incheon Airport: eSIM, USIM, or Pocket Wi-Fi",
        "summary": "SKT, KT, and LG U+ counters operate at the airport. Check booth locations & support numbers.",
        "detail": "1) eSIM: Buy online before flying and scan QR via Airport Wi-Fi. 2) Physical USIM: Visit SKT, KT, or LG U+ booths with your passport. 3) Pocket Wi-Fi: Good for groups; return before departure.",
        "ctaLabel": "Carrier Map & Contacts",
        "image": "./images/tip-sim.png",
        "locationGuide": {
          "heading": "Incheon Airport Carrier Booths & Contacts",
          "items": [
            {
              "tag": "SK Telecom",
              "place": "T1 1F Arrivals (Gate 2–3 & 12–13) / T2 1F",
              "desc": "Roaming Customer Center: +82-2-6343-9000"
            },
            {
              "tag": "KT Roaming",
              "place": "T1 1F Arrivals (Gate 4–5 & 9–10) / T2 1F",
              "desc": "Roaming Customer Center: +82-2-2190-0901"
            },
            {
              "tag": "LG U+",
              "place": "T1 1F Arrivals (Gate 6–8 & 10–11) / T2 1F",
              "desc": "Roaming Customer Center: +82-1544-0010"
            }
          ]
        },
        "links": [
          {
            "label": "SKT Roaming",
            "url": "https://www.skroaming.com/"
          },
          {
            "label": "KT Roaming",
            "url": "https://roaming.kt.com/"
          },
          {
            "label": "LG U+ Roaming",
            "url": "https://www.lguplus.com/ib-roaming/eng/pc/main"
          }
        ]
      },
      {
        "id": 8,
        "category": "transport",
        "badge": "STEP 2 · LIMOUSINE BUS",
        "title": "Airport Limousine Bus: Routes, Bus Numbers & Platforms",
        "summary": "Direct buses from 1F Arrival Platforms to Myeongdong, Hongdae, Gangnam, and regional cities.",
        "detail": "Buy a ticket at the 1F indoor ticket counter or outdoor kiosk, then step out to your numbered platform. Staff load your luggage underneath.",
        "ctaLabel": "Bus Numbers & Map",
        "image": "./images/tip-bus.png",
        "locationGuide": {
          "heading": "Key Bus Numbers & T1 1F Boarding Gates",
          "items": [
            {
              "tag": "Bus 6001 / 6015",
              "place": "Myeongdong · Euljiro · Dongdaemun",
              "desc": "T1 1F Gate 5B / 11B · Runs every 15–20 mins"
            },
            {
              "tag": "Bus 6002",
              "place": "Hongdae (Hongik Univ.) · Sinchon · Jongno",
              "desc": "T1 1F Gate 5B · Direct to Hongdae main street"
            },
            {
              "tag": "Bus 6009 / 6000",
              "place": "Gangnam Station · Garosugil · COEX",
              "desc": "T1 1F Gate 4A / 7A · Express via Olympic Highway"
            },
            {
              "tag": "Intercity Bus",
              "place": "Busan · Daegu · Daejeon · Gyeongju · Sokcho",
              "desc": "T1 1F Gates 11–13 (Buy seat tickets at Bus Ticket Office)"
            }
          ]
        },
        "links": [
          {
            "label": "Incheon Airport Bus Guide",
            "url": "https://www.airport.kr/ap_en/1504/subview.do"
          },
          {
            "label": "Intercity Bus Booking (Bustago)",
            "url": "https://www.bustago.or.kr/"
          }
        ]
      },
      {
        "id": 10,
        "category": "transport",
        "badge": "STEP 2 · CAR RENTAL",
        "title": "Renting a Car at Incheon Airport: Desks, Map & IDP Rules",
        "summary": "Pick up your car at T1 1F or T2 B1. Physical International Driving Permit (IDP) is mandatory.",
        "detail": "Present three physical documents at the airport desk: Passport, Home Driver's License, and Geneva Convention International Driving Permit (IDP booklet).",
        "ctaLabel": "Rental Desks & Booking",
        "image": "./images/tip-rentcar.png",
        "locationGuide": {
          "heading": "Airport Rent-a-Car Desk Locations",
          "items": [
            {
              "tag": "Terminal 1",
              "place": "1F Arrival Hall (Near Gate 13–14)",
              "desc": "Lotte Rent-a-Car & SK Rent-a-Car counters inside the terminal."
            },
            {
              "tag": "Terminal 2",
              "place": "B1 Transportation Center (East/West Side)",
              "desc": "Located next to the bus/train waiting hall."
            }
          ]
        },
        "links": [
          {
            "label": "Lotte Rent-a-Car (English)",
            "url": "https://www.lotterentacar.net/hp/eng/reservation/index.do"
          },
          {
            "label": "SK Rent-a-Car (English)",
            "url": "https://www.skcarrental.com/eng/"
          }
        ]
      }
    ],
    "fx": {
      "title": "Live Exchange Rates → KRW",
      "subtitle": "Real-time mid-market reference rates for travelers",
      "converterLabel": "Quick KRW Converter",
      "amountPlaceholder": "Enter amount",
      "updatedPrefix": "Updated:",
      "fallbackNote": "Reference rate (offline fallback)",
      "currencies": {
        "USD": "US Dollar (USD)",
        "EUR": "Euro (EUR)",
        "JPY": "Japanese Yen (JPY)",
        "THB": "Thai Baht (THB)",
        "MXN": "Mexican Peso (MXN)",
        "BRL": "Brazilian Real (BRL)",
        "SAR": "Saudi Riyal (SAR)",
        "AED": "UAE Dirham (AED)",
        "RUB": "Russian Ruble (RUB)",
        "KZT": "Kazakhstani Tenge (KZT)",
        "UZS": "Uzbekistani Som (UZS)",
        "MNT": "Mongolian Tugrik (MNT)"
      }
    },
    "itineraries": {
      "sectionTitle": "Recommended Itineraries by Region",
      "sectionSubtitle": "Explore Seoul, Busan, Gangwon, Jeju, Incheon, Jeolla, and Daejeon with public transit routes and one-way fares.",
      "openBtn": "View Day-by-Day Plan",
      "transitLabel": "Public Transit",
      "fareLabel": "Est. One-Way Fare",
      "plans": [
        {
          "id": "seoul-4d",
          "badge": "SEOUL",
          "title": "Seoul 4-Day",
          "summary": "Seoul",
          "image": "./images/city-seoul.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Myeongdong",
              "detail": "Myeongdong",
              "transit": "AREX / Subway",
              "oneWayFare": "~₩4,750",
              "image": "./images/seoul-day1-myeongdong.gif"
            },
            {
              "day": "Day 2",
              "title": "Gyeongbokgung",
              "detail": "Gyeongbokgung",
              "transit": "Subway Line 3",
              "oneWayFare": "~₩1,550",
              "image": "./images/seoul-day2-gyeongbokgung.gif"
            },
            {
              "day": "Day 3",
              "title": "Hongdae / Han River",
              "detail": "Hongdae",
              "transit": "Subway Line 2",
              "oneWayFare": "~₩1,550",
              "image": "./images/seoul-day3-namsan-hanriver.gif"
            },
            {
              "day": "Day 4",
              "title": "Seongsu",
              "detail": "Seongsu",
              "transit": "Subway Line 2",
              "oneWayFare": "~₩4,750",
              "image": "./images/seoul-day4-seongsu.gif"
            }
          ]
        },
        {
          "id": "busan-3d",
          "badge": "BUSAN",
          "title": "Busan 3-Day",
          "summary": "Busan",
          "image": "./images/city-busan.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Haeundae",
              "detail": "Haeundae",
              "transit": "KTX / Metro",
              "oneWayFare": "~₩1,500",
              "image": "./images/busan-day1-haeundae.gif"
            },
            {
              "day": "Day 2",
              "title": "Gamcheon",
              "detail": "Gamcheon",
              "transit": "Metro Line 1",
              "oneWayFare": "~₩1,500",
              "image": "./images/busan-day2-gamcheon.gif"
            },
            {
              "day": "Day 3",
              "title": "Gwangalli",
              "detail": "Gwangalli",
              "transit": "Metro Line 2",
              "oneWayFare": "~₩1,500",
              "image": "./images/busan-day3-gwangalli.gif"
            }
          ]
        },
        {
          "id": "gangwon-3d",
          "badge": "GANGWON",
          "title": "Gangwon 3-Day",
          "summary": "Sokcho",
          "image": "./images/city-gangwon.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Sokcho Beach",
              "detail": "Sokcho",
              "transit": "City Bus",
              "oneWayFare": "~₩1,530",
              "image": "./images/gangwon-day1-sokcho-beach.gif"
            },
            {
              "day": "Day 2",
              "title": "Seoraksan",
              "detail": "Seoraksan",
              "transit": "City Bus",
              "oneWayFare": "~₩1,530",
              "image": "./images/gangwon-day2-seoraksan.gif"
            },
            {
              "day": "Day 3",
              "title": "East Coast",
              "detail": "East Coast",
              "transit": "City Bus",
              "oneWayFare": "~₩1,530",
              "image": "./images/gangwon-day3-east-coast-morning.gif"
            }
          ]
        },
        {
          "id": "jeju-4d",
          "badge": "JEJU",
          "title": "Jeju 4-Day",
          "summary": "Jeju",
          "image": "./images/city-jeju.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Jeju Coast",
              "detail": "Coast",
              "transit": "Jeju Bus",
              "oneWayFare": "~₩1,150",
              "image": "./images/jeju-day1-jeju-coast.gif"
            },
            {
              "day": "Day 2",
              "title": "Seongsan",
              "detail": "Seongsan",
              "transit": "Jeju Bus",
              "oneWayFare": "~₩1,150",
              "image": "./images/jeju-day2-seongsan-ilchulbong.gif"
            },
            {
              "day": "Day 3",
              "title": "Sunset",
              "detail": "Sunset",
              "transit": "Jeju Bus",
              "oneWayFare": "~₩1,150",
              "image": "./images/jeju-day3-jeju-sunset.gif"
            },
            {
              "day": "Day 4",
              "title": "Dongmun Market",
              "detail": "Market",
              "transit": "Jeju Bus",
              "oneWayFare": "~₩1,150",
              "image": "./images/jeju-day4-dongmun-market.gif"
            }
          ]
        },
        {
          "id": "incheon-2d",
          "badge": "INCHEON",
          "title": "Incheon 2-Day",
          "summary": "Incheon",
          "image": "./images/city-incheon.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Chinatown & Songdo",
              "detail": "Songdo",
              "transit": "Subway Line 1",
              "oneWayFare": "~₩1,400",
              "image": "./images/incheon-day1-songdo-chinatown.gif"
            },
            {
              "day": "Day 2",
              "title": "Seaside & Airport",
              "detail": "Airport",
              "transit": "Incheon Bus",
              "oneWayFare": "~₩1,500",
              "image": "./images/incheon-day2-seaside-airport.gif"
            }
          ]
        },
        {
          "id": "jeolla-3d",
          "badge": "JEOLLA",
          "title": "Jeonju 3-Day",
          "summary": "Jeonju",
          "image": "./images/city-jeolla.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Jeonju Hanok",
              "detail": "Hanok",
              "transit": "Jeonju Bus",
              "oneWayFare": "~₩1,650",
              "image": "./images/jeolla-day1-jeonju-hanok.gif"
            },
            {
              "day": "Day 2",
              "title": "Nambu Market",
              "detail": "Market",
              "transit": "Jeonju Bus",
              "oneWayFare": "~₩1,650",
              "image": "./images/jeolla-day2-nambu-night-market.gif"
            },
            {
              "day": "Day 3",
              "title": "Hanok Tea",
              "detail": "Tea",
              "transit": "Jeonju Bus",
              "oneWayFare": "~₩1,650",
              "image": "./images/jeolla-day3-hanok-tea.gif"
            }
          ]
        },
        {
          "id": "daejeon-2d",
          "badge": "DAEJEON",
          "title": "Daejeon 2-Day",
          "summary": "Daejeon",
          "image": "./images/city-daejeon.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Sungsimdang",
              "detail": "Bakery",
              "transit": "Daejeon Metro",
              "oneWayFare": "~₩1,400",
              "image": "./images/daejeon-day1-sungsimdang.gif"
            },
            {
              "day": "Day 2",
              "title": "Daecheongho",
              "detail": "Lake",
              "transit": "Daejeon Bus",
              "oneWayFare": "~₩1,400",
              "image": "./images/daejeon-day2-daecheongho.gif"
            }
          ]
        }
      ]
    },
    "destinations": {
      "sectionTitle": "Recommended Destinations by Region",
      "sectionSubtitle": "Explore regional itineraries across Seoul, Busan, Gangwon, Jeju, Incheon, Jeolla, and Daejeon.",
      "spots": []
    },
    "budget": {
      "sectionTitle": "Korea Prices, Taxi Fares & Budget Calculator",
      "sectionSubtitle": "Estimate your trip cost by days, travel style, and airport transfer.",
      "daysLabel": "Trip Duration (Days)",
      "styleLabel": "Daily Travel Style",
      "transferLabel": "Airport Transfer (Round-Trip)",
      "currencyLabel": "Display Currency",
      "styles": {
        "budget": {
          "label": "Value / Backpacker",
          "perDayKrw": 85000,
          "desc": "Street food, chicken/casual diners, subway, self-service cafes"
        },
        "standard": {
          "label": "Standard Comfort",
          "perDayKrw": 155000,
          "desc": "Restaurants, cafes, attraction tickets, occasional taxi"
        },
        "comfort": {
          "label": "Relaxed / Plus",
          "perDayKrw": 260000,
          "desc": "BBQ/fine dining, extra shopping, taxis & tours"
        }
      },
      "transfers": {
        "allstop": {
          "label": "AREX All-Stop (Round-Trip)",
          "krw": 9500
        },
        "express": {
          "label": "AREX Express (Round-Trip)",
          "krw": 22000
        },
        "bus": {
          "label": "Airport Limousine Bus (Round-Trip)",
          "krw": 34000
        }
      },
      "estimatedTotalKrw": "Estimated Total (KRW)",
      "perDayAvg": "Daily activity/food/transit",
      "transferCostLabel": "Airport transfer",
      "priceBenchmarksTitle": "Typical Local Prices (Reference)",
      "benchmarks": [
        {
          "item": "Subway / City Bus Base Fare",
          "price": "~₩1,400–₩1,550"
        },
        {
          "item": "Casual Meal / Kimbap / Bibimbap",
          "price": "₩8,000–₩13,000"
        },
        {
          "item": "Korean Fried Chicken (1 whole)",
          "price": "₩18,000–₩24,000"
        },
        {
          "item": "Cafe Americano / Latte",
          "price": "₩4,500–₩6,500"
        },
        {
          "item": "Korean BBQ Dinner (per person)",
          "price": "₩18,000–₩30,000"
        }
      ],
      "taxiSectionTitle": "City Taxi Base Fares by Region (Reference)",
      "taxiNote": "Standard medium taxi base fares (subject to local municipal updates & late-night surcharges).",
      "taxiFares": [
        {
          "region": "Seoul · Incheon · Busan",
          "fare": "₩4,800"
        },
        {
          "region": "Daegu",
          "fare": "₩4,500"
        },
        {
          "region": "Daejeon · Gwangju · Jeju · Gangwon · Jeolla",
          "fare": "₩4,000–₩4,800"
        }
      ]
    }
  },
  "ko": {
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
        "badge": "필수 앱",
        "title": "여행 팁 — Naver Map & KakaoMap",
        "summary": "한국을 처음 방문하는 여행자를 위한 필수 앱, 교통, 문화, 생존 가이드.",
        "detail": "한국을 처음 방문하는 여행자를 위한 필수 앱, 교통, 문화, 생존 가이드.",
        "ctaLabel": "자세히 보기",
        "image": "./images/tip-map.png",
        "links": [
          {
            "label": "Naver Map",
            "url": "https://map.naver.com/"
          },
          {
            "label": "KakaoMap",
            "url": "https://map.kakao.com/"
          }
        ]
      },
      {
        "id": 2,
        "category": "transport",
        "badge": "교통 & 결제",
        "title": "T-money & WOWPASS",
        "summary": "교통 & 결제",
        "detail": "교통 & 결제",
        "ctaLabel": "자세히 보기",
        "image": "./images/tip-tmoney.png"
      },
      {
        "id": 11,
        "category": "convenience",
        "badge": "편의시설",
        "title": "편의시설 · Cash",
        "summary": "편의시설",
        "detail": "편의시설",
        "ctaLabel": "자세히 보기",
        "image": "./images/tip-convenience-cash.png"
      },
      {
        "id": 12,
        "category": "convenience",
        "badge": "편의시설",
        "title": "편의시설 · Check-In",
        "summary": "편의시설",
        "detail": "편의시설",
        "ctaLabel": "자세히 보기",
        "image": "./images/tip-convenience.png"
      },
      {
        "id": 13,
        "category": "korean",
        "badge": "생존형 한국어",
        "title": "생존형 한국어",
        "summary": "생존형 한국어",
        "detail": "생존형 한국어",
        "ctaLabel": "자세히 보기",
        "image": "./images/tip-korean.png",
        "phraseSheet": {
          "heading": "생존형 한국어",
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
        "badge": "음식 & 문화",
        "title": "음식 & 문화",
        "summary": "음식 & 문화",
        "detail": "음식 & 문화",
        "ctaLabel": "자세히 보기",
        "image": "./images/tip-food.png"
      },
      {
        "id": 14,
        "category": "entry",
        "badge": "입국/비자/세관",
        "title": "입국/비자/세관",
        "summary": "입국/비자/세관",
        "detail": "입국/비자/세관",
        "ctaLabel": "자세히 보기",
        "image": "./images/tip-entry.png"
      },
      {
        "id": 4,
        "category": "transport",
        "badge": "AREX",
        "title": "AREX Express vs All-Stop",
        "summary": "AREX",
        "detail": "AREX",
        "ctaLabel": "자세히 보기",
        "image": "./images/tip-arex.png"
      },
      {
        "id": 5,
        "category": "apps",
        "badge": "Papago / Kakao T / Uber",
        "title": "Papago, Kakao T & Uber",
        "summary": "Papago, Kakao T & Uber",
        "detail": "Papago, Kakao T & Uber",
        "ctaLabel": "자세히 보기",
        "image": "./images/tip-taxi.png"
      },
      {
        "id": 6,
        "category": "emergency",
        "badge": "1330",
        "title": "1330 Helpline",
        "summary": "1330",
        "detail": "1330",
        "ctaLabel": "자세히 보기",
        "image": "./images/tip-1330.png"
      },
      {
        "id": 7,
        "category": "emergency",
        "badge": "eSIM / USIM / Wi-Fi",
        "title": "eSIM / USIM / Pocket Wi-Fi",
        "summary": "eSIM / USIM / Pocket Wi-Fi",
        "detail": "eSIM / USIM / Pocket Wi-Fi",
        "ctaLabel": "자세히 보기",
        "image": "./images/tip-sim.png"
      },
      {
        "id": 8,
        "category": "transport",
        "badge": "Limousine Bus",
        "title": "Airport Limousine Bus",
        "summary": "Airport Limousine Bus",
        "detail": "Airport Limousine Bus",
        "ctaLabel": "자세히 보기",
        "image": "./images/tip-bus.png"
      },
      {
        "id": 10,
        "category": "transport",
        "badge": "Car Rental",
        "title": "Car Rental & IDP",
        "summary": "Car Rental & IDP",
        "detail": "Car Rental & IDP",
        "ctaLabel": "자세히 보기",
        "image": "./images/tip-rentcar.png"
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
      "sectionSubtitle": "서울·부산·강원도(속초·동해안)·제주도·인천·전라도(전주한옥마을·미식)·대전(성심당) 일차별 대중교통 및 편도 예상 요금입니다.",
      "openBtn": "일차별 상세 보기",
      "transitLabel": "대중교통 이동",
      "fareLabel": "예상 편도 요금",
      "plans": [
        {
          "id": "seoul-4d",
          "badge": "SEOUL",
          "title": "Seoul 4-Day",
          "summary": "Seoul",
          "image": "./images/city-seoul.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Myeongdong",
              "detail": "Myeongdong",
              "transit": "AREX / Subway",
              "oneWayFare": "~₩4,750",
              "image": "./images/seoul-day1-myeongdong.gif"
            },
            {
              "day": "Day 2",
              "title": "Gyeongbokgung",
              "detail": "Gyeongbokgung",
              "transit": "Subway Line 3",
              "oneWayFare": "~₩1,550",
              "image": "./images/seoul-day2-gyeongbokgung.gif"
            },
            {
              "day": "Day 3",
              "title": "Hongdae / Han River",
              "detail": "Hongdae",
              "transit": "Subway Line 2",
              "oneWayFare": "~₩1,550",
              "image": "./images/seoul-day3-namsan-hanriver.gif"
            },
            {
              "day": "Day 4",
              "title": "Seongsu",
              "detail": "Seongsu",
              "transit": "Subway Line 2",
              "oneWayFare": "~₩4,750",
              "image": "./images/seoul-day4-seongsu.gif"
            }
          ]
        },
        {
          "id": "busan-3d",
          "badge": "BUSAN",
          "title": "Busan 3-Day",
          "summary": "Busan",
          "image": "./images/city-busan.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Haeundae",
              "detail": "Haeundae",
              "transit": "KTX / Metro",
              "oneWayFare": "~₩1,500",
              "image": "./images/busan-day1-haeundae.gif"
            },
            {
              "day": "Day 2",
              "title": "Gamcheon",
              "detail": "Gamcheon",
              "transit": "Metro Line 1",
              "oneWayFare": "~₩1,500",
              "image": "./images/busan-day2-gamcheon.gif"
            },
            {
              "day": "Day 3",
              "title": "Gwangalli",
              "detail": "Gwangalli",
              "transit": "Metro Line 2",
              "oneWayFare": "~₩1,500",
              "image": "./images/busan-day3-gwangalli.gif"
            }
          ]
        },
        {
          "id": "gangwon-3d",
          "badge": "GANGWON",
          "title": "Gangwon 3-Day",
          "summary": "Sokcho",
          "image": "./images/city-gangwon.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Sokcho Beach",
              "detail": "Sokcho",
              "transit": "City Bus",
              "oneWayFare": "~₩1,530",
              "image": "./images/gangwon-day1-sokcho-beach.gif"
            },
            {
              "day": "Day 2",
              "title": "Seoraksan",
              "detail": "Seoraksan",
              "transit": "City Bus",
              "oneWayFare": "~₩1,530",
              "image": "./images/gangwon-day2-seoraksan.gif"
            },
            {
              "day": "Day 3",
              "title": "East Coast",
              "detail": "East Coast",
              "transit": "City Bus",
              "oneWayFare": "~₩1,530",
              "image": "./images/gangwon-day3-east-coast-morning.gif"
            }
          ]
        },
        {
          "id": "jeju-4d",
          "badge": "JEJU",
          "title": "Jeju 4-Day",
          "summary": "Jeju",
          "image": "./images/city-jeju.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Jeju Coast",
              "detail": "Coast",
              "transit": "Jeju Bus",
              "oneWayFare": "~₩1,150",
              "image": "./images/jeju-day1-jeju-coast.gif"
            },
            {
              "day": "Day 2",
              "title": "Seongsan",
              "detail": "Seongsan",
              "transit": "Jeju Bus",
              "oneWayFare": "~₩1,150",
              "image": "./images/jeju-day2-seongsan-ilchulbong.gif"
            },
            {
              "day": "Day 3",
              "title": "Sunset",
              "detail": "Sunset",
              "transit": "Jeju Bus",
              "oneWayFare": "~₩1,150",
              "image": "./images/jeju-day3-jeju-sunset.gif"
            },
            {
              "day": "Day 4",
              "title": "Dongmun Market",
              "detail": "Market",
              "transit": "Jeju Bus",
              "oneWayFare": "~₩1,150",
              "image": "./images/jeju-day4-dongmun-market.gif"
            }
          ]
        },
        {
          "id": "incheon-2d",
          "badge": "INCHEON",
          "title": "Incheon 2-Day",
          "summary": "Incheon",
          "image": "./images/city-incheon.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Chinatown & Songdo",
              "detail": "Songdo",
              "transit": "Subway Line 1",
              "oneWayFare": "~₩1,400",
              "image": "./images/incheon-day1-songdo-chinatown.gif"
            },
            {
              "day": "Day 2",
              "title": "Seaside & Airport",
              "detail": "Airport",
              "transit": "Incheon Bus",
              "oneWayFare": "~₩1,500",
              "image": "./images/incheon-day2-seaside-airport.gif"
            }
          ]
        },
        {
          "id": "jeolla-3d",
          "badge": "JEOLLA",
          "title": "Jeonju 3-Day",
          "summary": "Jeonju",
          "image": "./images/city-jeolla.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Jeonju Hanok",
              "detail": "Hanok",
              "transit": "Jeonju Bus",
              "oneWayFare": "~₩1,650",
              "image": "./images/jeolla-day1-jeonju-hanok.gif"
            },
            {
              "day": "Day 2",
              "title": "Nambu Market",
              "detail": "Market",
              "transit": "Jeonju Bus",
              "oneWayFare": "~₩1,650",
              "image": "./images/jeolla-day2-nambu-night-market.gif"
            },
            {
              "day": "Day 3",
              "title": "Hanok Tea",
              "detail": "Tea",
              "transit": "Jeonju Bus",
              "oneWayFare": "~₩1,650",
              "image": "./images/jeolla-day3-hanok-tea.gif"
            }
          ]
        },
        {
          "id": "daejeon-2d",
          "badge": "DAEJEON",
          "title": "Daejeon 2-Day",
          "summary": "Daejeon",
          "image": "./images/city-daejeon.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Sungsimdang",
              "detail": "Bakery",
              "transit": "Daejeon Metro",
              "oneWayFare": "~₩1,400",
              "image": "./images/daejeon-day1-sungsimdang.gif"
            },
            {
              "day": "Day 2",
              "title": "Daecheongho",
              "detail": "Lake",
              "transit": "Daejeon Bus",
              "oneWayFare": "~₩1,400",
              "image": "./images/daejeon-day2-daecheongho.gif"
            }
          ]
        }
      ]
    },
    "destinations": {
      "sectionTitle": "지역별 추천 여행지",
      "sectionSubtitle": "환율·일정·예산 섹션과 분리된 전용 공간에서 서울, 부산, 강원도, 제주도, 인천, 전라도, 대전의 일정을 확인해 보세요.",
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
  },
  "ja": {
    "badge": "初めての韓国旅行ハンドブック",
    "heroTitle": "韓国のリアルな鼓動を感じよう",
    "heroSubtitle": "初めての韓国旅行に役立つ必須アプリ、交通、マナー、現地ハックをまとめました。",
    "searchPlaceholder": "ヒントを検索（例：地下鉄、コンビニ、韓国語、トイレ、税関）...",
    "readMore": "詳細を見る",
    "footer": "© 2026 Korisky Trip Guide. 個人運営の韓国旅行ガイドサイト。",
    "footerCopyright": "All rights reserved. 個人サイトに掲載されたコンテンツおよびガイドの著作権は保護されています。",
    "footerInquiryLabel": "協賛・提携に関するお問い合わせ:",
    "navTips": "旅行のヒント",
    "navPlanner": "為替・日程・予算",
    "navDestinations": "地域別おすすめ",
    "categories": [
      {
        "id": "all",
        "name": "すべて見る"
      },
      {
        "id": "apps",
        "name": "必須アプリ"
      },
      {
        "id": "transport",
        "name": "交通・決済"
      },
      {
        "id": "convenience",
        "name": "便利施設"
      },
      {
        "id": "korean",
        "name": "サバイバル韓国語"
      },
      {
        "id": "food",
        "name": "グルメ・文化"
      },
      {
        "id": "entry",
        "name": "入国/ビザ/税関"
      },
      {
        "id": "emergency",
        "name": "通信・緊急連絡"
      }
    ],
    "tips": [
      {
        "id": 1,
        "category": "apps",
        "badge": "必須アプリ",
        "title": "旅行のヒント — Naver Map & KakaoMap",
        "summary": "初めての韓国旅行に役立つ必須アプリ、交通、マナー、現地ハックをまとめました。",
        "detail": "初めての韓国旅行に役立つ必須アプリ、交通、マナー、現地ハックをまとめました。",
        "ctaLabel": "詳細を見る",
        "image": "./images/tip-map.png",
        "links": [
          {
            "label": "Naver Map",
            "url": "https://map.naver.com/"
          },
          {
            "label": "KakaoMap",
            "url": "https://map.kakao.com/"
          }
        ]
      },
      {
        "id": 2,
        "category": "transport",
        "badge": "交通・決済",
        "title": "T-money & WOWPASS",
        "summary": "交通・決済",
        "detail": "交通・決済",
        "ctaLabel": "詳細を見る",
        "image": "./images/tip-tmoney.png"
      },
      {
        "id": 11,
        "category": "convenience",
        "badge": "便利施設",
        "title": "便利施設 · Cash",
        "summary": "便利施設",
        "detail": "便利施設",
        "ctaLabel": "詳細を見る",
        "image": "./images/tip-convenience-cash.png"
      },
      {
        "id": 12,
        "category": "convenience",
        "badge": "便利施設",
        "title": "便利施設 · Check-In",
        "summary": "便利施設",
        "detail": "便利施設",
        "ctaLabel": "詳細を見る",
        "image": "./images/tip-convenience.png"
      },
      {
        "id": 13,
        "category": "korean",
        "badge": "サバイバル韓国語",
        "title": "サバイバル韓国語",
        "summary": "サバイバル韓国語",
        "detail": "サバイバル韓国語",
        "ctaLabel": "詳細を見る",
        "image": "./images/tip-korean.png",
        "phraseSheet": {
          "heading": "サバイバル韓国語",
          "items": [
            {
              "scene": "基本の挨拶",
              "kr": "안녕하세요",
              "pron": "Annyeonghaseyo",
              "meaning": "こんにちは（Hello）",
              "tip": "お店に入るときや挨拶するときの定番フレーズです。"
            },
            {
              "scene": "謝るとき",
              "kr": "죄송합니다",
              "pron": "Joesonghamnida",
              "meaning": "すみません／申し訳ありません",
              "tip": "人混みで通り過ぎるときや、ちょっとしたミスのときに使えます。"
            },
            {
              "scene": "注文するとき",
              "kr": "주문할게요",
              "pron": "Jumunhalgeyo",
              "meaning": "注文します（I'd like to order）",
              "tip": "飲食店で注文を始めるときやスタッフを呼ぶときに便利です。"
            },
            {
              "scene": "会計するとき",
              "kr": "계산해 주세요",
              "pron": "Gyesanhae juseyo",
              "meaning": "お会計お願いします",
              "tip": "レジやテーブルで支払いを求めるときに使います。"
            },
            {
              "scene": "辛さ控えめ",
              "kr": "맵지 않게 해 주세요",
              "pron": "Maepji anhge hae juseyo",
              "meaning": "辛くしないでください",
              "tip": "スープや麺、トッポッキなどで辛さを抑えたいときに使えます。"
            },
            {
              "scene": "持ち帰り",
              "kr": "포장해 주세요",
              "pron": "Pojanghae juseyo",
              "meaning": "持ち帰り（包装）お願いします",
              "tip": "カフェや食堂でテイクアウト・残り物の包装をお願いするときに。"
            },
            {
              "scene": "トイレの場所",
              "kr": "화장실 어디예요?",
              "pron": "Hwajangsil eodiyeyo?",
              "meaning": "トイレはどこですか？",
              "tip": "駅や商業施設、飲食店でトイレを探すときに役立ちます。"
            },
            {
              "scene": "写真のお願い",
              "kr": "사진 찍어 주실 수 있나요?",
              "pron": "Sajin jjigeo jusil su innayo?",
              "meaning": "写真を撮っていただけますか？",
              "tip": "観光スポットで撮影をお願いするときに使いやすい表現です。"
            }
          ]
        }
      },
      {
        "id": 3,
        "category": "food",
        "badge": "グルメ・文化",
        "title": "グルメ・文化",
        "summary": "グルメ・文化",
        "detail": "グルメ・文化",
        "ctaLabel": "詳細を見る",
        "image": "./images/tip-food.png"
      },
      {
        "id": 14,
        "category": "entry",
        "badge": "入国/ビザ/税関",
        "title": "入国/ビザ/税関",
        "summary": "入国/ビザ/税関",
        "detail": "入国/ビザ/税関",
        "ctaLabel": "詳細を見る",
        "image": "./images/tip-entry.png"
      },
      {
        "id": 4,
        "category": "transport",
        "badge": "AREX",
        "title": "AREX Express vs All-Stop",
        "summary": "AREX",
        "detail": "AREX",
        "ctaLabel": "詳細を見る",
        "image": "./images/tip-arex.png"
      },
      {
        "id": 5,
        "category": "apps",
        "badge": "Papago / Kakao T / Uber",
        "title": "Papago, Kakao T & Uber",
        "summary": "Papago, Kakao T & Uber",
        "detail": "Papago, Kakao T & Uber",
        "ctaLabel": "詳細を見る",
        "image": "./images/tip-taxi.png"
      },
      {
        "id": 6,
        "category": "emergency",
        "badge": "1330",
        "title": "1330 Helpline",
        "summary": "1330",
        "detail": "1330",
        "ctaLabel": "詳細を見る",
        "image": "./images/tip-1330.png"
      },
      {
        "id": 7,
        "category": "emergency",
        "badge": "eSIM / USIM / Wi-Fi",
        "title": "eSIM / USIM / Pocket Wi-Fi",
        "summary": "eSIM / USIM / Pocket Wi-Fi",
        "detail": "eSIM / USIM / Pocket Wi-Fi",
        "ctaLabel": "詳細を見る",
        "image": "./images/tip-sim.png"
      },
      {
        "id": 8,
        "category": "transport",
        "badge": "Limousine Bus",
        "title": "Airport Limousine Bus",
        "summary": "Airport Limousine Bus",
        "detail": "Airport Limousine Bus",
        "ctaLabel": "詳細を見る",
        "image": "./images/tip-bus.png"
      },
      {
        "id": 10,
        "category": "transport",
        "badge": "Car Rental",
        "title": "Car Rental & IDP",
        "summary": "Car Rental & IDP",
        "detail": "Car Rental & IDP",
        "ctaLabel": "詳細を見る",
        "image": "./images/tip-rentcar.png"
      }
    ],
    "fx": {
      "title": "リアルタイム為替レート → KRW",
      "subtitle": "旅行者向けの基準レートとクイック換算ツール",
      "converterLabel": "ウォン簡単換算",
      "amountPlaceholder": "金額を入力",
      "updatedPrefix": "更新:",
      "fallbackNote": "基準レート（オフライン時フォールバック）",
      "currencies": {
        "USD": "米ドル (USD)",
        "EUR": "ユーロ (EUR)",
        "JPY": "日本円 (JPY)",
        "THB": "タイバーツ (THB)",
        "MXN": "メキシコペソ (MXN)",
        "BRL": "ブラジルレアル (BRL)",
        "SAR": "サウジアラビアリヤル (SAR)",
        "AED": "UAEディルハム (AED)",
        "RUB": "ロシアルーブル (RUB)",
        "KZT": "カザフスタンテンゲ (KZT)",
        "UZS": "ウズベキスタンスム (UZS)",
        "MNT": "モンゴルトゥグルグ (MNT)"
      }
    },
    "itineraries": {
      "sectionTitle": "地域別おすすめ旅行プラン",
      "sectionSubtitle": "ソウル・釜山・江原道・済州島・仁川・全羅道・大田のモデルコースと交通・片道目安運賃です。",
      "openBtn": "日別プランを見る",
      "transitLabel": "公共交通機関",
      "fareLabel": "片道目安運賃",
      "plans": [
        {
          "id": "seoul-4d",
          "badge": "SEOUL",
          "title": "Seoul 4-Day",
          "summary": "Seoul",
          "image": "./images/city-seoul.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Myeongdong",
              "detail": "Myeongdong",
              "transit": "AREX / Subway",
              "oneWayFare": "~₩4,750",
              "image": "./images/seoul-day1-myeongdong.gif"
            },
            {
              "day": "Day 2",
              "title": "Gyeongbokgung",
              "detail": "Gyeongbokgung",
              "transit": "Subway Line 3",
              "oneWayFare": "~₩1,550",
              "image": "./images/seoul-day2-gyeongbokgung.gif"
            },
            {
              "day": "Day 3",
              "title": "Hongdae / Han River",
              "detail": "Hongdae",
              "transit": "Subway Line 2",
              "oneWayFare": "~₩1,550",
              "image": "./images/seoul-day3-namsan-hanriver.gif"
            },
            {
              "day": "Day 4",
              "title": "Seongsu",
              "detail": "Seongsu",
              "transit": "Subway Line 2",
              "oneWayFare": "~₩4,750",
              "image": "./images/seoul-day4-seongsu.gif"
            }
          ]
        },
        {
          "id": "busan-3d",
          "badge": "BUSAN",
          "title": "Busan 3-Day",
          "summary": "Busan",
          "image": "./images/city-busan.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Haeundae",
              "detail": "Haeundae",
              "transit": "KTX / Metro",
              "oneWayFare": "~₩1,500",
              "image": "./images/busan-day1-haeundae.gif"
            },
            {
              "day": "Day 2",
              "title": "Gamcheon",
              "detail": "Gamcheon",
              "transit": "Metro Line 1",
              "oneWayFare": "~₩1,500",
              "image": "./images/busan-day2-gamcheon.gif"
            },
            {
              "day": "Day 3",
              "title": "Gwangalli",
              "detail": "Gwangalli",
              "transit": "Metro Line 2",
              "oneWayFare": "~₩1,500",
              "image": "./images/busan-day3-gwangalli.gif"
            }
          ]
        },
        {
          "id": "gangwon-3d",
          "badge": "GANGWON",
          "title": "Gangwon 3-Day",
          "summary": "Sokcho",
          "image": "./images/city-gangwon.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Sokcho Beach",
              "detail": "Sokcho",
              "transit": "City Bus",
              "oneWayFare": "~₩1,530",
              "image": "./images/gangwon-day1-sokcho-beach.gif"
            },
            {
              "day": "Day 2",
              "title": "Seoraksan",
              "detail": "Seoraksan",
              "transit": "City Bus",
              "oneWayFare": "~₩1,530",
              "image": "./images/gangwon-day2-seoraksan.gif"
            },
            {
              "day": "Day 3",
              "title": "East Coast",
              "detail": "East Coast",
              "transit": "City Bus",
              "oneWayFare": "~₩1,530",
              "image": "./images/gangwon-day3-east-coast-morning.gif"
            }
          ]
        },
        {
          "id": "jeju-4d",
          "badge": "JEJU",
          "title": "Jeju 4-Day",
          "summary": "Jeju",
          "image": "./images/city-jeju.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Jeju Coast",
              "detail": "Coast",
              "transit": "Jeju Bus",
              "oneWayFare": "~₩1,150",
              "image": "./images/jeju-day1-jeju-coast.gif"
            },
            {
              "day": "Day 2",
              "title": "Seongsan",
              "detail": "Seongsan",
              "transit": "Jeju Bus",
              "oneWayFare": "~₩1,150",
              "image": "./images/jeju-day2-seongsan-ilchulbong.gif"
            },
            {
              "day": "Day 3",
              "title": "Sunset",
              "detail": "Sunset",
              "transit": "Jeju Bus",
              "oneWayFare": "~₩1,150",
              "image": "./images/jeju-day3-jeju-sunset.gif"
            },
            {
              "day": "Day 4",
              "title": "Dongmun Market",
              "detail": "Market",
              "transit": "Jeju Bus",
              "oneWayFare": "~₩1,150",
              "image": "./images/jeju-day4-dongmun-market.gif"
            }
          ]
        },
        {
          "id": "incheon-2d",
          "badge": "INCHEON",
          "title": "Incheon 2-Day",
          "summary": "Incheon",
          "image": "./images/city-incheon.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Chinatown & Songdo",
              "detail": "Songdo",
              "transit": "Subway Line 1",
              "oneWayFare": "~₩1,400",
              "image": "./images/incheon-day1-songdo-chinatown.gif"
            },
            {
              "day": "Day 2",
              "title": "Seaside & Airport",
              "detail": "Airport",
              "transit": "Incheon Bus",
              "oneWayFare": "~₩1,500",
              "image": "./images/incheon-day2-seaside-airport.gif"
            }
          ]
        },
        {
          "id": "jeolla-3d",
          "badge": "JEOLLA",
          "title": "Jeonju 3-Day",
          "summary": "Jeonju",
          "image": "./images/city-jeolla.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Jeonju Hanok",
              "detail": "Hanok",
              "transit": "Jeonju Bus",
              "oneWayFare": "~₩1,650",
              "image": "./images/jeolla-day1-jeonju-hanok.gif"
            },
            {
              "day": "Day 2",
              "title": "Nambu Market",
              "detail": "Market",
              "transit": "Jeonju Bus",
              "oneWayFare": "~₩1,650",
              "image": "./images/jeolla-day2-nambu-night-market.gif"
            },
            {
              "day": "Day 3",
              "title": "Hanok Tea",
              "detail": "Tea",
              "transit": "Jeonju Bus",
              "oneWayFare": "~₩1,650",
              "image": "./images/jeolla-day3-hanok-tea.gif"
            }
          ]
        },
        {
          "id": "daejeon-2d",
          "badge": "DAEJEON",
          "title": "Daejeon 2-Day",
          "summary": "Daejeon",
          "image": "./images/city-daejeon.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Sungsimdang",
              "detail": "Bakery",
              "transit": "Daejeon Metro",
              "oneWayFare": "~₩1,400",
              "image": "./images/daejeon-day1-sungsimdang.gif"
            },
            {
              "day": "Day 2",
              "title": "Daecheongho",
              "detail": "Lake",
              "transit": "Daejeon Bus",
              "oneWayFare": "~₩1,400",
              "image": "./images/daejeon-day2-daecheongho.gif"
            }
          ]
        }
      ]
    },
    "destinations": {
      "sectionTitle": "地域別おすすめ旅行先",
      "sectionSubtitle": "ソウル・釜山・江原道・済州島・仁川・全羅道・大田のプランを確認できます。",
      "spots": []
    },
    "budget": {
      "sectionTitle": "韓国の物価・都市別タクシー初乗り＆予算計算",
      "sectionSubtitle": "日数・旅のスタイル・空港移動手段を選ぶと目安予算を計算できます。",
      "daysLabel": "旅行日数（日）",
      "styleLabel": "1日のスタイル",
      "transferLabel": "空港送迎（往復）",
      "currencyLabel": "換算通貨",
      "styles": {
        "budget": {
          "label": "節約バックパッカー",
          "perDayKrw": 85000,
          "desc": "屋台・チキン・定食、地下鉄やバス中心"
        },
        "standard": {
          "label": "スタンダード快適",
          "perDayKrw": 155000,
          "desc": "レストラン・カフェ・入場料・時々タクシー"
        },
        "comfort": {
          "label": "ゆったりプレミアム",
          "perDayKrw": 260000,
          "desc": "焼肉・外食多め、ショッピングやタクシー活用"
        }
      },
      "transfers": {
        "allstop": {
          "label": "AREX一般列車（往復）",
          "krw": 9500
        },
        "express": {
          "label": "AREX直通列車（往復）",
          "krw": 22000
        },
        "bus": {
          "label": "空港リムジンバス（往復）",
          "krw": 34000
        }
      },
      "estimatedTotalKrw": "目安合計（KRW）",
      "perDayAvg": "日別食費・交通・観光",
      "transferCostLabel": "空港往復交通費",
      "priceBenchmarksTitle": "現地の参考価格",
      "benchmarks": [
        {
          "item": "地下鉄・市内バス初乗り",
          "price": "約₩1,400〜₩1,550"
        },
        {
          "item": "カジュアル食事・キンパ・ビビンバ",
          "price": "₩8,000〜₩13,000"
        },
        {
          "item": "韓国チキン（1羽目安）",
          "price": "₩18,000〜₩24,000"
        },
        {
          "item": "カフェ アメリカーノ／ラテ",
          "price": "₩4,500〜₩6,500"
        },
        {
          "item": "韓国BBQディナー（1人目安）",
          "price": "₩18,000〜₩30,000"
        }
      ],
      "taxiSectionTitle": "都市別タクシー初乗り運賃（目安）",
      "taxiNote": "中型タクシーの初乗り運賃目安です（改定や深夜割増により変動する場合があります）。",
      "taxiFares": [
        {
          "region": "ソウル・仁川・釜山",
          "fare": "₩4,800"
        },
        {
          "region": "大邱",
          "fare": "₩4,500"
        },
        {
          "region": "大田・光州・済州・江原・全羅",
          "fare": "₩4,000〜₩4,800"
        }
      ]
    }
  },
  "th": {
    "badge": "คู่มือเที่ยวเกาหลีสำหรับมือใหม่",
    "heroTitle": "สัมผัสจังหวะชีวิตของเกาหลี",
    "heroSubtitle": "ทริคเอาตัวรอด แอปท้องถิ่น การเดินทาง และวัฒนธรรมสำคัญสำหรับทริปแรกในเกาหลีใต้",
    "searchPlaceholder": "ค้นหาทริค (เช่น รถไฟฟ้า, ร้านสะดวกซื้อ, ภาษาเกาหลี, ห้องน้ำ, ศุลกากร)...",
    "readMore": "ดูรายละเอียด",
    "footer": "© 2026 Korisky Trip Guide เว็บไซต์คู่มือเที่ยวเกาหลีส่วนตัว",
    "footerCopyright": "All rights reserved. เนื้อหาและคู่มือในเว็บไซต์ส่วนตัวนี้ได้รับการคุ้มครองลิขสิทธิ์",
    "footerInquiryLabel": "ติดต่อสปอนเซอร์และพันธมิตร:",
    "navTips": "ทริคท่องเที่ยว",
    "navPlanner": "เรทเงิน · แพลน · งบประมาณ",
    "navDestinations": "สถานที่แนะนำตามภูมิภาค",
    "categories": [
      {
        "id": "all",
        "name": "ทั้งหมด"
      },
      {
        "id": "apps",
        "name": "แอปที่ต้องมี"
      },
      {
        "id": "transport",
        "name": "การเดินทาง & การจ่ายเงิน"
      },
      {
        "id": "convenience",
        "name": "สิ่งอำนวยความสะดวก"
      },
      {
        "id": "korean",
        "name": "ภาษาเกาหลีเอาตัวรอด"
      },
      {
        "id": "food",
        "name": "อาหาร & วัฒนธรรม"
      },
      {
        "id": "entry",
        "name": "เข้าเมือง/วีซ่า/ศุลกากร"
      },
      {
        "id": "emergency",
        "name": "เน็ต & ฉุกเฉิน"
      }
    ],
    "tips": [
      {
        "id": 1,
        "category": "apps",
        "badge": "แอปที่ต้องมี",
        "title": "ทริคท่องเที่ยว — Naver Map & KakaoMap",
        "summary": "ทริคเอาตัวรอด แอปท้องถิ่น การเดินทาง และวัฒนธรรมสำคัญสำหรับทริปแรกในเกาหลีใต้",
        "detail": "ทริคเอาตัวรอด แอปท้องถิ่น การเดินทาง และวัฒนธรรมสำคัญสำหรับทริปแรกในเกาหลีใต้",
        "ctaLabel": "ดูรายละเอียด",
        "image": "./images/tip-map.png",
        "links": [
          {
            "label": "Naver Map",
            "url": "https://map.naver.com/"
          },
          {
            "label": "KakaoMap",
            "url": "https://map.kakao.com/"
          }
        ]
      },
      {
        "id": 2,
        "category": "transport",
        "badge": "การเดินทาง & การจ่ายเงิน",
        "title": "T-money & WOWPASS",
        "summary": "การเดินทาง & การจ่ายเงิน",
        "detail": "การเดินทาง & การจ่ายเงิน",
        "ctaLabel": "ดูรายละเอียด",
        "image": "./images/tip-tmoney.png"
      },
      {
        "id": 11,
        "category": "convenience",
        "badge": "สิ่งอำนวยความสะดวก",
        "title": "สิ่งอำนวยความสะดวก · Cash",
        "summary": "สิ่งอำนวยความสะดวก",
        "detail": "สิ่งอำนวยความสะดวก",
        "ctaLabel": "ดูรายละเอียด",
        "image": "./images/tip-convenience-cash.png"
      },
      {
        "id": 12,
        "category": "convenience",
        "badge": "สิ่งอำนวยความสะดวก",
        "title": "สิ่งอำนวยความสะดวก · Check-In",
        "summary": "สิ่งอำนวยความสะดวก",
        "detail": "สิ่งอำนวยความสะดวก",
        "ctaLabel": "ดูรายละเอียด",
        "image": "./images/tip-convenience.png"
      },
      {
        "id": 13,
        "category": "korean",
        "badge": "ภาษาเกาหลีเอาตัวรอด",
        "title": "ภาษาเกาหลีเอาตัวรอด",
        "summary": "ภาษาเกาหลีเอาตัวรอด",
        "detail": "ภาษาเกาหลีเอาตัวรอด",
        "ctaLabel": "ดูรายละเอียด",
        "image": "./images/tip-korean.png",
        "phraseSheet": {
          "heading": "ภาษาเกาหลีเอาตัวรอด",
          "items": [
            {
              "scene": "ทักทาย",
              "kr": "안녕하세요",
              "pron": "Annyeonghaseyo",
              "meaning": "สวัสดีครับ/ค่ะ (Hello)",
              "tip": "คำทักทายสุภาพที่ใช้ได้ทั่วไปเมื่อเข้าร้านหรือพบผู้คน"
            },
            {
              "scene": "ขอโทษ",
              "kr": "죄송합니다",
              "pron": "Joesonghamnida",
              "meaning": "ขอโทษครับ/ค่ะ / ขออภัย",
              "tip": "ใช้เมื่อเดินชน เกะกะทาง หรือต้องการขออภัยอย่างสุภาพ"
            },
            {
              "scene": "สั่งอาหาร",
              "kr": "주문할게요",
              "pron": "Jumunhalgeyo",
              "meaning": "สั่งอาหารครับ/ค่ะ (I'd like to order)",
              "tip": "พูดคำนี้หรือกดปุ่มเรียกพนักงานเมื่อพร้อมสั่งอาหาร/เครื่องดื่ม"
            },
            {
              "scene": "คิดเงิน",
              "kr": "계산해 주세요",
              "pron": "Gyesanhae juseyo",
              "meaning": "เช็กบิล / คิดเงินด้วยครับ/ค่ะ",
              "tip": "ใช้ที่เคาน์เตอร์หรือที่โต๊ะเมื่อต้องการชำระเงิน"
            },
            {
              "scene": "ลดเผ็ด",
              "kr": "맵지 않게 해 주세요",
              "pron": "Maepji anhge hae juseyo",
              "meaning": "ขอแบบไม่เผ็ดครับ/ค่ะ",
              "tip": "ใช้ตอนสั่งซุป ก๋วยเตี๋ยว ต็อกบกกี หรือเมนูซอสเผ็ด"
            },
            {
              "scene": "ซื้อกลับ",
              "kr": "포장해 주세요",
              "pron": "Pojanghae juseyo",
              "meaning": "ขอใส่กล่อง/ห่อกลับครับ/ค่ะ",
              "tip": "ใช้สำหรับสั่งกลับบ้านหรือห่ออาหารที่เหลือ"
            },
            {
              "scene": "ถามห้องน้ำ",
              "kr": "화장실 어디예요?",
              "pron": "Hwajangsil eodiyeyo?",
              "meaning": "ห้องน้ำอยู่ที่ไหนครับ/ค่ะ?",
              "tip": "ใช้ถามทางไปห้องน้ำตามสถานี ห้าง หรือร้านอาหาร"
            },
            {
              "scene": "ขอถ่ายรูป",
              "kr": "사진 찍어 주실 수 있나요?",
              "pron": "Sajin jjigeo jusil su innayo?",
              "meaning": "ช่วยถ่ายรูปให้หน่อยได้ไหมครับ/คะ?",
              "tip": "ใช้ขอให้คนช่วยถ่ายรูปตามจุดชมวิวหรือสถานที่ท่องเที่ยว"
            }
          ]
        }
      },
      {
        "id": 3,
        "category": "food",
        "badge": "อาหาร & วัฒนธรรม",
        "title": "อาหาร & วัฒนธรรม",
        "summary": "อาหาร & วัฒนธรรม",
        "detail": "อาหาร & วัฒนธรรม",
        "ctaLabel": "ดูรายละเอียด",
        "image": "./images/tip-food.png"
      },
      {
        "id": 14,
        "category": "entry",
        "badge": "เข้าเมือง/วีซ่า/ศุลกากร",
        "title": "เข้าเมือง/วีซ่า/ศุลกากร",
        "summary": "เข้าเมือง/วีซ่า/ศุลกากร",
        "detail": "เข้าเมือง/วีซ่า/ศุลกากร",
        "ctaLabel": "ดูรายละเอียด",
        "image": "./images/tip-entry.png"
      },
      {
        "id": 4,
        "category": "transport",
        "badge": "AREX",
        "title": "AREX Express vs All-Stop",
        "summary": "AREX",
        "detail": "AREX",
        "ctaLabel": "ดูรายละเอียด",
        "image": "./images/tip-arex.png"
      },
      {
        "id": 5,
        "category": "apps",
        "badge": "Papago / Kakao T / Uber",
        "title": "Papago, Kakao T & Uber",
        "summary": "Papago, Kakao T & Uber",
        "detail": "Papago, Kakao T & Uber",
        "ctaLabel": "ดูรายละเอียด",
        "image": "./images/tip-taxi.png"
      },
      {
        "id": 6,
        "category": "emergency",
        "badge": "1330",
        "title": "1330 Helpline",
        "summary": "1330",
        "detail": "1330",
        "ctaLabel": "ดูรายละเอียด",
        "image": "./images/tip-1330.png"
      },
      {
        "id": 7,
        "category": "emergency",
        "badge": "eSIM / USIM / Wi-Fi",
        "title": "eSIM / USIM / Pocket Wi-Fi",
        "summary": "eSIM / USIM / Pocket Wi-Fi",
        "detail": "eSIM / USIM / Pocket Wi-Fi",
        "ctaLabel": "ดูรายละเอียด",
        "image": "./images/tip-sim.png"
      },
      {
        "id": 8,
        "category": "transport",
        "badge": "Limousine Bus",
        "title": "Airport Limousine Bus",
        "summary": "Airport Limousine Bus",
        "detail": "Airport Limousine Bus",
        "ctaLabel": "ดูรายละเอียด",
        "image": "./images/tip-bus.png"
      },
      {
        "id": 10,
        "category": "transport",
        "badge": "Car Rental",
        "title": "Car Rental & IDP",
        "summary": "Car Rental & IDP",
        "detail": "Car Rental & IDP",
        "ctaLabel": "ดูรายละเอียด",
        "image": "./images/tip-rentcar.png"
      }
    ],
    "fx": {
      "title": "เรทแลกเปลี่ยนเรียลไทม์ → KRW",
      "subtitle": "เรทอ้างอิงสำหรับนักเดินทางและเครื่องคำนวณเงินวอน",
      "converterLabel": "แปลงเป็นเงินวอนด่วน",
      "amountPlaceholder": "กรอกจำนวนเงิน",
      "updatedPrefix": "อัปเดต:",
      "fallbackNote": "เรทอ้างอิง (กรณีออฟไลน์)",
      "currencies": {
        "USD": "ดอลลาร์สหรัฐ (USD)",
        "EUR": "ยูโร (EUR)",
        "JPY": "เยนญี่ปุ่น (JPY)",
        "THB": "บาทไทย (THB)",
        "MXN": "เปโซเม็กซิโก (MXN)",
        "BRL": "เรียลบราซิล (BRL)",
        "SAR": "ริยาลซาอุดีอาระเบีย (SAR)",
        "AED": "เดอร์แฮมสหรัฐอาหรับเอมิเรตส์ (AED)",
        "RUB": "รูเบิลรัสเซีย (RUB)",
        "KZT": "เทงเจคาซัคสถาน (KZT)",
        "UZS": "ซอมอุซเบกิสถาน (UZS)",
        "MNT": "ทูกรีกมองโกเลีย (MNT)"
      }
    },
    "itineraries": {
      "sectionTitle": "แผนเที่ยวแนะนำตามภูมิภาค",
      "sectionSubtitle": "ดูแพลนเที่ยวโซล ปูซาน คังวอน เชจู อินชอน ชอลลา และแทจอน พร้อมเส้นทางรถสาธารณะและค่าโดยสารเที่ยวเดียวโดยประมาณ",
      "openBtn": "ดูแผนรายวัน",
      "transitLabel": "รถสาธารณะ",
      "fareLabel": "ค่าโดยสารเที่ยวเดียวโดยประมาณ",
      "plans": [
        {
          "id": "seoul-4d",
          "badge": "SEOUL",
          "title": "Seoul 4-Day",
          "summary": "Seoul",
          "image": "./images/city-seoul.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Myeongdong",
              "detail": "Myeongdong",
              "transit": "AREX / Subway",
              "oneWayFare": "~₩4,750",
              "image": "./images/seoul-day1-myeongdong.gif"
            },
            {
              "day": "Day 2",
              "title": "Gyeongbokgung",
              "detail": "Gyeongbokgung",
              "transit": "Subway Line 3",
              "oneWayFare": "~₩1,550",
              "image": "./images/seoul-day2-gyeongbokgung.gif"
            },
            {
              "day": "Day 3",
              "title": "Hongdae / Han River",
              "detail": "Hongdae",
              "transit": "Subway Line 2",
              "oneWayFare": "~₩1,550",
              "image": "./images/seoul-day3-namsan-hanriver.gif"
            },
            {
              "day": "Day 4",
              "title": "Seongsu",
              "detail": "Seongsu",
              "transit": "Subway Line 2",
              "oneWayFare": "~₩4,750",
              "image": "./images/seoul-day4-seongsu.gif"
            }
          ]
        },
        {
          "id": "busan-3d",
          "badge": "BUSAN",
          "title": "Busan 3-Day",
          "summary": "Busan",
          "image": "./images/city-busan.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Haeundae",
              "detail": "Haeundae",
              "transit": "KTX / Metro",
              "oneWayFare": "~₩1,500",
              "image": "./images/busan-day1-haeundae.gif"
            },
            {
              "day": "Day 2",
              "title": "Gamcheon",
              "detail": "Gamcheon",
              "transit": "Metro Line 1",
              "oneWayFare": "~₩1,500",
              "image": "./images/busan-day2-gamcheon.gif"
            },
            {
              "day": "Day 3",
              "title": "Gwangalli",
              "detail": "Gwangalli",
              "transit": "Metro Line 2",
              "oneWayFare": "~₩1,500",
              "image": "./images/busan-day3-gwangalli.gif"
            }
          ]
        },
        {
          "id": "gangwon-3d",
          "badge": "GANGWON",
          "title": "Gangwon 3-Day",
          "summary": "Sokcho",
          "image": "./images/city-gangwon.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Sokcho Beach",
              "detail": "Sokcho",
              "transit": "City Bus",
              "oneWayFare": "~₩1,530",
              "image": "./images/gangwon-day1-sokcho-beach.gif"
            },
            {
              "day": "Day 2",
              "title": "Seoraksan",
              "detail": "Seoraksan",
              "transit": "City Bus",
              "oneWayFare": "~₩1,530",
              "image": "./images/gangwon-day2-seoraksan.gif"
            },
            {
              "day": "Day 3",
              "title": "East Coast",
              "detail": "East Coast",
              "transit": "City Bus",
              "oneWayFare": "~₩1,530",
              "image": "./images/gangwon-day3-east-coast-morning.gif"
            }
          ]
        },
        {
          "id": "jeju-4d",
          "badge": "JEJU",
          "title": "Jeju 4-Day",
          "summary": "Jeju",
          "image": "./images/city-jeju.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Jeju Coast",
              "detail": "Coast",
              "transit": "Jeju Bus",
              "oneWayFare": "~₩1,150",
              "image": "./images/jeju-day1-jeju-coast.gif"
            },
            {
              "day": "Day 2",
              "title": "Seongsan",
              "detail": "Seongsan",
              "transit": "Jeju Bus",
              "oneWayFare": "~₩1,150",
              "image": "./images/jeju-day2-seongsan-ilchulbong.gif"
            },
            {
              "day": "Day 3",
              "title": "Sunset",
              "detail": "Sunset",
              "transit": "Jeju Bus",
              "oneWayFare": "~₩1,150",
              "image": "./images/jeju-day3-jeju-sunset.gif"
            },
            {
              "day": "Day 4",
              "title": "Dongmun Market",
              "detail": "Market",
              "transit": "Jeju Bus",
              "oneWayFare": "~₩1,150",
              "image": "./images/jeju-day4-dongmun-market.gif"
            }
          ]
        },
        {
          "id": "incheon-2d",
          "badge": "INCHEON",
          "title": "Incheon 2-Day",
          "summary": "Incheon",
          "image": "./images/city-incheon.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Chinatown & Songdo",
              "detail": "Songdo",
              "transit": "Subway Line 1",
              "oneWayFare": "~₩1,400",
              "image": "./images/incheon-day1-songdo-chinatown.gif"
            },
            {
              "day": "Day 2",
              "title": "Seaside & Airport",
              "detail": "Airport",
              "transit": "Incheon Bus",
              "oneWayFare": "~₩1,500",
              "image": "./images/incheon-day2-seaside-airport.gif"
            }
          ]
        },
        {
          "id": "jeolla-3d",
          "badge": "JEOLLA",
          "title": "Jeonju 3-Day",
          "summary": "Jeonju",
          "image": "./images/city-jeolla.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Jeonju Hanok",
              "detail": "Hanok",
              "transit": "Jeonju Bus",
              "oneWayFare": "~₩1,650",
              "image": "./images/jeolla-day1-jeonju-hanok.gif"
            },
            {
              "day": "Day 2",
              "title": "Nambu Market",
              "detail": "Market",
              "transit": "Jeonju Bus",
              "oneWayFare": "~₩1,650",
              "image": "./images/jeolla-day2-nambu-night-market.gif"
            },
            {
              "day": "Day 3",
              "title": "Hanok Tea",
              "detail": "Tea",
              "transit": "Jeonju Bus",
              "oneWayFare": "~₩1,650",
              "image": "./images/jeolla-day3-hanok-tea.gif"
            }
          ]
        },
        {
          "id": "daejeon-2d",
          "badge": "DAEJEON",
          "title": "Daejeon 2-Day",
          "summary": "Daejeon",
          "image": "./images/city-daejeon.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Sungsimdang",
              "detail": "Bakery",
              "transit": "Daejeon Metro",
              "oneWayFare": "~₩1,400",
              "image": "./images/daejeon-day1-sungsimdang.gif"
            },
            {
              "day": "Day 2",
              "title": "Daecheongho",
              "detail": "Lake",
              "transit": "Daejeon Bus",
              "oneWayFare": "~₩1,400",
              "image": "./images/daejeon-day2-daecheongho.gif"
            }
          ]
        }
      ]
    },
    "destinations": {
      "sectionTitle": "สถานที่แนะนำตามภูมิภาค",
      "sectionSubtitle": "ดูแพลนเที่ยวโซล ปูซาน คังวอน เชจู อินชอน ชอลลา และแทจอน",
      "spots": []
    },
    "budget": {
      "sectionTitle": "ค่าครองชีพในเกาหลี ค่าแท็กซี่ และคำนวณงบ",
      "sectionSubtitle": "เลือกจำนวนวัน สไตล์การเที่ยว และรถรับส่งสนามบินเพื่อคำนวณงบโดยประมาณ",
      "daysLabel": "จำนวนวันเที่ยว (วัน)",
      "styleLabel": "สไตล์การเที่ยวต่อวัน",
      "transferLabel": "เดินทางไป-กลับสนามบิน",
      "currencyLabel": "สกุลเงินที่แสดง",
      "styles": {
        "budget": {
          "label": "ประหยัด / แบ็กแพ็ก",
          "perDayKrw": 85000,
          "desc": "สตรีทฟู้ด ไก่ทอด ร้านอาหารทั่วไป เน้นรถไฟใต้ดินและรถเมล์"
        },
        "standard": {
          "label": "มาตรฐานสบายๆ",
          "perDayKrw": 155000,
          "desc": "ร้านอาหาร คาเฟ่ ค่าเข้าชม และแท็กซี่บ้างบางช่วง"
        },
        "comfort": {
          "label": "พรีเมียมจัดเต็ม",
          "perDayKrw": 260000,
          "desc": "ปิ้งย่างและร้านอาหาร ช้อปปิ้ง แท็กซี่ และทัวร์สะดวกสบาย"
        }
      },
      "transfers": {
        "allstop": {
          "label": "AREX All-Stop (ไป-กลับ)",
          "krw": 9500
        },
        "express": {
          "label": "AREX Express (ไป-กลับ)",
          "krw": 22000
        },
        "bus": {
          "label": "รถบัสลีมูซีนสนามบิน (ไป-กลับ)",
          "krw": 34000
        }
      },
      "estimatedTotalKrw": "งบประมาณรวมโดยประมาณ (KRW)",
      "perDayAvg": "ค่ากิน·เที่ยว·เดินทางรายวัน",
      "transferCostLabel": "ค่าเดินทางไป-กลับสนามบิน",
      "priceBenchmarksTitle": "ราคาสินค้าและบริการอ้างอิง",
      "benchmarks": [
        {
          "item": "ค่าโดยสารเริ่มต้นรถไฟใต้ดิน/รถเมล์",
          "price": "~₩1,400–₩1,550"
        },
        {
          "item": "อาหารจานเดียว / คิมบับ / บิบิมบับ",
          "price": "₩8,000–₩13,000"
        },
        {
          "item": "ไก่ทอดเกาหลี (ทั้งตัวโดยประมาณ)",
          "price": "₩18,000–₩24,000"
        },
        {
          "item": "กาแฟ อเมริกาโน่ / ลาเต้",
          "price": "₩4,500–₩6,500"
        },
        {
          "item": "ปิ้งย่างเกาหลีมื้อเย็น (ต่อคน)",
          "price": "₩18,000–₩30,000"
        }
      ],
      "taxiSectionTitle": "ค่าแท็กซี่เริ่มต้นตามเมือง (อ้างอิง)",
      "taxiNote": "ราคาเริ่มต้นแท็กซี่มาตรฐานโดยประมาณ (อาจเปลี่ยนแปลงตามประกาศท้องถิ่นและค่าบริการกลางคืน)",
      "taxiFares": [
        {
          "region": "โซล · อินชอน · ปูซาน",
          "fare": "₩4,800"
        },
        {
          "region": "แดกู",
          "fare": "₩4,500"
        },
        {
          "region": "แทจอน · กวางจู · เชจู · คังวอน · ชอลลา",
          "fare": "₩4,000–₩4,800"
        }
      ]
    }
  },
  "es": {
    "badge": "Guía para quienes viajan a Corea por primera vez",
    "heroTitle": "Siente el pulso de Corea",
    "heroSubtitle": "Consejos esenciales, apps locales y trucos prácticos para tu primer viaje a Corea del Sur.",
    "searchPlaceholder": "Buscar consejos (ej. Metro, Conveniencia, Coreano, Baños, Aduanas)...",
    "readMore": "Leer guía completa",
    "footer": "© 2026 Korisky Trip Guide. Sitio personal de guías de viaje por Corea del Sur.",
    "footerCopyright": "Todos los derechos reservados. El contenido y las guías de este sitio personal están protegidos por derechos de autor.",
    "footerInquiryLabel": "Consultas de patrocinio y alianzas:",
    "navTips": "Consejos",
    "navPlanner": "Tipo de cambio · Rutas · Presupuesto",
    "navDestinations": "Destinos por región",
    "categories": [
      {
        "id": "all",
        "name": "Ver todo"
      },
      {
        "id": "apps",
        "name": "Apps esenciales"
      },
      {
        "id": "transport",
        "name": "Transporte y pagos"
      },
      {
        "id": "convenience",
        "name": "Conveniencia"
      },
      {
        "id": "korean",
        "name": "Coreano básico"
      },
      {
        "id": "food",
        "name": "Comida y cultura"
      },
      {
        "id": "entry",
        "name": "Entrada/Visa/Aduanas"
      },
      {
        "id": "emergency",
        "name": "Internet y emergencias"
      }
    ],
    "tips": [
      {
        "id": 1,
        "category": "apps",
        "badge": "Apps esenciales",
        "title": "Consejos — Naver Map & KakaoMap",
        "summary": "Consejos esenciales, apps locales y trucos prácticos para tu primer viaje a Corea del Sur.",
        "detail": "Consejos esenciales, apps locales y trucos prácticos para tu primer viaje a Corea del Sur.",
        "ctaLabel": "Leer guía completa",
        "image": "./images/tip-map.png",
        "links": [
          {
            "label": "Naver Map",
            "url": "https://map.naver.com/"
          },
          {
            "label": "KakaoMap",
            "url": "https://map.kakao.com/"
          }
        ]
      },
      {
        "id": 2,
        "category": "transport",
        "badge": "Transporte y pagos",
        "title": "T-money & WOWPASS",
        "summary": "Transporte y pagos",
        "detail": "Transporte y pagos",
        "ctaLabel": "Leer guía completa",
        "image": "./images/tip-tmoney.png"
      },
      {
        "id": 11,
        "category": "convenience",
        "badge": "Conveniencia",
        "title": "Conveniencia · Cash",
        "summary": "Conveniencia",
        "detail": "Conveniencia",
        "ctaLabel": "Leer guía completa",
        "image": "./images/tip-convenience-cash.png"
      },
      {
        "id": 12,
        "category": "convenience",
        "badge": "Conveniencia",
        "title": "Conveniencia · Check-In",
        "summary": "Conveniencia",
        "detail": "Conveniencia",
        "ctaLabel": "Leer guía completa",
        "image": "./images/tip-convenience.png"
      },
      {
        "id": 13,
        "category": "korean",
        "badge": "Coreano básico",
        "title": "Coreano básico",
        "summary": "Coreano básico",
        "detail": "Coreano básico",
        "ctaLabel": "Leer guía completa",
        "image": "./images/tip-korean.png",
        "phraseSheet": {
          "heading": "Coreano básico",
          "items": [
            {
              "scene": "Saludo",
              "kr": "안녕하세요",
              "pron": "Annyeonghaseyo",
              "meaning": "Hola / Buenos días / Buenas tardes",
              "tip": "Saludo educado general al entrar a un local o saludar."
            },
            {
              "scene": "Disculpa",
              "kr": "죄송합니다",
              "pron": "Joesonghamnida",
              "meaning": "Lo siento / Disculpe",
              "tip": "Útil al pasar entre gente, pedir permiso o disculparte por un error."
            },
            {
              "scene": "Pedir",
              "kr": "주문할게요",
              "pron": "Jumunhalgeyo",
              "meaning": "Voy a pedir / Quisiera ordenar",
              "tip": "Di esto o pulsa el timbre de mesa cuando quieras pedir."
            },
            {
              "scene": "Pagar",
              "kr": "계산해 주세요",
              "pron": "Gyesanhae juseyo",
              "meaning": "La cuenta, por favor",
              "tip": "Úsalo en caja o mesa cuando vayas a pagar."
            },
            {
              "scene": "Menos picante",
              "kr": "맵지 않게 해 주세요",
              "pron": "Maepji anhge hae juseyo",
              "meaning": "Que no pique, por favor",
              "tip": "Práctico en sopas, fideos, tteokbokki o salsas."
            },
            {
              "scene": "Para llevar",
              "kr": "포장해 주세요",
              "pron": "Pojanghae juseyo",
              "meaning": "Para llevar / Empacar, por favor",
              "tip": "Para pedir café/comida para llevar o guardar sobras."
            },
            {
              "scene": "El baño",
              "kr": "화장실 어디예요?",
              "pron": "Hwajangsil eodiyeyo?",
              "meaning": "¿Dónde está el baño?",
              "tip": "Útil en estaciones, galerías comerciales y restaurantes."
            },
            {
              "scene": "Pedir foto",
              "kr": "사진 찍어 주실 수 있나요?",
              "pron": "Sajin jjigeo jusil su innayo?",
              "meaning": "¿Me puede sacar una foto?",
              "tip": "Ideal para pedir ayuda con fotos en miradores o plazas."
            }
          ]
        }
      },
      {
        "id": 3,
        "category": "food",
        "badge": "Comida y cultura",
        "title": "Comida y cultura",
        "summary": "Comida y cultura",
        "detail": "Comida y cultura",
        "ctaLabel": "Leer guía completa",
        "image": "./images/tip-food.png"
      },
      {
        "id": 14,
        "category": "entry",
        "badge": "Entrada/Visa/Aduanas",
        "title": "Entrada/Visa/Aduanas",
        "summary": "Entrada/Visa/Aduanas",
        "detail": "Entrada/Visa/Aduanas",
        "ctaLabel": "Leer guía completa",
        "image": "./images/tip-entry.png"
      },
      {
        "id": 4,
        "category": "transport",
        "badge": "AREX",
        "title": "AREX Express vs All-Stop",
        "summary": "AREX",
        "detail": "AREX",
        "ctaLabel": "Leer guía completa",
        "image": "./images/tip-arex.png"
      },
      {
        "id": 5,
        "category": "apps",
        "badge": "Papago / Kakao T / Uber",
        "title": "Papago, Kakao T & Uber",
        "summary": "Papago, Kakao T & Uber",
        "detail": "Papago, Kakao T & Uber",
        "ctaLabel": "Leer guía completa",
        "image": "./images/tip-taxi.png"
      },
      {
        "id": 6,
        "category": "emergency",
        "badge": "1330",
        "title": "1330 Helpline",
        "summary": "1330",
        "detail": "1330",
        "ctaLabel": "Leer guía completa",
        "image": "./images/tip-1330.png"
      },
      {
        "id": 7,
        "category": "emergency",
        "badge": "eSIM / USIM / Wi-Fi",
        "title": "eSIM / USIM / Pocket Wi-Fi",
        "summary": "eSIM / USIM / Pocket Wi-Fi",
        "detail": "eSIM / USIM / Pocket Wi-Fi",
        "ctaLabel": "Leer guía completa",
        "image": "./images/tip-sim.png"
      },
      {
        "id": 8,
        "category": "transport",
        "badge": "Limousine Bus",
        "title": "Airport Limousine Bus",
        "summary": "Airport Limousine Bus",
        "detail": "Airport Limousine Bus",
        "ctaLabel": "Leer guía completa",
        "image": "./images/tip-bus.png"
      },
      {
        "id": 10,
        "category": "transport",
        "badge": "Car Rental",
        "title": "Car Rental & IDP",
        "summary": "Car Rental & IDP",
        "detail": "Car Rental & IDP",
        "ctaLabel": "Leer guía completa",
        "image": "./images/tip-rentcar.png"
      }
    ],
    "fx": {
      "title": "Tipos de cambio en vivo → KRW",
      "subtitle": "Cotizaciones de referencia y conversor rápido a wones",
      "converterLabel": "Conversor rápido a KRW",
      "amountPlaceholder": "Ingresa el monto",
      "updatedPrefix": "Actualizado:",
      "fallbackNote": "Tipo de cambio de referencia",
      "currencies": {
        "USD": "Dólar estadounidense (USD)",
        "EUR": "Euro (EUR)",
        "JPY": "Yen japonés (JPY)",
        "THB": "Baht tailandés (THB)",
        "MXN": "Peso mexicano (MXN)",
        "BRL": "Real brasileño (BRL)",
        "SAR": "Riyal saudí (SAR)",
        "AED": "Dírham de los EAU (AED)",
        "RUB": "Rublo ruso (RUB)",
        "KZT": "Tenge kazajo (KZT)",
        "UZS": "Som uzbeko (UZS)",
        "MNT": "Tugrik mongol (MNT)"
      }
    },
    "itineraries": {
      "sectionTitle": "Rutas recomendadas por región",
      "sectionSubtitle": "Explora Seúl, Busan, Gangwon, Jeju, Incheon, Jeolla y Daejeon con transporte público y tarifas estimadas de ida.",
      "openBtn": "Ver plan día a día",
      "transitLabel": "Transporte público",
      "fareLabel": "Tarifa ida aprox.",
      "plans": [
        {
          "id": "seoul-4d",
          "badge": "SEOUL",
          "title": "Seoul 4-Day",
          "summary": "Seoul",
          "image": "./images/city-seoul.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Myeongdong",
              "detail": "Myeongdong",
              "transit": "AREX / Subway",
              "oneWayFare": "~₩4,750",
              "image": "./images/seoul-day1-myeongdong.gif"
            },
            {
              "day": "Day 2",
              "title": "Gyeongbokgung",
              "detail": "Gyeongbokgung",
              "transit": "Subway Line 3",
              "oneWayFare": "~₩1,550",
              "image": "./images/seoul-day2-gyeongbokgung.gif"
            },
            {
              "day": "Day 3",
              "title": "Hongdae / Han River",
              "detail": "Hongdae",
              "transit": "Subway Line 2",
              "oneWayFare": "~₩1,550",
              "image": "./images/seoul-day3-namsan-hanriver.gif"
            },
            {
              "day": "Day 4",
              "title": "Seongsu",
              "detail": "Seongsu",
              "transit": "Subway Line 2",
              "oneWayFare": "~₩4,750",
              "image": "./images/seoul-day4-seongsu.gif"
            }
          ]
        },
        {
          "id": "busan-3d",
          "badge": "BUSAN",
          "title": "Busan 3-Day",
          "summary": "Busan",
          "image": "./images/city-busan.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Haeundae",
              "detail": "Haeundae",
              "transit": "KTX / Metro",
              "oneWayFare": "~₩1,500",
              "image": "./images/busan-day1-haeundae.gif"
            },
            {
              "day": "Day 2",
              "title": "Gamcheon",
              "detail": "Gamcheon",
              "transit": "Metro Line 1",
              "oneWayFare": "~₩1,500",
              "image": "./images/busan-day2-gamcheon.gif"
            },
            {
              "day": "Day 3",
              "title": "Gwangalli",
              "detail": "Gwangalli",
              "transit": "Metro Line 2",
              "oneWayFare": "~₩1,500",
              "image": "./images/busan-day3-gwangalli.gif"
            }
          ]
        },
        {
          "id": "gangwon-3d",
          "badge": "GANGWON",
          "title": "Gangwon 3-Day",
          "summary": "Sokcho",
          "image": "./images/city-gangwon.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Sokcho Beach",
              "detail": "Sokcho",
              "transit": "City Bus",
              "oneWayFare": "~₩1,530",
              "image": "./images/gangwon-day1-sokcho-beach.gif"
            },
            {
              "day": "Day 2",
              "title": "Seoraksan",
              "detail": "Seoraksan",
              "transit": "City Bus",
              "oneWayFare": "~₩1,530",
              "image": "./images/gangwon-day2-seoraksan.gif"
            },
            {
              "day": "Day 3",
              "title": "East Coast",
              "detail": "East Coast",
              "transit": "City Bus",
              "oneWayFare": "~₩1,530",
              "image": "./images/gangwon-day3-east-coast-morning.gif"
            }
          ]
        },
        {
          "id": "jeju-4d",
          "badge": "JEJU",
          "title": "Jeju 4-Day",
          "summary": "Jeju",
          "image": "./images/city-jeju.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Jeju Coast",
              "detail": "Coast",
              "transit": "Jeju Bus",
              "oneWayFare": "~₩1,150",
              "image": "./images/jeju-day1-jeju-coast.gif"
            },
            {
              "day": "Day 2",
              "title": "Seongsan",
              "detail": "Seongsan",
              "transit": "Jeju Bus",
              "oneWayFare": "~₩1,150",
              "image": "./images/jeju-day2-seongsan-ilchulbong.gif"
            },
            {
              "day": "Day 3",
              "title": "Sunset",
              "detail": "Sunset",
              "transit": "Jeju Bus",
              "oneWayFare": "~₩1,150",
              "image": "./images/jeju-day3-jeju-sunset.gif"
            },
            {
              "day": "Day 4",
              "title": "Dongmun Market",
              "detail": "Market",
              "transit": "Jeju Bus",
              "oneWayFare": "~₩1,150",
              "image": "./images/jeju-day4-dongmun-market.gif"
            }
          ]
        },
        {
          "id": "incheon-2d",
          "badge": "INCHEON",
          "title": "Incheon 2-Day",
          "summary": "Incheon",
          "image": "./images/city-incheon.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Chinatown & Songdo",
              "detail": "Songdo",
              "transit": "Subway Line 1",
              "oneWayFare": "~₩1,400",
              "image": "./images/incheon-day1-songdo-chinatown.gif"
            },
            {
              "day": "Day 2",
              "title": "Seaside & Airport",
              "detail": "Airport",
              "transit": "Incheon Bus",
              "oneWayFare": "~₩1,500",
              "image": "./images/incheon-day2-seaside-airport.gif"
            }
          ]
        },
        {
          "id": "jeolla-3d",
          "badge": "JEOLLA",
          "title": "Jeonju 3-Day",
          "summary": "Jeonju",
          "image": "./images/city-jeolla.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Jeonju Hanok",
              "detail": "Hanok",
              "transit": "Jeonju Bus",
              "oneWayFare": "~₩1,650",
              "image": "./images/jeolla-day1-jeonju-hanok.gif"
            },
            {
              "day": "Day 2",
              "title": "Nambu Market",
              "detail": "Market",
              "transit": "Jeonju Bus",
              "oneWayFare": "~₩1,650",
              "image": "./images/jeolla-day2-nambu-night-market.gif"
            },
            {
              "day": "Day 3",
              "title": "Hanok Tea",
              "detail": "Tea",
              "transit": "Jeonju Bus",
              "oneWayFare": "~₩1,650",
              "image": "./images/jeolla-day3-hanok-tea.gif"
            }
          ]
        },
        {
          "id": "daejeon-2d",
          "badge": "DAEJEON",
          "title": "Daejeon 2-Day",
          "summary": "Daejeon",
          "image": "./images/city-daejeon.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Sungsimdang",
              "detail": "Bakery",
              "transit": "Daejeon Metro",
              "oneWayFare": "~₩1,400",
              "image": "./images/daejeon-day1-sungsimdang.gif"
            },
            {
              "day": "Day 2",
              "title": "Daecheongho",
              "detail": "Lake",
              "transit": "Daejeon Bus",
              "oneWayFare": "~₩1,400",
              "image": "./images/daejeon-day2-daecheongho.gif"
            }
          ]
        }
      ]
    },
    "destinations": {
      "sectionTitle": "Destinos recomendados por región",
      "sectionSubtitle": "Explora rutas en Seúl, Busan, Gangwon, Jeju, Incheon, Jeolla y Daejeon.",
      "spots": []
    },
    "budget": {
      "sectionTitle": "Precios en Corea, tarifas de taxi y calculadora de presupuesto",
      "sectionSubtitle": "Calcula tu presupuesto estimado según días, estilo de viaje y traslado al aeropuerto.",
      "daysLabel": "Duración del viaje (días)",
      "styleLabel": "Estilo de viaje diario",
      "transferLabel": "Traslado al aeropuerto (ida y vuelta)",
      "currencyLabel": "Moneda de conversión",
      "styles": {
        "budget": {
          "label": "Económico / Mochilero",
          "perDayKrw": 85000,
          "desc": "Comida callejera, pollo/menús sencillos, metro y bus"
        },
        "standard": {
          "label": "Estándar cómodo",
          "perDayKrw": 155000,
          "desc": "Restaurantes, cafés, entradas y algún taxi"
        },
        "comfort": {
          "label": "Confort / Plus",
          "perDayKrw": 260000,
          "desc": "BBQ y restaurantes, más compras, taxis y excursiones"
        }
      },
      "transfers": {
        "allstop": {
          "label": "AREX All-Stop (ida y vuelta)",
          "krw": 9500
        },
        "express": {
          "label": "AREX Express (ida y vuelta)",
          "krw": 22000
        },
        "bus": {
          "label": "Bus limousine aeropuerto (ida y vuelta)",
          "krw": 34000
        }
      },
      "estimatedTotalKrw": "Total estimado (KRW)",
      "perDayAvg": "Comida, transporte y actividades diarias",
      "transferCostLabel": "Traslado aeropuerto (ida y vuelta)",
      "priceBenchmarksTitle": "Precios locales de referencia",
      "benchmarks": [
        {
          "item": "Tarifa base metro / bus urbano",
          "price": "~₩1,400–₩1,550"
        },
        {
          "item": "Comida casual / kimbap / bibimbap",
          "price": "₩8,000–₩13,000"
        },
        {
          "item": "Pollo frito coreano (1 entero aprox.)",
          "price": "₩18,000–₩24,000"
        },
        {
          "item": "Café americano / latte",
          "price": "₩4,500–₩6,500"
        },
        {
          "item": "Cena de BBQ coreano (por persona)",
          "price": "₩18,000–₩30,000"
        }
      ],
      "taxiSectionTitle": "Tarifa base de taxi por ciudad (referencia)",
      "taxiNote": "Tarifa base de taxi mediano estándar (sujeta a cambios locales y recargo nocturno).",
      "taxiFares": [
        {
          "region": "Seúl · Incheon · Busan",
          "fare": "₩4,800"
        },
        {
          "region": "Daegu",
          "fare": "₩4,500"
        },
        {
          "region": "Daejeon · Gwangju · Jeju · Gangwon · Jeolla",
          "fare": "₩4,000–₩4,800"
        }
      ]
    }
  },
  "ar": {
    "badge": "دليل المسافر لأول مرة إلى كوريا الجنوبية",
    "heroTitle": "عِش نبض كوريا الجنوبية",
    "heroSubtitle": "نصائح أساسية وتطبيقات محلية وحيل ذكية لرحلتك الأولى إلى كوريا الجنوبية.",
    "searchPlaceholder": "ابحث عن نصيحة (مثل: المترو، المرافق، الكورية، دورات المياه، الجمارك)...",
    "readMore": "اقرأ الدليل الكامل",
    "footer": "© 2026 Korisky Trip Guide. موقع شخصي لأدلة السفر إلى كوريا الجنوبية.",
    "footerCopyright": "جميع الحقوق محفوظة. المحتوى والأدلة في هذا الموقع الشخصي محمية بموجب حقوق النشر.",
    "footerInquiryLabel": "استفسارات الرعاية والشراكات:",
    "navTips": "نصائح السفر",
    "navPlanner": "العملات · الجداول · الميزانية",
    "navDestinations": "وجهات حسب المنطقة",
    "categories": [
      {
        "id": "all",
        "name": "كل النصائح"
      },
      {
        "id": "apps",
        "name": "تطبيقات مهمة"
      },
      {
        "id": "transport",
        "name": "المواصلات والدفع"
      },
      {
        "id": "convenience",
        "name": "المرافق"
      },
      {
        "id": "korean",
        "name": "كورية أساسية للسفر"
      },
      {
        "id": "food",
        "name": "الطعام والثقافة"
      },
      {
        "id": "entry",
        "name": "الدخول/الفيزا/الجمارك"
      },
      {
        "id": "emergency",
        "name": "الإنترنت والطوارئ"
      }
    ],
    "tips": [
      {
        "id": 1,
        "category": "apps",
        "badge": "تطبيقات مهمة",
        "title": "نصائح السفر — Naver Map & KakaoMap",
        "summary": "نصائح أساسية وتطبيقات محلية وحيل ذكية لرحلتك الأولى إلى كوريا الجنوبية.",
        "detail": "نصائح أساسية وتطبيقات محلية وحيل ذكية لرحلتك الأولى إلى كوريا الجنوبية.",
        "ctaLabel": "اقرأ الدليل الكامل",
        "image": "./images/tip-map.png",
        "links": [
          {
            "label": "Naver Map",
            "url": "https://map.naver.com/"
          },
          {
            "label": "KakaoMap",
            "url": "https://map.kakao.com/"
          }
        ]
      },
      {
        "id": 2,
        "category": "transport",
        "badge": "المواصلات والدفع",
        "title": "T-money & WOWPASS",
        "summary": "المواصلات والدفع",
        "detail": "المواصلات والدفع",
        "ctaLabel": "اقرأ الدليل الكامل",
        "image": "./images/tip-tmoney.png"
      },
      {
        "id": 11,
        "category": "convenience",
        "badge": "المرافق",
        "title": "المرافق · Cash",
        "summary": "المرافق",
        "detail": "المرافق",
        "ctaLabel": "اقرأ الدليل الكامل",
        "image": "./images/tip-convenience-cash.png"
      },
      {
        "id": 12,
        "category": "convenience",
        "badge": "المرافق",
        "title": "المرافق · Check-In",
        "summary": "المرافق",
        "detail": "المرافق",
        "ctaLabel": "اقرأ الدليل الكامل",
        "image": "./images/tip-convenience.png"
      },
      {
        "id": 13,
        "category": "korean",
        "badge": "كورية أساسية للسفر",
        "title": "كورية أساسية للسفر",
        "summary": "كورية أساسية للسفر",
        "detail": "كورية أساسية للسفر",
        "ctaLabel": "اقرأ الدليل الكامل",
        "image": "./images/tip-korean.png",
        "phraseSheet": {
          "heading": "كورية أساسية للسفر",
          "items": [
            {
              "scene": "التحية",
              "kr": "안녕하세요",
              "pron": "Annyeonghaseyo",
              "meaning": "مرحباً / أهلاً بك",
              "tip": "تحية مهذبة عامة عند دخول المتجر أو تحية الموظفين."
            },
            {
              "scene": "الاعتذار",
              "kr": "죄송합니다",
              "pron": "Joesonghamnida",
              "meaning": "آسف / عفواً",
              "tip": "تُستخدم عند المرور بجانب الآخرين أو الاعتذار عن خطأ بسيط."
            },
            {
              "scene": "الطلب",
              "kr": "주문할게요",
              "pron": "Jumunhalgeyo",
              "meaning": "أريد أن أطلب",
              "tip": "قلها أو اضغط زر الطاولة عندما تكون مستعداً للطلب."
            },
            {
              "scene": "الحساب",
              "kr": "계산해 주세요",
              "pron": "Gyesanhae juseyo",
              "meaning": "الحساب من فضلك",
              "tip": "تُستخدم عند المحاسب أو الطاولة عند الدفع."
            },
            {
              "scene": "تقليل الحرارة",
              "kr": "맵지 않게 해 주세요",
              "pron": "Maepji anhge hae juseyo",
              "meaning": "اجعله غير حار من فضلك",
              "tip": "مفيدة للشوربات والنودلز والتوكبوكي أو الصلصات."
            },
            {
              "scene": "سفري / تغليف",
              "kr": "포장해 주세요",
              "pron": "Pojanghae juseyo",
              "meaning": "للسفري / غلّفه من فضلك",
              "tip": "لطلب القهوة أو الطعام للسفري أو تغليف المتبقي."
            },
            {
              "scene": "دورات المياه",
              "kr": "화장실 어디예요?",
              "pron": "Hwajangsil eodiyeyo?",
              "meaning": "أين دورة المياه؟",
              "tip": "مفيدة في المحطات والمجمعات والمطاعم."
            },
            {
              "scene": "طلب تصوير",
              "kr": "사진 찍어 주실 수 있나요?",
              "pron": "Sajin jjigeo jusil su innayo?",
              "meaning": "هل يمكنك التقاط صورة لي؟",
              "tip": "للطلب بلطف في المواقع السياحية والإطلالات."
            }
          ]
        }
      },
      {
        "id": 3,
        "category": "food",
        "badge": "الطعام والثقافة",
        "title": "الطعام والثقافة",
        "summary": "الطعام والثقافة",
        "detail": "الطعام والثقافة",
        "ctaLabel": "اقرأ الدليل الكامل",
        "image": "./images/tip-food.png"
      },
      {
        "id": 14,
        "category": "entry",
        "badge": "الدخول/الفيزا/الجمارك",
        "title": "الدخول/الفيزا/الجمارك",
        "summary": "الدخول/الفيزا/الجمارك",
        "detail": "الدخول/الفيزا/الجمارك",
        "ctaLabel": "اقرأ الدليل الكامل",
        "image": "./images/tip-entry.png"
      },
      {
        "id": 4,
        "category": "transport",
        "badge": "AREX",
        "title": "AREX Express vs All-Stop",
        "summary": "AREX",
        "detail": "AREX",
        "ctaLabel": "اقرأ الدليل الكامل",
        "image": "./images/tip-arex.png"
      },
      {
        "id": 5,
        "category": "apps",
        "badge": "Papago / Kakao T / Uber",
        "title": "Papago, Kakao T & Uber",
        "summary": "Papago, Kakao T & Uber",
        "detail": "Papago, Kakao T & Uber",
        "ctaLabel": "اقرأ الدليل الكامل",
        "image": "./images/tip-taxi.png"
      },
      {
        "id": 6,
        "category": "emergency",
        "badge": "1330",
        "title": "1330 Helpline",
        "summary": "1330",
        "detail": "1330",
        "ctaLabel": "اقرأ الدليل الكامل",
        "image": "./images/tip-1330.png"
      },
      {
        "id": 7,
        "category": "emergency",
        "badge": "eSIM / USIM / Wi-Fi",
        "title": "eSIM / USIM / Pocket Wi-Fi",
        "summary": "eSIM / USIM / Pocket Wi-Fi",
        "detail": "eSIM / USIM / Pocket Wi-Fi",
        "ctaLabel": "اقرأ الدليل الكامل",
        "image": "./images/tip-sim.png"
      },
      {
        "id": 8,
        "category": "transport",
        "badge": "Limousine Bus",
        "title": "Airport Limousine Bus",
        "summary": "Airport Limousine Bus",
        "detail": "Airport Limousine Bus",
        "ctaLabel": "اقرأ الدليل الكامل",
        "image": "./images/tip-bus.png"
      },
      {
        "id": 10,
        "category": "transport",
        "badge": "Car Rental",
        "title": "Car Rental & IDP",
        "summary": "Car Rental & IDP",
        "detail": "Car Rental & IDP",
        "ctaLabel": "اقرأ الدليل الكامل",
        "image": "./images/tip-rentcar.png"
      }
    ],
    "fx": {
      "title": "أسعار الصرف المباشرة → KRW",
      "subtitle": "أسعار مرجعية ومحول سريع إلى الوون الكوري",
      "converterLabel": "محول سريع إلى KRW",
      "amountPlaceholder": "أدخل المبلغ",
      "updatedPrefix": "آخر تحديث:",
      "fallbackNote": "سعر مرجعي (احتياطي دون اتصال)",
      "currencies": {
        "USD": "الدولار الأمريكي (USD)",
        "EUR": "اليورو (EUR)",
        "JPY": "الين الياباني (JPY)",
        "THB": "البات التايلاندي (THB)",
        "MXN": "البيزو المكسيكي (MXN)",
        "BRL": "الريال البرازيلي (BRL)",
        "SAR": "الريال السعودي (SAR)",
        "AED": "الدرهم الإماراتي (AED)",
        "RUB": "الروبل الروسي (RUB)",
        "KZT": "التنغي الكازاخستاني (KZT)",
        "UZS": "السوم الأوزبكي (UZS)",
        "MNT": "التوغريك المنغولي (MNT)"
      }
    },
    "itineraries": {
      "sectionTitle": "جداول مقترحة حسب المنطقة",
      "sectionSubtitle": "استكشف سيول وبوسان وغانغوون وجيجو وإنتشون وجولا ودايجون مع المواصلات العامة والأسعار التقديرية لاتجاه واحد.",
      "openBtn": "عرض الخطة اليومية",
      "transitLabel": "المواصلات العامة",
      "fareLabel": "تكلفة تقريبية لاتجاه واحد",
      "plans": [
        {
          "id": "seoul-4d",
          "badge": "SEOUL",
          "title": "Seoul 4-Day",
          "summary": "Seoul",
          "image": "./images/city-seoul.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Myeongdong",
              "detail": "Myeongdong",
              "transit": "AREX / Subway",
              "oneWayFare": "~₩4,750",
              "image": "./images/seoul-day1-myeongdong.gif"
            },
            {
              "day": "Day 2",
              "title": "Gyeongbokgung",
              "detail": "Gyeongbokgung",
              "transit": "Subway Line 3",
              "oneWayFare": "~₩1,550",
              "image": "./images/seoul-day2-gyeongbokgung.gif"
            },
            {
              "day": "Day 3",
              "title": "Hongdae / Han River",
              "detail": "Hongdae",
              "transit": "Subway Line 2",
              "oneWayFare": "~₩1,550",
              "image": "./images/seoul-day3-namsan-hanriver.gif"
            },
            {
              "day": "Day 4",
              "title": "Seongsu",
              "detail": "Seongsu",
              "transit": "Subway Line 2",
              "oneWayFare": "~₩4,750",
              "image": "./images/seoul-day4-seongsu.gif"
            }
          ]
        },
        {
          "id": "busan-3d",
          "badge": "BUSAN",
          "title": "Busan 3-Day",
          "summary": "Busan",
          "image": "./images/city-busan.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Haeundae",
              "detail": "Haeundae",
              "transit": "KTX / Metro",
              "oneWayFare": "~₩1,500",
              "image": "./images/busan-day1-haeundae.gif"
            },
            {
              "day": "Day 2",
              "title": "Gamcheon",
              "detail": "Gamcheon",
              "transit": "Metro Line 1",
              "oneWayFare": "~₩1,500",
              "image": "./images/busan-day2-gamcheon.gif"
            },
            {
              "day": "Day 3",
              "title": "Gwangalli",
              "detail": "Gwangalli",
              "transit": "Metro Line 2",
              "oneWayFare": "~₩1,500",
              "image": "./images/busan-day3-gwangalli.gif"
            }
          ]
        },
        {
          "id": "gangwon-3d",
          "badge": "GANGWON",
          "title": "Gangwon 3-Day",
          "summary": "Sokcho",
          "image": "./images/city-gangwon.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Sokcho Beach",
              "detail": "Sokcho",
              "transit": "City Bus",
              "oneWayFare": "~₩1,530",
              "image": "./images/gangwon-day1-sokcho-beach.gif"
            },
            {
              "day": "Day 2",
              "title": "Seoraksan",
              "detail": "Seoraksan",
              "transit": "City Bus",
              "oneWayFare": "~₩1,530",
              "image": "./images/gangwon-day2-seoraksan.gif"
            },
            {
              "day": "Day 3",
              "title": "East Coast",
              "detail": "East Coast",
              "transit": "City Bus",
              "oneWayFare": "~₩1,530",
              "image": "./images/gangwon-day3-east-coast-morning.gif"
            }
          ]
        },
        {
          "id": "jeju-4d",
          "badge": "JEJU",
          "title": "Jeju 4-Day",
          "summary": "Jeju",
          "image": "./images/city-jeju.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Jeju Coast",
              "detail": "Coast",
              "transit": "Jeju Bus",
              "oneWayFare": "~₩1,150",
              "image": "./images/jeju-day1-jeju-coast.gif"
            },
            {
              "day": "Day 2",
              "title": "Seongsan",
              "detail": "Seongsan",
              "transit": "Jeju Bus",
              "oneWayFare": "~₩1,150",
              "image": "./images/jeju-day2-seongsan-ilchulbong.gif"
            },
            {
              "day": "Day 3",
              "title": "Sunset",
              "detail": "Sunset",
              "transit": "Jeju Bus",
              "oneWayFare": "~₩1,150",
              "image": "./images/jeju-day3-jeju-sunset.gif"
            },
            {
              "day": "Day 4",
              "title": "Dongmun Market",
              "detail": "Market",
              "transit": "Jeju Bus",
              "oneWayFare": "~₩1,150",
              "image": "./images/jeju-day4-dongmun-market.gif"
            }
          ]
        },
        {
          "id": "incheon-2d",
          "badge": "INCHEON",
          "title": "Incheon 2-Day",
          "summary": "Incheon",
          "image": "./images/city-incheon.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Chinatown & Songdo",
              "detail": "Songdo",
              "transit": "Subway Line 1",
              "oneWayFare": "~₩1,400",
              "image": "./images/incheon-day1-songdo-chinatown.gif"
            },
            {
              "day": "Day 2",
              "title": "Seaside & Airport",
              "detail": "Airport",
              "transit": "Incheon Bus",
              "oneWayFare": "~₩1,500",
              "image": "./images/incheon-day2-seaside-airport.gif"
            }
          ]
        },
        {
          "id": "jeolla-3d",
          "badge": "JEOLLA",
          "title": "Jeonju 3-Day",
          "summary": "Jeonju",
          "image": "./images/city-jeolla.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Jeonju Hanok",
              "detail": "Hanok",
              "transit": "Jeonju Bus",
              "oneWayFare": "~₩1,650",
              "image": "./images/jeolla-day1-jeonju-hanok.gif"
            },
            {
              "day": "Day 2",
              "title": "Nambu Market",
              "detail": "Market",
              "transit": "Jeonju Bus",
              "oneWayFare": "~₩1,650",
              "image": "./images/jeolla-day2-nambu-night-market.gif"
            },
            {
              "day": "Day 3",
              "title": "Hanok Tea",
              "detail": "Tea",
              "transit": "Jeonju Bus",
              "oneWayFare": "~₩1,650",
              "image": "./images/jeolla-day3-hanok-tea.gif"
            }
          ]
        },
        {
          "id": "daejeon-2d",
          "badge": "DAEJEON",
          "title": "Daejeon 2-Day",
          "summary": "Daejeon",
          "image": "./images/city-daejeon.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Sungsimdang",
              "detail": "Bakery",
              "transit": "Daejeon Metro",
              "oneWayFare": "~₩1,400",
              "image": "./images/daejeon-day1-sungsimdang.gif"
            },
            {
              "day": "Day 2",
              "title": "Daecheongho",
              "detail": "Lake",
              "transit": "Daejeon Bus",
              "oneWayFare": "~₩1,400",
              "image": "./images/daejeon-day2-daecheongho.gif"
            }
          ]
        }
      ]
    },
    "destinations": {
      "sectionTitle": "وجهات مقترحة حسب المنطقة",
      "sectionSubtitle": "استعرض الجداول في سيول وبوسان وغانغوون وجيجو وإنتشون وجولا ودايجون.",
      "spots": []
    },
    "budget": {
      "sectionTitle": "الأسعار في كوريا وأجرة التاكسي وحاسبة الميزانية",
      "sectionSubtitle": "اختر عدد الأيام ونمط السفر وتنقل المطار لتقدير التكلفة.",
      "daysLabel": "مدة الرحلة (أيام)",
      "styleLabel": "نمط السفر اليومي",
      "transferLabel": "تنقل المطار (ذهاب وعودة)",
      "currencyLabel": "عملة التحويل",
      "styles": {
        "budget": {
          "label": "اقتصادي / حقائب ظهر",
          "perDayKrw": 85000,
          "desc": "طعام شارع ودجاج ومطاعم بسيطة، مترو وحافلات"
        },
        "standard": {
          "label": "متوسط مريح",
          "perDayKrw": 155000,
          "desc": "مطاعم ومقاهٍ وتذاكر دخول وتاكسي أحياناً"
        },
        "comfort": {
          "label": "مريح / بلس",
          "perDayKrw": 260000,
          "desc": "مشويات ومطاعم أوسع، تسوق وتاكسي وجولات"
        }
      },
      "transfers": {
        "allstop": {
          "label": "قطار AREX العادي (ذهاب وعودة)",
          "krw": 9500
        },
        "express": {
          "label": "قطار AREX السريع (ذهاب وعودة)",
          "krw": 22000
        },
        "bus": {
          "label": "حافلة ليموزين المطار (ذهاب وعودة)",
          "krw": 34000
        }
      },
      "estimatedTotalKrw": "الإجمالي التقديري (KRW)",
      "perDayAvg": "مصاريف يومية (طعام وتنقل وأنشطة)",
      "transferCostLabel": "تنقل المطار (ذهاب وعودة)",
      "priceBenchmarksTitle": "أسعار محلية مرجعية",
      "benchmarks": [
        {
          "item": "أجرة بداية المترو / الحافلة",
          "price": "~₩1,400–₩1,550"
        },
        {
          "item": "وجبة بسيطة / كيمباب / بيبيمباب",
          "price": "₩8,000–₩13,000"
        },
        {
          "item": "دجاج مقلي كوري (حجم كامل تقريباً)",
          "price": "₩18,000–₩24,000"
        },
        {
          "item": "قهوة أمريكانو / لاتيه",
          "price": "₩4,500–₩6,500"
        },
        {
          "item": "عشاء مشويات كورية (للشخص)",
          "price": "₩18,000–₩30,000"
        }
      ],
      "taxiSectionTitle": "أجرة بداية التاكسي حسب المدينة (مرجع)",
      "taxiNote": "أجرة البداية للتاكسي المتوسط القياسي (قد تختلف حسب التحديثات المحلية والإضافة الليلية).",
      "taxiFares": [
        {
          "region": "سيول · إنتشون · بوسان",
          "fare": "₩4,800"
        },
        {
          "region": "دايغو",
          "fare": "₩4,500"
        },
        {
          "region": "دايجون · غوانغجو · جيجو · غانغوون · جولا",
          "fare": "₩4,000–₩4,800"
        }
      ]
    }
  },
  "ru": {
    "badge": "Путеводитель для тех, кто в Корее впервые",
    "heroTitle": "Почувствуйте пульс Кореи",
    "heroSubtitle": "Главные советы по выживанию, полезные приложения и лайфхаки для первой поездки в Южную Корею.",
    "searchPlaceholder": "Поиск советов (например: метро, магазины, корейский, туалет, таможня)...",
    "readMore": "Подробнее",
    "footer": "© 2026 Korisky Trip Guide. Личный путеводитель по Южной Корее.",
    "footerCopyright": "Все права защищены. Материалы и путеводители этого личного сайта защищены авторским правом.",
    "footerInquiryLabel": "По вопросам спонсорства и сотрудничества:",
    "navTips": "Советы",
    "navPlanner": "Курсы · Маршруты · Бюджет",
    "navDestinations": "Места по регионам",
    "categories": [
      {
        "id": "all",
        "name": "Все советы"
      },
      {
        "id": "apps",
        "name": "Нужные приложения"
      },
      {
        "id": "transport",
        "name": "Транспорт и оплата"
      },
      {
        "id": "convenience",
        "name": "Удобства"
      },
      {
        "id": "korean",
        "name": "Корейский на каждый день"
      },
      {
        "id": "food",
        "name": "Еда и культура"
      },
      {
        "id": "entry",
        "name": "Въезд/Виза/Таможня"
      },
      {
        "id": "emergency",
        "name": "Связь и экстренные службы"
      }
    ],
    "tips": [
      {
        "id": 1,
        "category": "apps",
        "badge": "Нужные приложения",
        "title": "Советы — Naver Map & KakaoMap",
        "summary": "Главные советы по выживанию, полезные приложения и лайфхаки для первой поездки в Южную Корею.",
        "detail": "Главные советы по выживанию, полезные приложения и лайфхаки для первой поездки в Южную Корею.",
        "ctaLabel": "Подробнее",
        "image": "./images/tip-map.png",
        "links": [
          {
            "label": "Naver Map",
            "url": "https://map.naver.com/"
          },
          {
            "label": "KakaoMap",
            "url": "https://map.kakao.com/"
          }
        ]
      },
      {
        "id": 2,
        "category": "transport",
        "badge": "Транспорт и оплата",
        "title": "T-money & WOWPASS",
        "summary": "Транспорт и оплата",
        "detail": "Транспорт и оплата",
        "ctaLabel": "Подробнее",
        "image": "./images/tip-tmoney.png"
      },
      {
        "id": 11,
        "category": "convenience",
        "badge": "Удобства",
        "title": "Удобства · Cash",
        "summary": "Удобства",
        "detail": "Удобства",
        "ctaLabel": "Подробнее",
        "image": "./images/tip-convenience-cash.png"
      },
      {
        "id": 12,
        "category": "convenience",
        "badge": "Удобства",
        "title": "Удобства · Check-In",
        "summary": "Удобства",
        "detail": "Удобства",
        "ctaLabel": "Подробнее",
        "image": "./images/tip-convenience.png"
      },
      {
        "id": 13,
        "category": "korean",
        "badge": "Корейский на каждый день",
        "title": "Корейский на каждый день",
        "summary": "Корейский на каждый день",
        "detail": "Корейский на каждый день",
        "ctaLabel": "Подробнее",
        "image": "./images/tip-korean.png",
        "phraseSheet": {
          "heading": "Корейский на каждый день",
          "items": [
            {
              "scene": "Приветствие",
              "kr": "안녕하세요",
              "pron": "Annyeonghaseyo",
              "meaning": "Здравствуйте / Привет",
              "tip": "Универсальное вежливое приветствие при входе в заведение."
            },
            {
              "scene": "Извинение",
              "kr": "죄송합니다",
              "pron": "Joesonghamnida",
              "meaning": "Извините / Прошу прощения",
              "tip": "Подходит, если задели кого-то, задержали очередь или ошиблись."
            },
            {
              "scene": "Заказ",
              "kr": "주문할게요",
              "pron": "Jumunhalgeyo",
              "meaning": "Буду заказывать / Можно заказ?",
              "tip": "Скажите эту фразу или нажмите кнопку на столе, когда готовы сделать заказ."
            },
            {
              "scene": "Оплата / счёт",
              "kr": "계산해 주세요",
              "pron": "Gyesanhae juseyo",
              "meaning": "Рассчитайте, пожалуйста / Счёт",
              "tip": "Используйте на кассе или за столом при оплате."
            },
            {
              "scene": "Не остро",
              "kr": "맵지 않게 해 주세요",
              "pron": "Maepji anhge hae juseyo",
              "meaning": "Сделайте не острым, пожалуйста",
              "tip": "Пригодится при заказе супов, лапши, ттокпокки или острых соусов."
            },
            {
              "scene": "С собой",
              "kr": "포장해 주세요",
              "pron": "Pojanghae juseyo",
              "meaning": "Упакуйте с собой, пожалуйста",
              "tip": "Для заказа напитков/еды навынос или упаковки остатков."
            },
            {
              "scene": "Где туалет",
              "kr": "화장실 어디예요?",
              "pron": "Hwajangsil eodiyeyo?",
              "meaning": "Где находится туалет?",
              "tip": "Полезно на станциях, в торговых центрах и кафе."
            },
            {
              "scene": "Просьба сфотографировать",
              "kr": "사진 찍어 주실 수 있나요?",
              "pron": "Sajin jjigeo jusil su innayo?",
              "meaning": "Не могли бы вы сфотографировать меня?",
              "tip": "Удобно попросить прохожего сделать кадр на смотровой площадке."
            }
          ]
        }
      },
      {
        "id": 3,
        "category": "food",
        "badge": "Еда и культура",
        "title": "Еда и культура",
        "summary": "Еда и культура",
        "detail": "Еда и культура",
        "ctaLabel": "Подробнее",
        "image": "./images/tip-food.png"
      },
      {
        "id": 14,
        "category": "entry",
        "badge": "Въезд/Виза/Таможня",
        "title": "Въезд/Виза/Таможня",
        "summary": "Въезд/Виза/Таможня",
        "detail": "Въезд/Виза/Таможня",
        "ctaLabel": "Подробнее",
        "image": "./images/tip-entry.png"
      },
      {
        "id": 4,
        "category": "transport",
        "badge": "AREX",
        "title": "AREX Express vs All-Stop",
        "summary": "AREX",
        "detail": "AREX",
        "ctaLabel": "Подробнее",
        "image": "./images/tip-arex.png"
      },
      {
        "id": 5,
        "category": "apps",
        "badge": "Papago / Kakao T / Uber",
        "title": "Papago, Kakao T & Uber",
        "summary": "Papago, Kakao T & Uber",
        "detail": "Papago, Kakao T & Uber",
        "ctaLabel": "Подробнее",
        "image": "./images/tip-taxi.png"
      },
      {
        "id": 6,
        "category": "emergency",
        "badge": "1330",
        "title": "1330 Helpline",
        "summary": "1330",
        "detail": "1330",
        "ctaLabel": "Подробнее",
        "image": "./images/tip-1330.png"
      },
      {
        "id": 7,
        "category": "emergency",
        "badge": "eSIM / USIM / Wi-Fi",
        "title": "eSIM / USIM / Pocket Wi-Fi",
        "summary": "eSIM / USIM / Pocket Wi-Fi",
        "detail": "eSIM / USIM / Pocket Wi-Fi",
        "ctaLabel": "Подробнее",
        "image": "./images/tip-sim.png"
      },
      {
        "id": 8,
        "category": "transport",
        "badge": "Limousine Bus",
        "title": "Airport Limousine Bus",
        "summary": "Airport Limousine Bus",
        "detail": "Airport Limousine Bus",
        "ctaLabel": "Подробнее",
        "image": "./images/tip-bus.png"
      },
      {
        "id": 10,
        "category": "transport",
        "badge": "Car Rental",
        "title": "Car Rental & IDP",
        "summary": "Car Rental & IDP",
        "detail": "Car Rental & IDP",
        "ctaLabel": "Подробнее",
        "image": "./images/tip-rentcar.png"
      }
    ],
    "fx": {
      "title": "Курсы валют к KRW (онлайн)",
      "subtitle": "Актуальные ориентиры для пересчёта в корейские воны",
      "converterLabel": "Быстрый конвертер в KRW",
      "amountPlaceholder": "Введите сумму",
      "updatedPrefix": "Обновлено:",
      "fallbackNote": "Базовый курс (резерв при офлайне)",
      "currencies": {
        "USD": "Доллар США (USD)",
        "EUR": "Евро (EUR)",
        "JPY": "Японская иена (JPY)",
        "THB": "Тайский бат (THB)",
        "MXN": "Мексиканское песо (MXN)",
        "BRL": "Бразильский реал (BRL)",
        "SAR": "Саудовский риял (SAR)",
        "AED": "Дирхам ОАЭ (AED)",
        "RUB": "Российский рубль (RUB)",
        "KZT": "Казахстанский тенге (KZT)",
        "UZS": "Узбекский сум (UZS)",
        "MNT": "Монгольский тугрик (MNT)"
      }
    },
    "itineraries": {
      "sectionTitle": "Маршруты по регионам Кореи",
      "sectionSubtitle": "Сеул, Пусан, Канвондо (Сокчо и восточное побережье), Чеджу, Инчхон, Чолла (Чонджу) и Тэджон с транспортом и ценами в одну сторону.",
      "openBtn": "Открыть план по дням",
      "transitLabel": "Общественный транспорт",
      "fareLabel": "Примерный билет в 1 сторону",
      "plans": [
        {
          "id": "seoul-4d",
          "badge": "SEOUL",
          "title": "Seoul 4-Day",
          "summary": "Seoul",
          "image": "./images/city-seoul.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Myeongdong",
              "detail": "Myeongdong",
              "transit": "AREX / Subway",
              "oneWayFare": "~₩4,750",
              "image": "./images/seoul-day1-myeongdong.gif"
            },
            {
              "day": "Day 2",
              "title": "Gyeongbokgung",
              "detail": "Gyeongbokgung",
              "transit": "Subway Line 3",
              "oneWayFare": "~₩1,550",
              "image": "./images/seoul-day2-gyeongbokgung.gif"
            },
            {
              "day": "Day 3",
              "title": "Hongdae / Han River",
              "detail": "Hongdae",
              "transit": "Subway Line 2",
              "oneWayFare": "~₩1,550",
              "image": "./images/seoul-day3-namsan-hanriver.gif"
            },
            {
              "day": "Day 4",
              "title": "Seongsu",
              "detail": "Seongsu",
              "transit": "Subway Line 2",
              "oneWayFare": "~₩4,750",
              "image": "./images/seoul-day4-seongsu.gif"
            }
          ]
        },
        {
          "id": "busan-3d",
          "badge": "BUSAN",
          "title": "Busan 3-Day",
          "summary": "Busan",
          "image": "./images/city-busan.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Haeundae",
              "detail": "Haeundae",
              "transit": "KTX / Metro",
              "oneWayFare": "~₩1,500",
              "image": "./images/busan-day1-haeundae.gif"
            },
            {
              "day": "Day 2",
              "title": "Gamcheon",
              "detail": "Gamcheon",
              "transit": "Metro Line 1",
              "oneWayFare": "~₩1,500",
              "image": "./images/busan-day2-gamcheon.gif"
            },
            {
              "day": "Day 3",
              "title": "Gwangalli",
              "detail": "Gwangalli",
              "transit": "Metro Line 2",
              "oneWayFare": "~₩1,500",
              "image": "./images/busan-day3-gwangalli.gif"
            }
          ]
        },
        {
          "id": "gangwon-3d",
          "badge": "GANGWON",
          "title": "Gangwon 3-Day",
          "summary": "Sokcho",
          "image": "./images/city-gangwon.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Sokcho Beach",
              "detail": "Sokcho",
              "transit": "City Bus",
              "oneWayFare": "~₩1,530",
              "image": "./images/gangwon-day1-sokcho-beach.gif"
            },
            {
              "day": "Day 2",
              "title": "Seoraksan",
              "detail": "Seoraksan",
              "transit": "City Bus",
              "oneWayFare": "~₩1,530",
              "image": "./images/gangwon-day2-seoraksan.gif"
            },
            {
              "day": "Day 3",
              "title": "East Coast",
              "detail": "East Coast",
              "transit": "City Bus",
              "oneWayFare": "~₩1,530",
              "image": "./images/gangwon-day3-east-coast-morning.gif"
            }
          ]
        },
        {
          "id": "jeju-4d",
          "badge": "JEJU",
          "title": "Jeju 4-Day",
          "summary": "Jeju",
          "image": "./images/city-jeju.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Jeju Coast",
              "detail": "Coast",
              "transit": "Jeju Bus",
              "oneWayFare": "~₩1,150",
              "image": "./images/jeju-day1-jeju-coast.gif"
            },
            {
              "day": "Day 2",
              "title": "Seongsan",
              "detail": "Seongsan",
              "transit": "Jeju Bus",
              "oneWayFare": "~₩1,150",
              "image": "./images/jeju-day2-seongsan-ilchulbong.gif"
            },
            {
              "day": "Day 3",
              "title": "Sunset",
              "detail": "Sunset",
              "transit": "Jeju Bus",
              "oneWayFare": "~₩1,150",
              "image": "./images/jeju-day3-jeju-sunset.gif"
            },
            {
              "day": "Day 4",
              "title": "Dongmun Market",
              "detail": "Market",
              "transit": "Jeju Bus",
              "oneWayFare": "~₩1,150",
              "image": "./images/jeju-day4-dongmun-market.gif"
            }
          ]
        },
        {
          "id": "incheon-2d",
          "badge": "INCHEON",
          "title": "Incheon 2-Day",
          "summary": "Incheon",
          "image": "./images/city-incheon.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Chinatown & Songdo",
              "detail": "Songdo",
              "transit": "Subway Line 1",
              "oneWayFare": "~₩1,400",
              "image": "./images/incheon-day1-songdo-chinatown.gif"
            },
            {
              "day": "Day 2",
              "title": "Seaside & Airport",
              "detail": "Airport",
              "transit": "Incheon Bus",
              "oneWayFare": "~₩1,500",
              "image": "./images/incheon-day2-seaside-airport.gif"
            }
          ]
        },
        {
          "id": "jeolla-3d",
          "badge": "JEOLLA",
          "title": "Jeonju 3-Day",
          "summary": "Jeonju",
          "image": "./images/city-jeolla.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Jeonju Hanok",
              "detail": "Hanok",
              "transit": "Jeonju Bus",
              "oneWayFare": "~₩1,650",
              "image": "./images/jeolla-day1-jeonju-hanok.gif"
            },
            {
              "day": "Day 2",
              "title": "Nambu Market",
              "detail": "Market",
              "transit": "Jeonju Bus",
              "oneWayFare": "~₩1,650",
              "image": "./images/jeolla-day2-nambu-night-market.gif"
            },
            {
              "day": "Day 3",
              "title": "Hanok Tea",
              "detail": "Tea",
              "transit": "Jeonju Bus",
              "oneWayFare": "~₩1,650",
              "image": "./images/jeolla-day3-hanok-tea.gif"
            }
          ]
        },
        {
          "id": "daejeon-2d",
          "badge": "DAEJEON",
          "title": "Daejeon 2-Day",
          "summary": "Daejeon",
          "image": "./images/city-daejeon.png",
          "days": [
            {
              "day": "Day 1",
              "title": "Sungsimdang",
              "detail": "Bakery",
              "transit": "Daejeon Metro",
              "oneWayFare": "~₩1,400",
              "image": "./images/daejeon-day1-sungsimdang.gif"
            },
            {
              "day": "Day 2",
              "title": "Daecheongho",
              "detail": "Lake",
              "transit": "Daejeon Bus",
              "oneWayFare": "~₩1,400",
              "image": "./images/daejeon-day2-daecheongho.gif"
            }
          ]
        }
      ]
    },
    "destinations": {
      "sectionTitle": "Рекомендуемые места по регионам",
      "sectionSubtitle": "Отдельный раздел с маршрутами по Сеулу, Пусану, Канвондо, Чеджу, Инчхону, Чолла и Тэджону.",
      "spots": []
    },
    "budget": {
      "sectionTitle": "Цены в Корее, такси по городам и бюджет",
      "sectionSubtitle": "Выберите дни, темп поездки и трансфер из аэропорта для расчёта.",
      "daysLabel": "Дней в поездке",
      "styleLabel": "Стиль поездки (в день)",
      "transferLabel": "Трансфер из аэропорта (туда-обратно)",
      "currencyLabel": "Валюта пересчёта",
      "styles": {
        "budget": {
          "label": "Эконом",
          "perDayKrw": 85000,
          "desc": "Уличная еда, курица/простые кафе, метро и автобусы"
        },
        "standard": {
          "label": "Стандарт",
          "perDayKrw": 155000,
          "desc": "Рестораны, кофейни, билеты, иногда такси"
        },
        "comfort": {
          "label": "Комфорт",
          "perDayKrw": 260000,
          "desc": "BBQ и рестораны, больше покупок и такси"
        }
      },
      "transfers": {
        "allstop": {
          "label": "Обычный поезд AREX (туда-обратно)",
          "krw": 9500
        },
        "express": {
          "label": "Экспресс AREX (туда-обратно)",
          "krw": 22000
        },
        "bus": {
          "label": "Автобус-лимузин (туда-обратно)",
          "krw": 34000
        }
      },
      "estimatedTotalKrw": "Итого примерно (KRW)",
      "perDayAvg": "Расходы по дням",
      "transferCostLabel": "Трансфер (туда-обратно)",
      "priceBenchmarksTitle": "Ориентировочные цены в Корее",
      "benchmarks": [
        {
          "item": "Проезд в метро / автобусе",
          "price": "~₩1,400–₩1,550"
        },
        {
          "item": "Обед в простом кафе / кимпаб",
          "price": "₩8,000–₩13,000"
        },
        {
          "item": "Корейская курица (целая порция)",
          "price": "₩18,000–₩24,000"
        },
        {
          "item": "Кофе (американо / латте)",
          "price": "₩4,500–₩6,500"
        },
        {
          "item": "Ужин с корейским BBQ (на человека)",
          "price": "₩18,000–₩30,000"
        }
      ],
      "taxiSectionTitle": "Базовый тариф такси по городам (ориентир)",
      "taxiNote": "Базовый тариф обычного такси (завит от региона и ночной наценки).",
      "taxiFares": [
        {
          "region": "Сеул · Инчхон · Пусан",
          "fare": "₩4,800"
        },
        {
          "region": "Тэгу",
          "fare": "₩4,500"
        },
        {
          "region": "Тэджон · Кванджу · Чеджу · Канвондо · Чолла",
          "fare": "₩4,000–₩4,800"
        }
      ]
    }
  }
};