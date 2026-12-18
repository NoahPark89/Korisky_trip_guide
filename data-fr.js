window.travelData = window.travelData || {};
var travelData = window.travelData;
travelData["fr"] = {
  "badge": "Guide pratique pour un premier voyage en Corée",
  "heroTitle": "Ressentez l'énergie de la Corée",
  "heroSubtitle": "Applications indispensables, transports, culture et conseils pratiques pour votre premier séjour en Corée du Sud.",
  "searchPlaceholder": "Rechercher des conseils (ex. : métro, supérette, coréen, toilettes, douane)...",
  "readMore": "Lire le guide complet",
  "footer": "© 2026 Korisky Trip Guide. Guide de voyage personnel pour la Corée du Sud.",
  "footerCopyright": "All rights reserved. Le contenu et les guides de ce site personnel sont protégés par le droit d'auteur.",
  "footerInquiryLabel": "Sponsoring et partenariats :",
  "navTips": "Conseils voyage",
  "navPlanner": "Change · Itinéraires · Budget",
  "navDestinations": "Itinéraires par région",
  "categories": [
    {
      "id": "all",
      "name": "Tout voir"
    },
    {
      "id": "apps",
      "name": "Applis utiles"
    },
    {
      "id": "transport",
      "name": "Transports et paiement"
    },
    {
      "id": "convenience",
      "name": "Services pratiques"
    },
    {
      "id": "korean",
      "name": "Coréen essentiel"
    },
    {
      "id": "food",
      "name": "Repas et culture"
    },
    {
      "id": "entry",
      "name": "Entrée / Visa / Douane"
    },
    {
      "id": "emergency",
      "name": "Urgences et connexion"
    }
  ],
  "tips": [
    {
      "id": 1,
      "category": "apps",
      "badge": "Essentiel",
      "title": "Utiliser Naver Map ou KakaoMap plutôt que Google Maps",
      "summary": "En Corée du Sud, l'itinéraire piéton et la navigation sur Google Maps sont limités par la réglementation.",
      "detail": "Installez Naver Map ou KakaoMap avant votre arrivée. Vous y trouverez des options d'affichage en langues étrangères, les horaires de métro en temps réel et les sorties utiles pour les correspondances.",
      "ctaLabel": "Voir les liens des cartes",
      "image": "./images/tip-map.png",
      "links": [
        {
          "label": "Ouvrir Naver Map",
          "url": "https://map.naver.com/"
        },
        {
          "label": "Ouvrir KakaoMap",
          "url": "https://map.kakao.com/"
        }
      ]
    },
    {
      "id": 2,
      "category": "transport",
      "badge": "Carte transport",
      "title": "Où acheter et obtenir T-money et WOWPASS à l'aéroport",
      "summary": "Métro, bus et supérettes avec une seule carte ! Repérez les points d'achat et bornes à l'aéroport.",
      "detail": "Vous pouvez acheter une carte T-money et la recharger en espèces au niveau des arrivées (1er étage) ou dans les supérettes du sous-sol B1 (CU, GS25, 7-Eleven), ou utiliser les bornes WOWPASS pour combiner change de devises et paiement transport.",
      "ctaLabel": "Voir les emplacements",
      "image": "./images/tip-tmoney.png",
      "locationGuide": {
        "heading": "Emplacements à l'aéroport d'Incheon par niveau",
        "items": [
          {
            "tag": "WOWPASS T1",
            "place": "Terminal 1 · B1 devant les portillons AREX & 1F Arrivées",
            "desc": "Bornes orange près des portillons du train omnibus et vers les portes 7–8 au 1er étage"
          },
          {
            "tag": "WOWPASS T2",
            "place": "Terminal 2 · B1 Centre de transport",
            "desc": "Situé dans le centre de transport en face des portillons de l'Airport Railroad"
          },
          {
            "tag": "T-money",
            "place": "1F Arrivées et supérettes B1 (CU · GS25 · 7-Eleven)",
            "desc": "Achat en caisse 24h/24 et recharge en espèces aux distributeurs dans les stations de métro"
          }
        ]
      },
      "links": [
        {
          "label": "Carte officielle WOWPASS",
          "url": "https://www.wowpass.io/locations"
        },
        {
          "label": "Infos officielles T-money",
          "url": "https://pay.tmoney.co.kr/"
        },
        {
          "label": "Plan des terminaux d'Incheon",
          "url": "https://www.airport.kr/ap_ko/1461/subview.do"
        }
      ]
    },
    {
      "id": 11,
      "category": "convenience",
      "badge": "Supérettes · Espèces",
      "title": "Caisses automatiques en supérette, espèces et gestion des déchets",
      "summary": "Fonctionnement des caisses libre-service, moments où l'espèce aide et consignes sur les poubelles.",
      "detail": "Les bornes en libre-service sont fréquentes chez CU, GS25 et 7-Eleven : scannez le code-barres puis réglez par carte ou espèces. Du liquide en KRW reste pratique pour recharger sa carte de transport, dans les marchés traditionnels ou petits commerces. Comme les poubelles de rue sont rares en centre-ville, gardez gobelets et emballages jusqu'à l'hébergement ou une station.",
      "ctaLabel": "Voir les conseils supérette",
      "image": "./images/tip-convenience-cash.png",
      "locationGuide": {
        "heading": "Repères supérette, espèces et déchets",
        "items": [
          {
            "tag": "Caisse auto",
            "place": "Scanner le code-barres → Choisir le paiement → Carte ou espèces",
            "desc": "Demandez de l'aide au personnel si le scan hésite ou si l'écran est flou."
          },
          {
            "tag": "Espèces (KRW)",
            "place": "Recharge transport · Marchés traditionnels · Petits restaurants",
            "desc": "Vérifiez les frais éventuels et le choix de devise lors d'un retrait au distributeur."
          },
          {
            "tag": "Poubelles",
            "place": "Peu de corbeilles sur les trottoirs animés",
            "desc": "Emportez vos contenants jusqu'à votre hébergement ou aux poubelles des gares/stations."
          }
        ]
      }
    },
    {
      "id": 12,
      "category": "convenience",
      "badge": "Bagages · Arrivée",
      "title": "Consignes de bagages, arrivée à l'hébergement et tri",
      "summary": "Garder ses valises les jours de transfert (consignes de gare/station, réception) et règles d'hébergement.",
      "detail": "Avant l'enregistrement ou après le départ, les consignes des grandes gares et stations de métro ou la réception de l'hébergement facilitent les déplacements. Gardez passeport, argent et appareils sur vous, et respectez les horaires d'arrivée/départ ainsi que le tri des déchets.",
      "ctaLabel": "Voir bagages et arrivée",
      "image": "./images/tip-convenience.png",
      "locationGuide": {
        "heading": "Points clés bagages et hébergement",
        "items": [
          {
            "tag": "Bagages",
            "place": "Consignes métro/KTX · Réception de l'hébergement",
            "desc": "Ne laissez jamais d'objets de valeur dans une consigne."
          },
          {
            "tag": "Arrivée/Départ",
            "place": "Souvent arrivée vers 15h · départ vers 11h",
            "desc": "Prévenez l'établissement ou l'hôte à l'avance en cas d'arrivée tardive."
          },
          {
            "tag": "Tri sélectif",
            "place": "Ordures ménagères · Recyclables · Déchets alimentaires",
            "desc": "Suivez les consignes affichées dans les hanoks ou locations meublées."
          }
        ]
      }
    },
    {
      "id": 13,
      "category": "korean",
      "badge": "Coréen essentiel",
      "title": "Expressions coréennes utiles sur le terrain",
      "summary": "Saluer, s'excuser, commander, demander l'addition, ajuster le piment, emporter, toilettes et photo.",
      "detail": "Quelques mots polis en coréen rendent les échanges plus fluides au restaurant, au café ou en visite.",
      "ctaLabel": "Voir la fiche d'expressions",
      "image": "./images/tip-korean.png",
      "phraseSheet": {
        "heading": "Cartes de coréen par situation",
        "items": [
          {
            "scene": "Salutation",
            "kr": "안녕하세요",
            "pron": "Annyeonghaseyo",
            "meaning": "Bonjour (Hello)",
            "tip": "Formule polie de base en entrant dans un commerce ou en s'adressant à quelqu'un."
          },
          {
            "scene": "S'excuser",
            "kr": "죄송합니다",
            "pron": "Joesonghamnida",
            "meaning": "Je suis désolé / Pardon (I'm sorry / Excuse me)",
            "tip": "Utile en cas de bousculade, de passage étroit ou pour demander indulgence."
          },
          {
            "scene": "Commander",
            "kr": "주문할게요",
            "pron": "Jumunhalgeyo",
            "meaning": "Je voudrais commander (I'd like to order)",
            "tip": "Pratique pour appeler le service ou lancer sa commande à table ou au comptoir."
          },
          {
            "scene": "L'addition",
            "kr": "계산해 주세요",
            "pron": "Gyesanhae juseyo",
            "meaning": "L'addition, s'il vous plaît (Bill / Check, please)",
            "tip": "À utiliser à la caisse ou en demandant à régler."
          },
          {
            "scene": "Moins épicé",
            "kr": "맵지 않게 해 주세요",
            "pron": "Maepji anhge hae juseyo",
            "meaning": "Pas trop épicé, s'il vous plaît (Not spicy, please)",
            "tip": "Recommandé pour les soupes, nouilles, tteokbokki ou plats en sauce."
          },
          {
            "scene": "À emporter",
            "kr": "포장해 주세요",
            "pron": "Pojanghae juseyo",
            "meaning": "À emporter / Emballer ceci (For takeout / Pack this)",
            "tip": "Pour une boisson, une pâtisserie à emporter ou des restes à faire emballer."
          },
          {
            "scene": "Toilettes",
            "kr": "화장실 어디예요?",
            "pron": "Hwajangsil eodiyeyo?",
            "meaning": "Où sont les toilettes ? (Where is the restroom?)",
            "tip": "Directement utile dans une gare, un centre commercial ou un restaurant."
          },
          {
            "scene": "Photo",
            "kr": "사진 찍어 주실 수 있나요?",
            "pron": "Sajin jjigeo jusil su innayo?",
            "meaning": "Pourriez-vous prendre une photo ? (Could you take a photo?)",
            "tip": "Formule polie en tendant son téléphone ou appareil sur un lieu de visite."
          }
        ]
      }
    },
    {
      "id": 3,
      "category": "food",
      "badge": "Repas · Culture · Toilettes",
      "title": "Usages au restaurant, au café, en hébergement et toilettes",
      "summary": "Pas de pourboire, commande souvent pour 2 en grillade/fondue, retrait des chaussures et codes d'accès.",
      "detail": "Il n'y a pas de culture du pourboire en Corée, et les accompagnements sont souvent demandés via un bouton d'appel ou un comptoir libre-service. Certaines grillades ou marmites demandent un minimum de 2 parts : en solo, les snacks/kimbap, soupes-riz (gukbap), bols de riz ou aires de restauration sont plus simples. Vérifiez si l'on retire ses chaussures dans un hanok ou une chambre, et notez que certains toilettes d'immeuble ont un code parfois imprimé sur le ticket.",
      "ctaLabel": "Voir usages et toilettes",
      "image": "./images/tip-food.png",
      "locationGuide": {
        "heading": "Repères repas, hébergement et toilettes",
        "items": [
          {
            "tag": "Repas/Solo",
            "place": "Pas de pourboire · Bouton d'appel · Minimum 2 parts fréquent",
            "desc": "En solo, privilégiez kimbap/snacks, gukbap/kal-guksu, donburi ou food court."
          },
          {
            "tag": "Café/Séjour",
            "place": "Bornes de commande · Durée d'occupation · Chaussures",
            "desc": "Vérifiez s'il faut retirer ses chaussures à l'entrée d'un hanok ou d'une pièce."
          },
          {
            "tag": "Toilettes",
            "place": "Hommes/Femmes · Code d'accès · Équipements",
            "desc": "Le code de la porte des toilettes d'un immeuble figure parfois sur le reçu."
          }
        ]
      }
    },
    {
      "id": 14,
      "category": "entry",
      "badge": "Entrée · Visa · Douane",
      "title": "Formalités d'entrée, visa, douane et détaxe",
      "summary": "Contrôles d'arrivée, passeport à portée de main, visa de séjour, douane et achats Tax-Free.",
      "detail": "Vérifiez les conditions de visa et d'entrée selon votre nationalité avant le départ, et gardez votre passeport en sécurité pour la détaxe (Tax-Free) ou l'enregistrement à l'hôtel. En douane, respectez les articles interdits ou à déclarer ainsi que les franchises.",
      "ctaLabel": "Voir entrée et douane",
      "image": "./images/tip-entry.png",
      "locationGuide": {
        "heading": "Repères d'entrée, de visa et de douane",
        "items": [
          {
            "tag": "Arrivée",
            "place": "Contrôle frontalier & vérification d'identité/passeport",
            "desc": "Conservez soigneusement votre passeport pour les démarches de détaxe et l'hébergement."
          },
          {
            "tag": "Visa",
            "place": "Vérifier exemption, autorisation ou visa avant le départ",
            "desc": "Confirmez la catégorie et la durée de séjour autorisées avant de réserver."
          },
          {
            "tag": "Douane & Tax-Free",
            "place": "Déclaration des articles restreints et limites d'exonération",
            "desc": "Renseignez-vous sur les denrées animales/végétales ou objets soumis à déclaration."
          }
        ]
      },
      "links": [
        {
          "label": "Douanes coréennes (Korea Customs)",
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
      "badge": "Train aéroport",
      "title": "Aéroport d'Incheon → Séoul : AREX Express vs Omnibus",
      "summary": "Comparez le train direct et le train omnibus depuis le centre de transport au sous-sol B1.",
      "detail": "Suivez les panneaux « Airport Railroad » au niveau B1. L'Express relie sans arrêt la gare de Séoul en 43 minutes ; l'All-Stop dessert notamment l'aéroport de Gimpo, Hongdae et DMC.",
      "ctaLabel": "Comparer les arrêts",
      "image": "./images/tip-arex.png",
      "comparison": {
        "heading": "Train Express vs Train All-Stop",
        "express": {
          "title": "Train Express",
          "tag": "43 min · Sans arrêt",
          "meta": "Places assignées · Couleur orange",
          "stops": "Arrêts : Terminaux 1/2 d'Incheon ↔ Gare de Séoul en direct (sans arrêt intermédiaire)."
        },
        "allStop": {
          "title": "Train All-Stop (Omnibus)",
          "tag": "~66 min · 14 gares",
          "meta": "Carte T-money · Couleur bleue",
          "stops": "Arrêts : Terminaux 1/2 d'Incheon, Unseo, Geomam, Gyeyang, Gimpo Airport, Magongnaru, DMC, Hongdae, Gongdeok, Gare de Séoul, etc."
        }
      },
      "links": [
        {
          "label": "Site officiel AREX",
          "url": "https://www.arex.or.kr/"
        }
      ]
    },
    {
      "id": 5,
      "category": "apps",
      "badge": "Traduction et taxi",
      "title": "Utiliser Papago, Kakao T et Uber en Corée",
      "summary": "Traduisez les menus avec Papago et commandez un taxi via Kakao T ou Uber.",
      "detail": "La fonction image de Papago permet de lire rapidement les menus en coréen. En Corée, Uber s'appuie sur les taxis locaux et accepte souvent des comptes et cartes étrangers.",
      "ctaLabel": "Liens Papago, Kakao T et Uber",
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
      "badge": "Assistance 24h/24",
      "title": "Ligne d'assistance touristique 1330",
      "summary": "Interprétation multilingue gratuite 24h/24, renseignements touristiques et signalements.",
      "detail": "Composez le 1330 en Corée en cas de barrière de la langue ou d'orientation difficile. Pour les urgences : police au 112, pompiers et ambulance au 119.",
      "ctaLabel": "Site de l'office du tourisme",
      "image": "./images/tip-1330.png",
      "links": [
        {
          "label": "Visit Korea (multilingue)",
          "url": "https://english.visitkorea.or.kr/"
        }
      ]
    },
    {
      "id": 7,
      "category": "emergency",
      "badge": "Étape 1 · Connexion",
      "title": "Première étape à l'arrivée : eSIM, carte SIM ou Wi-Fi de poche",
      "summary": "Emplacements des comptoirs SKT, KT et LG U+ aux arrivées d'Incheon et numéros d'assistance.",
      "detail": "1) eSIM : achat en ligne avant le départ puis activation par QR code sur le Wi-Fi de l'aéroport. 2) Carte SIM physique : présentation du passeport aux comptoirs SKT, KT ou LG U+. 3) Wi-Fi de poche : pratique en groupe, à restituer au départ.",
      "ctaLabel": "Comptoirs et contacts opérateurs",
      "image": "./images/tip-sim.png",
      "locationGuide": {
        "heading": "Opérateurs à l'aéroport d'Incheon (SKT · KT · LG U+)",
        "items": [
          {
            "tag": "SK Telecom",
            "place": "T1 1F Arrivées (près sorties 2–3 et 12–13) / T2 1F",
            "desc": "Assistance roaming : +82-2-6343-9000"
          },
          {
            "tag": "KT Roaming",
            "place": "T1 1F Arrivées (près sorties 4–5 et 9–10) / T2 1F",
            "desc": "Assistance roaming : +82-2-2190-0901"
          },
          {
            "tag": "LG U+",
            "place": "T1 1F Arrivées (près sorties 6–8 et 10–11) / T2 1F",
            "desc": "Assistance roaming : +82-1544-0010"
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
      "badge": "Étape 2 · Bus aéroport",
      "title": "Bus limousine d'Incheon : lignes, numéros et quais",
      "summary": "Liaisons directes depuis le 1er étage vers Séoul (Myeongdong, Hongdae, Gangnam) et d'autres villes.",
      "detail": "Achetez votre billet pour la destination choisie au guichet intérieur ou aux bornes extérieures du 1er étage, puis rejoignez le quai indiqué. Le chauffeur range les bagages en soute.",
      "ctaLabel": "Voir lignes et quais",
      "image": "./images/tip-bus.png",
      "locationGuide": {
        "heading": "Principaux numéros de bus et quais T1 1F",
        "items": [
          {
            "tag": "6001 / 6015",
            "place": "Séoul Myeongdong · Euljiro · Dongdaemun",
            "desc": "Quais T1 1F 5B / 11B · Fréquence environ toutes les 15–20 min"
          },
          {
            "tag": "6002",
            "place": "Séoul Hongdae · Sinchon · Jongno",
            "desc": "Quai T1 1F 5B · Accès direct au quartier de Hongdae"
          },
          {
            "tag": "6009 / 6000",
            "place": "Séoul Gangnam · Garosu-gil · COEX",
            "desc": "Quais T1 1F 4A / 7A · Via l'axe Olympic-daero"
          },
          {
            "tag": "Bus interurbains",
            "place": "Busan · Daegu · Daejeon · Gyeongju · Sokcho, etc.",
            "desc": "Quais T1 1F portes 11–13 (réservation de siège conseillée)"
          }
        ]
      },
      "links": [
        {
          "label": "Itinéraires et quais bus Incheon",
          "url": "https://www.airport.kr/ap_ko/1504/subview.do"
        },
        {
          "label": "Bus interurbains (Bustago)",
          "url": "https://www.bustago.or.kr/"
        }
      ]
    },
    {
      "id": 10,
      "category": "transport",
      "badge": "Étape 2 · Location auto",
      "title": "Location de voiture à Incheon : comptoirs, sites et permis IDP",
      "summary": "Prise en charge au 1er étage (T1) et au B1 (T2) ! Permis international (IDP) original requis.",
      "detail": "Lors de la prise en charge, présentez généralement passeport, permis national et permis de conduire international (IDP) original conforme à la convention de Genève. Les versions numériques ou copies ne suffisent en général pas.",
      "ctaLabel": "Comptoirs et réservation",
      "image": "./images/tip-rentcar.png",
      "locationGuide": {
        "heading": "Comptoirs de location à l'aéroport d'Incheon",
        "items": [
          {
            "tag": "Terminal 1",
            "place": "1F Arrivées côté Est (près portes 13–14)",
            "desc": "Comptoirs Lotte Rent-a-Car et SK Rent-a-Car à l'aéroport"
          },
          {
            "tag": "Terminal 2",
            "place": "B1 Centre de transport (près halls Est/Ouest)",
            "desc": "Comptoirs location à proximité des accès train et bus"
          }
        ]
      },
      "links": [
        {
          "label": "Lotte Rent-a-Car",
          "url": "https://www.lotterentacar.net/hp/eng/reservation/index.do"
        },
        {
          "label": "SK Rent-a-Car",
          "url": "https://www.skcarrental.com/eng/"
        }
      ]
    }
  ],
  "fx": {
    "title": "Taux de change en direct → KRW (Won)",
    "subtitle": "Équivalent en won par unité de devise et convertisseur rapide",
    "converterLabel": "Convertisseur rapide en KRW",
    "amountPlaceholder": "Montant",
    "updatedPrefix": "Mise à jour :",
    "fallbackNote": "Taux de référence (secours en cas de délai réseau)",
    "currencies": {
      "USD": "Dollar américain (USD)",
      "EUR": "Euro (EUR)",
      "JPY": "Yen japonais (JPY)",
      "CNY": "Yuan chinois (CNY)",
      "THB": "Baht thaïlandais (THB)",
      "MXN": "Peso mexicain (MXN)",
      "BRL": "Réal brésilien (BRL)",
      "SAR": "Riyal saoudien (SAR)",
      "AED": "Dirham des ÉAU (AED)",
      "RUB": "Rouble russe (RUB)",
      "KZT": "Tenge kazakh (KZT)",
      "UZS": "Sum ouzbek (UZS)",
      "MNT": "Tugrik mongol (MNT)"
    }
  },
  "itineraries": {
    "sectionTitle": "Itinéraires par région",
    "sectionSubtitle": "Trajets quotidiens et tarifs estimés pour Séoul, Busan, Gangwon (Sokcho et côte Est), Jeju, Incheon (Songdo, Wolmido, Ganghwa), Gyeonggi Nord, Gyeonggi Est (Gapyeong, Yangpyeong), Gyeonggi Sud (Yongin), Jeolla (Jeonju) et Daejeon.",
    "openBtn": "Voir le détail jour par jour",
    "transitLabel": "Transports et accès",
    "fareLabel": "Tarif estimé",
    "plans": [
      {
        "id": "seoul-4d",
        "badge": "Séoul · 3 nuits 4 jours",
        "title": "Essentiel de Séoul en 3 nuits et 4 jours",
        "summary": "Un itinéraire de base entre Gyeongbokgung, Bukchon, Insadong, Namsan/fleuve Han, Hongdae et Myeongdong.",
        "image": "./images/city-seoul.png",
        "days": [
          {
            "day": "Jour 1",
            "title": "Arrivée à Incheon · Carte transport · Myeongdong",
            "detail": "Arrivée à l'aéroport → SIM/eSIM et carte transport → trajet vers Séoul en AREX ou bus → découverte de Myeongdong.",
            "transit": "AREX All-Stop ou bus aéroport (6001, 6015) + métro ligne 4 station Myeongdong",
            "oneWayFare": "AREX+métro ~₩4,750 / bus aéroport ~₩17,000",
            "image": "./images/seoul-day1-myeongdong.gif"
          },
          {
            "day": "Jour 2",
            "title": "Gyeongbokgung · Village hanok de Bukchon · Insadong/Ikseon-dong",
            "detail": "Visite matinale de Gyeongbokgung → ruelles de Bukchon et pause café à Ikseon-dong → salons de thé et boutiques d'Insadong.",
            "transit": "Métro ligne 3 (Gyeongbokgung, Anguk) ou bus urbains (109, 171, 272)",
            "oneWayFare": "~₩1,400–₩1,550",
            "image": "./images/seoul-day2-gyeongbokgung.gif"
          },
          {
            "day": "Jour 3",
            "title": "Quartier de Hongdae · Fleuve Han ou N Seoul Tower",
            "detail": "Boutiques et repas à Hongdae → promenade au bord du fleuve Han ou vue nocturne depuis N Seoul Tower.",
            "transit": "Métro ligne 2 (Hongik Univ.) + ligne 4 (Myeongdong) ou navettes Namsan (01A, 01B)",
            "oneWayFare": "~₩1,550–₩1,650",
            "image": "./images/seoul-day3-namsan-hanriver.gif"
          },
          {
            "day": "Jour 4",
            "title": "Balade à Seongsu-dong · Départ vers l'aéroport",
            "detail": "Cafés et pop-ups à Seongsu-dong puis trajet vers l'aéroport d'Incheon en AREX ou bus limousine.",
            "transit": "Métro ligne 2 (Seongsu) → AREX ou bus limousine aéroport",
            "oneWayFare": "~₩4,750–₩17,000",
            "image": "./images/seoul-day4-seongsu.gif"
          }
        ]
      },
      {
        "id": "busan-3d",
        "badge": "Busan · 2 nuits 3 jours",
        "title": "Mer et ambiance de Busan en 2 nuits et 3 jours",
        "summary": "Train côtier Blue Line Park à Haeundae, village culturel de Gamcheon, marché de Jagalchi et Gwangalli.",
        "image": "./images/city-busan.png",
        "days": [
          {
            "day": "Jour 1",
            "title": "Trajet vers Busan · Haeundae et Blue Line Park",
            "detail": "Arrivée à Busan en KTX ou avion → train côtier entre Mipo et Cheongsapo et balade à Haeundae.",
            "transit": "KTX (Gare de Séoul→Gare de Busan) + métro ligne 2 (Haeundae) ou bus express (1003)",
            "oneWayFare": "KTX classe standard aller simple ~₩54,400 / métro-bus urbain ~₩1,500–₩2,100",
            "image": "./images/busan-day1-haeundae.gif"
          },
          {
            "day": "Jour 2",
            "title": "Village de Gamcheon · Jagalchi et place BIFF",
            "detail": "Ruelles colorées de Gamcheon → fruits de mer à Jagalchi et ambiance gourmande à Nampo-dong.",
            "transit": "Métro ligne 1 (Jagalchi) + minibus locaux (Saha 1-1, Seo-gu 2, 2-2)",
            "oneWayFare": "~₩1,500–₩1,600",
            "image": "./images/busan-day2-gamcheon.gif"
          },
          {
            "day": "Jour 3",
            "title": "Vue mer à Gwangalli · Retour ou départ",
            "detail": "Pause café face au pont Gwangan → trajet vers la gare de Busan (KTX) ou l'aéroport de Gimhae.",
            "transit": "Métro ligne 2 (Gwangan) ou métro léger Busan–Gimhae",
            "oneWayFare": "~₩1,500–₩2,100",
            "image": "./images/busan-day3-gwangalli.gif"
          }
        ]
      },
      {
        "id": "gangwon-3d",
        "badge": "Gangwon (Sokcho · Côte Est) · 2 nuits 3 jours",
        "title": "Sokcho et côte Est du Gangwon en 2 nuits et 3 jours",
        "summary": "Plages de la côte Est, marché central de Sokcho, paysages du Seoraksan et trajets côtiers.",
        "image": "./images/city-gangwon.png",
        "days": [
          {
            "day": "Jour 1",
            "title": "Plage de Sokcho · Yeonggeumjeong · Marché central de Sokcho",
            "detail": "Marche le long de la plage de Sokcho → point de vue marin de Yeonggeumjeong → spécialités au marché central de Sokcho.",
            "transit": "Bus interurbain/express vers Sokcho + bus urbains de Sokcho (7, 7-1, 9, 9-1)",
            "oneWayFare": "Bus urbain Sokcho avec carte ~₩1,530 (espèces ₩1,700)",
            "image": "./images/gangwon-day1-sokcho-beach.gif"
          },
          {
            "day": "Jour 2",
            "title": "Parc national de Seoraksan et déplacement côtier",
            "detail": "Téléphérique de Gwongeumseong ou sentier au Seoraksan → déplacement sur l'axe côtier.",
            "transit": "Bus urbain Sokcho (7 ou 7-1 vers Seoraksan / côte Est)",
            "oneWayFare": "~₩1,530–₩2,500",
            "image": "./images/gangwon-day2-seoraksan.gif"
          },
          {
            "day": "Jour 3",
            "title": "Matinée face à la mer de l'Est · Retour",
            "detail": "Café face à la mer le matin → trajet vers la gare routière pour le retour.",
            "transit": "Bus urbain Sokcho (7, 7-1) → gare routière interurbaine/express de Sokcho",
            "oneWayFare": "Avec carte ~₩1,530",
            "image": "./images/gangwon-day3-east-coast-morning.gif"
          }
        ]
      },
      {
        "id": "jeju-4d",
        "badge": "Jeju · 3 nuits 4 jours",
        "title": "Nature et littoral de Jeju en 3 nuits et 4 jours",
        "summary": "Seongsan Ilchulbong, sentiers et cafés côtiers, porc noir et douceurs aux agrumes.",
        "image": "./images/city-jeju.png",
        "days": [
          {
            "day": "Jour 1",
            "title": "Arrivée à Jeju et promenade côtière",
            "detail": "Arrivée à l'aéroport de Jeju → cafés de bord de mer et marche littorale.",
            "transit": "Bus urbains depuis l'aéroport de Jeju (séries 200·300) ou bus aéroport (600, 800)",
            "oneWayFare": "Bus ordinaire avec carte ~₩1,150 / bus aéroport ~₩1,300–₩5,500",
            "image": "./images/jeju-day1-jeju-coast.gif"
          },
          {
            "day": "Jour 2",
            "title": "Seongsan Ilchulbong et est de Jeju",
            "detail": "Balade autour de Seongsan Ilchulbong → Seopjikoji et littoral Est.",
            "transit": "Bus tronc/express de Jeju (111, série 210 vers Seongsan)",
            "oneWayFare": "Ordinaire ~₩1,150 / express ~₩2,000–₩3,000",
            "image": "./images/jeju-day2-seongsan-ilchulbong.gif"
          },
          {
            "day": "Jour 3",
            "title": "Sentiers/thé et coucher de soleil à l'Ouest",
            "detail": "Marche sur un oreum ou musée du thé → coucher de soleil sur la côte Ouest et porc noir grillé.",
            "transit": "Bus urbains/express de Jeju (séries 150·250) ou bus aéroport 600",
            "oneWayFare": "~₩1,150–₩4,500",
            "image": "./images/jeju-day3-jeju-sunset.gif"
          },
          {
            "day": "Jour 4",
            "title": "Marché traditionnel de Dongmun · Départ de l'aéroport de Jeju",
            "detail": "En-cas aux agrumes et souvenirs au marché de Dongmun puis départ vers l'aéroport international de Jeju.",
            "transit": "Bus urbains de Jeju près de Dongmun → aéroport international de Jeju",
            "oneWayFare": "Avec carte ~₩1,150 (espèces ₩1,200)",
            "image": "./images/jeju-day4-dongmun-market.gif"
          }
        ]
      },
      {
        "id": "incheon-ganghwa-1n2d",
        "badge": "Incheon · 1 nuit 2 jours",
        "title": "Incheon (Songdo · Wolmido) + Ganghwa en 1 nuit 2 jours",
        "summary": "Jour 1 à Songdo Central Park, Chinatown et Wolmido ; Jour 2 sur l'île de Ganghwa (temple Jeondeungsa et mont Mani).",
        "image": "./images/incheon-day1-songdo-chinatown.gif",
        "days": [
          {
            "day": "Jour 1",
            "title": "Songdo Central Park · Chinatown · Littoral de Wolmido",
            "detail": "Chinatown, Songwol-dong et berges de Songdo Central Park → promenade maritime et grande roue à Wolmido → nuit vers Incheon ou l'accès à Ganghwa.",
            "transit": "Métro ligne 1 (Incheon), métro d'Incheon ligne 1 (Central Park) et bus urbains d'Incheon",
            "oneWayFare": "Métro/bus urbain ~₩1,400–₩1,650 / taxi local ~₩7,000–₩18,000",
            "image": "./images/incheon-day1-songdo-chinatown.gif"
          },
          {
            "day": "Jour 2",
            "title": "Daeungjeon de Jeondeungsa · Mont Mani à Ganghwa → Retour",
            "detail": "Trajet vers Ganghwa → visite de Daeungjeon au temple Jeondeungsa → marche sur les sentiers du mont Mani puis retour. Les bus étant espacés sur l'île, la voiture de location ou le taxi local est pratique.",
            "transit": "Bus interurbain/métropolitain ou voiture de location + taxi/véhicule sur l'île de Ganghwa",
            "oneWayFare": "Bus interurbain/métropolitain ~₩2,500–₩5,500 / taxi sur Ganghwa ~₩10,000–₩25,000 / location voiture ~₩45,000–₩80,000/jour",
            "image": "./images/incheon-ganghwa-jeondeungsa-daeungjeon.gif"
          }
        ]
      },
      {
        "id": "incheon-ganghwa-2n3d",
        "badge": "Incheon · 2 nuits 3 jours",
        "title": "Incheon ville et côte + Ganghwa tranquille en 2 nuits 3 jours",
        "summary": "Un rythme détendu entre Songdo, Wolmido et Ganghwa (Jeondeungsa, mont Mani) sur 2 nuits et 3 jours.",
        "image": "./images/incheon-day2-seaside-airport.gif",
        "days": [
          {
            "day": "Jour 1",
            "title": "Songdo Central Park et Chinatown",
            "detail": "Repas et balade à Chinatown → lumières du soir au bord de l'eau à Songdo Central Park → nuit à Incheon.",
            "transit": "Métro ligne 1, métro d'Incheon ligne 1 ou bus urbains",
            "oneWayFare": "~₩1,400–₩1,650",
            "image": "./images/incheon-day1-songdo-chinatown.gif"
          },
          {
            "day": "Jour 2",
            "title": "Littoral de Wolmido → Temple Jeondeungsa à Ganghwa",
            "detail": "Promenade en bord de mer à Wolmido puis cap sur Ganghwa → visite de Daeungjeon à Jeondeungsa et pause café/littoral → nuit à Ganghwa.",
            "transit": "Bus urbains (2, 15, 45, etc.) et bus vers Ganghwa ou voiture de location",
            "oneWayFare": "Bus ~₩1,500–₩5,000 / taxi local Ganghwa ~₩10,000–₩25,000",
            "image": "./images/incheon-ganghwa-jeondeungsa-daeungjeon.gif"
          },
          {
            "day": "Jour 3",
            "title": "Marche au mont Mani à Ganghwa · Retour",
            "detail": "Balade sur le mont Mani pour clore le séjour → retour vers l'aéroport d'Incheon, Séoul ou la région capitale.",
            "transit": "Bus/taxi à Ganghwa ou voiture de location → correspondance AREX ou bus interurbain/métropolitain",
            "oneWayFare": "Bus ~₩1,500–₩5,500 / location voiture ~₩45,000–₩80,000/jour équivalent",
            "image": "./images/incheon-ganghwa-manisan.gif"
          }
        ]
      },
      {
        "id": "gyeonggi-bukbu-2n3d",
        "badge": "Gyeonggi Nord · 2 nuits 3 jours",
        "title": "Nord du Gyeonggi sans précipitation en 2 nuits 3 jours",
        "summary": "Relier Goyang, Paju, Dongducheon et Pocheon à un rythme souple sur 2 nuits et 3 jours.",
        "image": "./images/gyeonggi-bukbu-haengjusanseong-sunset.gif",
        "days": [
          {
            "day": "Jour 1",
            "title": "Goyang (lac d'Ilsan · Haengjusanseong) · Départ vers Paju",
            "detail": "Balade autour du lac d'Ilsan → vue coucher de soleil à Haengjusanseong → Paju Book City et parc Imjingak Pyeonghwa Nuri → nuit à Paju ou Goyang.",
            "transit": "Métro/train, bus ou voiture de location",
            "oneWayFare": "Métro/bus ~₩2,000–₩4,000 / taxi local ~₩10,000–₩20,000",
            "image": "./images/gyeonggi-bukbu-haengjusanseong-sunset.gif"
          },
          {
            "day": "Jour 2",
            "title": "Trajet Paju → Dongducheon → Pocheon",
            "detail": "Départ de Paju (avec détour possible vers le pont suspendu de Majang) → Nijimori Studio à Dongducheon → Pocheon et visite de Pocheon Art Valley → nuit à Pocheon.",
            "transit": "Voiture de location (48–72h souvent ~₩90,000–₩250,000 + carburant/péages) ou bus + taxis locaux",
            "oneWayFare": "Location voiture ~₩45,000–₩85,000/jour équivalent / taxis locaux ~₩12,000–₩25,000 par trajet",
            "image": "./images/pocheon-art-valley.gif"
          },
          {
            "day": "Jour 3",
            "title": "Pocheon Terra Fantasia · Retour",
            "detail": "Visite de Pocheon Terra Fantasia et pause café → retour vers Séoul ou la région capitale.",
            "transit": "Restitution du véhicule ou bus interurbain/métropolitain + taxi à Pocheon",
            "oneWayFare": "Bus interurbain/métropolitain ~₩4,000–₩7,000 / taxi Pocheon ~₩12,000–₩25,000",
            "image": "./images/pocheon-terra-fantasia.gif"
          }
        ]
      },
      {
        "id": "gapyeong-1n2d",
        "badge": "Gyeonggi Est · Gapyeong 1N2D",
        "title": "Gapyeong : île de Nami, camping et arboretum en 1 nuit 2 jours",
        "summary": "Un séjour d'une nuit et deux jours à Gapyeong associant balades sur l'île de Nami, camping et sentiers d'arboretum.",
        "image": "./images/gyeonggi-dongbu-thumbnail.gif",
        "days": [
          {
            "day": "Jour 1",
            "title": "Arrivée à Gapyeong · Île de Nami · Détente au camping",
            "detail": "Arrivée à Gapyeong -> promenade au bord de l'eau et en forêt sur l'île de Nami -> installation au camping de Gapyeong (ou glamping/hébergement) et soirée calme.",
            "transit": "Ligne Gyeongchun / ITX-Cheongchun ou bus interurbain/métropolitain + taxi local ou voiture de location",
            "oneWayFare": "Train/bus ~₩2,000–₩7,000 / taxi local ~₩10,000–₩25,000 / location voiture ~₩45,000–₩85,000/jour",
            "image": "./images/gapyeong-nami-island.gif"
          },
          {
            "day": "Jour 2",
            "title": "Balade à l'arboretum de Gapyeong · Retour",
            "detail": "Marche matinale et nature dans un arboretum de Gapyeong -> café et déjeuner avant le retour vers Séoul ou la région capitale.",
            "transit": "Voiture de location ou bus/taxi local à Gapyeong -> correspondance ligne Gyeongchun ou bus",
            "oneWayFare": "Bus/taxi selon tronçon ~₩2,000–₩25,000 / location voiture ~₩45,000–₩85,000/jour équivalent",
            "image": "./images/gapyeong-arboretum-camping.gif"
          }
        ]
      },
      {
        "id": "gapyeong-2n3d",
        "badge": "Gyeonggi Est · Gapyeong 2N3D",
        "title": "Gapyeong : île de Nami, arboretum et camping en 2 nuits 3 jours",
        "summary": "Escapade posée de deux nuits et trois jours à Gapyeong entre île de Nami, arboretum et séjour en camping.",
        "image": "./images/gyeonggi-dongbu-thumbnail.gif",
        "days": [
          {
            "day": "Jour 1",
            "title": "Arrivée à Gapyeong · Découverte de l'île de Nami · Arrivée",
            "detail": "Trajet vers Gapyeong -> allées et points photo sur l'île de Nami -> installation à l'hébergement et soirée paisible.",
            "transit": "Ligne Gyeongchun / ITX ou bus interurbain/métropolitain / voiture de location",
            "oneWayFare": "Train/bus ~₩2,000–₩7,500 / location voiture ~₩45,000–₩85,000/jour",
            "image": "./images/gapyeong-nami-island.gif"
          },
          {
            "day": "Jour 2",
            "title": "Arboretum de Gapyeong · Nuit en camping",
            "detail": "Promenade dans l'arboretum -> transfert vers un camping de Gapyeong pour profiter du grand air et de la soirée.",
            "transit": "Voiture de location conseillée, ou combinaison taxi local et bus régionaux à Gapyeong",
            "oneWayFare": "Taxi local ~₩10,000–₩25,000 / location voiture ~₩45,000–₩85,000/jour",
            "image": "./images/gapyeong-arboretum-camping.gif"
          },
          {
            "day": "Jour 3",
            "title": "Balade du matin et café · Retour",
            "detail": "Départ du camping ou de l'hébergement et pause dans un café près de l'eau ou de la forêt -> retour vers Séoul ou la région capitale.",
            "transit": "Restitution de la voiture ou train/bus via la gare ou la gare routière de Gapyeong",
            "oneWayFare": "Train/bus ~₩2,000–₩7,500",
            "image": "./images/gapyeong-arboretum-camping.gif"
          }
        ]
      },
      {
        "id": "yangpyeong-1n2d",
        "badge": "Gyeonggi Est · Yangpyeong 1N2D",
        "title": "Yangpyeong : piste cyclable du barrage de Paldang et pension en 1N2D",
        "summary": "Un itinéraire d'une nuit et deux jours à Yangpyeong avec la piste cyclable au bord de l'eau de Paldang à Yangpyeong et séjour en pension.",
        "image": "./images/gyeonggi-dongbu-thumbnail.gif",
        "days": [
          {
            "day": "Jour 1",
            "title": "Piste cyclable Paldang–Yangpyeong · Arrivée à la pension",
            "detail": "Sortie à vélo le long de l'eau depuis le barrage de Paldang vers Yangpyeong, puis installation dans une pension en bord de rivière ou de coteau pour se détendre.",
            "transit": "Ligne Gyeongui-Jungang / KTX ou bus/voiture + piste cyclable au bord de l'eau et taxi/navette/voiture jusqu'à la pension",
            "oneWayFare": "Train/bus ~₩2,000–₩6,500 / location vélo et taxi local en sus (taxi ~₩8,000–₩22,000)",
            "image": "./images/yangpyeong-paldang-bike.gif"
          },
          {
            "day": "Jour 2",
            "title": "Matinée calme à la pension et café · Retour",
            "detail": "Promenade autour de la pension et départ -> pause détente dans un café voisin avant de regagner Séoul ou la région capitale.",
            "transit": "Taxi/voiture ou ligne Gyeongui-Jungang/bus via la gare ou la gare routière de Yangpyeong",
            "oneWayFare": "Train/bus ~₩2,000–₩6,500 / taxi local ~₩8,000–₩22,000",
            "image": "./images/yangpyeong-paldang-bike.gif"
          }
        ]
      },
      {
        "id": "yongin-1n2d",
        "badge": "Gyeonggi Sud · Yongin 1N2D",
        "title": "Yongin : Village folklorique coréen et Everland en 1 nuit 2 jours",
        "summary": "Un itinéraire dédié d'une nuit et deux jours à Yongin associant hanoks et spectacles du Village folklorique coréen à une journée complète à Everland.",
        "image": "./images/yongin-thumbnai.png",
        "days": [
          {
            "day": "Jour 1",
            "title": "Balade au Village folklorique coréen · Arrivée à l'hôtel",
            "detail": "Explorez les ruelles de l'époque Joseon et les spectacles traditionnels, puis installez-vous dans un hôtel ou resort près de Giheung ou d'Everland.",
            "transit": "Correspondance ligne Bundang et bus régionaux + accès depuis la gare de Sanggal ou taxi local",
            "oneWayFare": "Bus/métro ~₩1,800–₩3,500 / taxi local en sus",
            "image": "./images/yongin-day1-folk-village.gif"
          },
          {
            "day": "Jour 2",
            "title": "Journée complète à Everland · Retour",
            "detail": "Profitez dès le matin des attractions, jardins et parades d'Everland avant de regagner Séoul ou la région capitale.",
            "transit": "Métro léger EverLine de Yongin + correspondance ligne Bundang/bus régional ou bus direct avec siège",
            "oneWayFare": "Transports en commun ~₩2,000–₩4,200",
            "image": "./images/yongin-day2-everland.gif"
          }
        ]
      },
      {
        "id": "jeolla-3d",
        "badge": "Jeolla (Jeonju) · 2 nuits 3 jours",
        "title": "Village hanok de Jeonju et gastronomie du Jeolla en 2 nuits 3 jours",
        "summary": "Village hanok de Jeonju, Gyeonggijeon, marché du Sud et saveurs du Jeolla.",
        "image": "./images/city-jeolla.png",
        "days": [
          {
            "day": "Jour 1",
            "title": "Balade dans le village hanok de Jeonju et bibimbap",
            "detail": "Flânerie parmi les toits de tuiles du village hanok de Jeonju → bibimbap de Jeonju et plats traditionnels du Jeolla.",
            "transit": "Depuis la gare de Jeonju bus 119 ou depuis la gare routière bus 79 → arrêt village hanok / cathédrale de Jeondong",
            "oneWayFare": "Carte transport ~₩1,650 (espèces ₩1,700)",
            "image": "./images/jeolla-day1-jeonju-hanok.gif"
          },
          {
            "day": "Jour 2",
            "title": "Gyeonggijeon · Cathédrale de Jeondong · Marché de nuit Nambu",
            "detail": "Visite de Gyeonggijeon et de la cathédrale de Jeondong → vue d'ensemble depuis Omokdae → stands et espace jeunes au marché Nambu.",
            "transit": "Bus urbains de Jeonju (79, 119, 508, etc.) ou taxi urbain",
            "oneWayFare": "Bus avec carte ~₩1,650 / taxi ~₩7,000–₩8,000",
            "image": "./images/jeolla-day2-nambu-night-market.gif"
          },
          {
            "day": "Jour 3",
            "title": "Salon de thé traditionnel et dernière étape gourmande",
            "detail": "Thé dans un salon en hanok → spécialités du Jeolla avant le trajet vers la gare ou le terminal.",
            "transit": "Bus urbains de Jeonju (79, 119) → gare de Jeonju ou gare routière",
            "oneWayFare": "Carte transport ~₩1,650",
            "image": "./images/jeolla-day3-hanok-tea.gif"
          }
        ]
      },
      {
        "id": "daejeon-2d",
        "badge": "Daejeon · 1 nuit 2 jours",
        "title": "Sungsimdang et centre historique de Daejeon en 1 nuit 2 jours",
        "summary": "Passage chez Sungsimdang, nouilles/tofu épicé au marché central et balade vers lac Daecheong ou parc urbain.",
        "image": "./images/city-daejeon.png",
        "days": [
          {
            "day": "Jour 1",
            "title": "Sungsimdang à Daejeon et repas au marché central",
            "detail": "Visite de la célèbre boulangerie Sungsimdang à Daejeon → kal-guksu ou dubu-duruchigi près du marché central.",
            "transit": "Métro de Daejeon ligne 1 (Jungangno, gare de Daejeon) ou bus urbains de Daejeon",
            "oneWayFare": "~₩1,400–₩1,550",
            "image": "./images/daejeon-day1-sungsimdang.gif"
          },
          {
            "day": "Jour 2",
            "title": "Parc urbain / lac Daecheong et retour",
            "detail": "Détente dans un parc en ville ou vers le lac Daecheong → retour depuis la gare de Daejeon ou le terminal.",
            "transit": "Bus urbains de Daejeon (101, 311, 606, etc.) et métro ligne 1",
            "oneWayFare": "~₩1,400–₩1,550",
            "image": "./images/daejeon-day2-daecheongho.gif"
          }
        ]
      }
    ]
  },
  "destinations": {
    "sectionTitle": "Itinéraires par région",
    "sectionSubtitle": "Consultez les itinéraires de Séoul, Busan, Gangwon, Jeju, Incheon (Songdo, Wolmido, Ganghwa), Gyeonggi Nord, Gyeonggi Est (Gapyeong, Yangpyeong), Gyeonggi Sud (Yongin), Jeolla et Daejeon.",
    "spots": []
  },
  "budget": {
    "sectionTitle": "Coût de la vie en Corée · Taxis par ville et budget",
    "sectionSubtitle": "Choisissez la durée, le rythme de dépenses et le transfert aéroport pour obtenir une estimation.",
    "daysLabel": "Durée du séjour (jours)",
    "styleLabel": "Style de dépenses quotidien",
    "transferLabel": "Transfert aéroport (aller-retour)",
    "currencyLabel": "Devise de conversion",
    "styles": {
      "budget": {
        "label": "Économique",
        "perDayKrw": 85000,
        "desc": "Snacks, poulet/menus simples, métro et bus"
      },
      "standard": {
        "label": "Équilibré",
        "perDayKrw": 155000,
        "desc": "Restaurants classiques, cafés, entrées et quelques taxis"
      },
      "comfort": {
        "label": "Confort",
        "perDayKrw": 260000,
        "desc": "Grillades/restaurants plus fréquents, shopping, taxis et activités"
      }
    },
    "transfers": {
      "allstop": {
        "label": "Train AREX All-Stop (aller-retour)",
        "krw": 9500
      },
      "express": {
        "label": "Train AREX Express (aller-retour)",
        "krw": 22000
      },
      "bus": {
        "label": "Bus limousine aéroport (aller-retour)",
        "krw": 34000
      }
    },
    "estimatedTotalKrw": "Budget total estimé (KRW)",
    "perDayAvg": "Repas, transport et visites / jour",
    "transferCostLabel": "Aller-retour aéroport",
    "priceBenchmarksTitle": "Repères de prix sur place",
    "benchmarks": [
      {
        "item": "Base métro / bus urbain",
        "price": "~₩1,400–₩1,550"
      },
      {
        "item": "Kimbap / snack / repas simple",
        "price": "₩8,000–₩13,000"
      },
      {
        "item": "Poulet frit entier (chaîne locale)",
        "price": "₩18,000–₩24,000"
      },
      {
        "item": "Café americano / latte",
        "price": "₩4,500–₩6,500"
      },
      {
        "item": "Samgyeopsal / grillade (par personne)",
        "price": "₩18,000–₩30,000"
      }
    ],
    "taxiSectionTitle": "Prise en charge taxi standard par ville (repère)",
    "taxiNote": "Basé sur le tarif de base des taxis standards (susceptible d'évoluer selon ajustements locaux et majoration nocturne).",
    "taxiFares": [
      {
        "region": "Séoul · Incheon · Busan",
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
