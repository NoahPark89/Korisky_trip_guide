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
      "detail": "Puedes comprar una tarjeta T-money y recargarla con efectivo en la zona de llegadas (1.ª planta) o en tiendas de conveniencia del sótano B1 (CU, GS25, 7-Eleven), o usar quioscos WOWPASS para combinar cambio de divisas y transporte.",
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
      "detail": "Las cajas de autoservicio son habituales en CU, GS25 y 7-Eleven: escanea el código y paga con tarjeta o efectivo. Llevar algo de efectivo en KRW ayuda para recargar tarjetas, en mercados tradicionales y en locales pequeños. Como hay pocas papeleras en zonas concurridas, guarda vasos y envases hasta el alojamiento o una estación.",
      "ctaLabel": "Ver consejos de tienda",
      "image": "./images/tip-convenience-cash.png",
      "locationGuide": {
        "heading": "Puntos clave de autoservicio, efectivo y basura",
        "items": [
          { "tag": "Autoservicio", "place": "Escanear código → Elegir pago → Tarjeta o efectivo", "desc": "Pide ayuda al personal si falla el escaneo." },
          { "tag": "Efectivo (KRW)", "place": "Recarga de transporte · Mercados tradicionales · Locales pequeños", "desc": "Revisa comisiones y divisa al retirar en cajeros." },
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
      "detail": "Antes del check-in o tras el check-out, las taquillas en estaciones principales o la consigna en recepción facilitan los traslados. Lleva siempre contigo pasaporte, efectivo y electrónica, y respeta horarios y reciclaje.",
      "ctaLabel": "Ver equipaje y check-in",
      "image": "./images/tip-convenience.png",
      "locationGuide": {
        "heading": "Puntos clave de equipaje y alojamiento",
        "items": [
          { "tag": "Equipaje", "place": "Taquillas en estaciones metro/KTX · Recepción", "desc": "No dejes objetos de valor en taquillas." },
          { "tag": "Check-in/Out", "place": "Check-in ~15:00 · check-out ~11:00", "desc": "Avisa al hotel o anfitrión si llegas de madrugada." },
          { "tag": "Reciclaje", "place": "Separar basura general · reciclables · restos", "desc": "Sigue las indicaciones en hanoks o alojamientos." }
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
      "detail": "No existe costumbre de dejar propina en Corea y los acompañamientos suelen pedirse con botón de llamada o autoservicio. Algunas carnes a la parrilla piden mínimo 2 raciones; si vas solo, kimbap, gukbap o patios de comidas son cómodos. Revisa si debes descalzarte en hanoks y ten en cuenta que algunos baños tienen código en el recibo.",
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
      "detail": "Comprueba los requisitos de entrada y visado antes de volar y guarda bien tu pasaporte para compras Tax-Free y check-in. En aduana, respeta artículos restringidos, declaraciones y franquicias.",
      "ctaLabel": "Ver entrada y aduana",
      "image": "./images/tip-entry.png",
      "locationGuide": {
        "heading": "Puntos básicos de entrada, visa y aduana",
        "items": [
          { "tag": "Llegada", "place": "Control migratorio y pasaporte", "desc": "Mantén tu pasaporte a buen recaudo para Tax-Free y hotel." },
          { "tag": "Visa", "place": "Verificar exención, autorización o visado", "desc": "Confirma duración permitida antes de reservar." },
          { "tag": "Aduana y Tax-Free", "place": "Declarar artículos restringidos y límites", "desc": "Revisa normas sobre productos animales/vegetales." }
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
      "detail": "Sigue las indicaciones de Airport Railroad en B1. El Express llega sin paradas a la estación de Seúl en 43 minutos; el All-Stop para en Gimpo Airport, Hongdae y DMC.",
      "ctaLabel": "Comparar paradas",
      "image": "./images/tip-arex.png",
      "comparison": {
        "heading": "Comparativa de tren Express vs. All-Stop",
        "express": { "title": "Tren Express", "tag": "43 min · Sin paradas", "meta": "Asiento asignado · Naranja", "stops": "Terminales 1/2 ↔ Estación de Seúl directo." },
        "allStop": { "title": "Tren All-Stop", "tag": "~66 min · 14 estaciones", "meta": "Tarjeta T-money · Azul", "stops": "Terminales 1/2, Unseo, Geomam, Gyeyang, Gimpo Airport, Magongnaru, DMC, Hongdae, Gongdeok, Seúl." }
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
        { "label": "Kakao T (App Store)", "url": "https://apps.apple.com/kr/app/%EC%B9%B4%EC%B9%B4%EC%98%A4-t-%ED%83%9D%EC%8B%9C-%EC%84%B8%EC%B0%A8-%EC%A3%BC%EC%B0%A8-%EB%B0%94%EC%9D%B4%ED%81%AC-%ED%95%AD%EA%B3%B5-%ED%80%B5/id981110422" },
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
          { "tag": "SK Telecom", "place": "T1 1F Llegadas / T2 1F", "desc": "Roaming: +82-2-6343-9000" },
          { "tag": "KT Roaming", "place": "T1 1F Llegadas / T2 1F", "desc": "Roaming: +82-2-2190-0901" },
          { "tag": "LG U+", "place": "T1 1F Llegadas / T2 1F", "desc": "Roaming: +82-1544-0010" }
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
          { "tag": "6009 / 6000", "place": "Gangnam · Garosu-gil · COEX", "desc": "T1 1F 4A / 7A" },
          { "tag": "Interurbanos", "place": "Busan · Daegu · Daejeon · Gyeongju · Sokcho", "desc": "T1 1F puertas 11–13" }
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
      "detail": "Lleva pasaporte, carné de conducir e IDP físico según la convención de Ginebra.",
      "ctaLabel": "Reservar coche",
      "image": "./images/tip-rentcar.png",
      "locationGuide": {
        "heading": "Mostradores de alquiler en Incheon",
        "items": [
          { "tag": "Terminal 1", "place": "1F Llegadas Este (puertas 13–14)", "desc": "Lotte Rent-a-Car y SK Rent-a-Car" },
          { "tag": "Terminal 2", "place": "B1 Centro de transporte", "desc": "Mostradores junto a tren y bus" }
        ]
      },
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
        "id": "seoul-4d",
        "badge": "Seúl · 3 noches 4 días",
        "title": "Esencial de Seúl en 3 noches y 4 días",
        "summary": "Ruta base entre Gyeongbokgung, Bukchon, Insadong, Namsan/río Han, Hongdae y Myeongdong.",
        "image": "./images/city-seoul.png",
        "days": [
          { "day": "Día 1", "title": "Llegada a Incheon · Tarjeta · Myeongdong", "detail": "SIM/eSIM y transporte → Seúl → comida callejera en Myeongdong.", "transit": "AREX o bus (6001, 6015) + Metro Línea 4", "oneWayFare": "~₩4.750–₩17.000", "image": "./images/seoul-day1-myeongdong.gif" },
          { "day": "Día 2", "title": "Gyeongbokgung · Bukchon · Insadong/Ikseon-dong", "detail": "Palacio → callejones hanok → cafés y casas de té.", "transit": "Metro Línea 3 o buses (109, 171, 272)", "oneWayFare": "~₩1.400–₩1.550", "image": "./images/seoul-day2-gyeongbokgung.gif" },
          { "day": "Día 3", "title": "Hongdae · Río Han o N Seoul Tower", "detail": "Compras y paseo ribereño o mirador nocturno.", "transit": "Metro Línea 2 + 4 o buses Namsan", "oneWayFare": "~₩1.550–₩1.650", "image": "./images/seoul-day3-namsan-hanriver.gif" },
          { "day": "Día 4", "title": "Seongsu-dong · Regreso al aeropuerto", "detail": "Cafés y pop-ups → AREX o bus a Incheon.", "transit": "Metro Línea 2 → AREX o bus", "oneWayFare": "~₩4.750–₩17.000", "image": "./images/seoul-day4-seongsu.gif" }
        ]
      },
      {
        "id": "busan-3d",
        "badge": "Busán · 2 noches 3 días",
        "title": "Costa y ambiente de Busán en 2 noches y 3 días",
        "summary": "Blue Line Park en Haeundae, Gamcheon, Jagalchi y Gwangalli.",
        "image": "./images/city-busan.png",
        "days": [
          { "day": "Día 1", "title": "Viaje a Busán · Haeundae y Blue Line Park", "detail": "KTX o vuelo → tren costero y paseo por Haeundae.", "transit": "KTX + Metro Línea 2 o bus 1003", "oneWayFare": "KTX ~₩54.400 / local ~₩1.500–₩2.100", "image": "./images/busan-day1-haeundae.gif" },
          { "day": "Día 2", "title": "Gamcheon · Jagalchi y plaza BIFF", "detail": "Callejones de colores → mariscos y comida.", "transit": "Metro Línea 1 + minibuses", "oneWayFare": "~₩1.500–₩1.600", "image": "./images/busan-day2-gamcheon.gif" },
          { "day": "Día 3", "title": "Vista marina en Gwangalli · Regreso", "detail": "Café frente al puente → estación o aeropuerto.", "transit": "Metro Línea 2 o metro ligero", "oneWayFare": "~₩1.500–₩2.100", "image": "./images/busan-day3-gwangalli.gif" }
        ]
      },
      {
        "id": "gangwon-3d",
        "badge": "Gangwon (Sokcho · Costa Este) · 2 noches 3 días",
        "title": "Sokcho y costa Este en 2 noches y 3 días",
        "summary": "Playas, mercado central, Seoraksan y rutas costeras.",
        "image": "./images/city-gangwon.png",
        "days": [
          { "day": "Día 1", "title": "Playa de Sokcho · Yeonggeumjeong · Mercado", "detail": "Paseo costero y mercado central.", "transit": "Bus interurbano + buses 7, 7-1, 9, 9-1", "oneWayFare": "~₩1.530–₩1.700", "image": "./images/gangwon-day1-sokcho-beach.gif" },
          { "day": "Día 2", "title": "Seoraksan y costa Este", "detail": "Teleférico o sendero y traslado costero.", "transit": "Bus 7 o 7-1", "oneWayFare": "~₩1.530–₩2.500", "image": "./images/gangwon-day2-seoraksan.gif" },
          { "day": "Día 3", "title": "Mañana frente al mar · Regreso", "detail": "Café matinal → terminal de buses.", "transit": "Bus 7, 7-1 → terminal", "oneWayFare": "~₩1.530", "image": "./images/gangwon-day3-east-coast-morning.gif" }
        ]
      },
      {
        "id": "jeju-4d",
        "badge": "Jeju · 3 noches 4 días",
        "title": "Naturaleza y costa de Jeju en 3 noches y 4 días",
        "summary": "Seongsan Ilchulbong, cafés, cerdo negro y cítricos.",
        "image": "./images/city-jeju.png",
        "days": [
          { "day": "Día 1", "title": "Llegada a Jeju y costa", "detail": "Aeropuerto → cafés y paseo litoral.", "transit": "Buses 200/300 o 600, 800", "oneWayFare": "~₩1.150–₩5.500", "image": "./images/jeju-day1-jeju-coast.gif" },
          { "day": "Día 2", "title": "Seongsan Ilchulbong y este", "detail": "Seongsan y Seopjikoji.", "transit": "Buses 111 / 210", "oneWayFare": "~₩1.150–₩3.000", "image": "./images/jeju-day2-seongsan-ilchulbong.gif" },
          { "day": "Día 3", "title": "Oreum/té y atardecer oeste", "detail": "Sendero y cerdo negro a la parrilla.", "transit": "Buses 150/250 o 600", "oneWayFare": "~₩1.150–₩4.500", "image": "./images/jeju-day3-jeju-sunset.gif" },
          { "day": "Día 4", "title": "Mercado Dongmun · Salida", "detail": "Compras → aeropuerto de Jeju.", "transit": "Buses urbanos", "oneWayFare": "~₩1.150–₩1.200", "image": "./images/jeju-day4-dongmun-market.gif" }
        ]
      },
      {
        "id": "incheon-ganghwa-1n2d",
        "badge": "Incheon · 1 noche 2 días",
        "title": "Incheon (Songdo · Wolmido) + Ganghwa 1N2D",
        "summary": "Día 1 Songdo y Wolmido; Día 2 Ganghwa (Jeondeungsa y Mani).",
        "image": "./images/incheon-day1-songdo-chinatown.gif",
        "days": [
          { "day": "Día 1", "title": "Songdo · Chinatown · Wolmido", "detail": "Paseo marítimo y alojamiento.", "transit": "Metro Línea 1 y buses", "oneWayFare": "~₩1.400–₩18.000", "image": "./images/incheon-day1-songdo-chinatown.gif" },
          { "day": "Día 2", "title": "Jeondeungsa · Monte Mani → Regreso", "detail": "Templo y senderos en Ganghwa.", "transit": "Bus o coche/taxi", "oneWayFare": "~₩2.500–₩80.000", "image": "./images/incheon-ganghwa-jeondeungsa-daeungjeon.gif" }
        ]
      },
      {
        "id": "incheon-ganghwa-2n3d",
        "badge": "Incheon · 2 noches 3 días",
        "title": "Incheon y Ganghwa relajado 2N3D",
        "summary": "Ruta tranquila por Songdo, Wolmido y Ganghwa.",
        "image": "./images/incheon-day2-seaside-airport.gif",
        "days": [
          { "day": "Día 1", "title": "Songdo y Chinatown", "detail": "Luces nocturnas y estancia.", "transit": "Metro y buses", "oneWayFare": "~₩1.400–₩1.650", "image": "./images/incheon-day1-songdo-chinatown.gif" },
          { "day": "Día 2", "title": "Wolmido → Jeondeungsa", "detail": "Costa y templo en Ganghwa.", "transit": "Buses o coche", "oneWayFare": "~₩1.500–₩25.000", "image": "./images/incheon-ganghwa-jeondeungsa-daeungjeon.gif" },
          { "day": "Día 3", "title": "Monte Mani · Regreso", "detail": "Caminata y enlace a aeropuerto.", "transit": "Taxi/coche → AREX", "oneWayFare": "~₩1.500–₩80.000", "image": "./images/incheon-ganghwa-manisan.gif" }
        ]
      },
      {
        "id": "gyeonggi-bukbu-2n3d",
        "badge": "Gyeonggi Norte · 2 noches 3 días",
        "title": "Norte de Gyeonggi sin prisas 2N3D",
        "summary": "Goyang, Paju, Dongducheon y Pocheon.",
        "image": "./images/gyeonggi-bukbu-haengjusanseong-sunset.gif",
        "days": [
          { "day": "Día 1", "title": "Goyang · Paju", "detail": "Lago Ilsan, Haengjusanseong y Paju.", "transit": "Tren/bus o coche", "oneWayFare": "~₩2.000–₩20.000", "image": "./images/gyeonggi-bukbu-haengjusanseong-sunset.gif" },
          { "day": "Día 2", "title": "Paju → Dongducheon → Pocheon", "detail": "Nijimori Studio y Art Valley.", "transit": "Coche o bus + taxi", "oneWayFare": "~₩45.000–₩85.000/día", "image": "./images/pocheon-art-valley.gif" },
          { "day": "Día 3", "title": "Terra Fantasia · Regreso", "detail": "Visita y vuelta a Seúl.", "transit": "Bus + taxi", "oneWayFare": "~₩4.000–₩25.000", "image": "./images/pocheon-terra-fantasia.gif" }
        ]
      },
      {
        "id": "gapyeong-1n2d",
        "badge": "Gyeonggi Este · Gapyeong 1N2D",
        "title": "Gapyeong: Nami, camping y arboreto 1N2D",
        "summary": "Isla Nami, camping y naturaleza.",
        "image": "./images/gyeonggi-dongbu-thumbnail.gif",
        "days": [
          { "day": "Día 1", "title": "Isla Nami · Camping", "detail": "Paseo y descanso nocturno.", "transit": "Gyeongchun / ITX + taxi", "oneWayFare": "~₩2.000–₩85.000", "image": "./images/gapyeong-nami-island.gif" },
          { "day": "Día 2", "title": "Arboreto · Regreso", "detail": "Senderos y café.", "transit": "Coche o bus/taxi", "oneWayFare": "~₩2.000–₩85.000", "image": "./images/gapyeong-arboretum-camping.gif" }
        ]
      },
      {
        "id": "gapyeong-2n3d",
        "badge": "Gyeonggi Este · Gapyeong 2N3D",
        "title": "Gapyeong relajado 2N3D",
        "summary": "Nami, arboreto y camping en 2 noches.",
        "image": "./images/gyeonggi-dongbu-thumbnail.gif",
        "days": [
          { "day": "Día 1", "title": "Isla Nami · Check-in", "detail": "Senderos y llegada.", "transit": "Gyeongchun / ITX / coche", "oneWayFare": "~₩2.000–₩85.000", "image": "./images/gapyeong-nami-island.gif" },
          { "day": "Día 2", "title": "Arboreto · Camping", "detail": "Naturaleza y fogata.", "transit": "Coche o taxi/bus", "oneWayFare": "~₩10.000–₩85.000", "image": "./images/gapyeong-arboretum-camping.gif" },
          { "day": "Día 3", "title": "Café matinal · Regreso", "detail": "Salida por Gapyeong.", "transit": "Tren o bus", "oneWayFare": "~₩2.000–₩7.500", "image": "./images/gapyeong-arboretum-camping.gif" }
        ]
      },
      {
        "id": "yangpyeong-1n2d",
        "badge": "Gyeonggi Este · Yangpyeong 1N2D",
        "title": "Yangpyeong: bici en Paldang y pensión 1N2D",
        "summary": "Ruta ciclista y estancia en pensión.",
        "image": "./images/gyeonggi-dongbu-thumbnail.gif",
        "days": [
          { "day": "Día 1", "title": "Ruta bici · Pensión", "detail": "Recorrido ribereño y descanso.", "transit": "Gyeongui-Jungang / KTX", "oneWayFare": "~₩2.000–₩22.000", "image": "./images/yangpyeong-paldang-bike.gif" },
          { "day": "Día 2", "title": "Mañana y café · Regreso", "detail": "Check-out y vuelta.", "transit": "Tren, bus o taxi", "oneWayFare": "~₩2.000–₩22.000", "image": "./images/yangpyeong-paldang-bike.gif" }
        ]
      },
      {
        "id": "yongin-1n2d",
        "badge": "Gyeonggi Sur · Yongin 1N2D",
        "title": "Yongin: Aldea Folclórica Coreana y Everland en 1 noche y 2 días",
        "summary": "Ruta dedicada de 1 noche y 2 días en Yongin que combina hanoks tradicionales y espectáculos con Everland.",
        "image": "./images/yongin-thumbnai.png",
        "days": [
          { "day": "Día 1", "title": "Aldea Folclórica Coreana · Check-in", "detail": "Espectáculos tradicionales y check-in cerca de Giheung o Everland.", "transit": "Línea Bundang + bus desde Sanggal o taxi", "oneWayFare": "~₩1.800–₩3.500", "image": "./images/yongin-day1-folk-village.gif" },
          { "day": "Día 2", "title": "Jornada completa en Everland · Regreso", "detail": "Atracciones, jardines y desfiles antes de volver.", "transit": "EverLine + línea Bundang/bus", "oneWayFare": "~₩2.000–₩4.200", "image": "./images/yongin-day2-everland.gif" }
        ]
      },
      {
        "id": "jeolla-3d",
        "badge": "Jeolla (Jeonju) · 2 noches 3 días",
        "title": "Aldea hanok de Jeonju y gastronomía 2N3D",
        "summary": "Hanok, Gyeonggijeon y mercado Nambu.",
        "image": "./images/city-jeolla.png",
        "days": [
          { "day": "Día 1", "title": "Aldea hanok y bibimbap", "detail": "Callejones y cocina local.", "transit": "Bus 119 o 79", "oneWayFare": "~₩1.650–₩1.700", "image": "./images/jeolla-day1-jeonju-hanok.gif" },
          { "day": "Día 2", "title": "Gyeonggijeon · Mercado nocturno", "detail": "Omokdae y Nambu.", "transit": "Buses o taxi", "oneWayFare": "~₩1.650–₩8.000", "image": "./images/jeolla-day2-nambu-night-market.gif" },
          { "day": "Día 3", "title": "Casa de té · Regreso", "detail": "Cierre gastronómico.", "transit": "Buses 79, 119", "oneWayFare": "~₩1.650", "image": "./images/jeolla-day3-hanok-tea.gif" }
        ]
      },
      {
        "id": "daejeon-2d",
        "badge": "Daejeon · 1 noche 2 días",
        "title": "Sungsimdang y centro de Daejeon 1N2D",
        "summary": "Panadería Sungsimdang, mercado central y Daecheongho.",
        "image": "./images/city-daejeon.png",
        "days": [
          { "day": "Día 1", "title": "Sungsimdang y mercado central", "detail": "Kal-guksu o dubu-duruchigi.", "transit": "Metro Línea 1 o bus", "oneWayFare": "~₩1.400–₩1.550", "image": "./images/daejeon-day1-sungsimdang.gif" },
          { "day": "Día 2", "title": "Parque / Daecheongho · Regreso", "detail": "Paseo y salida.", "transit": "Buses y Línea 1", "oneWayFare": "~₩1.400–₩1.550", "image": "./images/daejeon-day2-daecheongho.gif" }
        ]
      }
    ]
  },
  "destinations": {
    "sectionTitle": "Rutas por región",
    "sectionSubtitle": "Consulta las rutas de Seúl, Busán, Gangwon, Jeju, Incheon, Gyeonggi Norte, Gyeonggi Este, Gyeonggi Sur (Yongin), Jeolla y Daejeon.",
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
      { "region": "Seúl · Incheon · Busán", "fare": "₩4.800" },
      { "region": "Daegu", "fare": "₩4.500" },
      { "region": "Daejeon · Gwangju · Jeju · Gangwon · Jeolla", "fare": "₩4.000–₩4.800" }
    ]
  }
};
