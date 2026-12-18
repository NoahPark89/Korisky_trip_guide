window.travelData = window.travelData || {};
var travelData = window.travelData;
travelData["de"] = {
  "badge": "Handbuch für die erste Koreareise",
  "heroTitle": "Spüre den Puls Koreas",
  "heroSubtitle": "Wichtige Apps, Verkehr, Kultur und praktische Tipps für deine erste Reise nach Südkorea.",
  "searchPlaceholder": "Tipps suchen (z. B. U-Bahn, Convenience-Store, Koreanisch, WC, Zoll)...",
  "readMore": "Vollständigen Guide lesen",
  "footer": "© 2026 Korisky Trip Guide. Persönliche Reise-Guide-Website für Südkorea.",
  "footerCopyright": "All rights reserved. Inhalte und Reiseführer dieser persönlichen Website sind urheberrechtlich geschützt.",
  "footerInquiryLabel": "Sponsoring und Kooperationen:",
  "navTips": "Reisetipps",
  "navPlanner": "Wechselkurs · Routen · Budget",
  "navDestinations": "Routen nach Region",
  "categories": [
    { "id": "all", "name": "Alle anzeigen" },
    { "id": "apps", "name": "Wichtige Apps" },
    { "id": "transport", "name": "Verkehr & Zahlung" },
    { "id": "convenience", "name": "Alltag & Service" },
    { "id": "korean", "name": "Koreanisch unterwegs" },
    { "id": "food", "name": "Essen & Kultur" },
    { "id": "entry", "name": "Einreise / Visum / Zoll" },
    { "id": "emergency", "name": "Notfall & Netz" }
  ],
  "tips": [
    {
      "id": 1,
      "category": "apps",
      "badge": "Pflicht",
      "title": "Naver Map oder KakaoMap statt Google Maps nutzen",
      "summary": "In Südkorea sind Fußweg- und Navigationsrouten in Google Maps aus Sicherheitsgründen eingeschränkt.",
      "detail": "Installiere Naver Map oder KakaoMap vor der Abreise. Beide bieten Fremdsprachenoptionen, U-Bahn-Abfahrten in Echtzeit und hilfreiche Ausgänge für Umstiege.",
      "ctaLabel": "Kartenlinks anzeigen",
      "image": "./images/tip-map.png",
      "links": [
        { "label": "Naver Map öffnen", "url": "https://map.naver.com/" },
        { "label": "KakaoMap öffnen", "url": "https://map.kakao.com/" }
      ]
    },
    {
      "id": 2,
      "category": "transport",
      "badge": "Verkehrskarte",
      "title": "T-money und WOWPASS am Flughafen kaufen & abholen",
      "summary": "U-Bahn, Busse und Convenience-Stores mit einer Karte bezahlen! Standorte am Flughafen prüfen.",
      "detail": "T-money-Karten gibt es in der Ankunftshalle (1. OG) oder in den Stores im UG B1 (CU, GS25, 7-Eleven) inklusive Baraufladung; WOWPASS-Automaten kombinieren Wechselkurs und ÖPNV.",
      "ctaLabel": "Standorte & Etagenplan",
      "image": "./images/tip-tmoney.png",
      "locationGuide": {
        "heading": "Kauf- und Ausgabestellen am Flughafen Incheon nach Etage",
        "items": [
          { "tag": "WOWPASS T1", "place": "Terminal 1 · B1 vor AREX-Sperren & 1F Ankunft", "desc": "Orange Automaten nahe Regionalzug-Sperren und Ausgängen 7–8" },
          { "tag": "WOWPASS T2", "place": "Terminal 2 · B1 Verkehrszentrum", "desc": "Im Verkehrszentrum gegenüber den Airport-Railroad-Sperren" },
          { "tag": "T-money", "place": "1F Ankunft & Stores B1 (CU · GS25 · 7-Eleven)", "desc": "Rund um die Uhr an der Kasse, Baraufladung an U-Bahn-Automaten" }
        ]
      },
      "links": [
        { "label": "Offizielle WOWPASS-Karte", "url": "https://www.wowpass.io/locations" },
        { "label": "Offizielle T-money-Infos", "url": "https://pay.tmoney.co.kr/" },
        { "label": "Etagenplan Incheon", "url": "https://www.airport.kr/ap_ko/1461/subview.do" }
      ]
    },
    {
      "id": 11,
      "category": "convenience",
      "badge": "Stores · Bargeld",
      "title": "Self-Checkout, Bargeld & Tipps zur Müllentsorgung",
      "summary": "Selbstbedienungskassen im Store, wann Bargeld hilft und Hinweise zu Mülleimern.",
      "detail": "Bei CU, GS25 und 7-Eleven sind SB-Kassen verbreitet. Etwas Bargeld (KRW) hilft beim Aufladen und auf Märkten. Da öffentliche Mülleimer in belebten Vierteln knapp sind, Becher und Verpackungen bis zur Unterkunft oder Station mitnehmen.",
      "ctaLabel": "Store-Tipps ansehen",
      "image": "./images/tip-convenience-cash.png",
      "locationGuide": {
        "heading": "Checkpunkte zu Kassen, Bargeld & Müll",
        "items": [
          { "tag": "Self-Checkout", "place": "Scannen → Zahlart wählen → Karte oder Bargeld", "desc": "Bei Problemen das Personal ansprechen." },
          { "tag": "Bargeld (KRW)", "place": "Kartenaufladung · Märkte · kleine Lokale", "desc": "Am Geldautomaten Gebühren und Währung prüfen." },
          { "tag": "Müll", "place": "Wenig Straßenmülleimer in Zentren", "desc": "In Unterkunft oder Station entsorgen." }
        ]
      }
    },
    {
      "id": 12,
      "category": "convenience",
      "badge": "Gepäck · Check-in",
      "title": "Gepäckaufbewahrung an Reisetagen, Check-in & Trennung",
      "summary": "Koffer an Reisetagen abgeben (Schließfächer, Rezeption) sowie Unterkunftsregeln.",
      "detail": "Schließfächer an Hauptbahnhöfen oder die Gepäckaufbewahrung im Hotel erleichtern Weiterreisen. Pass, Bargeld und Elektronik immer bei sich tragen und Zeiten sowie Mülltrennung beachten.",
      "ctaLabel": "Gepäck & Check-in",
      "image": "./images/tip-convenience.png",
      "locationGuide": {
        "heading": "Wichtige Punkte zu Gepäck & Aufenthalt",
        "items": [
          { "tag": "Gepäck", "place": "Schließfächer U-Bahn/KTX · Rezeption", "desc": "Keine Wertsachen im Schließfach lassen." },
          { "tag": "Check-in/Out", "place": "Meist ~15:00 Uhr · Check-out ~11:00 Uhr", "desc": "Bei später Ankunft vorab Bescheid geben." },
          { "tag": "Mülltrennung", "place": "Restmüll · Wertstoffe · Bioabfall", "desc": "Hinweise der Unterkunft befolgen." }
        ]
      }
    },
    {
      "id": 13,
      "category": "korean",
      "badge": "Koreanisch unterwegs",
      "title": "Praktische Koreanisch-Sätze für die Reise",
      "summary": "Begrüßung, Entschuldigung, Bestellung, Rechnung, Schärfe, Mitnehmen, WC und Fotos.",
      "detail": "Kurze, höfliche Sätze auf Koreanisch machen Bestellungen, Einkäufe und Nachfragen deutlich einfacher.",
      "ctaLabel": "Satzkarten ansehen",
      "image": "./images/tip-korean.png",
      "phraseSheet": {
        "heading": "Koreanisch-Karten nach Situation",
        "items": [
          { "scene": "Begrüßung", "kr": "안녕하세요", "pron": "Annyeonghaseyo", "meaning": "Hallo / Guten Tag (Hello)", "tip": "Höfliche Standardbegrüßung beim Eintreten." },
          { "scene": "Entschuldigung", "kr": "죄송합니다", "pron": "Joesonghamnida", "meaning": "Entschuldigung / Es tut mir leid (I'm sorry / Excuse me)", "tip": "Hilfreich bei Versehen oder Bitten um Nachsicht." },
          { "scene": "Bestellen", "kr": "주문할게요", "pron": "Jumunhalgeyo", "meaning": "Ich möchte bestellen (I'd like to order)", "tip": "Zum Rufen des Personals oder Starten der Bestellung." },
          { "scene": "Rechnung", "kr": "계산해 주세요", "pron": "Gyesanhae juseyo", "meaning": "Die Rechnung, bitte (Bill / Check, please)", "tip": "An der Kasse oder beim Bezahlen." },
          { "scene": "Wenig scharf", "kr": "맵지 않게 해 주세요", "pron": "Maepji anhge hae juseyo", "meaning": "Bitte nicht scharf (Not spicy, please)", "tip": "Bei Suppen, Nudeln oder Saucen." },
          { "scene": "Zum Mitnehmen", "kr": "포장해 주세요", "pron": "Pojanghae juseyo", "meaning": "Zum Mitnehmen / Bitte einpacken (For takeout / Pack this)", "tip": "Für Getränke, Desserts oder Reste." },
          { "scene": "WC fragen", "kr": "화장실 어디예요?", "pron": "Hwajangsil eodiyeyo?", "meaning": "Wo ist die Toilette? (Where is the restroom?)", "tip": "Direkt und praktisch an Bahnhöfen und Lokalen." },
          { "scene": "Foto bitten", "kr": "사진 찍어 주실 수 있나요?", "pron": "Sajin jjigeo jusil su innayo?", "meaning": "Könnten Sie ein Foto machen? (Could you take a photo?)", "tip": "Höfliche Bitte an Sehenswürdigkeiten." }
        ]
      }
    },
    {
      "id": 3,
      "category": "food",
      "badge": "Essen · Kultur · WC",
      "title": "Etikette in Lokalen, Cafés, Unterkünften & Toiletten",
      "summary": "Kein Trinkgeld, Mindestportionen bei manchen Gerichten, Schuhe ausziehen & WC-Codes.",
      "detail": "Trinkgeld ist in Korea nicht üblich. Grillgerichte erfordern teils 2 Portionen; allein passen Kimbap, Gukbap oder Food-Courts. Im Hanok auf Schuhe achten; WC-Codes stehen teils auf dem Bon.",
      "ctaLabel": "Etikette & WC ansehen",
      "image": "./images/tip-food.png",
      "locationGuide": {
        "heading": "Checkpunkte zu Essen, Unterkunft & WC",
        "items": [
          { "tag": "Essen/Solo", "place": "Kein Trinkgeld · Ruftaste · teils 2 Portionen", "desc": "Allein: Kimbap, Gukbap oder Food-Court." },
          { "tag": "Café/Zimmer", "place": "Bestellterminals · Schuhe ausziehen", "desc": "Eingang von Hanoks oder Zimmern prüfen." },
          { "tag": "Toiletten", "place": "M/W-Schilder · Tür-Code", "desc": "Code steht manchmal auf dem Kassenbon." }
        ]
      }
    },
    {
      "id": 14,
      "category": "entry",
      "badge": "Einreise · Visum · Zoll",
      "title": "Einreisekontrollen, Visacheck, Zoll & Tax-Free",
      "summary": "Ankunftsschritte, Pass mitführen, Aufenthaltsregeln, Zollanmeldung & Steuererstattung.",
      "detail": "Visabestimmungen vorab prüfen und den Reisepass für Tax-Free und Check-in sicher aufbewahren. Beim Zoll Einfuhrregeln und Freigrenzen einhalten.",
      "ctaLabel": "Einreise & Zoll",
      "image": "./images/tip-entry.png",
      "locationGuide": {
        "heading": "Grundlagen Einreise, Visum & Zoll",
        "items": [
          { "tag": "Ankunft", "place": "Passkontrolle & Identität", "desc": "Pass für Tax-Free gut sichern." },
          { "tag": "Visum", "place": "Befreiung oder Genehmigung prüfen", "desc": "Erlaubte Dauer vorab bestätigen." },
          { "tag": "Zoll & Tax-Free", "place": "Anmeldung & Grenzen", "desc": "Tier-/Pflanzenprodukte beachten." }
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
      "badge": "Flughafenzug",
      "title": "Incheon → Seoul: AREX Express vs. All-Stop",
      "summary": "Direktzug und Regionalzug ab dem Verkehrszentrum im UG B1 vergleichen.",
      "detail": "Der Express fährt in 43 Min. ohne Halt nach Seoul Station; All-Stop hält u. a. an Gimpo, Hongdae und DMC.",
      "ctaLabel": "Halte vergleichen",
      "image": "./images/tip-arex.png",
      "comparison": {
        "heading": "Vergleich Express vs. All-Stop",
        "express": { "title": "Express-Zug", "tag": "43 Min. · Ohne Halt", "meta": "Sitzplatzreservierung · Orange", "stops": "Terminals 1/2 ↔ Seoul Station direkt." },
        "allStop": { "title": "All-Stop-Zug", "tag": "~66 Min. · 14 Stationen", "meta": "T-money · Blau", "stops": "Terminals 1/2, Unseo, Geomam, Gyeyang, Gimpo, Magongnaru, DMC, Hongdae, Gongdeok, Seoul." }
      },
      "links": [{ "label": "Offizielle AREX-Website", "url": "https://www.arex.or.kr/" }]
    },
    {
      "id": 5,
      "category": "apps",
      "badge": "Übersetzung & Taxi",
      "title": "Papago, Kakao T und Uber in Korea nutzen",
      "summary": "Speisekarten mit Papago übersetzen und Taxis über Kakao T oder Uber rufen.",
      "detail": "Foto-Übersetzung mit Papago hilft sofort; Uber kooperiert mit lokalen Taxis und unterstützt oft internationale Konten/Karten.",
      "ctaLabel": "Links zu Papago, Kakao T & Uber",
      "image": "./images/tip-taxi.png",
      "links": [
        { "label": "Naver Papago", "url": "https://papago.naver.com/" },
        { "label": "Kakao T (Google Play)", "url": "https://play.google.com/store/apps/details?id=com.kakao.taxi" },
        { "label": "Kakao T (App Store)", "url": "https://apps.apple.com/kr/app/%EC%B9%B4%EC%B9%B4%EC%98%A4-t-%ED%83%9D%EC%8B%9C-%EC%84%B8%EC%B0%A8-%EC%A3%BC%EC%B0%A8-%EB%B0%94%EC%9D%B4%ED%81%AC-%ED%95%AD%EA%B3%B5-%ED%80%B5/id981110422" },
        { "label": "Uber Korea", "url": "https://www.uber.com/kr/ko/" }
      ]
    },
    {
      "id": 6,
      "category": "emergency",
      "badge": "24/7-Service",
      "title": "Tourismus- & Dolmetscher-Hotline 1330",
      "summary": "Kostenlose mehrsprachige Hilfe rund um die Uhr, Infos und Beschwerden.",
      "detail": "1330 für Tourismus; Notfälle: Polizei 112, Feuerwehr/Rettung 119.",
      "ctaLabel": "Tourismusportal öffnen",
      "image": "./images/tip-1330.png",
      "links": [{ "label": "Visit Korea (mehrsprachig)", "url": "https://english.visitkorea.or.kr/" }]
    },
    {
      "id": 7,
      "category": "emergency",
      "badge": "Schritt 1 · Flughafen-Netz",
      "title": "Erste Aufgabe nach Ankunft: eSIM, SIM oder Pocket Wi-Fi",
      "summary": "Schalter von SKT, KT und LG U+ in Incheon sowie Support-Nummern.",
      "detail": "1) eSIM per QR, 2) physische SIM mit Pass, 3) Pocket Wi-Fi mit Rückgabe beim Abflug.",
      "ctaLabel": "Schalter & Kontakte",
      "image": "./images/tip-sim.png",
      "locationGuide": {
        "heading": "Mobilfunkanbieter in Incheon (SKT · KT · LG U+)",
        "items": [
          { "tag": "SK Telecom", "place": "T1 1F Ankunft (Ausgänge 2–3 & 12–13) / T2 1F", "desc": "Roaming: +82-2-6343-9000" },
          { "tag": "KT Roaming", "place": "T1 1F Ankunft (Ausgänge 4–5 & 9–10) / T2 1F", "desc": "Roaming: +82-2-2190-0901" },
          { "tag": "LG U+", "place": "T1 1F Ankunft (Ausgänge 6–8 & 10–11) / T2 1F", "desc": "Roaming: +82-1544-0010" }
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
      "badge": "Schritt 2 · Flughafenbus",
      "title": "Limousinenbusse ab Incheon: Linien, Nummern & Steige",
      "summary": "Direktverbindungen ab dem 1. OG nach Seoul (Myeongdong, Hongdae, Gangnam) und weiteren Städten.",
      "detail": "Ticket im 1. OG kaufen und zum Steig gehen; der Fahrer verstaut das Gepäck.",
      "ctaLabel": "Busnummern & Steige",
      "image": "./images/tip-bus.png",
      "locationGuide": {
        "heading": "Wichtige Ziele & Steige T1 1F",
        "items": [
          { "tag": "6001 / 6015", "place": "Myeongdong · Euljiro · Dongdaemun", "desc": "T1 1F 5B / 11B" },
          { "tag": "6002", "place": "Hongdae · Sinchon · Jongno", "desc": "T1 1F 5B" },
          { "tag": "6009 / 6000", "place": "Gangnam · Garosu-gil · COEX", "desc": "T1 1F 4A / 7A" },
          { "tag": "Überlandbusse", "place": "Busan · Daegu · Daejeon · Gyeongju · Sokcho", "desc": "T1 1F Ausgänge 11–13" }
        ]
      },
      "links": [
        { "label": "Buslinien Incheon", "url": "https://www.airport.kr/ap_ko/1504/subview.do" },
        { "label": "Bustago", "url": "https://www.bustago.or.kr/" }
      ]
    },
    {
      "id": 10,
      "category": "transport",
      "badge": "Schritt 2 · Mietwagen",
      "title": "Mietwagen am Flughafen Incheon: Buchung, Schalter & IDP",
      "summary": "Vorab buchen und an T1 1F / T2 B1 mit originalem Internationalem Führerschein (IDP) abholen.",
      "detail": "Reisepass, nationaler Führerschein und physischer IDP nach Genfer Abkommen erforderlich.",
      "ctaLabel": "Mietwagen buchen",
      "image": "./images/tip-rentcar.png",
      "locationGuide": {
        "heading": "Mietwagenschalter in Incheon",
        "items": [
          { "tag": "Terminal 1", "place": "1F Ankunft Ost (Ausgänge 13–14)", "desc": "Lotte Rent-a-Car & SK Rent-a-Car" },
          { "tag": "Terminal 2", "place": "B1 Verkehrszentrum", "desc": "Schalter nahe Zug & Bus" }
        ]
      },
      "links": [
        { "label": "Mietwagen buchen (Trip.com)", "url": "https://www.trip.com/t/mloZug29cX2" },
        { "label": "Lotte Rent-a-Car", "url": "https://www.lotterentacar.net/hp/eng/reservation/index.do" },
        { "label": "SK Rent-a-Car", "url": "https://www.skcarrental.com/eng/" }
      ]
    },
    {
      "id": 15,
      "category": "transport",
      "badge": "KTX · Zugbuchung",
      "title": "KTX-Züge buchen",
      "summary": "Wichtige KTX-Strecken ab Seoul Station (Busan, Daejeon, Yeosu, Jeonju) & Direktlinks.",
      "detail": "An Wochenenden und in der Hauptsaison sind beliebte Zeiten schnell ausgebucht.",
      "ctaLabel": "KTX-Strecken & Buchung",
      "image": "./images/tip-ktx.png",
      "locationGuide": {
        "heading": "Wichtige KTX-Verbindungen ab Seoul",
        "items": [
          { "tag": "Seoul → Busan", "place": "Gyeongbu-Linie KTX · ~2 Std. 15–2 Std. 45", "desc": "Haeundae, Gwangalli, Jagalchi" },
          { "tag": "Seoul → Daejeon", "place": "Gyeongbu-Linie KTX · ~50 Min.–1 Std.", "desc": "Sungsimdang & Altstadt" },
          { "tag": "Seoul → Yeosu Expo", "place": "Jeolla-Linie KTX · ~3 Std.", "desc": "Küste & Seilbahn" },
          { "tag": "Seoul → Jeonju", "place": "Jeolla-Linie KTX · ~1 Std. 40–2 Std.", "desc": "Hanok-Dorf & Nambu-Markt" }
        ]
      },
      "links": [
        { "label": "KTX Seoul → Busan buchen", "url": "https://www.trip.com/t/YLxtatC9cX2" },
        { "label": "KTX Seoul → Daejeon buchen", "url": "https://www.trip.com/t/JrxxGgD9cX2" },
        { "label": "KTX Seoul → Yeosu buchen", "url": "https://www.trip.com/t/MLO4XHE9cX2" },
        { "label": "KTX Seoul → Jeonju buchen", "url": "https://www.trip.com/t/e9UyDpE9cX2" }
      ]
    }
  ],
  "fx": {
    "title": "Live-Wechselkurse → KRW (Won)",
    "subtitle": "Referenzwert pro Einheit in Won und Schnellrechner",
    "converterLabel": "Schnellumrechner KRW",
    "amountPlaceholder": "Betrag eingeben",
    "updatedPrefix": "Aktualisiert:",
    "fallbackNote": "Richtwerte",
    "currencies": {
      "USD": "US-Dollar (USD)", "EUR": "Euro (EUR)", "JPY": "Japanischer Yen (JPY)", "CNY": "Chinesischer Yuan (CNY)",
      "THB": "Thailändischer Baht (THB)", "MXN": "Mexikanischer Peso (MXN)", "BRL": "Brasilianischer Real (BRL)",
      "SAR": "Saudi-Riyal (SAR)", "AED": "VAE-Dirham (AED)", "RUB": "Russischer Rubel (RUB)",
      "KZT": "Kasachischer Tenge (KZT)", "UZS": "Usbekischer Soʻm (UZS)", "MNT": "Mongolischer Tögrög (MNT)"
    }
  },
  "itineraries": {
    "sectionTitle": "Empfohlene Routen nach Region",
    "sectionSubtitle": "Tagesetappen und Richtpreise für Seoul, Busan, Gangwon, Jeju, Incheon, Nord-Gyeonggi, Ost-Gyeonggi, Süd-Gyeonggi (Yongin), Jeolla und Daejeon.",
    "openBtn": "Tagesdetails anzeigen",
    "transitLabel": "ÖPNV & Transfers",
    "fareLabel": "Richtpreis",
    "plans": [
      {
        "id": "seoul-4d",
        "badge": "Seoul · 3 Nächte 4 Tage",
        "title": "Seoul-Klassiker in 3 Nächten & 4 Tagen",
        "summary": "Gyeongbokgung, Bukchon, Insadong, Namsan/Han-Fluss, Hongdae und Myeongdong.",
        "image": "./images/city-seoul.png",
        "days": [
          { "day": "Tag 1", "title": "Ankunft Incheon · Karte · Myeongdong", "detail": "SIM/eSIM & Karte → Seoul → Streetfood in Myeongdong.", "transit": "AREX oder Bus (6001, 6015) + U-Bahn Linie 4", "oneWayFare": "~₩4.750–₩17.000", "image": "./images/seoul-day1-myeongdong.gif" },
          { "day": "Tag 2", "title": "Gyeongbokgung · Bukchon · Insadong/Ikseon-dong", "detail": "Palast → Hanok-Gassen → Teehäuser & Cafés.", "transit": "U-Bahn Linie 3 oder Busse (109, 171, 272)", "oneWayFare": "~₩1.400–₩1.550", "image": "./images/seoul-day2-gyeongbokgung.gif" },
          { "day": "Tag 3", "title": "Hongdae · Han-Fluss oder N Seoul Tower", "detail": "Bummel & Abendblick.", "transit": "U-Bahn Linie 2 + 4 oder Namsan-Shuttle", "oneWayFare": "~₩1.550–₩1.650", "image": "./images/seoul-day3-namsan-hanriver.gif" },
          { "day": "Tag 4", "title": "Seongsu-dong · Flughafenfahrt", "detail": "Cafés & Pop-ups → AREX oder Bus.", "transit": "U-Bahn Linie 2 → AREX oder Bus", "oneWayFare": "~₩4.750–₩17.000", "image": "./images/seoul-day4-seongsu.gif" }
        ]
      },
      {
        "id": "busan-3d",
        "badge": "Busan · 2 Nächte 3 Tage",
        "title": "Küste & Flair von Busan in 2 Nächten & 3 Tagen",
        "summary": "Blue Line Park in Haeundae, Gamcheon, Jagalchi und Gwangalli.",
        "image": "./images/city-busan.png",
        "days": [
          { "day": "Tag 1", "title": "Fahrt nach Busan · Haeundae & Blue Line Park", "detail": "KTX oder Flug → Küstenzug.", "transit": "KTX + U-Bahn Linie 2 oder Bus 1003", "oneWayFare": "KTX ~₩54.400 / lokal ~₩1.500–₩2.100", "image": "./images/busan-day1-haeundae.gif" },
          { "day": "Tag 2", "title": "Gamcheon · Jagalchi & BIFF-Platz", "detail": "Bunte Gassen & Meeresfrüchte.", "transit": "U-Bahn Linie 1 + Kleinbusse", "oneWayFare": "~₩1.500–₩1.600", "image": "./images/busan-day2-gamcheon.gif" },
          { "day": "Tag 3", "title": "Blick auf Gwangalli · Rückreise", "detail": "Café an der Brücke → Bahnhof oder Flughafen.", "transit": "U-Bahn Linie 2 oder Stadtbahn", "oneWayFare": "~₩1.500–₩2.100", "image": "./images/busan-day3-gwangalli.gif" }
        ]
      },
      {
        "id": "gangwon-3d",
        "badge": "Gangwon (Sokcho · Ostküste) · 2 Nächte 3 Tage",
        "title": "Sokcho & Ostküste in 2 Nächten & 3 Tagen",
        "summary": "Strände, Zentralmarkt, Seoraksan und Küstenetappen.",
        "image": "./images/city-gangwon.png",
        "days": [
          { "day": "Tag 1", "title": "Strand Sokcho · Yeonggeumjeong · Markt", "detail": "Küstenweg & Marktsnacks.", "transit": "Überlandbus + 7, 7-1, 9, 9-1", "oneWayFare": "~₩1.530–₩1.700", "image": "./images/gangwon-day1-sokcho-beach.gif" },
          { "day": "Tag 2", "title": "Seoraksan & Ostküste", "detail": "Seilbahn oder Wanderweg & Transfer.", "transit": "Bus 7 oder 7-1", "oneWayFare": "~₩1.530–₩2.500", "image": "./images/gangwon-day2-seoraksan.gif" },
          { "day": "Tag 3", "title": "Morgen am Ostmeer · Rückreise", "detail": "Café → Busbahnhof.", "transit": "Bus 7, 7-1 → Terminal", "oneWayFare": "~₩1.530", "image": "./images/gangwon-day3-east-coast-morning.gif" }
        ]
      },
      {
        "id": "jeju-4d",
        "badge": "Jeju · 3 Nächte 4 Tage",
        "title": "Natur & Küste von Jeju in 3 Nächten & 4 Tagen",
        "summary": "Seongsan Ilchulbong, Cafés, Schwarzschwein und Zitrus.",
        "image": "./images/city-jeju.png",
        "days": [
          { "day": "Tag 1", "title": "Ankunft Jeju & Küste", "detail": "Flughafen & Uferweg.", "transit": "Busse 200/300 oder 600, 800", "oneWayFare": "~₩1.150–₩5.500", "image": "./images/jeju-day1-jeju-coast.gif" },
          { "day": "Tag 2", "title": "Seongsan Ilchulbong & Osten", "detail": "Seongsan & Seopjikoji.", "transit": "Busse 111 / 210", "oneWayFare": "~₩1.150–₩3.000", "image": "./images/jeju-day2-seongsan-ilchulbong.gif" },
          { "day": "Tag 3", "title": "Oreum/Tee & Sonnenuntergang West", "detail": "Pfad & Grillen.", "transit": "Busse 150/250 oder 600", "oneWayFare": "~₩1.150–₩4.500", "image": "./images/jeju-day3-jeju-sunset.gif" },
          { "day": "Tag 4", "title": "Dongmun-Markt · Abflug", "detail": "Mitbringsel → Flughafen Jeju.", "transit": "Stadtbusse", "oneWayFare": "~₩1.150–₩1.200", "image": "./images/jeju-day4-dongmun-market.gif" }
        ]
      },
      {
        "id": "incheon-ganghwa-1n2d",
        "badge": "Incheon · 1 Nacht 2 Tage",
        "title": "Incheon (Songdo · Wolmido) + Ganghwa 1N2T",
        "summary": "Tag 1 Songdo & Wolmido; Tag 2 Insel Ganghwa.",
        "image": "./images/incheon-day1-songdo-chinatown.gif",
        "days": [
          { "day": "Tag 1", "title": "Songdo · Chinatown · Wolmido", "detail": "Uferpromenade & Übernachtung.", "transit": "U-Bahn Linie 1 & Busse", "oneWayFare": "~₩1.400–₩18.000", "image": "./images/incheon-day1-songdo-chinatown.gif" },
          { "day": "Tag 2", "title": "Jeondeungsa · Mani-Berg → Rückfahrt", "detail": "Tempel & Pfade auf Ganghwa.", "transit": "Bus oder Mietwagen/Taxi", "oneWayFare": "~₩2.500–₩80.000", "image": "./images/incheon-ganghwa-jeondeungsa-daeungjeon.gif" }
        ]
      },
      {
        "id": "incheon-ganghwa-2n3d",
        "badge": "Incheon · 2 Nächte 3 Tage",
        "title": "Incheon & Ganghwa entspannt 2N3T",
        "summary": "Ruhige Route durch Songdo, Wolmido und Ganghwa.",
        "image": "./images/incheon-day2-seaside-airport.gif",
        "days": [
          { "day": "Tag 1", "title": "Songdo & Chinatown", "detail": "Abendlichter & Check-in.", "transit": "U-Bahn & Busse", "oneWayFare": "~₩1.400–₩1.650", "image": "./images/incheon-day1-songdo-chinatown.gif" },
          { "day": "Tag 2", "title": "Wolmido → Jeondeungsa", "detail": "Küste & Tempel auf Ganghwa.", "transit": "Busse oder Mietwagen", "oneWayFare": "~₩1.500–₩25.000", "image": "./images/incheon-ganghwa-jeondeungsa-daeungjeon.gif" },
          { "day": "Tag 3", "title": "Mani-Berg · Rückfahrt", "detail": "Wanderung & Flughafenanbindung.", "transit": "Taxi/Wagen → AREX", "oneWayFare": "~₩1.500–₩80.000", "image": "./images/incheon-ganghwa-manisan.gif" }
        ]
      },
      {
        "id": "gyeonggi-bukbu-2n3d",
        "badge": "Nord-Gyeonggi · 2 Nächte 3 Tage",
        "title": "Nord-Gyeonggi ohne Eile 2N3T",
        "summary": "Goyang, Paju, Dongducheon und Pocheon.",
        "image": "./images/gyeonggi-bukbu-haengjusanseong-sunset.gif",
        "days": [
          { "day": "Tag 1", "title": "Goyang · Paju", "detail": "Ilsan-See & Imjingak.", "transit": "Bahn/Bus oder Wagen", "oneWayFare": "~₩2.000–₩20.000", "image": "./images/gyeonggi-bukbu-haengjusanseong-sunset.gif" },
          { "day": "Tag 2", "title": "Paju → Dongducheon → Pocheon", "detail": "Nijimori Studio & Art Valley.", "transit": "Wagen oder Bus + Taxi", "oneWayFare": "~₩45.000–₩85.000/Tag", "image": "./images/pocheon-art-valley.gif" },
          { "day": "Tag 3", "title": "Terra Fantasia · Rückfahrt", "detail": "Besuch & Rückkehr nach Seoul.", "transit": "Bus + Taxi", "oneWayFare": "~₩4.000–₩25.000", "image": "./images/pocheon-terra-fantasia.gif" }
        ]
      },
      {
        "id": "gapyeong-1n2d",
        "badge": "Ost-Gyeonggi · Gapyeong 1N2T",
        "title": "Gapyeong: Nami, Camping & Arboretum 1N2T",
        "summary": "Nami-Insel, Camping und Natur.",
        "image": "./images/gyeonggi-dongbu-thumbnail.gif",
        "days": [
          { "day": "Tag 1", "title": "Nami-Insel · Camping", "detail": "Spaziergang & Camp-Check-in.", "transit": "Gyeongchun / ITX + Taxi", "oneWayFare": "~₩2.000–₩85.000", "image": "./images/gapyeong-nami-island.gif" },
          { "day": "Tag 2", "title": "Arboretum · Rückfahrt", "detail": "Pfade & Café.", "transit": "Wagen oder Bus/Taxi", "oneWayFare": "~₩2.000–₩85.000", "image": "./images/gapyeong-arboretum-camping.gif" }
        ]
      },
      {
        "id": "gapyeong-2n3d",
        "badge": "Ost-Gyeonggi · Gapyeong 2N3T",
        "title": "Gapyeong entspannt 2N3T",
        "summary": "Nami, Arboretum und Camping über 2 Nächte.",
        "image": "./images/gyeonggi-dongbu-thumbnail.gif",
        "days": [
          { "day": "Tag 1", "title": "Nami-Insel · Ankunft", "detail": "Wege & Check-in.", "transit": "Gyeongchun / ITX / Wagen", "oneWayFare": "~₩2.000–₩85.000", "image": "./images/gapyeong-nami-island.gif" },
          { "day": "Tag 2", "title": "Arboretum · Camping", "detail": "Natur & Abend am Platz.", "transit": "Wagen oder Taxi/Bus", "oneWayFare": "~₩10.000–₩85.000", "image": "./images/gapyeong-arboretum-camping.gif" },
          { "day": "Tag 3", "title": "Morgencafé · Rückfahrt", "detail": "Abreise über Gapyeong.", "transit": "Zug oder Bus", "oneWayFare": "~₩2.000–₩7.500", "image": "./images/gapyeong-arboretum-camping.gif" }
        ]
      },
      {
        "id": "yangpyeong-1n2d",
        "badge": "Ost-Gyeonggi · Yangpyeong 1N2T",
        "title": "Yangpyeong: Paldang-Radweg & Pension 1N2T",
        "summary": "Radtour und Aufenthalt in der Pension.",
        "image": "./images/gyeonggi-dongbu-thumbnail.gif",
        "days": [
          { "day": "Tag 1", "title": "Radweg · Pension", "detail": "Fahrt am Wasser & Check-in.", "transit": "Gyeongui-Jungang / KTX", "oneWayFare": "~₩2.000–₩22.000", "image": "./images/yangpyeong-paldang-bike.gif" },
          { "day": "Tag 2", "title": "Morgen & Café · Rückfahrt", "detail": "Check-out & Rückkehr.", "transit": "Zug, Bus oder Taxi", "oneWayFare": "~₩2.000–₩22.000", "image": "./images/yangpyeong-paldang-bike.gif" }
        ]
      },
      {
        "id": "yongin-1n2d",
        "badge": "Süd-Gyeonggi · Yongin 1N2T",
        "title": "Yongin: Koreanisches Folk Village & Everland in 1 Nacht & 2 Tagen",
        "summary": "Eigene 1-Nacht-2-Tage-Route in Yongin mit traditionellen Hanoks, Shows und einem Tag im Everland.",
        "image": "./images/yongin-thumbnai.png",
        "days": [
          { "day": "Tag 1", "title": "Korean Folk Village · Check-in", "detail": "Joseon-Gassen und Shows, danach Check-in nahe Giheung oder Everland.", "transit": "Bundang-Linie + Bus ab Sanggal oder Taxi", "oneWayFare": "~₩1.800–₩3.500", "image": "./images/yongin-day1-folk-village.gif" },
          { "day": "Tag 2", "title": "Ganzer Tag im Everland · Rückfahrt", "detail": "Fahrgeschäfte, Gärten und Paraden vor der Rückkehr.", "transit": "EverLine + Bundang-Linie/Bus", "oneWayFare": "~₩2.000–₩4.200", "image": "./images/yongin-day2-everland.gif" }
        ]
      },
      {
        "id": "jeolla-3d",
        "badge": "Jeolla (Jeonju) · 2 Nächte 3 Tage",
        "title": "Hanok-Dorf Jeonju & Küche 2N3T",
        "summary": "Hanok, Gyeonggijeon und Nambu-Markt.",
        "image": "./images/city-jeolla.png",
        "days": [
          { "day": "Tag 1", "title": "Hanok-Dorf & Bibimbap", "detail": "Gassen & lokale Küche.", "transit": "Bus 119 oder 79", "oneWayFare": "~₩1.650–₩1.700", "image": "./images/jeolla-day1-jeonju-hanok.gif" },
          { "day": "Tag 2", "title": "Gyeonggijeon · Nachtmarkt", "detail": "Omokdae & Nambu.", "transit": "Busse oder Taxi", "oneWayFare": "~₩1.650–₩8.000", "image": "./images/jeolla-day2-nambu-night-market.gif" },
          { "day": "Tag 3", "title": "Teehaus · Rückfahrt", "detail": "Kulinarischer Abschluss.", "transit": "Busse 79, 119", "oneWayFare": "~₩1.650", "image": "./images/jeolla-day3-hanok-tea.gif" }
        ]
      },
      {
        "id": "daejeon-2d",
        "badge": "Daejeon · 1 Nacht 2 Tage",
        "title": "Sungsimdang & Altstadt Daejeon 1N2T",
        "summary": "Bäckerei Sungsimdang, Zentralmarkt und Daecheongho.",
        "image": "./images/city-daejeon.png",
        "days": [
          { "day": "Tag 1", "title": "Sungsimdang & Zentralmarkt", "detail": "Kal-guksu oder scharfer Tofu.", "transit": "U-Bahn Linie 1 oder Bus", "oneWayFare": "~₩1.400–₩1.550", "image": "./images/daejeon-day1-sungsimdang.gif" },
          { "day": "Tag 2", "title": "Park / Daecheongho · Rückfahrt", "detail": "Spaziergang & Abreise.", "transit": "Busse & Linie 1", "oneWayFare": "~₩1.400–₩1.550", "image": "./images/daejeon-day2-daecheongho.gif" }
        ]
      }
    ]
  },
  "destinations": {
    "sectionTitle": "Routen nach Region",
    "sectionSubtitle": "Routen für Seoul, Busan, Gangwon, Jeju, Incheon, Nord-Gyeonggi, Ost-Gyeonggi, Süd-Gyeonggi (Yongin), Jeolla und Daejeon.",
    "spots": []
  },
  "budget": {
    "sectionTitle": "Preise in Korea · Taxitarife nach Stadt & Budgetrechner",
    "sectionSubtitle": "Reisedauer, Tagesstil und Flughafentransfer wählen, um das Budget zu schätzen.",
    "daysLabel": "Reisedauer (Tage)",
    "styleLabel": "Täglicher Ausgabenstil",
    "transferLabel": "Flughafentransfer (Hin & Rück)",
    "currencyLabel": "Umrechnungswährung",
    "styles": {
      "budget": { "label": "Sparsam", "perDayKrw": 85000, "desc": "Snacks, U-Bahn & Bus" },
      "standard": { "label": "Ausgewogen", "perDayKrw": 155000, "desc": "Lokale, Cafés & Eintritte" },
      "comfort": { "label": "Komfort", "perDayKrw": 260000, "desc": "Grill, Shopping & Taxis" }
    },
    "transfers": {
      "allstop": { "label": "AREX All-Stop (Hin & Rück)", "krw": 9500 },
      "express": { "label": "AREX Express (Hin & Rück)", "krw": 22000 },
      "bus": { "label": "Flughafen-Limousinenbus (Hin & Rück)", "krw": 34000 }
    },
    "estimatedTotalKrw": "Geschätztes Gesamtbudget (KRW)",
    "perDayAvg": "Essen, Verkehr & Sightseeing / Tag",
    "transferCostLabel": "Flughafentransfer Hin & Rück",
    "priceBenchmarksTitle": "Lokale Preisrichtwerte",
    "benchmarks": [
      { "item": "Grundtarif U-Bahn / Stadtbus", "price": "~₩1.400–₩1.550" },
      { "item": "Kimbap / Snack / einfaches Essen", "price": "₩8.000–₩13.000" },
      { "item": "Ganzes Brathähnchen", "price": "₩18.000–₩24.000" },
      { "item": "Americano / Latte", "price": "₩4.500–₩6.500" },
      { "item": "Samgyeopsal / Grill (pro Person)", "price": "₩18.000–₩30.000" }
    ],
    "taxiSectionTitle": "Grundtarife Standardtaxi nach Stadt",
    "taxiNote": "Richtwert.",
    "taxiFares": [
      { "region": "Seoul · Incheon · Busan", "fare": "₩4.800" },
      { "region": "Daegu", "fare": "₩4.500" },
      { "region": "Daejeon · Gwangju · Jeju · Gangwon · Jeolla", "fare": "₩4.000–₩4.800" }
    ]
  }
};
