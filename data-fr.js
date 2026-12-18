window.travelData = window.travelData || {};
var travelData = window.travelData;
travelData["fr"] = {
  "badge": "Guide pour un premier voyage en Corée",
  "heroTitle": "Ressentez le pouls de la Corée",
  "heroSubtitle": "Applications indispensables, transports, culture et conseils pratiques pour votre premier séjour en Corée du Sud.",
  "searchPlaceholder": "Rechercher des conseils (ex. : métro, supérette, coréen de survie, toilettes, douane)...",
  "readMore": "Lire le guide complet",
  "footer": "© 2026 Korisky Trip Guide. Site de guide de voyage personnel pour la Corée du Sud.",
  "footerCopyright": "All rights reserved. Le contenu et les guides de ce site personnel sont protégés par le droit d'auteur.",
  "footerInquiryLabel": "Sponsoring et partenariats :",
  "navTips": "Conseils voyage",
  "navPlanner": "Change · Itinéraires · Budget",
  "navDestinations": "Destinations par région",
  "categories": [
    { "id": "all", "name": "Tout voir" },
    { "id": "apps", "name": "Apps essentielles" },
    { "id": "transport", "name": "Transports et paiement" },
    { "id": "convenience", "name": "Pratique" },
    { "id": "korean", "name": "Coréen utile" },
    { "id": "food", "name": "Cuisine et culture" },
    { "id": "entry", "name": "Entrée / Visa / Douane" },
    { "id": "emergency", "name": "Urgences et connexion" }
  ],
  "tips": [
    {
      "id": 1,
      "category": "apps",
      "badge": "Essentiel",
      "title": "Utilisez Naver Map ou KakaoMap plutôt que Google Maps",
      "summary": "En Corée du Sud, la navigation pas à pas et les itinéraires piétons de Google Maps sont limités pour des raisons de sécurité.",
      "detail": "Installez Naver Map ou KakaoMap avant votre arrivée. Ils proposent une interface en langues étrangères, l'arrivée des métros en temps réel et les sorties utiles pour les correspondances.",
      "ctaLabel": "Voir les liens cartes",
      "image": "./images/tip-map.png",
      "links": [
        { "label": "Ouvrir Naver Map", "url": "https://map.naver.com/" },
        { "label": "Ouvrir KakaoMap", "url": "https://map.kakao.com/" }
      ]
    },
    {
      "id": 2,
      "category": "transport",
      "badge": "Carte transport",
      "title": "Où acheter et obtenir T-money et WOWPASS à l'aéroport",
      "summary": "Payez métro, bus et supérettes avec une seule carte ! Vérifiez les points de retrait à l'aéroport.",
      "detail": "Vous pouvez acheter une carte T-money et la recharger en espèces aux arrivées du 1er étage ou dans les supérettes du sous-sol B1 (CU, GS25, 7-Eleven), ou utiliser les bornes WOWPASS pour combiner change et transport.",
      "ctaLabel": "Voir emplacements et plans",
      "image": "./images/tip-tmoney.png",
      "locationGuide": {
        "heading": "Points d'achat et d'émission à l'aéroport d'Incheon par étage",
        "items": [
          { "tag": "WOWPASS T1", "place": "Terminal 1 · B1 devant les portiques AREX & 1F Arrivées", "desc": "Bornes orange près des portiques du train omnibus et des portes 7–8 au 1er étage" },
          { "tag": "WOWPASS T2", "place": "Terminal 2 · B1 Centre de transport", "desc": "Dans le centre de transport en face des portiques Airport Railroad" },
          { "tag": "T-money", "place": "1F Arrivées et supérettes B1 (CU · GS25 · 7-Eleven)", "desc": "Disponible 24h/24 en caisse, recharge en espèces dans les stations de métro" }
        ]
      },
      "links": [
        { "label": "Carte officielle WOWPASS", "url": "https://www.wowpass.io/locations" },
        { "label": "Guide officiel T-money", "url": "https://pay.tmoney.co.kr/" },
        { "label": "Plan des étages d'Incheon", "url": "https://www.airport.kr/ap_ko/1461/subview.do" }
      ]
    },
    {
      "id": 11,
      "category": "convenience",
      "badge": "Supérettes · Espèces",
      "title": "Caisses automatiques, espèces et règles de tri des déchets",
      "summary": "Utiliser les caisses libre-service, quand garder des espèces et où jeter ses déchets.",
      "detail": "Les caisses automatiques sont courantes chez CU, GS25 et 7-Eleven. Garder un peu de KRW aide pour recharger les cartes et dans les marchés. Les poubelles publiques étant rares dans les quartiers animés, rapportez gobelets et emballages à l'hôtel ou en gare.",
      "ctaLabel": "Voir conseils pratique",
      "image": "./images/tip-convenience-cash.png",
      "locationGuide": {
        "heading": "Repères caisses, espèces et déchets",
        "items": [
          { "tag": "Libre-service", "place": "Scanner → Choisir paiement → Carte ou espèces", "desc": "Demandez de l'aide au personnel en cas d'erreur." },
          { "tag": "Espèces (KRW)", "place": "Recharge carte · Marchés traditionnels · Petits restos", "desc": "Vérifiez les frais et le choix de devise aux distributeurs." },
          { "tag": "Déchets", "place": "Peu de poubelles de rue dans les zones passantes", "desc": "Jetez gobelets et emballages à l'hébergement ou en station." }
        ]
      }
    },
    {
      "id": 12,
      "category": "convenience",
      "badge": "Bagages · Arrivée",
      "title": "Consigne bagages les jours de transfert, check-in et recyclage",
      "summary": "Déposer ses valises (casiers de gare, réception) et règles d'hébergement.",
      "detail": "Avant l'arrivée ou après le départ, les casiers des grandes gares ou la consigne de l'hôtel simplifient les déplacements. Gardez passeport, espèces et appareils sur vous et respectez horaires et tri.",
      "ctaLabel": "Bagages et check-in",
      "image": "./images/tip-convenience.png",
      "locationGuide": {
        "heading": "Points clés bagages et séjour",
        "items": [
          { "tag": "Bagages", "place": "Casiers métro/KTX · Réception de l'hôtel", "desc": "Ne laissez jamais d'objets de valeur en casier." },
          { "tag": "Arrivée/Départ", "place": "Arrivée ~15h00 · départ ~11h00", "desc": "Prévenez l'établissement en cas d'arrivée tardive." },
          { "tag": "Recyclage", "place": "Trier ordures · recyclables · biodéchets", "desc": "Suivez les consignes du logement." }
        ]
      }
    },
    {
      "id": 13,
      "category": "korean",
      "badge": "Coréen utile",
      "title": "Expressions coréennes pratiques en voyage",
      "summary": "Saluer, s'excuser, commander, l'addition, piment, à emporter, toilettes et photos.",
      "detail": "Quelques mots courts et polis en coréen facilitent les repas, achats et demandes d'aide.",
      "ctaLabel": "Voir la fiche d'expressions",
      "image": "./images/tip-korean.png",
      "phraseSheet": {
        "heading": "Cartes de coréen par situation",
        "items": [
          { "scene": "Salutation", "kr": "안녕하세요", "pron": "Annyeonghaseyo", "meaning": "Bonjour (Hello)", "tip": "Formule polie standard en entrant." },
          { "scene": "Excuse", "kr": "죄송합니다", "pron": "Joesonghamnida", "meaning": "Désolé / Excusez-moi (I'm sorry / Excuse me)", "tip": "Utile en cas de bousculade ou d'erreur." },
          { "scene": "Commander", "kr": "주문할게요", "pron": "Jumunhalgeyo", "meaning": "Je voudrais commander (I'd like to order)", "tip": "Pour appeler le service ou lancer la commande." },
          { "scene": "L'addition", "kr": "계산해 주세요", "pron": "Gyesanhae juseyo", "meaning": "L'addition, s'il vous plaît (Bill / Check, please)", "tip": "À la caisse ou pour régler." },
          { "scene": "Moins pimenté", "kr": "맵지 않게 해 주세요", "pron": "Maepji anhge hae juseyo", "meaning": "Pas trop épicé, s'il vous plaît (Not spicy, please)", "tip": "Pour soupes, nouilles ou sauces." },
          { "scene": "À emporter", "kr": "포장해 주세요", "pron": "Pojanghae juseyo", "meaning": "À emporter / Emballez ceci (For takeout / Pack this)", "tip": "Pour boissons, desserts ou restes." },
          { "scene": "Toilettes", "kr": "화장실 어디예요?", "pron": "Hwajangsil eodiyeyo?", "meaning": "Où sont les toilettes ? (Where is the restroom?)", "tip": "Pratique en gare ou au restaurant." },
          { "scene": "Demander une photo", "kr": "사진 찍어 주실 수 있나요?", "pron": "Sajin jjigeo jusil su innayo?", "meaning": "Pourriez-vous prendre une photo ? (Could you take a photo?)", "tip": "Formule polie sur les sites touristiques." }
        ]
      }
    },
    {
      "id": 3,
      "category": "food",
      "badge": "Repas · Culture · Toilettes",
      "title": "Étiquette restaurants, cafés, hébergement et toilettes",
      "summary": "Pas de pourboire, minimum de parts sur certains plats, chaussures retirées et codes d'accès.",
      "detail": "Le pourboire n'est pas d'usage en Corée. Les grillades exigent parfois 2 parts ; en solo, kimbap, gukbap ou aires de restauration sont pratiques. Vérifiez si l'on se déchausse dans un hanok ; certains codes de toilettes figurent sur le reçu.",
      "ctaLabel": "Étiquette et toilettes",
      "image": "./images/tip-food.png",
      "locationGuide": {
        "heading": "Repères repas, séjour et toilettes",
        "items": [
          { "tag": "Repas/Solo", "place": "Sans pourboire · Bouton d'appel · Parfois 2 parts min.", "desc": "En solo : kimbap, gukbap ou food court." },
          { "tag": "Café/Séjour", "place": "Bornes · Chaussures retirées", "desc": "Vérifiez l'entrée des hanoks ou chambres." },
          { "tag": "Toilettes", "place": "Signalétique H/F · Code porte", "desc": "Parfois imprimé sur le ticket." }
        ]
      }
    },
    {
      "id": 14,
      "category": "entry",
      "badge": "Entrée · Visa · Douane",
      "title": "Contrôles d'entrée, visa, douane et Tax-Free",
      "summary": "Formalités d'arrivée, passeport, conditions de séjour, douane et détaxe.",
      "detail": "Vérifiez les exigences de visa avant le départ et gardez votre passeport en sécurité pour le Tax-Free et l'hôtel. En douane, respectez déclarations et franchises.",
      "ctaLabel": "Entrée et douane",
      "image": "./images/tip-entry.png",
      "locationGuide": {
        "heading": "Bases entrée, visa et douane",
        "items": [
          { "tag": "Arrivée", "place": "Immigration et passeport", "desc": "Gardez le passeport pour la détaxe." },
          { "tag": "Visa", "place": "Vérifier exemption ou autorisation", "desc": "Confirmez la durée autorisée." },
          { "tag": "Douane & Tax-Free", "place": "Déclaration et plafonds", "desc": "Vérifiez produits animaux/végétaux." }
        ]
      },
      "links": [
        { "label": "Douanes coréennes", "url": "https://www.customs.go.kr/english/main.do" },
        { "label": "HiKorea", "url": "https://www.hikorea.go.kr/" }
      ]
    },
    {
      "id": 4,
      "category": "transport",
      "badge": "Train aéroport",
      "title": "Aéroport d'Incheon → Séoul : AREX Express vs Omnibus",
      "summary": "Comparez le train direct et le train omnibus depuis le centre de transport B1.",
      "detail": "L'Express relie la gare de Séoul sans arrêt en 43 min ; l'Omnibus dessert Gimpo, Hongdae et DMC.",
      "ctaLabel": "Comparer les arrêts",
      "image": "./images/tip-arex.png",
      "comparison": {
        "heading": "Comparatif Express vs Omnibus",
        "express": { "title": "Train Express", "tag": "43 min · Sans arrêt", "meta": "Place réservée · Orange", "stops": "Terminaux 1/2 ↔ Gare de Séoul direct." },
        "allStop": { "title": "Train Omnibus", "tag": "~66 min · 14 gares", "meta": "Carte T-money · Bleu", "stops": "Terminaux 1/2, Unseo, Geomam, Gyeyang, Gimpo, Magongnaru, DMC, Hongdae, Gongdeok, Séoul." }
      },
      "links": [{ "label": "Site officiel AREX", "url": "https://www.arex.or.kr/" }]
    },
    {
      "id": 5,
      "category": "apps",
      "badge": "Traduction et taxi",
      "title": "Utiliser Papago, Kakao T et Uber en Corée",
      "summary": "Traduisez les menus avec Papago et commandez un taxi via Kakao T ou Uber.",
      "detail": "La traduction photo de Papago est rapide ; Uber s'appuie sur les taxis locaux avec comptes et cartes étrangers.",
      "ctaLabel": "Liens Papago, Kakao T et Uber",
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
      "badge": "Assistance 24h/24",
      "title": "Ligne touristique et interprétation 1330",
      "summary": "Interprétation multilingue gratuite 24h/24, infos et assistance.",
      "detail": "Composez le 1330 ; urgences : police 112, pompiers/ambulance 119.",
      "ctaLabel": "Site du tourisme coréen",
      "image": "./images/tip-1330.png",
      "links": [{ "label": "Visit Korea (multilingue)", "url": "https://english.visitkorea.or.kr/" }]
    },
    {
      "id": 7,
      "category": "emergency",
      "badge": "Étape 1 · Connexion",
      "title": "Première mission : eSIM, carte SIM ou Pocket Wi-Fi",
      "summary": "Comptoirs SKT, KT et LG U+ aux arrivées d'Incheon et contacts support.",
      "detail": "1) eSIM par QR, 2) SIM physique avec passeport, 3) Pocket Wi-Fi restitué au départ.",
      "ctaLabel": "Comptoirs et contacts",
      "image": "./images/tip-sim.png",
      "locationGuide": {
        "heading": "Opérateurs à l'aéroport d'Incheon (SKT · KT · LG U+)",
        "items": [
          { "tag": "SK Telecom", "place": "T1 1F Arrivées (sorties 2–3 & 12–13) / T2 1F", "desc": "Roaming : +82-2-6343-9000" },
          { "tag": "KT Roaming", "place": "T1 1F Arrivées (sorties 4–5 & 9–10) / T2 1F", "desc": "Roaming : +82-2-2190-0901" },
          { "tag": "LG U+", "place": "T1 1F Arrivées (sorties 6–8 & 10–11) / T2 1F", "desc": "Roaming : +82-1544-0010" }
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
      "badge": "Étape 2 · Bus aéroport",
      "title": "Bus limousines d'Incheon : lignes, numéros et arrêts",
      "summary": "Liaisons directes depuis le 1er étage vers Séoul (Myeongdong, Hongdae, Gangnam) et d'autres villes.",
      "detail": "Achetez votre billet au 1er étage et rejoignez l'arrêt indiqué ; le chauffeur charge les bagages.",
      "ctaLabel": "Numéros et arrêts",
      "image": "./images/tip-bus.png",
      "locationGuide": {
        "heading": "Destinations clés et arrêts T1 1F",
        "items": [
          { "tag": "6001 / 6015", "place": "Myeongdong · Euljiro · Dongdaemun", "desc": "T1 1F 5B / 11B" },
          { "tag": "6002", "place": "Hongdae · Sinchon · Jongno", "desc": "T1 1F 5B" },
          { "tag": "6009 / 6000", "place": "Gangnam · Garosu-gil · COEX", "desc": "T1 1F 4A / 7A" },
          { "tag": "Interurbains", "place": "Busan · Daegu · Daejeon · Gyeongju · Sokcho", "desc": "T1 1F portes 11–13" }
        ]
      },
      "links": [
        { "label": "Lignes et arrêts bus Incheon", "url": "https://www.airport.kr/ap_ko/1504/subview.do" },
        { "label": "Bustago", "url": "https://www.bustago.or.kr/" }
      ]
    },
    {
      "id": 10,
      "category": "transport",
      "badge": "Étape 2 · Location voiture",
      "title": "Location de voiture à Incheon : réservation, comptoirs et IDP",
      "summary": "Réservez à l'avance et retirez à T1 1F / T2 B1 avec permis international (IDP) original.",
      "detail": "Passeport, permis national et IDP papier selon la convention de Genève requis.",
      "ctaLabel": "Réserver une voiture",
      "image": "./images/tip-rentcar.png",
      "locationGuide": {
        "heading": "Comptoirs de location à Incheon",
        "items": [
          { "tag": "Terminal 1", "place": "1F Arrivées Est (portes 13–14)", "desc": "Lotte Rent-a-Car et SK Rent-a-Car" },
          { "tag": "Terminal 2", "place": "B1 Centre de transport", "desc": "Comptoirs près des trains et bus" }
        ]
      },
      "links": [
        { "label": "Réserver une voiture (Trip.com)", "url": "https://www.trip.com/t/mloZug29cX2" },
        { "label": "Lotte Rent-a-Car", "url": "https://www.lotterentacar.net/hp/eng/reservation/index.do" },
        { "label": "SK Rent-a-Car", "url": "https://www.skcarrental.com/eng/" }
      ]
    },
    {
      "id": 15,
      "category": "transport",
      "badge": "KTX · Trains",
      "title": "Réserver des trains KTX",
      "summary": "Grandes lignes KTX depuis la gare de Séoul (Busan, Daejeon, Yeosu, Jeonju) et liens directs.",
      "detail": "Les créneaux partent vite le week-end et en haute saison ; anticipez votre réservation.",
      "ctaLabel": "Itinéraires et réservation KTX",
      "image": "./images/tip-ktx.png",
      "locationGuide": {
        "heading": "Principales lignes KTX depuis Séoul",
        "items": [
          { "tag": "Séoul → Busan", "place": "Ligne Gyeongbu KTX · ~2 h 15–2 h 45", "desc": "Haeundae, Gwangalli, Jagalchi" },
          { "tag": "Séoul → Daejeon", "place": "Ligne Gyeongbu KTX · ~50 min–1 h", "desc": "Sungsimdang et vieux centre" },
          { "tag": "Séoul → Yeosu Expo", "place": "Ligne Jeolla KTX · ~3 h", "desc": "Littoral et téléphérique" },
          { "tag": "Séoul → Jeonju", "place": "Ligne Jeolla KTX · ~1 h 40–2 h", "desc": "Village hanok et marché Nambu" }
        ]
      },
      "links": [
        { "label": "Réserver KTX Séoul → Busan", "url": "https://www.trip.com/t/YLxtatC9cX2" },
        { "label": "Réserver KTX Séoul → Daejeon", "url": "https://www.trip.com/t/JrxxGgD9cX2" },
        { "label": "Réserver KTX Séoul → Yeosu", "url": "https://www.trip.com/t/MLO4XHE9cX2" },
        { "label": "Réserver KTX Séoul → Jeonju", "url": "https://www.trip.com/t/e9UyDpE9cX2" }
      ]
    }
  ],
  "fx": {
    "title": "Taux en direct → KRW (Won)",
    "subtitle": "Référence pour 1 unité en won coréen et convertisseur rapide",
    "converterLabel": "Convertisseur rapide KRW",
    "amountPlaceholder": "Saisir un montant",
    "updatedPrefix": "Mis à jour :",
    "fallbackNote": "Taux indicatifs",
    "currencies": {
      "USD": "Dollar américain (USD)", "EUR": "Euro (EUR)", "JPY": "Yen japonais (JPY)", "CNY": "Yuan chinois (CNY)",
      "THB": "Baht thaïlandais (THB)", "MXN": "Peso mexicain (MXN)", "BRL": "Réal brésilien (BRL)",
      "SAR": "Riyal saoudien (SAR)", "AED": "Dirham des ÉAU (AED)", "RUB": "Rouble russe (RUB)",
      "KZT": "Tenge kazakh (KZT)", "UZS": "Sum ouzbek (UZS)", "MNT": "Tugrik mongol (MNT)"
    }
  },
  "itineraries": {
    "sectionTitle": "Itinéraires recommandés par région",
    "sectionSubtitle": "Étapes quotidiennes et tarifs estimés pour Séoul, Busan, Gangwon, Jeju, Incheon, Gyeonggi Nord, Gyeonggi Est, Gyeonggi Sud (Yongin), Jeolla et Daejeon.",
    "openBtn": "Voir le détail jour par jour",
    "transitLabel": "Transports en commun et trajets",
    "fareLabel": "Tarif estimé",
    "plans": [
      {
        "id": "seoul-4d",
        "badge": "Séoul · 3 nuits 4 jours",
        "title": "Essentiel de Séoul en 3 nuits et 4 jours",
        "summary": "Gyeongbokgung, Bukchon, Insadong, Namsan/fleuve Han, Hongdae et Myeongdong.",
        "image": "./images/city-seoul.png",
        "days": [
          { "day": "Jour 1", "title": "Arrivée à Incheon · Carte · Myeongdong", "detail": "SIM/eSIM et carte → Séoul → street food à Myeongdong.", "transit": "AREX ou bus (6001, 6015) + métro ligne 4", "oneWayFare": "~₩4 750–₩17 000", "image": "./images/seoul-day1-myeongdong.gif" },
          { "day": "Jour 2", "title": "Gyeongbokgung · Bukchon · Insadong/Ikseon-dong", "detail": "Palais → ruelles hanok → salons de thé et cafés.", "transit": "Métro ligne 3 ou bus (109, 171, 272)", "oneWayFare": "~₩1 400–₩1 550", "image": "./images/seoul-day2-gyeongbokgung.gif" },
          { "day": "Jour 3", "title": "Hongdae · Fleuve Han ou N Seoul Tower", "detail": "Balade et vue nocturne.", "transit": "Métro ligne 2 + 4 ou navettes Namsan", "oneWayFare": "~₩1 550–₩1 650", "image": "./images/seoul-day3-namsan-hanriver.gif" },
          { "day": "Jour 4", "title": "Seongsu-dong · Transfert aéroport", "detail": "Cafés et pop-ups → AREX ou bus.", "transit": "Métro ligne 2 → AREX ou bus", "oneWayFare": "~₩4 750–₩17 000", "image": "./images/seoul-day4-seongsu.gif" }
        ]
      },
      {
        "id": "busan-3d",
        "badge": "Busan · 2 nuits 3 jours",
        "title": "Côte et ambiance de Busan en 2 nuits et 3 jours",
        "summary": "Blue Line Park à Haeundae, Gamcheon, Jagalchi et Gwangalli.",
        "image": "./images/city-busan.png",
        "days": [
          { "day": "Jour 1", "title": "Trajet vers Busan · Haeundae & Blue Line Park", "detail": "KTX ou vol → train côtier.", "transit": "KTX + métro ligne 2 ou bus 1003", "oneWayFare": "KTX ~₩54 400 / local ~₩1 500–₩2 100", "image": "./images/busan-day1-haeundae.gif" },
          { "day": "Jour 2", "title": "Gamcheon · Jagalchi & place BIFF", "detail": "Ruelles colorées et fruits de mer.", "transit": "Métro ligne 1 + minibus", "oneWayFare": "~₩1 500–₩1 600", "image": "./images/busan-day2-gamcheon.gif" },
          { "day": "Jour 3", "title": "Vue sur Gwangalli · Retour", "detail": "Café face au pont → gare ou aéroport.", "transit": "Métro ligne 2 ou métro léger", "oneWayFare": "~₩1 500–₩2 100", "image": "./images/busan-day3-gwangalli.gif" }
        ]
      },
      {
        "id": "gangwon-3d",
        "badge": "Gangwon (Sokcho · Côte Est) · 2 nuits 3 jours",
        "title": "Sokcho et côte Est en 2 nuits et 3 jours",
        "summary": "Plages, marché central, Seoraksan et étapes côtières.",
        "image": "./images/city-gangwon.png",
        "days": [
          { "day": "Jour 1", "title": "Plage de Sokcho · Yeonggeumjeong · Marché", "detail": "Balade littorale et marché.", "transit": "Bus interurbain + 7, 7-1, 9, 9-1", "oneWayFare": "~₩1 530–₩1 700", "image": "./images/gangwon-day1-sokcho-beach.gif" },
          { "day": "Jour 2", "title": "Seoraksan et côte Est", "detail": "Téléphérique ou sentier et transfert.", "transit": "Bus 7 ou 7-1", "oneWayFare": "~₩1 530–₩2 500", "image": "./images/gangwon-day2-seoraksan.gif" },
          { "day": "Jour 3", "title": "Matin sur la mer de l'Est · Retour", "detail": "Café matinal → gare routière.", "transit": "Bus 7, 7-1 → terminal", "oneWayFare": "~₩1 530", "image": "./images/gangwon-day3-east-coast-morning.gif" }
        ]
      },
      {
        "id": "jeju-4d",
        "badge": "Jeju · 3 nuits 4 jours",
        "title": "Nature et littoral de Jeju en 3 nuits et 4 jours",
        "summary": "Seongsan Ilchulbong, cafés, porc noir et agrumes.",
        "image": "./images/city-jeju.png",
        "days": [
          { "day": "Jour 1", "title": "Arrivée à Jeju et côte", "detail": "Aéroport et balade côtière.", "transit": "Bus 200/300 ou 600, 800", "oneWayFare": "~₩1 150–₩5 500", "image": "./images/jeju-day1-jeju-coast.gif" },
          { "day": "Jour 2", "title": "Seongsan Ilchulbong et est", "detail": "Seongsan et Seopjikoji.", "transit": "Bus 111 / 210", "oneWayFare": "~₩1 150–₩3 000", "image": "./images/jeju-day2-seongsan-ilchulbong.gif" },
          { "day": "Jour 3", "title": "Oreum/thé et coucher de soleil ouest", "detail": "Sentier et barbecue.", "transit": "Bus 150/250 ou 600", "oneWayFare": "~₩1 150–₩4 500", "image": "./images/jeju-day3-jeju-sunset.gif" },
          { "day": "Jour 4", "title": "Marché Dongmun · Départ", "detail": "Souvenirs → aéroport de Jeju.", "transit": "Bus urbains", "oneWayFare": "~₩1 150–₩1 200", "image": "./images/jeju-day4-dongmun-market.gif" }
        ]
      },
      {
        "id": "incheon-ganghwa-1n2d",
        "badge": "Incheon · 1 nuit 2 jours",
        "title": "Incheon (Songdo · Wolmido) + Ganghwa 1N2J",
        "summary": "Jour 1 Songdo et Wolmido ; Jour 2 île de Ganghwa.",
        "image": "./images/incheon-day1-songdo-chinatown.gif",
        "days": [
          { "day": "Jour 1", "title": "Songdo · Chinatown · Wolmido", "detail": "Front de mer et nuitée.", "transit": "Métro ligne 1 et bus", "oneWayFare": "~₩1 400–₩18 000", "image": "./images/incheon-day1-songdo-chinatown.gif" },
          { "day": "Jour 2", "title": "Jeondeungsa · Mont Mani → Retour", "detail": "Temple et sentiers à Ganghwa.", "transit": "Bus ou voiture/taxi", "oneWayFare": "~₩2 500–₩80 000", "image": "./images/incheon-ganghwa-jeondeungsa-daeungjeon.gif" }
        ]
      },
      {
        "id": "incheon-ganghwa-2n3d",
        "badge": "Incheon · 2 nuits 3 jours",
        "title": "Incheon et Ganghwa tranquille 2N3J",
        "summary": "Itinéraire doux entre Songdo, Wolmido et Ganghwa.",
        "image": "./images/incheon-day2-seaside-airport.gif",
        "days": [
          { "day": "Jour 1", "title": "Songdo et Chinatown", "detail": "Lumières du soir et séjour.", "transit": "Métro et bus", "oneWayFare": "~₩1 400–₩1 650", "image": "./images/incheon-day1-songdo-chinatown.gif" },
          { "day": "Jour 2", "title": "Wolmido → Jeondeungsa", "detail": "Littoral et temple sur Ganghwa.", "transit": "Bus ou voiture", "oneWayFare": "~₩1 500–₩25 000", "image": "./images/incheon-ganghwa-jeondeungsa-daeungjeon.gif" },
          { "day": "Jour 3", "title": "Mont Mani · Retour", "detail": "Marche puis liaison aéroport.", "transit": "Taxi/voiture → AREX", "oneWayFare": "~₩1 500–₩80 000", "image": "./images/incheon-ganghwa-manisan.gif" }
        ]
      },
      {
        "id": "gyeonggi-bukbu-2n3d",
        "badge": "Gyeonggi Nord · 2 nuits 3 jours",
        "title": "Nord du Gyeonggi sans hâte 2N3J",
        "summary": "Goyang, Paju, Dongducheon et Pocheon.",
        "image": "./images/gyeonggi-bukbu-haengjusanseong-sunset.gif",
        "days": [
          { "day": "Jour 1", "title": "Goyang · Paju", "detail": "Lac Ilsan et Imjingak.", "transit": "Train/bus ou voiture", "oneWayFare": "~₩2 000–₩20 000", "image": "./images/gyeonggi-bukbu-haengjusanseong-sunset.gif" },
          { "day": "Jour 2", "title": "Paju → Dongducheon → Pocheon", "detail": "Nijimori Studio et Art Valley.", "transit": "Voiture ou bus + taxi", "oneWayFare": "~₩45 000–₩85 000/j", "image": "./images/pocheon-art-valley.gif" },
          { "day": "Jour 3", "title": "Terra Fantasia · Retour", "detail": "Visite puis retour vers Séoul.", "transit": "Bus + taxi", "oneWayFare": "~₩4 000–₩25 000", "image": "./images/pocheon-terra-fantasia.gif" }
        ]
      },
      {
        "id": "gapyeong-1n2d",
        "badge": "Gyeonggi Est · Gapyeong 1N2J",
        "title": "Gapyeong : Nami, camping et arboretum 1N2J",
        "summary": "Île de Nami, camping et nature.",
        "image": "./images/gyeonggi-dongbu-thumbnail.gif",
        "days": [
          { "day": "Jour 1", "title": "Île de Nami · Camping", "detail": "Balade et nuit au camp.", "transit": "Ligne Gyeongchun / ITX + taxi", "oneWayFare": "~₩2 000–₩85 000", "image": "./images/gapyeong-nami-island.gif" },
          { "day": "Jour 2", "title": "Arboretum · Retour", "detail": "Sentiers et café.", "transit": "Voiture ou bus/taxi", "oneWayFare": "~₩2 000–₩85 000", "image": "./images/gapyeong-arboretum-camping.gif" }
        ]
      },
      {
        "id": "gapyeong-2n3d",
        "badge": "Gyeonggi Est · Gapyeong 2N3J",
        "title": "Gapyeong détendu 2N3J",
        "summary": "Nami, arboretum et camping sur 2 nuits.",
        "image": "./images/gyeonggi-dongbu-thumbnail.gif",
        "days": [
          { "day": "Jour 1", "title": "Île de Nami · Arrivée", "detail": "Sentiers et check-in.", "transit": "Gyeongchun / ITX / voiture", "oneWayFare": "~₩2 000–₩85 000", "image": "./images/gapyeong-nami-island.gif" },
          { "day": "Jour 2", "title": "Arboretum · Camping", "detail": "Nature et soirée plein air.", "transit": "Voiture ou taxi/bus", "oneWayFare": "~₩10 000–₩85 000", "image": "./images/gapyeong-arboretum-camping.gif" },
          { "day": "Jour 3", "title": "Café du matin · Retour", "detail": "Départ via Gapyeong.", "transit": "Train ou bus", "oneWayFare": "~₩2 000–₩7 500", "image": "./images/gapyeong-arboretum-camping.gif" }
        ]
      },
      {
        "id": "yangpyeong-1n2d",
        "badge": "Gyeonggi Est · Yangpyeong 1N2J",
        "title": "Yangpyeong : vélo à Paldang et pension 1N2J",
        "summary": "Piste cyclable et séjour en pension.",
        "image": "./images/gyeonggi-dongbu-thumbnail.gif",
        "days": [
          { "day": "Jour 1", "title": "Piste cyclable · Pension", "detail": "Parcours au bord de l'eau.", "transit": "Gyeongui-Jungang / KTX", "oneWayFare": "~₩2 000–₩22 000", "image": "./images/yangpyeong-paldang-bike.gif" },
          { "day": "Jour 2", "title": "Matin et café · Retour", "detail": "Départ et retour.", "transit": "Train, bus ou taxi", "oneWayFare": "~₩2 000–₩22 000", "image": "./images/yangpyeong-paldang-bike.gif" }
        ]
      },
      {
        "id": "yongin-1n2d",
        "badge": "Gyeonggi Sud · Yongin 1N2J",
        "title": "Yongin : Village folklorique coréen et Everland en 1 nuit et 2 jours",
        "summary": "Itinéraire dédié d'1 nuit et 2 jours à Yongin associant hanoks traditionnels, spectacles et journée à Everland.",
        "image": "./images/yongin-thumbnai.png",
        "days": [
          { "day": "Jour 1", "title": "Village folklorique coréen · Check-in", "detail": "Ruelles Joseon et spectacles puis installation près de Giheung ou d'Everland.", "transit": "Ligne Bundang + bus depuis Sanggal ou taxi", "oneWayFare": "~₩1 800–₩3 500", "image": "./images/yongin-day1-folk-village.gif" },
          { "day": "Jour 2", "title": "Journée complète à Everland · Retour", "detail": "Manèges, jardins et parades avant le retour.", "transit": "EverLine + ligne Bundang/bus", "oneWayFare": "~₩2 000–₩4 200", "image": "./images/yongin-day2-everland.gif" }
        ]
      },
      {
        "id": "jeolla-3d",
        "badge": "Jeolla (Jeonju) · 2 nuits 3 jours",
        "title": "Village hanok de Jeonju et gastronomie 2N3J",
        "summary": "Hanok, Gyeonggijeon et marché Nambu.",
        "image": "./images/city-jeolla.png",
        "days": [
          { "day": "Jour 1", "title": "Village hanok et bibimbap", "detail": "Ruelles et cuisine locale.", "transit": "Bus 119 ou 79", "oneWayFare": "~₩1 650–₩1 700", "image": "./images/jeolla-day1-jeonju-hanok.gif" },
          { "day": "Jour 2", "title": "Gyeonggijeon · Marché de nuit", "detail": "Omokdae et Nambu.", "transit": "Bus ou taxi", "oneWayFare": "~₩1 650–₩8 000", "image": "./images/jeolla-day2-nambu-night-market.gif" },
          { "day": "Jour 3", "title": "Salon de thé · Retour", "detail": "Dernière pause gourmande.", "transit": "Bus 79, 119", "oneWayFare": "~₩1 650", "image": "./images/jeolla-day3-hanok-tea.gif" }
        ]
      },
      {
        "id": "daejeon-2d",
        "badge": "Daejeon · 1 nuit 2 jours",
        "title": "Sungsimdang et vieux centre de Daejeon 1N2J",
        "summary": "Boulangerie Sungsimdang, marché central et Daecheongho.",
        "image": "./images/city-daejeon.png",
        "days": [
          { "day": "Jour 1", "title": "Sungsimdang et marché central", "detail": "Kal-guksu ou tofu relevé.", "transit": "Métro ligne 1 ou bus", "oneWayFare": "~₩1 400–₩1 550", "image": "./images/daejeon-day1-sungsimdang.gif" },
          { "day": "Jour 2", "title": "Parc / Daecheongho · Retour", "detail": "Balade et départ.", "transit": "Bus et ligne 1", "oneWayFare": "~₩1 400–₩1 550", "image": "./images/daejeon-day2-daecheongho.gif" }
        ]
      }
    ]
  },
  "destinations": {
    "sectionTitle": "Destinations par région",
    "sectionSubtitle": "Consultez les itinéraires de Séoul, Busan, Gangwon, Jeju, Incheon, Gyeonggi Nord, Gyeonggi Est, Gyeonggi Sud (Yongin), Jeolla et Daejeon.",
    "spots": []
  },
  "budget": {
    "sectionTitle": "Prix en Corée · Tarifs taxi par ville et calculateur de budget",
    "sectionSubtitle": "Choisissez la durée, le rythme quotidien et le transfert aéroport pour estimer le budget.",
    "daysLabel": "Durée du séjour (jours)",
    "styleLabel": "Rythme quotidien",
    "transferLabel": "Transfert aéroport (aller-retour)",
    "currencyLabel": "Devise de conversion",
    "styles": {
      "budget": { "label": "Économique", "perDayKrw": 85000, "desc": "En-cas, métro et bus" },
      "standard": { "label": "Équilibré", "perDayKrw": 155000, "desc": "Restaurants, cafés et entrées" },
      "comfort": { "label": "Confort", "perDayKrw": 260000, "desc": "Grillades, shopping et taxis" }
    },
    "transfers": {
      "allstop": { "label": "Train AREX Omnibus (aller-retour)", "krw": 9500 },
      "express": { "label": "Train AREX Express (aller-retour)", "krw": 22000 },
      "bus": { "label": "Bus limousine aéroport (aller-retour)", "krw": 34000 }
    },
    "estimatedTotalKrw": "Budget total estimé (KRW)",
    "perDayAvg": "Repas, transports et visites / jour",
    "transferCostLabel": "Transfert aéroport aller-retour",
    "priceBenchmarksTitle": "Repères de prix locaux",
    "benchmarks": [
      { "item": "Base métro / bus urbain", "price": "~₩1 400–₩1 550" },
      { "item": "Kimbap / en-cas / repas simple", "price": "₩8 000–₩13 000" },
      { "item": "Poulet frit entier", "price": "₩18 000–₩24 000" },
      { "item": "Café américain / latte", "price": "₩4 500–₩6 500" },
      { "item": "Samgyeopsal / grillade (par pers.)", "price": "₩18 000–₩30 000" }
    ],
    "taxiSectionTitle": "Tarif de base taxi standard par ville",
    "taxiNote": "Tarif indicatif.",
    "taxiFares": [
      { "region": "Séoul · Incheon · Busan", "fare": "₩4 800" },
      { "region": "Daegu", "fare": "₩4 500" },
      { "region": "Daejeon · Gwangju · Jeju · Gangwon · Jeolla", "fare": "₩4 000–₩4 800" }
    ]
  }
};
