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
    {
      "id": "all",
      "name": "All Tips"
    },
    {
      "id": "apps",
      "name": "Essential Apps"
    },
    {
      "id": "transport",
      "name": "Transport & Payment"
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
      "name": "Entry / Visa / Customs"
    },
    {
      "id": "emergency",
      "name": "Emergency & SIM"
    }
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
        {
          "label": "Open Naver Map",
          "url": "https://map.naver.com/"
        },
        {
          "label": "Open KakaoMap",
          "url": "https://map.kakao.com/"
        }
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
          {
            "tag": "WOWPASS T1",
            "place": "Terminal 1 · B1 in front of AREX gates & 1F Arrivals",
            "desc": "Orange kiosks near All-Stop train gates and around Gates 7–8 on the 1st floor"
          },
          {
            "tag": "WOWPASS T2",
            "place": "Terminal 2 · B1 Transportation Center",
            "desc": "Located inside the transportation center across from Airport Railroad gates"
          },
          {
            "tag": "T-money",
            "place": "1F Arrivals and B1 Convenience Stores (CU · GS25 · 7-Eleven)",
            "desc": "Available 24/7 at counters, with cash top-ups at transit card vending machines in subway stations"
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
          "label": "Incheon Airport Floor Guide",
          "url": "https://www.airport.kr/ap_ko/1461/subview.do"
        }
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
          {
            "tag": "Self-Checkout",
            "place": "Scan barcode → Choose payment method → Pay by card or cash",
            "desc": "Ask staff for help whenever a barcode fails to scan or you need assistance."
          },
          {
            "tag": "Cash (KRW)",
            "place": "Transit card top-ups · Traditional markets · Small eateries",
            "desc": "Check ATM fees and currency selection prompts when withdrawing cash."
          },
          {
            "tag": "Trash Rules",
            "place": "Few public bins along busy city streets",
            "desc": "Hold onto cups and packaging and dispose of them at your lodging or station bins."
          }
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
          {
            "tag": "Luggage",
            "place": "Major subway/KTX station lockers · Lodging front desk",
            "desc": "Never leave valuables inside a storage locker; carry them with you."
          },
          {
            "tag": "Check-In/Out",
            "place": "Often check-in around 15:00 · check-out around 11:00",
            "desc": "Notify your hotel or host in advance if arriving late at night."
          },
          {
            "tag": "Recycling",
            "place": "Separate general waste · recyclables · food waste",
            "desc": "Follow posted sorting instructions in hanoks or rental stays."
          }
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
          {
            "scene": "Greeting",
            "kr": "안녕하세요",
            "pron": "Annyeonghaseyo",
            "meaning": "Hello (안녕하세요)",
            "tip": "The standard polite greeting when walking into a shop or greeting staff."
          },
          {
            "scene": "Apologizing",
            "kr": "죄송합니다",
            "pron": "Joesonghamnida",
            "meaning": "I'm sorry / Excuse me (죄송합니다)",
            "tip": "Use when bumping into someone, blocking a path, or asking for understanding."
          },
          {
            "scene": "Ordering",
            "kr": "주문할게요",
            "pron": "Jumunhalgeyo",
            "meaning": "I'd like to order (주문할게요)",
            "tip": "Helpful when calling staff over or starting your order at a restaurant or cafe."
          },
          {
            "scene": "Bill / Check",
            "kr": "계산해 주세요",
            "pron": "Gyesanhae juseyo",
            "meaning": "Bill / Check, please (계산해 주세요)",
            "tip": "Use at the counter or when asking to pay."
          },
          {
            "scene": "Less Spicy",
            "kr": "맵지 않게 해 주세요",
            "pron": "Maepji anhge hae juseyo",
            "meaning": "Not spicy, please (맵지 않게 해 주세요)",
            "tip": "Useful when ordering soups, noodles, tteokbokki, or sauced dishes."
          },
          {
            "scene": "Takeout",
            "kr": "포장해 주세요",
            "pron": "Pojanghae juseyo",
            "meaning": "For takeout / Pack this (포장해 주세요)",
            "tip": "Use for takeaway drinks/desserts or packing up leftover food."
          },
          {
            "scene": "Restroom",
            "kr": "화장실 어디예요?",
            "pron": "Hwajangsil eodiyeyo?",
            "meaning": "Where is the restroom? (화장실 어디예요?)",
            "tip": "Ready to use at stations, shopping malls, or restaurants."
          },
          {
            "scene": "Asking for Photo",
            "kr": "사진 찍어 주실 수 있나요?",
            "pron": "Sajin jjigeo jusil su innayo?",
            "meaning": "Could you take a photo? (사진 찍어 주실 수 있나요?)",
            "tip": "Polite phrase when handing over your phone or camera at a sight."
          }
        ]
      }
    },
    {
      "id": 3,
      "category": "food",
      "badge": "Dining · Culture · Restroom",
      "title": "Restaurant, Cafe, Lodging Etiquette & Restroom Tips",
      "summary": "No tipping, 2-serving minimums on some dishes, taking off shoes, and restroom keypads.",
      "detail": "Tipping is not customary in Korea, and side dishes are often requested via a call bell or self-service bar. Barbecue and hot pots sometimes require a 2-serving minimum, so solo diners often prefer kimbap/snacks, gukbap (soup with rice), rice bowls, or food courts. Check whether to remove shoes in hanoks or rooms, and note that some commercial restrooms use door codes sometimes printed on receipts.",
      "ctaLabel": "View Etiquette & Restrooms",
      "image": "./images/tip-food.png",
      "locationGuide": {
        "heading": "Dining, Lodging & Restroom Checkpoints",
        "items": [
          {
            "tag": "Dining/Solo",
            "place": "No tipping · Call bell · Watch for 2-serving minimums",
            "desc": "For solo meals, kimbap/snacks, gukbap/kal-guksu, rice bowls, or food courts work easily."
          },
          {
            "tag": "Cafe/Lodging",
            "place": "Order kiosks · Stay limits · Shoes off",
            "desc": "Check if shoes come off at the entrance of a hanok, seating room, or lodging."
          },
          {
            "tag": "Restrooms",
            "place": "Men/Women signs · Door passcodes · Amenities",
            "desc": "Passcodes for building restrooms are occasionally printed on your receipt."
          }
        ]
      }
    },
    {
      "id": 14,
      "category": "entry",
      "badge": "Entry · Visa · Customs",
      "title": "Entry Checkpoints, Visa Check & Customs / Tax-Free Guide",
      "summary": "Arrival steps, carrying your passport, visa verification, and customs/tax-free essentials.",
      "detail": "Check visa and entry requirements for your nationality before flying, and keep your passport safe after arrival for Tax-Free shopping and hotel check-ins. At customs, follow prohibited/declared item rules and duty-free allowances.",
      "ctaLabel": "View Entry & Customs",
      "image": "./images/tip-entry.png",
      "locationGuide": {
        "heading": "Entry, Visa & Customs Basics",
        "items": [
          {
            "tag": "Arrival",
            "place": "Immigration & identity/passport verification",
            "desc": "Keep your passport safe for tax refunds and accommodation check-ins."
          },
          {
            "tag": "Visa Check",
            "place": "Confirm visa-free, entry authorization, or visa rules early",
            "desc": "Verify permitted stay eligibility and duration before booking flights."
          },
          {
            "tag": "Customs & Tax-Free",
            "place": "Declare restricted goods & observe exemption limits",
            "desc": "Check rules on plant/animal/meat products and customs declaration items."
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
      "badge": "Airport Railroad",
      "title": "Incheon Airport → Seoul: AREX Express vs. All-Stop Train",
      "summary": "Compare express and all-stop train routes from the B1 Transportation Center.",
      "detail": "Follow the B1 Transportation Center (Airport Railroad) signs. The Express Train runs non-stop to Seoul Station in 43 minutes, while the All-Stop Train stops at Gimpo Airport, Hongdae, DMC, and more.",
      "ctaLabel": "Compare Train Stops",
      "image": "./images/tip-arex.png",
      "comparison": {
        "heading": "Express Train vs. All-Stop Train Comparison",
        "express": {
          "title": "Express Train",
          "tag": "43 min · Non-stop",
          "meta": "Reserved seating · Orange",
          "stops": "Stops: Incheon Terminals 1/2 ↔ Seoul Station direct (no intermediate stops)."
        },
        "allStop": {
          "title": "All-Stop Train",
          "tag": "~66 min · 14 stations",
          "meta": "T-money tap-in · Blue",
          "stops": "Stops: Incheon Terminals 1/2, Unseo, Geomam, Gyeyang, Gimpo Airport, Magongnaru, DMC, Hongdae, Gongdeok, Seoul Station, and more."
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
      "badge": "Translation & Taxi",
      "title": "Using Papago, Kakao T & Uber in Korea",
      "summary": "Translate menus with Papago and call taxis via Kakao T or Uber.",
      "detail": "Use Papago's image translation to read Korean menus quickly. In Korea, Uber connects with local taxis and often works with overseas accounts and cards.",
      "ctaLabel": "Papago, Kakao T & Uber Links",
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
          "url": "https://www.uber.com/kr/ko/"
        }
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
      "links": [
        {
          "label": "Visit Korea (Multilingual)",
          "url": "https://english.visitkorea.or.kr/"
        }
      ]
    },
    {
      "id": 7,
      "category": "emergency",
      "badge": "Step 1 · Airport Connectivity",
      "title": "First Arrival Mission: eSIM, SIM Card, or Pocket Wi-Fi",
      "summary": "Check SKT, KT, and LG U+ counter locations in Incheon arrivals and support numbers.",
      "detail": "1) eSIM: Buy online before departure and activate via QR code on airport Wi-Fi. 2) Physical SIM: Show your passport at SKT, KT, or LG U+ counters. 3) Pocket Wi-Fi: Handy for groups and returned before departure.",
      "ctaLabel": "Carrier Locations & Contacts",
      "image": "./images/tip-sim.png",
      "locationGuide": {
        "heading": "Incheon Airport Carriers (SKT · KT · LG U+) Locations & Hotlines",
        "items": [
          {
            "tag": "SK Telecom",
            "place": "T1 1F Arrivals (near Exits 2–3 & 12–13) / T2 1F",
            "desc": "Roaming support: +82-2-6343-9000"
          },
          {
            "tag": "KT Roaming",
            "place": "T1 1F Arrivals (near Exits 4–5 & 9–10) / T2 1F",
            "desc": "Roaming support: +82-2-2190-0901"
          },
          {
            "tag": "LG U+",
            "place": "T1 1F Arrivals (near Exits 6–8 & 10–11) / T2 1F",
            "desc": "Roaming support: +82-1544-0010"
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
      "badge": "Step 2 · Limousine Bus",
      "title": "Incheon Airport Limousine Buses: Routes, Bus Numbers & Stops",
      "summary": "Direct buses from the 1st-floor stops to Seoul (Myeongdong, Hongdae, Gangnam) and cities nationwide.",
      "detail": "Buy a seat ticket for your destination at the indoor counter or outdoor kiosks on Floor 1, then head to the matching stop number. Drivers load luggage into the cargo hold.",
      "ctaLabel": "View Bus Numbers & Stops",
      "image": "./images/tip-bus.png",
      "locationGuide": {
        "heading": "Key Destinations, Bus Numbers & Terminal 1 1F Stops",
        "items": [
          {
            "tag": "6001 / 6015",
            "place": "Seoul Myeongdong · Euljiro · Dongdaemun",
            "desc": "T1 1F Stops 5B / 11B · Roughly every 15–20 min"
          },
          {
            "tag": "6002",
            "place": "Seoul Hongdae · Sinchon · Jongno",
            "desc": "T1 1F Stop 5B · Direct to Hongdae area"
          },
          {
            "tag": "6009 / 6000",
            "place": "Seoul Gangnam · Garosu-gil · COEX",
            "desc": "T1 1F Stops 4A / 7A · Via Olympic-daero"
          },
          {
            "tag": "Intercity Buses",
            "place": "Busan · Daegu · Daejeon · Gyeongju · Sokcho, etc.",
            "desc": "T1 1F stops near Gates 11–13 (seat reservation recommended)"
          }
        ]
      },
      "links": [
        {
          "label": "Incheon Airport Bus Routes & Stops",
          "url": "https://www.airport.kr/ap_ko/1504/subview.do"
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
      "badge": "Step 2 · Rental Car",
      "title": "Incheon Airport Rental Cars: Desks, Official Sites & IDP",
      "summary": "Pick up at T1 Floor 1 and T2 B1 desks! Original International Driving Permit (IDP) required.",
      "detail": "At pickup, you generally need your passport, home driver's license, and an original physical International Driving Permit (IDP) issued under the Geneva convention. Digital licenses or photocopies are typically not accepted.",
      "ctaLabel": "Rental Desks & Booking",
      "image": "./images/tip-rentcar.png",
      "locationGuide": {
        "heading": "Incheon Airport Rental Car Desk Locations",
        "items": [
          {
            "tag": "Terminal 1",
            "place": "1F Arrivals East (near Gates 13–14)",
            "desc": "Lotte Rent-a-Car and SK Rent-a-Car airport desk area"
          },
          {
            "tag": "Terminal 2",
            "place": "B1 Transportation Center (near East/West concourses)",
            "desc": "Rental desks near rail and bus boarding areas"
          }
        ]
      },
      "links": [
        {
          "label": "Lotte Rent-a-Car Official",
          "url": "https://www.lotterentacar.net/hp/eng/reservation/index.do"
        },
        {
          "label": "SK Rent-a-Car Official",
          "url": "https://www.skcarrental.com/eng/"
        }
      ]
    }
  ],
  "fx": {
    "title": "Live Exchange Rates → KRW (Won)",
    "subtitle": "1-unit currency reference in Korean Won and quick converter",
    "converterLabel": "Quick KRW Converter",
    "amountPlaceholder": "Enter amount",
    "updatedPrefix": "Updated:",
    "fallbackNote": "Reference rates (fallback when network is slow)",
    "currencies": {
      "USD": "US Dollar (USD)",
      "EUR": "Euro (EUR)",
      "JPY": "Japanese Yen (JPY)",
      "CNY": "Chinese Yuan (CNY)",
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
    "sectionSubtitle": "Day-by-day routes and estimated fares for Seoul, Busan, Gangwon (Sokcho & East Coast), Jeju, Incheon (Songdo, Wolmido, Ganghwa), Northern Gyeonggi, Eastern Gyeonggi (Gapyeong, Yangpyeong), Southern Gyeonggi (Yongin), Jeolla (Jeonju), and Daejeon.",
    "openBtn": "View Day-by-Day Details",
    "transitLabel": "Public Transit & Transport",
    "fareLabel": "Est. Fare",
    "plans": [
      {
        "id": "seoul-4d",
        "badge": "Seoul · 3 Nights 4 Days",
        "title": "Seoul Core 3-Night 4-Day Best Itinerary",
        "summary": "A core route covering Gyeongbokgung, Bukchon Hanok Village, Insadong, Namsan/Han River, Hongdae, and Myeongdong.",
        "image": "./images/city-seoul.png",
        "days": [
          {
            "day": "Day 1",
            "title": "Incheon Arrival · Transit Card · Myeongdong Street",
            "detail": "Arrive at airport → get SIM/eSIM & T-money → head to Seoul via AREX or bus → explore Myeongdong food stalls.",
            "transit": "AREX All-Stop Train or Airport Limousine Bus (6001, 6015) + Subway Line 4 Myeongdong Station",
            "oneWayFare": "AREX+subway ~₩4,750 / limousine bus ~₩17,000",
            "image": "./images/seoul-day1-myeongdong.gif"
          },
          {
            "day": "Day 2",
            "title": "Gyeongbokgung · Bukchon Hanok Village · Insadong/Ikseon-dong",
            "detail": "Morning visit to Gyeongbokgung → Bukchon hanok alleys and cafe time in Ikseon-dong → tea houses and shops in Insadong.",
            "transit": "Subway Line 3 (Gyeongbokgung, Anguk) or Seoul city buses (109, 171, 272)",
            "oneWayFare": "~₩1,400–₩1,550",
            "image": "./images/seoul-day2-gyeongbokgung.gif"
          },
          {
            "day": "Day 3",
            "title": "Hongdae Vibe · Han River or N Seoul Tower",
            "detail": "Browse Hongdae shops and eateries → walk along the Han River or take in night views from N Seoul Tower.",
            "transit": "Subway Line 2 (Hongik Univ.) + Line 4 (Myeongdong) or Namsan shuttle buses (01A, 01B)",
            "oneWayFare": "~₩1,550–₩1,650",
            "image": "./images/seoul-day3-namsan-hanriver.gif"
          },
          {
            "day": "Day 4",
            "title": "Seongsu-dong Walk · Airport Transfer & Departure",
            "detail": "Enjoy Seongsu-dong cafes and pop-ups, then head to Incheon Airport via AREX or limousine bus.",
            "transit": "Subway Line 2 (Seongsu) → AREX or airport limousine bus",
            "oneWayFare": "~₩4,750–₩17,000",
            "image": "./images/seoul-day4-seongsu.gif"
          }
        ]
      },
      {
        "id": "busan-3d",
        "badge": "Busan · 2 Nights 3 Days",
        "title": "Busan Coast & Atmosphere 2-Night 3-Day Itinerary",
        "summary": "Haeundae Blue Line Park coastal train, Gamcheon Culture Village, Jagalchi Market seafood, and Gwangalli night views.",
        "image": "./images/city-busan.png",
        "days": [
          {
            "day": "Day 1",
            "title": "Travel to Busan · Haeundae & Blue Line Park",
            "detail": "Arrive in Busan by KTX or flight → ride the coastal train between Mipo and Cheongsapo and walk around Haeundae.",
            "transit": "KTX (Seoul Station→Busan Station) + Busan Subway Line 2 (Haeundae) or express bus (1003)",
            "oneWayFare": "KTX standard one-way ~₩54,400 / local subway & bus ~₩1,500–₩2,100",
            "image": "./images/busan-day1-haeundae.gif"
          },
          {
            "day": "Day 2",
            "title": "Gamcheon Culture Village · Jagalchi & BIFF Square",
            "detail": "Explore colorful lanes in Gamcheon Culture Village → seafood at Jagalchi Market and snacks around Nampo-dong.",
            "transit": "Busan Subway Line 1 (Jagalchi) + village buses (Saha 1-1, Seo-gu 2, 2-2)",
            "oneWayFare": "~₩1,500–₩1,600",
            "image": "./images/busan-day2-gamcheon.gif"
          },
          {
            "day": "Day 3",
            "title": "Gwangalli Ocean View · Return or Departure",
            "detail": "Relax at a seaside cafe overlooking Gwangan Bridge → head to Busan Station (KTX) or Gimhae Airport.",
            "transit": "Busan Subway Line 2 (Gwangan) or Busan–Gimhae Light Rail",
            "oneWayFare": "~₩1,500–₩2,100",
            "image": "./images/busan-day3-gwangalli.gif"
          }
        ]
      },
      {
        "id": "gangwon-3d",
        "badge": "Gangwon (Sokcho · East Coast) · 2 Nights 3 Days",
        "title": "Gangwon Sokcho & East Coast 2-Night 3-Day Itinerary",
        "summary": "East Coast beaches, Sokcho Central Market, Seoraksan scenery, and coastal hops.",
        "image": "./images/city-gangwon.png",
        "days": [
          {
            "day": "Day 1",
            "title": "Sokcho Beach · Yeonggeumjeong · Sokcho Central Market",
            "detail": "Walk along open East Coast sands at Sokcho Beach → coastal views from Yeonggeumjeong → try snacks at Sokcho Central Market.",
            "transit": "Intercity/express bus to Sokcho + Sokcho city buses (7, 7-1, 9, 9-1)",
            "oneWayFare": "Sokcho city bus with card ~₩1,530 (cash ₩1,700)",
            "image": "./images/gangwon-day1-sokcho-beach.gif"
          },
          {
            "day": "Day 2",
            "title": "Seoraksan National Park & East Coast Hop",
            "detail": "Take the Gwongeumseong cable car or trail in Seoraksan → move along the East Coast route.",
            "transit": "Sokcho city bus (7 or 7-1 toward Seoraksan / East Coast)",
            "oneWayFare": "~₩1,530–₩2,500",
            "image": "./images/gangwon-day2-seoraksan.gif"
          },
          {
            "day": "Day 3",
            "title": "East Sea Morning Walk · Return",
            "detail": "Easy morning at an East Coast ocean-view cafe → head to the bus terminal for return.",
            "transit": "Sokcho city bus (7, 7-1) → Sokcho Intercity/Express Bus Terminal",
            "oneWayFare": "With card ~₩1,530",
            "image": "./images/gangwon-day3-east-coast-morning.gif"
          }
        ]
      },
      {
        "id": "jeju-4d",
        "badge": "Jeju · 3 Nights 4 Days",
        "title": "Jeju Nature & Coast 3-Night 4-Day Itinerary",
        "summary": "Seongsan Ilchulbong, trail/coastal cafes, black pork, and citrus treats across Jeju.",
        "image": "./images/city-jeju.png",
        "days": [
          {
            "day": "Day 1",
            "title": "Arrive in Jeju & Coastal Walk",
            "detail": "Arrive at Jeju Airport → coastal cafes and seaside stroll.",
            "transit": "City buses from Jeju Airport (200s·300s) or airport buses (600, 800)",
            "oneWayFare": "Regular bus with card ~₩1,150 / airport bus ~₩1,300–₩5,500",
            "image": "./images/jeju-day1-jeju-coast.gif"
          },
          {
            "day": "Day 2",
            "title": "Seongsan Ilchulbong & Eastern Jeju",
            "detail": "Walk around Seongsan Ilchulbong → Seopjikoji and eastern coast.",
            "transit": "Jeju trunk/express buses (111, 210s toward Seongsan)",
            "oneWayFare": "Regular ~₩1,150 / express ~₩2,000–₩3,000",
            "image": "./images/jeju-day2-seongsan-ilchulbong.gif"
          },
          {
            "day": "Day 3",
            "title": "Oreum/Tea & Western Sunset",
            "detail": "Walk an oreum or visit a tea museum → sunset on the west coast and black pork barbecue.",
            "transit": "Jeju city/express buses (150s·250s) or airport bus 600",
            "oneWayFare": "~₩1,150–₩4,500",
            "image": "./images/jeju-day3-jeju-sunset.gif"
          },
          {
            "day": "Day 4",
            "title": "Dongmun Traditional Market · Depart Jeju Airport",
            "detail": "Pick up citrus snacks and souvenirs at Dongmun Market, then head to Jeju International Airport.",
            "transit": "Jeju city buses near Dongmun → Jeju International Airport",
            "oneWayFare": "With card ~₩1,150 (cash ₩1,200)",
            "image": "./images/jeju-day4-dongmun-market.gif"
          }
        ]
      },
      {
        "id": "incheon-ganghwa-1n2d",
        "badge": "Incheon · 1 Night 2 Days",
        "title": "Incheon (Songdo · Wolmido) + Ganghwa 1-Night 2-Day Route",
        "summary": "Day 1 at Songdo Central Park, Chinatown, and Wolmido; Day 2 on Ganghwa Island (Jeondeungsa Daeungjeon & Mani Mountain).",
        "image": "./images/incheon-day1-songdo-chinatown.gif",
        "days": [
          {
            "day": "Day 1",
            "title": "Songdo Central Park · Chinatown · Wolmido Coast",
            "detail": "Chinatown, Songwol-dong, and Songdo Central Park waterfront → Wolmido seawall and Ferris wheel views → stay in Incheon or toward Ganghwa.",
            "transit": "Subway Line 1 (Incheon), Incheon Subway Line 1 (Central Park), and Incheon city buses",
            "oneWayFare": "Subway/city bus ~₩1,400–₩1,650 / local taxi ~₩7,000–₩18,000",
            "image": "./images/incheon-day1-songdo-chinatown.gif"
          },
          {
            "day": "Day 2",
            "title": "Ganghwa Jeondeungsa Daeungjeon · Mani Mountain → Return",
            "detail": "Head to Ganghwa → visit Daeungjeon at Jeondeungsa Temple → walk Mani Mountain trails before returning. Because bus intervals on Ganghwa can be long, a rental car or local taxi is helpful.",
            "transit": "Intercity/metropolitan bus or rental car + taxi/vehicle on Ganghwa Island",
            "oneWayFare": "Intercity/metro bus ~₩2,500–₩5,500 / Ganghwa taxi segments ~₩10,000–₩25,000 / rental car ~₩45,000–₩80,000/day",
            "image": "./images/incheon-ganghwa-jeondeungsa-daeungjeon.gif"
          }
        ]
      },
      {
        "id": "incheon-ganghwa-2n3d",
        "badge": "Incheon · 2 Nights 3 Days",
        "title": "Incheon City & Coast + Ganghwa Relaxed 2-Night 3-Day Route",
        "summary": "A laid-back 2-night, 3-day route pairing Songdo and Wolmido with Ganghwa's Jeondeungsa Daeungjeon and Mani Mountain.",
        "image": "./images/incheon-day2-seaside-airport.gif",
        "days": [
          {
            "day": "Day 1",
            "title": "Songdo Central Park & Chinatown",
            "detail": "Food and stroll in Chinatown → evening waterfront lights at Songdo Central Park → stay in Incheon.",
            "transit": "Subway Line 1, Incheon Subway Line 1, or city buses",
            "oneWayFare": "~₩1,400–₩1,650",
            "image": "./images/incheon-day1-songdo-chinatown.gif"
          },
          {
            "day": "Day 2",
            "title": "Wolmido Coast → Ganghwa Jeondeungsa Temple",
            "detail": "Walk along Wolmido coast then head to Ganghwa → see Daeungjeon at Jeondeungsa and rest by the coast or a cafe → stay on Ganghwa.",
            "transit": "City buses (2, 15, 45, etc.) and buses toward Ganghwa or rental car",
            "oneWayFare": "Bus ~₩1,500–₩5,000 / Ganghwa local taxi ~₩10,000–₩25,000",
            "image": "./images/incheon-ganghwa-jeondeungsa-daeungjeon.gif"
          },
          {
            "day": "Day 3",
            "title": "Ganghwa Mani Mountain Walk · Return",
            "detail": "Finish with a walk on Mani Mountain → head back to Incheon Airport, Seoul, or the capital area.",
            "transit": "Ganghwa bus/taxi or rental car → connect via AREX or intercity/metro bus",
            "oneWayFare": "Bus ~₩1,500–₩5,500 / rental car ~₩45,000–₩80,000/day equivalent",
            "image": "./images/incheon-ganghwa-manisan.gif"
          }
        ]
      },
      {
        "id": "gyeonggi-bukbu-2n3d",
        "badge": "Northern Gyeonggi · 2 Nights 3 Days",
        "title": "Northern Gyeonggi Unhurried 2-Night 3-Day Route",
        "summary": "Connects spots across Goyang, Paju, Dongducheon, and Pocheon at an easy pace over 2 nights and 3 days.",
        "image": "./images/gyeonggi-bukbu-haengjusanseong-sunset.gif",
        "days": [
          {
            "day": "Day 1",
            "title": "Goyang (Ilsan Lake Park · Haengjusanseong) · Head to Paju",
            "detail": "Walk around Ilsan Lake Park → sunset view at Haengjusanseong → Paju Book City and Imjingak Pyeonghwa Nuri → stay in Paju or Goyang.",
            "transit": "Rail/subway, bus, or rental car",
            "oneWayFare": "Rail/bus ~₩2,000–₩4,000 / local taxi ~₩10,000–₩20,000",
            "image": "./images/gyeonggi-bukbu-haengjusanseong-sunset.gif"
          },
          {
            "day": "Day 2",
            "title": "Move from Paju → Dongducheon → Pocheon",
            "detail": "Depart Paju (optional detour to Majang Lake Suspension Bridge) → Nijimori Studio in Dongducheon → head to Pocheon for Pocheon Art Valley → stay in Pocheon.",
            "transit": "Rental car (48–72h often ~₩90,000–₩250,000 + fuel/tolls) or bus + outer taxis",
            "oneWayFare": "Rental car ~₩45,000–₩85,000/day equivalent / outer taxis ~₩12,000–₩25,000 per hop",
            "image": "./images/pocheon-art-valley.gif"
          },
          {
            "day": "Day 3",
            "title": "Pocheon Terra Fantasia · Return",
            "detail": "Visit Pocheon Terra Fantasia and enjoy a relaxed cafe break → return to Seoul or the capital area.",
            "transit": "Return rental car or intercity/metro bus + Pocheon taxi",
            "oneWayFare": "Intercity/metro bus ~₩4,000–₩7,000 / Pocheon taxi ~₩12,000–₩25,000",
            "image": "./images/pocheon-terra-fantasia.gif"
          }
        ]
      },
      {
        "id": "gapyeong-1n2d",
        "badge": "Eastern Gyeonggi · Gapyeong 1N2D",
        "title": "Gapyeong Nami Island, Camping & Arboretum 1N2D Essentials",
        "summary": "A 1-night, 2-day Gapyeong itinerary combining Nami Island walks, a camping stay, and nature trails at a local arboretum.",
        "image": "./images/gyeonggi-dongbu-thumbnail.gif",
        "days": [
          {
            "day": "Day 1",
            "title": "Arrive in Gapyeong · Nami Island Walk · Campsite Rest",
            "detail": "Arrive in Gapyeong -> stroll waterfront and forest paths on Nami Island -> check in at a Gapyeong campsite (or glamping/lodging) and relax in the evening.",
            "transit": "Gyeongchun Line / ITX-Cheongchun or intercity/wide-area bus + Gapyeong local taxi or rental car",
            "oneWayFare": "Train/bus ~₩2,000–₩7,000 / local taxi ~₩10,000–₩25,000 / rental car ~₩45,000–₩85,000 per day",
            "image": "./images/gapyeong-nami-island.gif"
          },
          {
            "day": "Day 2",
            "title": "Gapyeong Arboretum Walk · Return",
            "detail": "Morning walk and nature viewing at a Gapyeong arboretum -> cafe and lunch before heading back toward Seoul/capital area.",
            "transit": "Rental car or Gapyeong local bus/taxi -> connect via Gyeongchun Line or bus",
            "oneWayFare": "Bus/taxi by segment ~₩2,000–₩25,000 / rental car ~₩45,000–₩85,000 per day",
            "image": "./images/gapyeong-arboretum-camping.gif"
          }
        ]
      },
      {
        "id": "gapyeong-2n3d",
        "badge": "Eastern Gyeonggi · Gapyeong 2N3D",
        "title": "Gapyeong Nami Island, Arboretum & Camping Relaxed 2N3D",
        "summary": "A relaxed 2-night, 3-day trip covering Nami Island, an arboretum, and a campsite stay across Gapyeong.",
        "image": "./images/gyeonggi-dongbu-thumbnail.gif",
        "days": [
          {
            "day": "Day 1",
            "title": "Arrive in Gapyeong · Explore Nami Island · Check In",
            "detail": "Travel to Gapyeong -> explore Nami Island walking trails and photo spots -> check in to lodging for a quiet evening.",
            "transit": "Gyeongchun Line / ITX or intercity/wide-area bus / rental car",
            "oneWayFare": "Train/bus ~₩2,000–₩7,500 / rental car ~₩45,000–₩85,000 per day",
            "image": "./images/gapyeong-nami-island.gif"
          },
          {
            "day": "Day 2",
            "title": "Gapyeong Arboretum · Campsite Stay",
            "detail": "Walk through the arboretum -> head to a Gapyeong campsite for outdoor relaxation and evening camp time.",
            "transit": "Rental car recommended, or combine Gapyeong local taxi and regional buses",
            "oneWayFare": "Local taxi ~₩10,000–₩25,000 / rental car ~₩45,000–₩85,000 per day",
            "image": "./images/gapyeong-arboretum-camping.gif"
          },
          {
            "day": "Day 3",
            "title": "Morning Stroll & Cafe · Return",
            "detail": "Pack up from campsite/lodging and enjoy a lakeside or forest cafe -> return to Seoul/capital area.",
            "transit": "Return rental car or take train/bus via Gapyeong Station/terminal",
            "oneWayFare": "Train/bus ~₩2,000–₩7,500",
            "image": "./images/gapyeong-arboretum-camping.gif"
          }
        ]
      },
      {
        "id": "yangpyeong-1n2d",
        "badge": "Eastern Gyeonggi · Yangpyeong 1N2D",
        "title": "Yangpyeong Paldang Dam Bike Route & Pension Getaway 1N2D",
        "summary": "A 1-night, 2-day Yangpyeong itinerary featuring the Paldang–Yangpyeong waterfront bike route and a riverside or hillside pension stay.",
        "image": "./images/gyeonggi-dongbu-thumbnail.gif",
        "days": [
          {
            "day": "Day 1",
            "title": "Paldang–Yangpyeong Bike Route · Pension Check-In",
            "detail": "Ride the waterfront bike route from Paldang Dam toward Yangpyeong, then check in at a riverside or hillside pension for a relaxing evening.",
            "transit": "Gyeongui-Jungang Line / KTX or bus/car + waterfront bike route and local taxi/pickup/car to pension",
            "oneWayFare": "Train/bus ~₩2,000–₩6,500 / bike rental & local taxi extra (taxi ~₩8,000–₩22,000)",
            "image": "./images/yangpyeong-paldang-bike.gif"
          },
          {
            "day": "Day 2",
            "title": "Morning Pension Rest & Cafe · Return",
            "detail": "Enjoy a morning walk around the pension and check out -> unwind at a nearby cafe before returning to Seoul/capital area.",
            "transit": "Taxi/car or Gyeongui-Jungang Line/bus via Yangpyeong Station/terminal",
            "oneWayFare": "Train/bus ~₩2,000–₩6,500 / local taxi ~₩8,000–₩22,000",
            "image": "./images/yangpyeong-paldang-bike.gif"
          }
        ]
      },
      {
        "id": "yongin-1n2d",
        "badge": "Southern Gyeonggi · Yongin 1N2D",
        "title": "Yongin Korean Folk Village & Everland 1N2D Course",
        "summary": "A dedicated 1-night, 2-day Yongin itinerary pairing traditional hanoks and performances at Korean Folk Village with a full day at Everland theme park.",
        "image": "./images/yongin-thumbnai.png",
        "days": [
          {
            "day": "Day 1",
            "title": "Korean Folk Village Walk · Hotel Check-In",
            "detail": "Explore Joseon-era village alleys and traditional folk performances at Korean Folk Village, then check in to a hotel or resort near Giheung or Everland for an evening rest.",
            "transit": "Bundang Line & regional bus connection via Sanggal Station, or local taxi",
            "oneWayFare": "Bus/subway ~₩1,800–₩3,500 (local taxi extra)",
            "image": "./images/yongin-day1-folk-village.gif"
          },
          {
            "day": "Day 2",
            "title": "Full-Day Everland Tour · Return",
            "detail": "Spend the day enjoying Everland's attractions, seasonal gardens, and parades before returning to Seoul or the capital area.",
            "transit": "Yongin EverLine light rail + Bundang Line/regional bus transfer or direct seated bus",
            "oneWayFare": "Public transit ~₩2,000–₩4,200",
            "image": "./images/yongin-day2-everland.gif"
          }
        ]
      },
      {
        "id": "jeolla-3d",
        "badge": "Jeolla (Jeonju) · 2 Nights 3 Days",
        "title": "Jeolla Jeonju Hanok Village & Food 2-Night 3-Day Itinerary",
        "summary": "Jeonju Hanok Village, Gyeonggijeon, Nambu Market, and regional dishes across Jeolla.",
        "image": "./images/city-jeolla.png",
        "days": [
          {
            "day": "Day 1",
            "title": "Jeonju Hanok Village Walk & Jeonju Bibimbap",
            "detail": "Stroll traditional tiled alleys in Jeonju Hanok Village → taste Jeonju bibimbap and Jeolla side dishes.",
            "transit": "From Jeonju Station bus 119 or from bus terminal bus 79 → stop near Hanok Village / Jeondong Cathedral",
            "oneWayFare": "Transit card ~₩1,650 (cash ₩1,700)",
            "image": "./images/jeolla-day1-jeonju-hanok.gif"
          },
          {
            "day": "Day 2",
            "title": "Gyeonggijeon · Jeondong Cathedral · Nambu Night Market",
            "detail": "Visit Gyeonggijeon and Jeondong Cathedral → views from Omokdae → snacks and youth mall at Nambu Market.",
            "transit": "Jeonju city buses (79, 119, 508, etc.) or local taxi",
            "oneWayFare": "Bus with card ~₩1,650 / taxi ~₩7,000–₩8,000",
            "image": "./images/jeolla-day2-nambu-night-market.gif"
          },
          {
            "day": "Day 3",
            "title": "Traditional Tea House & Final Jeolla Bite",
            "detail": "Tea at a hanok tea house → sample Jeolla specialties before heading to the station or terminal.",
            "transit": "Jeonju city buses (79, 119) → Jeonju Station or bus terminal",
            "oneWayFare": "Transit card ~₩1,650",
            "image": "./images/jeolla-day3-hanok-tea.gif"
          }
        ]
      },
      {
        "id": "daejeon-2d",
        "badge": "Daejeon · 1 Night 2 Days",
        "title": "Daejeon Sungsimdang & Old Town 1-Night 2-Day Itinerary",
        "summary": "Popular bakery Sungsimdang, kal-guksu/spicy braised tofu near Central Market, and Daecheongho or city park strolls.",
        "image": "./images/city-daejeon.png",
        "days": [
          {
            "day": "Day 1",
            "title": "Daejeon Sungsimdang Stop & Central Market Eats",
            "detail": "Visit Daejeon's well-known Sungsimdang bakery → kal-guksu (knife-cut noodles) or dubu-duruchigi near Central Market.",
            "transit": "Daejeon Subway Line 1 (Jungangno, Daejeon Station) or Daejeon city buses",
            "oneWayFare": "~₩1,400–₩1,550",
            "image": "./images/daejeon-day1-sungsimdang.gif"
          },
          {
            "day": "Day 2",
            "title": "City Park / Daecheongho Stroll & Return",
            "detail": "Easy stroll by a city park or toward Daecheongho → depart from Daejeon Station or terminal.",
            "transit": "Daejeon city buses (101, 311, 606, etc.) and Subway Line 1",
            "oneWayFare": "~₩1,400–₩1,550",
            "image": "./images/daejeon-day2-daecheongho.gif"
          }
        ]
      }
    ]
  },
  "destinations": {
    "sectionTitle": "Regional Destinations",
    "sectionSubtitle": "Explore itineraries for Seoul, Busan, Gangwon, Jeju, Incheon (Songdo, Wolmido, Ganghwa), Northern Gyeonggi, Eastern Gyeonggi (Gapyeong, Yangpyeong), Southern Gyeonggi (Yongin), Jeolla, and Daejeon.",
    "spots": []
  },
  "budget": {
    "sectionTitle": "Korea Travel Prices · Taxi Fares by City & Budget Calculator",
    "sectionSubtitle": "Pick trip days, daily travel style, and airport transfer to estimate rough costs.",
    "daysLabel": "Trip Duration (Days)",
    "styleLabel": "Daily Travel Style",
    "transferLabel": "Airport Transfer (Round Trip)",
    "currencyLabel": "Converted Currency",
    "styles": {
      "budget": {
        "label": "Budget Saver",
        "perDayKrw": 85000,
        "desc": "Snacks, chicken/simple meals, mostly subway & bus"
      },
      "standard": {
        "label": "Balanced Standard",
        "perDayKrw": 155000,
        "desc": "Casual restaurants, cafes, admission tickets & occasional taxi"
      },
      "comfort": {
        "label": "Comfort Plus",
        "perDayKrw": 260000,
        "desc": "More barbecue/dining out, shopping, taxis & tours"
      }
    },
    "transfers": {
      "allstop": {
        "label": "AREX All-Stop Train (Round Trip)",
        "krw": 9500
      },
      "express": {
        "label": "AREX Express Train (Round Trip)",
        "krw": 22000
      },
      "bus": {
        "label": "Airport Limousine Bus (Round Trip)",
        "krw": 34000
      }
    },
    "estimatedTotalKrw": "Estimated Total (KRW)",
    "perDayAvg": "Daily food, transit & sight budget",
    "transferCostLabel": "Airport round-trip transfer",
    "priceBenchmarksTitle": "Local Price Benchmarks",
    "benchmarks": [
      {
        "item": "Subway / city bus base fare",
        "price": "~₩1,400–₩1,550"
      },
      {
        "item": "Kimbap / snack / casual meal",
        "price": "₩8,000–₩13,000"
      },
      {
        "item": "Whole fried chicken (chain avg.)",
        "price": "₩18,000–₩24,000"
      },
      {
        "item": "Cafe Americano / latte",
        "price": "₩4,500–₩6,500"
      },
      {
        "item": "Samgyeopsal / BBQ meal (per person)",
        "price": "₩18,000–₩30,000"
      }
    ],
    "taxiSectionTitle": "Standard Taxi Base Fares by City (Reference)",
    "taxiNote": "Based on standard medium-taxi base fares (subject to local rate updates and late-night surcharges).",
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
};
