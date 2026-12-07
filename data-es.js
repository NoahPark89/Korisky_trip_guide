window.travelData = window.travelData || {};
var travelData = window.travelData;
travelData["es"] = {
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
      "badge": "CRÍTICO",
      "title": "Deja Google Maps — Usa Naver Map o KakaoMap",
      "summary": "En Corea del Sur, la navegación a pie y en coche de Google Maps es limitada por normativas locales.",
      "detail": "Descarga 'Naver Map' o 'KakaoMap' antes de llegar. Ambas tienen interfaz en inglés, horarios de metro en tiempo real y salidas exactas.",
      "ctaLabel": "Abrir enlaces de mapas",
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
      "badge": "TARJETA DE TRANSPORTE",
      "title": "Dónde comprar T-money y WOWPASS en el aeropuerto",
      "summary": "Un solo toque para metro, autobuses y tiendas de conveniencia. Revisa puntos en el aeropuerto.",
      "detail": "Compra una tarjeta T-money en tiendas de conveniencia (CU, GS25, 7-Eleven) y recárgala con efectivo en KRW. Si buscas cambio + transporte + prepago, usa un quiosco WOWPASS.",
      "ctaLabel": "Ver ubicaciones y mapa",
      "image": "./images/tip-tmoney.png",
      "locationGuide": {
        "heading": "Puntos de compra y emisión en el aeropuerto de Incheon",
        "items": [
          {
            "tag": "WOWPASS T1",
            "place": "Terminal 1 · B1 acceso AREX y 1.ª planta (llegadas)",
            "desc": "Quioscos naranjas cerca del tren AREX All-Stop y puertas 7–8."
          },
          {
            "tag": "WOWPASS T2",
            "place": "Terminal 2 · B1 centro de transporte",
            "desc": "Frente a los torniquetes del tren AREX."
          },
          {
            "tag": "T-money",
            "place": "1.ª planta y B1 tiendas de conveniencia (CU / GS25 / 7-Eleven)",
            "desc": "Venta 24 h en caja y recarga con efectivo en máquinas del metro."
          }
        ]
      },
      "links": [
        {
          "label": "Ubicaciones WOWPASS",
          "url": "https://www.wowpass.io/locations"
        },
        {
          "label": "Guía oficial T-money",
          "url": "https://pay.tmoney.co.kr/"
        },
        {
          "label": "Mapa del aeropuerto de Incheon",
          "url": "https://www.airport.kr/ap_en/1461/subview.do"
        }
      ]
    },
    {
      "id": 11,
      "category": "convenience",
      "badge": "TIENDAS 24H · EFECTIVO",
      "title": "Tiendas de conveniencia: autocobro, efectivo y basura",
      "summary": "Uso de cajas de autocobro, cuándo conviene llevar wones en efectivo y gestión de residuos.",
      "detail": "En CU, GS25 o 7-Eleven es común el autocobro: escanea el código, elige pago y acerca tarjeta o efectivo. Lleva algo de efectivo KRW para recargas o mercados, y guarda envoltorios o vasos hasta llegar al alojamiento o a papeleras de estación.",
      "ctaLabel": "Ver guía de conveniencia",
      "image": "./images/tip-convenience-cash.png",
      "locationGuide": {
        "heading": "Autocobro, efectivo y papeleras",
        "items": [
          {
            "tag": "Autocobro",
            "place": "Escanear código → Elegir pago → Tarjeta/efectivo",
            "desc": "Pide ayuda al personal si hay algún fallo de lectura."
          },
          {
            "tag": "Efectivo KRW",
            "place": "Recarga de transporte, mercados y puestos",
            "desc": "En cajeros revisa comisiones y la opción de moneda local/KRW."
          },
          {
            "tag": "Residuos",
            "place": "Pocas papeleras en zonas concurridas",
            "desc": "Lleva vasos o envases hasta el hotel o una estación."
          }
        ]
      }
    },
    {
      "id": 12,
      "category": "convenience",
      "badge": "EQUIPAJE · CHECK-IN",
      "title": "Guardar maletas al moverse y consejos de check-in",
      "summary": "Consignas en estaciones y hoteles, horarios de entrada y separación de residuos.",
      "detail": "Antes del check-in o tras el check-out usa consignas en estaciones o deja la maleta en recepción si el hotel lo permite. Lleva siempre pasaporte y objetos de valor contigo, y respeta horarios y normas de reciclaje.",
      "ctaLabel": "Ver equipaje y check-in",
      "image": "./images/tip-convenience.png",
      "locationGuide": {
        "heading": "Consejos de equipaje y alojamiento",
        "items": [
          {
            "tag": "Equipaje",
            "place": "Taquillas en estaciones principales y recepción",
            "desc": "No dejes pasaporte, dinero ni electrónicos en taquillas."
          },
          {
            "tag": "Check-in / out",
            "place": "Suele ser ~15:00 entrada y ~11:00 salida",
            "desc": "Avisa si llegas muy tarde por la noche."
          },
          {
            "tag": "Reciclaje",
            "place": "Basura general, reciclables y restos orgánicos",
            "desc": "Sigue las indicaciones del alojamiento o hanok."
          }
        ]
      }
    },
    {
      "id": 13,
      "category": "korean",
      "badge": "COREANO BÁSICO",
      "title": "Frases esenciales de coreano para el viaje diario",
      "summary": "Saludar, disculparse, pedir comida, pagar, pedir menos picante, llevar, baño y fotos.",
      "detail": "Decir unas palabras sencillas en coreano con amabilidad ayuda mucho en restaurantes, tiendas y calles.",
      "ctaLabel": "Ver tabla de frases",
      "image": "./images/tip-korean.png",
      "phraseSheet": {
        "heading": "Frases prácticas de coreano para el momento",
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
      "badge": "COMIDA · CULTURA · BAÑOS",
      "title": "Etiqueta en comida, cafés y estancias + uso de baños",
      "summary": "Sin propinas, mínimos de ración, comer solo, quitarse zapatos y detalles de baños.",
      "detail": "No hay propinas y los acompañamientos suelen recargarse en barra 'Self'. Algunos sitios de barbacoa o guisos piden mínimo 2 raciones; si vas solo, opta por kimbap, sopas, arroces o patios de comida. Revisa si hay que quitarse los zapatos en estancias/hanoks y fíjate en la señalización o clave del baño en edificios.",
      "ctaLabel": "Ver etiqueta y baños",
      "image": "./images/tip-food.png",
      "locationGuide": {
        "heading": "Comida, cafés, estancias y baños",
        "items": [
          {
            "tag": "Comida",
            "place": "Sin propina · Timbre · Mínimo 2 raciones en algunos locales",
            "desc": "Para ir solo van muy bien kimbap, sopas, fideos o food courts."
          },
          {
            "tag": "Cafés/estancias",
            "place": "Quioscos, límites de tiempo y zonas sin zapatos",
            "desc": "Fíjate en la entrada de hanoks o espacios de suelo tradicional."
          },
          {
            "tag": "Baños",
            "place": "Señales de género y códigos en edificios",
            "desc": "En algunos locales el código del baño figura en el recibo."
          }
        ]
      }
    },
    {
      "id": 14,
      "category": "entry",
      "badge": "ENTRADA · VISA · ADUANAS",
      "title": "Controles de entrada, visa, aduanas y tax-free",
      "summary": "Revisión de requisitos de visa, llevar pasaporte, normas aduaneras y devolución de impuestos.",
      "detail": "Comprueba los requisitos de visa o entrada antes de volar, mantén tu pasaporte a buen recaudo para trámites de tax-free o registro en hoteles, y respeta las normas de aduana sobre artículos prohibidos, declarables y límites libres de impuestos.",
      "ctaLabel": "Ver entrada, visa y aduanas",
      "image": "./images/tip-entry.png",
      "locationGuide": {
        "heading": "Puntos clave de entrada, visa y aduanas",
        "items": [
          {
            "tag": "Entrada/pasaporte",
            "place": "Migración e identificación",
            "desc": "Ten el pasaporte accesible para tax-free y hoteles."
          },
          {
            "tag": "Visa",
            "place": "Verifica exención o requisitos según nacionalidad",
            "desc": "Revisa validez y días permitidos antes del viaje."
          },
          {
            "tag": "Aduanas/tax-free",
            "place": "Declara artículos restringidos y revisa franquicias",
            "desc": "Evita traer alimentos/productos prohibidos o no declarados."
          }
        ]
      },
      "links": [
        {
          "label": "Aduanas de Corea (Korea Customs)",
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
      "badge": "TREN AEROPUERTO",
      "title": "De Incheon a Seúl: AREX Express vs. All-Stop",
      "summary": "Conexión directa desde B1 al centro de Seúl. Compara paradas del tren exprés y del regular.",
      "detail": "Sigue las señales 'Airport Railroad' hacia B1. El tren Express va directo a la estación de Seúl en 43 min; el All-Stop para en Gimpo, Hongdae, DMC y más.",
      "ctaLabel": "Comparar trenes",
      "image": "./images/tip-arex.png",
      "comparison": {
        "heading": "Paradas: Express vs. All-Stop",
        "express": {
          "title": "Tren Exprés (Express)",
          "tag": "43 min · Sin paradas intermedias",
          "meta": "Asiento asignado · Logo naranja",
          "stops": "Paradas: Incheon T1/T2 ↔ Estación de Seúl únicamente."
        },
        "allStop": {
          "title": "Tren Regular (All-Stop)",
          "tag": "~66 min · 14 estaciones",
          "meta": "Tarjeta T-money · Logo azul",
          "stops": "Paradas: Incheon T1/T2, Unseo, Geomam, Gyeyang, Aeropuerto de Gimpo, Magongnaru, DMC, Hongdae, Gongdeok, Estación de Seúl."
        }
      },
      "links": [
        {
          "label": "Sitio oficial de AREX",
          "url": "https://www.arex.or.kr/"
        }
      ]
    },
    {
      "id": 5,
      "category": "apps",
      "badge": "TRADUCCIÓN Y TAXI",
      "title": "Instala Papago, Kakao T y Uber antes de llegar",
      "summary": "Papago traduce menús; Kakao T y Uber facilitan moverse.",
      "detail": "Usa el modo 'Image' de Papago para traducir cartas al instante. En Corea, Uber opera con taxis locales y admite cuentas y tarjetas internacionales.",
      "ctaLabel": "Enlaces de apps y taxi",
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
      "badge": "AYUDA 24/7",
      "title": "Llama al 1330 para asistencia e interpretación turística 24/7",
      "summary": "Información turística gratuita en varios idiomas, traducción y apoyo al viajero.",
      "detail": "Marca 1330 sin prefijo a cualquier hora. Para emergencias: Policía 112, Bomberos y ambulancia 119.",
      "ctaLabel": "Ir a Visit Korea",
      "image": "./images/tip-1330.png",
      "links": [
        {
          "label": "Visit Korea (Oficial)",
          "url": "https://english.visitkorea.or.kr/"
        }
      ]
    },
    {
      "id": 7,
      "category": "emergency",
      "badge": "PASO 1 · CONEXIÓN",
      "title": "Al llegar a Incheon: eSIM, SIM física o Pocket Wi-Fi",
      "summary": "Mostradores de SKT, KT y LG U+ en el aeropuerto. Revisa ubicaciones y teléfonos.",
      "detail": "1) eSIM: cómprala antes de volar y activa el QR con el Wi-Fi del aeropuerto. 2) SIM física: acude a SKT, KT o LG U+ con tu pasaporte. 3) Pocket Wi-Fi: ideal en grupo, se devuelve al salir.",
      "ctaLabel": "Mostradores y contactos",
      "image": "./images/tip-sim.png",
      "locationGuide": {
        "heading": "Mostradores de operadoras y contacto en Incheon",
        "items": [
          {
            "tag": "SK Telecom",
            "place": "T1 1.ª planta (puertas 2–3 y 12–13) / T2 1.ª planta",
            "desc": "Centro de roaming: +82-2-6343-9000"
          },
          {
            "tag": "KT Roaming",
            "place": "T1 1.ª planta (puertas 4–5 y 9–10) / T2 1.ª planta",
            "desc": "Centro de roaming: +82-2-2190-0901"
          },
          {
            "tag": "LG U+",
            "place": "T1 1.ª planta (puertas 6–8 y 10–11) / T2 1.ª planta",
            "desc": "Centro de roaming: +82-1544-0010"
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
      "badge": "PASO 2 · AUTOBÚS LIMOUSINE",
      "title": "Autobuses desde Incheon: rutas, números y andenes",
      "summary": "Buses directos desde la 1.ª planta a Myeongdong, Hongdae, Gangnam y ciudades regionales.",
      "detail": "Compra tu billete en taquilla o máquina en la 1.ª planta y dirígete al andén indicado. El personal guarda el equipaje en la bodega.",
      "ctaLabel": "Números de bus y andenes",
      "image": "./images/tip-bus.png",
      "locationGuide": {
        "heading": "Números de autobús y andenes (Terminal 1, 1.ª planta)",
        "items": [
          {
            "tag": "Bus 6001 / 6015",
            "place": "Myeongdong · Euljiro · Dongdaemun",
            "desc": "T1 1.ª planta andenes 5B / 11B · cada 15–20 min"
          },
          {
            "tag": "Bus 6002",
            "place": "Hongdae (Hongik Univ.) · Sinchon · Jongno",
            "desc": "T1 1.ª planta andén 5B · directo a Hongdae"
          },
          {
            "tag": "Bus 6009 / 6000",
            "place": "Gangnam · Garosugil · COEX",
            "desc": "T1 1.ª planta andenes 4A / 7A · ruta rápida"
          },
          {
            "tag": "Interurbano",
            "place": "Busan · Daegu · Daejeon · Gyeongju · Sokcho",
            "desc": "T1 1.ª planta puertas 11–13 (billete con asiento en taquilla)"
          }
        ]
      },
      "links": [
        {
          "label": "Guía de buses de Incheon",
          "url": "https://www.airport.kr/ap_en/1504/subview.do"
        },
        {
          "label": "Buses interurbanos (Bustago)",
          "url": "https://www.bustago.or.kr/"
        }
      ]
    },
    {
      "id": 10,
      "category": "transport",
      "badge": "PASO 2 · ALQUILER DE COCHE",
      "title": "Alquilar coche en Incheon: mostradores y permiso internacional (IDP)",
      "summary": "Recogida en T1 (1.ª planta) o T2 (B1). Es obligatorio llevar el IDP físico.",
      "detail": "Presenta tres documentos físicos en el mostrador: pasaporte, licencia de conducir de tu país y el folleto físico del Permiso Internacional de Conducir (IDP).",
      "ctaLabel": "Mostradores y reservas",
      "image": "./images/tip-rentcar.png",
      "locationGuide": {
        "heading": "Ubicación de mostradores de alquiler en el aeropuerto",
        "items": [
          {
            "tag": "Terminal 1",
            "place": "1.ª planta llegadas (cerca de puertas 13–14)",
            "desc": "Mostradores de Lotte Rent-a-Car y SK Rent-a-Car."
          },
          {
            "tag": "Terminal 2",
            "place": "B1 centro de transporte (este/oeste)",
            "desc": "Junto a la zona de espera de trenes y autobuses."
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
    "sectionSubtitle": "Explora Seúl, Busan, Gangwon, Jeju, Incheon (Songdo, Wolmido y Ganghwa-do), Gyeonggi Norte, Jeolla y Daejeon con transporte y tarifas estimadas.",
    "openBtn": "Ver plan día a día",
    "transitLabel": "Transporte público y traslado",
    "fareLabel": "Tarifa aprox.",
    "plans": [
      {
        "id": "seoul-4d",
        "badge": "SEÚL · 3N 4D",
        "title": "Esenciales de Seúl en 4 días",
        "summary": "Palacio Gyeongbokgung, aldea Bukchon, río Han/Namsan, Hongdae y Myeongdong.",
        "image": "./images/city-seoul.png",
        "days": [
          {
            "day": "Día 1",
            "title": "Llegada, T-money y Myeongdong",
            "detail": "Llegada a Incheon → eSIM/T-money → AREX o bus a Seúl → comida callejera en Myeongdong.",
            "transit": "AREX All-Stop o bus limousine (6001, 6015) + Metro línea 4 (Myeongdong)",
            "oneWayFare": "AREX+Metro ~₩4,750 / Bus ~₩17,000",
            "image": "./images/seoul-day1-myeongdong.gif"
          },
          {
            "day": "Día 2",
            "title": "Gyeongbokgung, Bukchon e Insadong",
            "detail": "Palacio por la mañana → paseo por Bukchon e Ikseon-dong → té y artesanía en Insadong.",
            "transit": "Metro línea 3 (Gyeongbokgung / Anguk) o buses urbanos (109, 171, 272)",
            "oneWayFare": "~₩1,400–₩1,550",
            "image": "./images/seoul-day2-gyeongbokgung.gif"
          },
          {
            "day": "Día 3",
            "title": "Hongdae y río Han / Namsan",
            "detail": "Cafés y tiendas en Hongdae → atardecer junto al río Han o N Seoul Tower.",
            "transit": "Metro línea 2 (Hongdae) + línea 4 (Myeongdong) o bus Namsan (01A/01B)",
            "oneWayFare": "~₩1,550–₩1,650",
            "image": "./images/seoul-day3-namsan-hanriver.gif"
          },
          {
            "day": "Día 4",
            "title": "Seongsu y regreso al aeropuerto",
            "detail": "Cafés y tiendas en Seongsu-dong → traslado al aeropuerto de Incheon.",
            "transit": "Metro línea 2 (Seongsu) → AREX o bus limousine a Incheon",
            "oneWayFare": "~₩4,750–₩17,000",
            "image": "./images/seoul-day4-seongsu.gif"
          }
        ]
      },
      {
        "id": "busan-3d",
        "badge": "BUSAN · 2N 3D",
        "title": "Ruta costera y cultural de Busan en 3 días",
        "summary": "Tren costero Haeundae Blue Line, aldea Gamcheon, mariscos en Jagalchi y Gwangalli.",
        "image": "./images/city-busan.png",
        "days": [
          {
            "day": "Día 1",
            "title": "Llegada y Haeundae / Blue Line",
            "detail": "Tren KTX o vuelo a Busan → zona costera de Haeundae y Mipo/Cheongsapo.",
            "transit": "KTX (Seúl → Busan) + Metro de Busan línea 2 (Haeundae) o bus 1003",
            "oneWayFare": "KTX ~₩54,400 / Metro y bus local ~₩1,500–₩2,100",
            "image": "./images/busan-day1-haeundae.gif"
          },
          {
            "day": "Día 2",
            "title": "Aldea Gamcheon y mercado Jagalchi",
            "detail": "Calles coloridas de Gamcheon → mariscos y snacks en Jagalchi / BIFF Square.",
            "transit": "Metro de Busan línea 1 (Jagalchi) + buses locales",
            "oneWayFare": "~₩1,500–₩1,600",
            "image": "./images/busan-day2-gamcheon.gif"
          },
          {
            "day": "Día 3",
            "title": "Vista de Gwangalli y salida",
            "detail": "Café frente al mar en Gwangalli → salida desde estación Busan o aeropuerto Gimhae.",
            "transit": "Metro de Busan línea 2 (Gwangan) o tren ligero Busan–Gimhae",
            "oneWayFare": "~₩1,500–₩2,100",
            "image": "./images/busan-day3-gwangalli.gif"
          }
        ]
      },
      {
        "id": "gangwon-3d",
        "badge": "GANGWON (SOKCHO) · 2N 3D",
        "title": "Gangwon: Sokcho y costa este en 3 días",
        "summary": "Playas del mar del Este, mercado central de Sokcho, montaña Seorak y rutas costeras.",
        "image": "./images/city-gangwon.png",
        "days": [
          {
            "day": "Día 1",
            "title": "Playa de Sokcho, Yeonggeumjeong y mercado",
            "detail": "Brisa marina en Sokcho → vistas en Yeonggeumjeong → pollo frito y sundae de calamar en el mercado.",
            "transit": "Bus interurbano a Sokcho + buses urbanos de Sokcho (7, 7-1, 9, 9-1)",
            "oneWayFare": "Bus urbano ~₩1,530 (tarjeta) / ~₩1,700 (efectivo)",
            "image": "./images/gangwon-day1-sokcho-beach.gif"
          },
          {
            "day": "Día 2",
            "title": "Parque nacional Seoraksan y costa este",
            "detail": "Senderos o teleférico en Seoraksan → recorrido por la costa este.",
            "transit": "Buses urbanos de Sokcho (líneas 7 o 7-1)",
            "oneWayFare": "~₩1,530–₩2,500",
            "image": "./images/gangwon-day2-seoraksan.gif"
          },
          {
            "day": "Día 3",
            "title": "Mañana junto al mar y regreso",
            "detail": "Paseo matutino junto al mar → regreso desde la terminal de autobuses.",
            "transit": "Buses urbanos de Sokcho (7, 7-1) → Terminal de autobuses",
            "oneWayFare": "Tarjeta ~₩1,530",
            "image": "./images/gangwon-day3-east-coast-morning.gif"
          }
        ]
      },
      {
        "id": "jeju-4d",
        "badge": "JEJU · 3N 4D",
        "title": "Isla de Jeju: naturaleza y costa en 4 días",
        "summary": "Seongsan Ilchulbong, colinas oreum, cafés costeros, hallabong y cerdo negro.",
        "image": "./images/city-jeju.png",
        "days": [
          {
            "day": "Día 1",
            "title": "Llegada a Jeju y paseo costero",
            "detail": "Vuelo a Jeju → cafeterías y paseo junto al mar.",
            "transit": "Buses de Jeju (series 200 / 300) o bus del aeropuerto (600, 800)",
            "oneWayFare": "~₩1,150–₩5,500",
            "image": "./images/jeju-day1-jeju-coast.gif"
          },
          {
            "day": "Día 2",
            "title": "Seongsan Ilchulbong y este de Jeju",
            "detail": "Ascenso a Seongsan Ilchulbong → Seopjikoji y costa oriental.",
            "transit": "Buses troncales/exprés de Jeju (111, serie 210 hacia Seongsan)",
            "oneWayFare": "~₩1,150–₩3,000",
            "image": "./images/jeju-day2-seongsan-ilchulbong.gif"
          },
          {
            "day": "Día 3",
            "title": "Oreum/campos de té y oeste de Jeju",
            "detail": "Paseo por oreum o Osulloc → atardecer al oeste y BBQ de cerdo negro.",
            "transit": "Buses de Jeju (series 150 / 250) o bus 600",
            "oneWayFare": "~₩1,150–₩4,500",
            "image": "./images/jeju-day3-jeju-sunset.gif"
          },
          {
            "day": "Día 4",
            "title": "Mercado Dongmun y vuelo de salida",
            "detail": "Cítricos y recuerdos en el mercado Dongmun → aeropuerto de Jeju.",
            "transit": "Bus urbano de Jeju desde mercado Dongmun → aeropuerto de Jeju",
            "oneWayFare": "Tarjeta ~₩1,150 (efectivo ₩1,200)",
            "image": "./images/jeju-day4-dongmun-market.gif"
          }
        ]
      },
      {
        "id": "incheon-ganghwa-1n2d",
        "badge": "INCHEON · 1N 2D",
        "title": "Incheon (Songdo y Wolmido) + Ganghwa-do en 2 días",
        "summary": "Día 1 en Songdo Central Park, Chinatown y costa de Wolmido, y Día 2 en Ganghwa-do (Jeondeungsa Daeungjeon y monte Mani).",
        "image": "./images/incheon-day1-songdo-chinatown.gif",
        "days": [
          {
            "day": "Día 1",
            "title": "Songdo Central Park, Chinatown y costa de Wolmido",
            "detail": "Paseo por Chinatown, Songwol-dong y Songdo Central Park → paseo marítimo y noria de Wolmido → alojamiento en Incheon o cerca de Ganghwa.",
            "transit": "Metro línea 1 (Incheon) + Metro de Incheon línea 1 (Central Park) y buses urbanos",
            "oneWayFare": "Metro/Bus ~₩1,400–₩1,650 / Taxi local ~₩7,000–₩18,000",
            "image": "./images/incheon-day1-songdo-chinatown.gif"
          },
          {
            "day": "Día 2",
            "title": "Ganghwa-do: Jeondeungsa Daeungjeon y monte Mani → Regreso",
            "detail": "Traslado a Ganghwa-do → visita a Jeondeungsa Daeungjeon → caminata por el monte Mani antes de regresar. En Ganghwa-do se recomienda coche de alquiler o taxi local por la baja frecuencia de buses.",
            "transit": "Bus interurbano/expreso o coche de alquiler + taxi/coche dentro de Ganghwa",
            "oneWayFare": "Bus ~₩2,500–₩5,500 / Taxi en Ganghwa ~₩10,000–₩25,000 / Coche alquiler ~₩45,000–₩80,000/día",
            "image": "./images/incheon-ganghwa-jeondeungsa-daeungjeon.gif"
          }
        ]
      },
      {
        "id": "incheon-ganghwa-2n3d",
        "badge": "INCHEON · 2N 3D",
        "title": "Incheon ciudad/costa + Ganghwa-do tranquilo en 3 días",
        "summary": "Itinerario relajado de 3 días combinando Songdo y Wolmido con Jeondeungsa Daeungjeon y el monte Mani en Ganghwa-do.",
        "image": "./images/incheon-day2-seaside-airport.gif",
        "days": [
          {
            "day": "Día 1",
            "title": "Songdo Central Park y Chinatown",
            "detail": "Gastronomía y paseo en Chinatown → paseo nocturno en Songdo Central Park → noche en Incheon.",
            "transit": "Metro línea 1 + Metro de Incheon línea 1 o bus urbano",
            "oneWayFare": "~₩1,400–₩1,650",
            "image": "./images/incheon-day1-songdo-chinatown.gif"
          },
          {
            "day": "Día 2",
            "title": "Costa de Wolmido → Ganghwa-do Jeondeungsa Daeungjeon",
            "detail": "Paseo junto al mar en Wolmido y traslado a Ganghwa-do → visita a Jeondeungsa Daeungjeon y cafés costeros → noche en Ganghwa-do.",
            "transit": "Buses de Incheon (2, 15, 45) y buses a Ganghwa o coche de alquiler",
            "oneWayFare": "Bus ~₩1,500–₩5,000 / Taxi en Ganghwa ~₩10,000–₩25,000",
            "image": "./images/incheon-ganghwa-jeondeungsa-daeungjeon.gif"
          },
          {
            "day": "Día 3",
            "title": "Caminata por el monte Mani en Ganghwa-do · Regreso",
            "detail": "Senderismo matutino en el monte Mani → regreso al aeropuerto de Incheon o a Seúl.",
            "transit": "Bus/taxi en Ganghwa o coche de alquiler → AREX / bus interurbano",
            "oneWayFare": "Bus ~₩1,500–₩5,500 / Coche alquiler ~₩45,000–₩80,000/día",
            "image": "./images/incheon-ganghwa-manisan.gif"
          }
        ]
      },
      {
        "id": "gyeonggi-bukbu-1n2d",
        "badge": "GYEONGGI NORTE · 1N 2D",
        "title": "Gyeonggi Norte compacto de oeste a este en 2 días (coche recomendado)",
        "summary": "Ruta práctica de oeste a este por Paju, Goyang (Ilsan), Dongducheon y Pocheon adaptada a las distancias y conexiones (coche de alquiler recomendado).",
        "image": "./images/gyeonggi-bukbu-goyang-ilsan-lake-park.gif",
        "days": [
          {
            "day": "Día 1",
            "title": "Goyang (Ilsan) y Paju (zona oeste)",
            "detail": "Paseo por el parque del lago Ilsan → cafés literarios en Paju Book City → por la tarde elige 1 punto principal (puente colgante del lago Majang o Imjingak Pyeonghwa Nuri / teleférico DMZ) → noche en Paju o Goyang.",
            "transit": "Coche de alquiler recomendado (~₩45,000–₩85,000/día + combustible/peajes) o tren/bus + taxi local",
            "oneWayFare": "Tren/Bus ~₩2,000–₩3,500 / Taxi ~₩10,000–₩25,000 / Coche alquiler ~₩45,000–₩85,000/día",
            "image": "./images/gyeonggi-bukbu-goyang-ilsan-lake-park.gif"
          },
          {
            "day": "Día 2",
            "title": "Dongducheon y Pocheon → Regreso (zona noreste)",
            "detail": "Salida de Paju/Goyang → visita y almuerzo en Nijimori Studio (Dongducheon) → traslado a Pocheon para visitar 1 punto (Pocheon Art Valley o Terra Fantasia) → regreso a Seúl.",
            "transit": "Coche de alquiler recomendado (los transbordos entre Paju, Dongducheon y Pocheon son largos) o bus interurbano + taxi en Pocheon",
            "oneWayFare": "Bus ~₩4,000–₩7,000 / Taxi Pocheon ~₩12,000–₩25,000 (coche recomendado)",
            "image": "./images/gyeonggi-bukbu-dongducheon-nijimori-studio.gif"
          }
        ]
      },
      {
        "id": "gyeonggi-bukbu-2n3d",
        "badge": "GYEONGGI NORTE · 2N 3D",
        "title": "Gyeonggi Norte completo y tranquilo en 3 días",
        "summary": "Recorrido relajado de 3 días por Ilsan, Paju, Dongducheon y Pocheon sin prisas ni traslados pesados.",
        "image": "./images/gyeonggi-bukbu-haengjusanseong-sunset.gif",
        "days": [
          {
            "day": "Día 1",
            "title": "Goyang (Lago Ilsan y Haengjusanseong) · Inicio en Paju",
            "detail": "Paseo por el lago Ilsan → atardecer en la fortaleza Haengjusanseong → visita a Paju Book City e Imjingak Pyeonghwa Nuri → noche en Paju o Goyang.",
            "transit": "Tren/Bus o coche de alquiler",
            "oneWayFare": "Tren/Bus ~₩2,000–₩4,000 / Taxi por tramo ~₩10,000–₩20,000",
            "image": "./images/gyeonggi-bukbu-haengjusanseong-sunset.gif"
          },
          {
            "day": "Día 2",
            "title": "Paju → Dongducheon → Pocheon",
            "detail": "Salida de Paju (con puente colgante del lago Majang) → Nijimori Studio en Dongducheon → traslado a Pocheon y visita a Pocheon Art Valley → noche en Pocheon.",
            "transit": "Coche de alquiler (~₩90,000–₩250,000 por 48–72h + combustible/peajes) o bus + taxi local",
            "oneWayFare": "Coche alquiler ~₩45,000–₩85,000/día equiv. / Taxi ~₩12,000–₩25,000",
            "image": "./images/pocheon-art-valley.gif"
          },
          {
            "day": "Día 3",
            "title": "Pocheon Terra Fantasia y regreso",
            "detail": "Visita a Terra Fantasia en Pocheon y parada tranquila en café → regreso a Seúl.",
            "transit": "Devolución de coche o bus interurbano + taxi en Pocheon",
            "oneWayFare": "Bus ~₩4,000–₩7,000 / Taxi Pocheon ~₩12,000–₩25,000",
            "image": "./images/pocheon-terra-fantasia.gif"
          }
        ]
      },
      {
        "id": "jeolla-3d",
        "badge": "JEOLLA (JEONJU) · 2N 3D",
        "title": "Jeolla: aldea hanok de Jeonju y gastronomía en 3 días",
        "summary": "Tradición gastronómica, aldea hanok de Jeonju, Gyeonggijeon y mercado Nambu.",
        "image": "./images/city-jeolla.png",
        "days": [
          {
            "day": "Día 1",
            "title": "Aldea hanok de Jeonju y bibimbap",
            "detail": "Recorrido por la aldea hanok de Jeonju → bibimbap tradicional y platos locales.",
            "transit": "Bus de Jeonju desde estación Jeonju (119) o terminal (79) a la aldea hanok",
            "oneWayFare": "Tarjeta ~₩1,650 (efectivo ₩1,700)",
            "image": "./images/jeolla-day1-jeonju-hanok.gif"
          },
          {
            "day": "Día 2",
            "title": "Gyeonggijeon, Omokdae y mercado Nambu",
            "detail": "Gyeonggijeon y catedral Jeondong → mirador Omokdae → mercado nocturno Nambu.",
            "transit": "Buses de Jeonju (79, 119, 508) o taxi local",
            "oneWayFare": "Bus ~₩1,650 / Taxi ~₩7,000–₩8,000",
            "image": "./images/jeolla-day2-nambu-night-market.gif"
          },
          {
            "day": "Día 3",
            "title": "Casa de té y regreso",
            "detail": "Té tradicional → traslado a la estación o terminal.",
            "transit": "Buses de Jeonju (79, 119) → estación o terminal",
            "oneWayFare": "Tarjeta ~₩1,650",
            "image": "./images/jeolla-day3-hanok-tea.gif"
          }
        ]
      },
      {
        "id": "daejeon-2d",
        "badge": "DAEJEON · 1N 2D",
        "title": "Daejeon: panadería Sungsimdang y ciudad en 2 días",
        "summary": "Famosa panadería Sungsimdang, mercado central, kalguksu y lago Daecheongho.",
        "image": "./images/city-daejeon.png",
        "days": [
          {
            "day": "Día 1",
            "title": "Ruta de panadería Sungsimdang y mercado central",
            "detail": "Visita a Sungsimdang → kalguksu y tofu duruchigi cerca del mercado central.",
            "transit": "Metro de Daejeon línea 1 (Jungangno / Daejeon) o buses urbanos",
            "oneWayFare": "~₩1,400–₩1,550",
            "image": "./images/daejeon-day1-sungsimdang.gif"
          },
          {
            "day": "Día 2",
            "title": "Parques / Daecheongho y salida",
            "detail": "Paseo en parque urbano o Daecheongho → salida desde estación Daejeon.",
            "transit": "Buses de Daejeon (101, 311, 606) y metro línea 1",
            "oneWayFare": "~₩1,400–₩1,550",
            "image": "./images/daejeon-day2-daecheongho.gif"
          }
        ]
      }
    ]
  },
  "destinations": {
    "sectionTitle": "Destinos recomendados por región",
    "sectionSubtitle": "Explora rutas en Seúl, Busan, Gangwon, Jeju, Incheon (Songdo, Wolmido y Ganghwa-do), Gyeonggi Norte, Jeolla y Daejeon.",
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
};
