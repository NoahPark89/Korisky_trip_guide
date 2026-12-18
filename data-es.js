window.travelData = window.travelData || {};
var travelData = window.travelData;
travelData["es"] = {
  "badge": "Guía para quienes viajan por primera vez a Corea",
  "heroTitle": "Siente el pulso de Corea",
  "heroSubtitle": "Apps esenciales, transporte, cultura y consejos prácticos para tu primer viaje a Corea del Sur.",
  "searchPlaceholder": "Buscar consejos (ej.: metro, tienda, coreano básico, baño, aduana)...",
  "readMore": "Leer guía completa",
  "footer": "© 2026 Korisky Trip Guide. Guía de viaje personal para Corea del Sur.",
  "footerCopyright": "All rights reserved. El contenido y las guías de este sitio personal están protegidos por derechos de autor.",
  "footerInquiryLabel": "Patrocinio y colaboraciones:",
  "navTips": "Consejos de viaje",
  "navPlanner": "Cambio · Rutas · Presupuesto",
  "navDestinations": "Rutas por región",
  "categories": [
    { "id": "all", "name": "Ver todo" },
    { "id": "apps", "name": "Apps útiles" },
    { "id": "transport", "name": "Transporte y pago" },
    { "id": "convenience", "name": "Servicios útiles" },
    { "id": "korean", "name": "Coreano esencial" },
    { "id": "food", "name": "Comida y cultura" },
    { "id": "entry", "name": "Entrada / Visa / Aduana" },
    { "id": "emergency", "name": "Emergencias y conexión" }
  ],
  "tips": [
    {
      "id": 1,
      "category": "apps",
      "badge": "Esencial",
      "title": "Usa Naver Map o KakaoMap en lugar de Google Maps",
      "summary": "En Corea del Sur, la navegación paso a paso y las rutas a pie en Google Maps están limitadas por normativa.",
      "detail": "Instala Naver Map o KakaoMap antes de llegar. Ofrecen opciones en otros idiomas, llegadas de metro en tiempo real y salidas útiles para transbordos.",
      "ctaLabel": "Ver enlaces de mapas",
      "image": "./images/tip-map.png",
      "links": [
        { "label": "Abrir Naver Map", "url": "https://map.naver.com/" },
        { "label": "Abrir KakaoMap", "url": "https://map.kakao.com/" }
      ]
    },
    {
      "id": 2,
      "category": "transport",
      "badge": "Tarjeta transporte",
      "title": "Dónde comprar y obtener T-money y WOWPASS en el aeropuerto",
      "summary": "¡Paga metro, autobús y tiendas de conveniencia con una tarjeta! Revisa dónde conseguirlas en el aeropuerto.",
      "detail": "Puedes comprar una tarjeta T-money y recargarla con efectivo en la zona de llegadas (1.ª planta) o en tiendas de conveniencia del sótano B1 (CU, GS25, 7-Eleven), o usar quioscos WOWPASS.",
      "ctaLabel": "Ver ubicaciones",
      "image": "./images/tip-tmoney.png",
      "locationGuide": {
        "heading": "Ubicaciones en el aeropuerto de Incheon por planta",
        "items": [
          { "tag": "WOWPASS T1", "place": "Terminal 1 · B1 frente a torniquetes AREX y 1F Llegadas", "desc": "Quioscos naranjas cerca de las puertas del tren general y junto a las puertas 7–8" },
          { "tag": "WOWPASS T2", "place": "Terminal 2 · B1 Centro de transporte", "desc": "En el centro de transporte frente a las puertas del Airport Railroad" },
          { "tag": "T-money", "place": "1F Llegadas y tiendas B1 (CU · GS25 · 7-Eleven)", "desc": "Disponible en caja las 24 h y recarga en efectivo en estaciones de metro" }
        ]
      },
      "links": [
        { "label": "Mapa oficial de WOWPASS", "url": "https://www.wowpass.io/locations" },
        { "label": "Guía oficial de T-money", "url": "https://pay.tmoney.co.kr/" },
        { "label": "Guía de plantas de Incheon", "url": "https://www.airport.kr/ap_ko/1461/subview.do" }
      ]
    },
    {
      "id": 11,
      "category": "convenience",
      "badge": "Tiendas · Efectivo",
      "title": "Cajas de autoservicio, efectivo y consejos sobre basura",
      "summary": "Cómo usar las cajas de autoservicio en tiendas de conveniencia, cuándo conviene llevar efectivo y papeleras.",
      "detail": "Las cajas de autoservicio son habituales en CU, GS25 y 7-Eleven. Llevar algo de efectivo en KRW ayuda para recargar tarjetas y en mercados tradicionales.",
      "ctaLabel": "Ver consejos de tienda",
      "image": "./images/tip-convenience-cash.png",
      "locationGuide": {
        "heading": "Puntos clave de autoservicio, efectivo y basura",
        "items": [
          { "tag": "Autoservicio", "place": "Escanear código → Elegir pago → Tarjeta o efectivo", "desc": "Pide ayuda al personal si falla el escaneo." },
          { "tag": "Efectivo (KRW)", "place": "Recarga de transporte · Mercados tradicionales · Locales pequeños", "desc": "Revisa comisiones al retirar en cajeros." },
          { "tag": "Papeleras", "place": "Pocas papeleras en calles muy concurridas", "desc": "Lleva vasos y envases hasta el alojamiento o estaciones." }
        ]
      }
    },
    {
      "id": 12,
      "category": "convenience",
      "badge": "Equipaje · Check-in",
      "title": "Guardar equipaje en días de traslado, check-in y reciclaje",
      "summary": "Dejar maletas en días de cambio de ruta (taquillas, recepción) y normas de alojamiento.",
      "detail": "Las taquillas en estaciones principales y la consigna en recepción facilitan los traslados. Lleva siempre contigo pasaporte y objetos de valor.",
      "ctaLabel": "Ver equipaje y check-in",
      "image": "./images/tip-convenience.png",
      "locationGuide": {
        "heading": "Puntos clave de equipaje y alojamiento",
        "items": [
          { "tag": "Equipaje", "place": "Taquillas en estaciones metro/KTX · Recepción", "desc": "No dejes objetos de valor en taquillas." },
          { "tag": "Check-in/Out", "place": "Check-in ~15:00 · check-out ~11:00", "desc": "Avisa si llegas de madrugada." },
          { "tag": "Reciclaje", "place": "Separar basura general · reciclables · restos", "desc": "Sigue las indicaciones del alojamiento." }
        ]
      }
    },
    {
      "id": 13,
      "category": "korean",
      "badge": "Coreano esencial",
      "title": "Frases prácticas en coreano para el viaje",
      "summary": "Saludar, disculparse, pedir comida, pedir la cuenta, ajustar el picante, llevar, baño y fotos.",
      "detail": "Unas palabras cortas y educadas en coreano facilitan mucho comer, comprar y pedir orientación.",
      "ctaLabel": "Ver ficha de frases",
      "image": "./images/tip-korean.png",
      "phraseSheet": {
        "heading": "Tarjetas de coreano por situación",
        "items": [
          { "scene": "Saludo", "kr": "안녕하세요", "pron": "Annyeonghaseyo", "meaning": "Hola (Hello)", "tip": "Saludo cortés habitual al entrar a un local." },
          { "scene": "Disculpa", "kr": "죄송합니다", "pron": "Joesonghamnida", "meaning": "Lo siento / Disculpe (I'm sorry / Excuse me)", "tip": "Útil al rozar a alguien o pedir disculpas." },
          { "scene": "Pedir comida", "kr": "주문할게요", "pron": "Jumunhalgeyo", "meaning": "Quisiera pedir (I'd like to order)", "tip": "Práctico para llamar al personal o empezar a pedir." },
          { "scene": "La cuenta", "kr": "계산해 주세요", "pron": "Gyesanhae juseyo", "meaning": "La cuenta, por favor (Bill / Check, please)", "tip": "Se usa en caja o al pedir pagar." },
          { "scene": "Menos picante", "kr": "맵지 않게 해 주세요", "pron": "Maepji anhge hae juseyo", "meaning": "Que no pique, por favor (Not spicy, please)", "tip": "Recomendable en sopas, fideos o tteokbokki." },
          { "scene": "Para llevar", "kr": "포장해 주세요", "pron": "Pojanghae juseyo", "meaning": "Para llevar / Empaque esto (For takeout / Pack this)", "tip": "Para bebidas, dulces o envolver sobras." },
          { "scene": "Baño", "kr": "화장실 어디예요?", "pron": "Hwajangsil eodiyeyo?", "meaning": "¿Dónde está el baño? (Where is the restroom?)", "tip": "Directo y útil en estaciones o restaurantes." },
          { "scene": "Pedir foto", "kr": "사진 찍어 주실 수 있나요?", "pron": "Sajin jjigeo jusil su innayo?", "meaning": "¿Podría tomar una foto? (Could you take a photo?)", "tip": "Expresión educada al pedir una foto." }
        ]
      }
    },
    {
      "id": 3,
      "category": "food",
      "badge": "Comida · Cultura · Baño",
      "title": "Etiqueta en restaurantes, cafés, alojamiento y baños",
      "summary": "Sin propinas, pedidos mínimos habituales en algunos platos, quitarse el calzado y claves de baño.",
      "detail": "No existe costumbre de dejar propina en Corea. Algunas carnes a la parrilla piden mínimo 2 raciones; si vas solo, kimbap, gukbap o patios de comidas son cómodos.",
      "ctaLabel": "Ver etiqueta y baños",
      "image": "./images/tip-food.png",
      "locationGuide": {
        "heading": "Puntos clave de comida, alojamiento y baños",
        "items": [
          { "tag": "Comida/Solo", "place": "Sin propina · Timbre · Mínimos de 2 raciones", "desc": "A solas van bien kimbap, gukbap, bowls o food courts." },
          { "tag": "Café/Estancia", "place": "Quioscos de pedido · Calzado", "desc": "Comprueba si debes descalzarte en hanoks o alojamientos." },
          { "tag": "Baños", "place": "Señalización H/M · Código de puerta", "desc": "La clave de algunos edificios aparece en el recibo." }
        ]
      }
    },
    {
      "id": 14,
      "category": "entry",
      "badge": "Entrada · Visa · Aduana",
      "title": "Controles de entrada, revisión de visa, aduana y Tax-Free",
      "summary": "Trámites de llegada, llevar el pasaporte, condiciones de estancia y normas de aduana y devolución.",
      "detail": "Comprueba los requisitos de entrada y visado antes de volar y guarda bien tu pasaporte para compras Tax-Free y check-in.",
      "ctaLabel": "Ver entrada y aduana",
      "image": "./images/tip-entry.png",
      "locationGuide": {
        "heading": "Puntos básicos de entrada, visa y aduana",
        "items": [
          { "tag": "Llegada", "place": "Control migratorio y pasaporte", "desc": "Mantén tu pasaporte a buen recaudo." },
          { "tag": "Visa", "place": "Verificar exención, autorización o visado", "desc": "Confirma duración permitida antes de reservar." },
          { "tag": "Aduana y Tax-Free", "place": "Declarar artículos restringidos", "desc": "Revisa normas sobre productos animales/vegetales." }
        ]
      },
      "links": [
        { "label": "Servicio de Aduanas de Corea", "url": "https://www.customs.go.kr/english/main.do" },
        { "label": "HiKorea", "url": "https://www.hikorea.go.kr/" }
      ]
    },
    {
      "id": 4,
      "category": "transport",
      "badge": "Tren aeropuerto",
      "title": "Aeropuerto de Incheon → Seúl: AREX Express vs. All-Stop",
      "summary": "Compara el tren directo y el tren con paradas desde el centro de transporte en el sótano B1.",
      "detail": "El Express llega sin paradas a la estación de Seúl en 43 minutos; el All-Stop para en Gimpo Airport, Hongdae y DMC.",
      "ctaLabel": "Comparar paradas",
      "image": "./images/tip-arex.png",
      "comparison": {
        "heading": "Comparativa de tren Express vs. All-Stop",
        "express": { "title": "Tren Express", "tag": "43 min · Sin paradas", "meta": "Asiento asignado · Naranja", "stops": "Terminales 1/2 ↔ Estación de Seúl directo." },
        "allStop": { "title": "Tren All-Stop", "tag": "~66 min · 14 estaciones", "meta": "Tarjeta T-money · Azul", "stops": "Terminales 1/2, Gimpo Airport, DMC, Hongdae, Seúl." }
      },
      "links": [{ "label": "Sitio oficial de AREX", "url": "https://www.arex.or.kr/" }]
    },
    {
      "id": 5,
      "category": "apps",
      "badge": "Traducción y taxi",
      "title": "Usar Papago, Kakao T y Uber en Corea",
      "summary": "Traduce menús con Papago y pide taxi mediante Kakao T o Uber con cuentas/tarjetas del exterior.",
      "detail": "La traducción por imagen de Papago ayuda a leer menús al instante; Uber se integra con taxis locales.",
      "ctaLabel": "Enlaces de Papago, Kakao T y Uber",
      "image": "./images/tip-taxi.png",
      "links": [
        { "label": "Naver Papago", "url": "https://papago.naver.com/" },
        { "label": "Kakao T (Google Play)", "url": "https://play.google.com/store/apps/details?id=com.kakao.taxi" },
        { "label": "Uber Korea", "url": "https://www.uber.com/kr/ko/" }
      ]
    },
    {
      "id": 6,
      "category": "emergency",
      "badge": "Asistencia 24 h",
      "title": "Línea de asistencia e interpretación turística 1330",
      "summary": "Interpretación gratuita en varios idiomas las 24 horas, información turística y avisos.",
      "detail": "Marca 1330 para asistencia; emergencias: policía 112, bomberos/ambulancia 119.",
      "ctaLabel": "Ir al portal de turismo",
      "image": "./images/tip-1330.png",
      "links": [{ "label": "Visit Korea (multilingüe)", "url": "https://english.visitkorea.or.kr/" }]
    },
    {
      "id": 7,
      "category": "emergency",
      "badge": "Paso 1 · Conexión",
      "title": "Primera misión al llegar: eSIM, tarjeta SIM o Pocket Wi-Fi",
      "summary": "Ubicación de mostradores SKT, KT y LG U+ en llegadas de Incheon y teléfonos de soporte.",
      "detail": "1) eSIM por QR, 2) SIM física con pasaporte, 3) Pocket Wi-Fi.",
      "ctaLabel": "Mostradores y contactos",
      "image": "./images/tip-sim.png",
      "locationGuide": {
        "heading": "Operadoras en el aeropuerto de Incheon (SKT · KT · LG U+)",
        "items": [
          { "tag": "SK Telecom", "place": "T1 1F / T2 1F", "desc": "Roaming: +82-2-6343-9000" },
          { "tag": "KT Roaming", "place": "T1 1F / T2 1F", "desc": "Roaming: +82-2-2190-0901" },
          { "tag": "LG U+", "place": "T1 1F / T2 1F", "desc": "Roaming: +82-1544-0010" }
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
      "badge": "Paso 2 · Bus aeropuerto",
      "title": "Buses limusina de Incheon: rutas, números y paradas",
      "summary": "Conexiones directas desde las paradas de la 1.ª planta a Seúl (Myeongdong, Hongdae, Gangnam) y otras ciudades.",
      "detail": "Compra el billete en la 1.ª planta y ve al número de parada correspondiente.",
      "ctaLabel": "Ver números y paradas",
      "image": "./images/tip-bus.png",
      "locationGuide": {
        "heading": "Destinos principales y paradas en T1 1F",
        "items": [
          { "tag": "6001 / 6015", "place": "Myeongdong · Euljiro · Dongdaemun", "desc": "T1 1F 5B / 11B" },
          { "tag": "6002", "place": "Hongdae · Sinchon · Jongno", "desc": "T1 1F 5B" },
          { "tag": "6009 / 6000", "place": "Gangnam · Garosu-gil · COEX", "desc": "T1 1F 4A / 7A" }
        ]
      },
      "links": [
        { "label": "Rutas y paradas de bus en Incheon", "url": "https://www.airport.kr/ap_ko/1504/subview.do" },
        { "label": "Bustago", "url": "https://www.bustago.or.kr/" }
      ]
    },
    {
      "id": 10,
      "category": "transport",
      "badge": "Paso 2 · Alquiler coche",
      "title": "Alquiler de coche en Incheon: reserva, mostradores e IDP",
      "summary": "Reserva anticipada y recogida en T1 1F / T2 B1 con permiso internacional (IDP) original.",
      "detail": "Lleva pasaporte, carné de conducir e IDP físico.",
      "ctaLabel": "Reservar coche",
      "image": "./images/tip-rentcar.png",
      "links": [
        { "label": "Reservar coche (Trip.com)", "url": "https://www.trip.com/t/mloZug29cX2" },
        { "label": "Lotte Rent-a-Car", "url": "https://www.lotterentacar.net/hp/eng/reservation/index.do" },
        { "label": "SK Rent-a-Car", "url": "https://www.skcarrental.com/eng/" }
      ]
    },
    {
      "id": 15,
      "category": "transport",
      "badge": "KTX · Trenes",
      "title": "Reservar trenes KTX",
      "summary": "Principales rutas KTX desde la estación de Seúl (Busan, Daejeon, Yeosu, Jeonju) y enlaces directos.",
      "detail": "Los horarios populares se agotan rápido en fines de semana y temporada alta.",
      "ctaLabel": "Ver rutas y reservas KTX",
      "image": "./images/tip-ktx.png",
      "locationGuide": {
        "heading": "Rutas principales KTX desde Seúl",
        "items": [
          { "tag": "Seúl → Busan", "place": "Línea Gyeongbu KTX · ~2 h 15 min–2 h 45 min", "desc": "Haeundae, Gwangalli, Jagalchi" },
          { "tag": "Seúl → Daejeon", "place": "Línea Gyeongbu KTX · ~50 min–1 h", "desc": "Sungsimdang y casco antiguo" },
          { "tag": "Seúl → Yeosu Expo", "place": "Línea Jeolla KTX · ~3 h", "desc": "Costa y teleférico" },
          { "tag": "Seúl → Jeonju", "place": "Línea Jeolla KTX · ~1 h 40 min–2 h", "desc": "Aldea hanok de Jeonju y Nambu" }
        ]
      },
      "links": [
        { "label": "Reservar KTX Seúl → Busan", "url": "https://www.trip.com/t/YLxtatC9cX2" },
        { "label": "Reservar KTX Seúl → Daejeon", "url": "https://www.trip.com/t/JrxxGgD9cX2" },
        { "label": "Reservar KTX Seúl → Yeosu", "url": "https://www.trip.com/t/MLO4XHE9cX2" },
        { "label": "Reservar KTX Seúl → Jeonju", "url": "https://www.trip.com/t/e9UyDpE9cX2" }
      ]
    }
  ],
  "fx": {
    "title": "Tipos de cambio en vivo → KRW (Won)",
    "subtitle": "Referencia en wones por unidad de divisa y conversor rápido",
    "converterLabel": "Conversor rápido a KRW",
    "amountPlaceholder": "Introducir importe",
    "updatedPrefix": "Actualizado:",
    "fallbackNote": "Tasas de referencia",
    "currencies": {
      "USD": "Dólar estadounidense (USD)", "EUR": "Euro (EUR)", "JPY": "Yen japonés (JPY)", "CNY": "Yuan chino (CNY)",
      "THB": "Baht tailandés (THB)", "MXN": "Peso mexicano (MXN)", "BRL": "Real brasileño (BRL)",
      "SAR": "Riyal saudí (SAR)", "AED": "Dírham de los EAU (AED)", "RUB": "Rublo ruso (RUB)",
      "KZT": "Tenge kazajo (KZT)", "UZS": "Som uzbeko (UZS)", "MNT": "Tugrik mongol (MNT)"
    }
  },
  "itineraries": {
    "sectionTitle": "Rutas por región",
    "sectionSubtitle": "Recorridos diarios y tarifas estimadas para Seúl, Busan, Gangwon, Jeju, Incheon, Gyeonggi Norte, Gyeonggi Este, Gyeonggi Sur (Yongin), Jeolla y Daejeon.",
    "openBtn": "Ver detalle día a día",
    "transitLabel": "Transporte público y traslados",
    "fareLabel": "Tarifa estimada",
    "plans": [
      {
        "id": "yongin-1n2d",
        "badge": "Gyeonggi Sur · Yongin 1N2D",
        "title": "Yongin: Aldea Folclórica Coreana y Everland en 1 noche y 2 días",
        "summary": "Ruta dedicada de 1 noche y 2 días en Yongin que combina hanoks tradicionales y espectáculos con Everland.",
        "image": "./images/yongin-thumbnai.png",
        "days": [
          { "day": "Día 1", "title": "Paseo por la Aldea Folclórica Coreana · Check-in", "detail": "Recorre callejones de época Joseon y haz el check-in cerca de Giheung o Everland.", "transit": "Línea Bundang + bus desde Sanggal o taxi", "oneWayFare": "~₩1.800–₩3.500", "image": "./images/yongin-day1-folk-village.gif" },
          { "day": "Día 2", "title": "Jornada completa en Everland · Regreso", "detail": "Atracciones, jardines y desfiles antes de volver a Seúl.", "transit": "EverLine + línea Bundang/bus", "oneWayFare": "~₩2.000–₩4.200", "image": "./images/yongin-day2-everland.gif" }
        ]
      }
    ]
  },
  "destinations": {
    "sectionTitle": "Rutas por región",
    "sectionSubtitle": "Consulta las rutas de Seúl, Busan, Gangwon, Jeju, Incheon, Gyeonggi Norte, Gyeonggi Este, Gyeonggi Sur (Yongin), Jeolla y Daejeon.",
    "spots": []
  },
  "budget": {
    "sectionTitle": "Precios en Corea · Tarifas de taxi por ciudad y calculadora",
    "sectionSubtitle": "Elige duración, ritmo diario y traslado al aeropuerto para calcular una estimación.",
    "daysLabel": "Duración del viaje (días)",
    "styleLabel": "Estilo diario de gasto",
    "transferLabel": "Traslado al aeropuerto (ida y vuelta)",
    "currencyLabel": "Moneda de conversión",
    "styles": {
      "budget": { "label": "Económico", "perDayKrw": 85000, "desc": "Aperitivos, metro y bus" },
      "standard": { "label": "Equilibrado", "perDayKrw": 155000, "desc": "Restaurantes, cafés y entradas" },
      "comfort": { "label": "Confort", "perDayKrw": 260000, "desc": "Parrilla, compras y taxis" }
    },
    "transfers": {
      "allstop": { "label": "Tren AREX All-Stop (ida y vuelta)", "krw": 9500 },
      "express": { "label": "Tren AREX Express (ida y vuelta)", "krw": 22000 },
      "bus": { "label": "Bus limusina aeropuerto (ida y vuelta)", "krw": 34000 }
    },
    "estimatedTotalKrw": "Presupuesto total estimado (KRW)",
    "perDayAvg": "Comida, transporte y visitas / día",
    "transferCostLabel": "Traslado aeropuerto ida y vuelta",
    "priceBenchmarksTitle": "Referencias de precios locales",
    "benchmarks": [
      { "item": "Base de metro / bus urbano", "price": "~₩1.400–₩1.550" },
      { "item": "Kimbap / aperitivo / comida sencilla", "price": "₩8.000–₩13.000" },
      { "item": "Pollo frito entero", "price": "₩18.000–₩24.000" },
      { "item": "Café americano / latte", "price": "₩4.500–₩6.500" },
      { "item": "Samgyeopsal / parrilla (por persona)", "price": "₩18.000–₩30.000" }
    ],
    "taxiSectionTitle": "Tarifa base de taxi estándar por ciudad",
    "taxiNote": "Tarifa base de referencia.",
    "taxiFares": [
      { "region": "Seúl · Incheon · Busan", "fare": "₩4.800" },
      { "region": "Daegu", "fare": "₩4.500" },
      { "region": "Daejeon · Gwangju · Jeju · Gangwon · Jeolla", "fare": "₩4.000–₩4.800" }
    ]
  }
};
