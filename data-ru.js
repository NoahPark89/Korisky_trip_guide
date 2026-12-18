window.travelData = window.travelData || {};
var travelData = window.travelData;
travelData["ru"] = {
  "badge": "Путеводитель для первой поездки в Корею",
  "heroTitle": "Почувствуйте пульс Кореи",
  "heroSubtitle": "Нужные приложения, транспорт, культура и практические советы для первой поездки в Южную Корею.",
  "searchPlaceholder": "Поиск советов (например: метро, магазин, базовый корейский, туалет, таможня)...",
  "readMore": "Подробнее",
  "footer": "© 2026 Korisky Trip Guide. Личный сайт-путеводитель по Южной Корее.",
  "footerCopyright": "All rights reserved. Контент и путеводители этого личного сайта защищены авторским правом.",
  "footerInquiryLabel": "Спонсорство и партнёрство:",
  "navTips": "Советы",
  "navPlanner": "Курс · Маршруты · Бюджет",
  "navDestinations": "Маршруты по регионам",
  "categories": [
    { "id": "all", "name": "Все" },
    { "id": "apps", "name": "Полезные приложения" },
    { "id": "transport", "name": "Транспорт и оплата" },
    { "id": "convenience", "name": "Удобства в городе" },
    { "id": "korean", "name": "Корейский в поездке" },
    { "id": "food", "name": "Еда и культура" },
    { "id": "entry", "name": "Въезд / Виза / Таможня" },
    { "id": "emergency", "name": "Связь и экстренные службы" }
  ],
  "tips": [
    {
      "id": 1,
      "category": "apps",
      "badge": "Важно",
      "title": "Используйте Naver Map или KakaoMap вместо Google Maps",
      "summary": "В Южной Корее пешая и автомобильная навигация в Google Maps ограничена из-за требований безопасности.",
      "detail": "Установите Naver Map или KakaoMap до прилёта. В них есть англоязычные настройки, расписание метро в реальном времени и подсказки по выходам.",
      "ctaLabel": "Ссылки на карты",
      "image": "./images/tip-map.png",
      "links": [
        { "label": "Открыть Naver Map", "url": "https://map.naver.com/" },
        { "label": "Открыть KakaoMap", "url": "https://map.kakao.com/" }
      ]
    },
    {
      "id": 2,
      "category": "transport",
      "badge": "Транспортная карта",
      "title": "Где купить и получить T-money и WOWPASS в аэропорту",
      "summary": "Оплата метро, автобусов и круглосуточных магазинов одной картой! Уточните точки в аэропорту.",
      "detail": "Карту T-money можно купить и пополнить наличными в зоне прилёта на 1-м этаже или в магазинах B1 (CU, GS25, 7-Eleven), а киоски WOWPASS совмещают обмен валюты и транспортную карту.",
      "ctaLabel": "Схема и точки выдачи",
      "image": "./images/tip-tmoney.png",
      "locationGuide": {
        "heading": "Точки покупки и выдачи в аэропорту Инчхон по этажам",
        "items": [
          { "tag": "WOWPASS T1", "place": "Терминал 1 · B1 перед турникетами AREX и 1F Прилёт", "desc": "Оранжевые киоски у турникетов и рядом с выходами 7–8" },
          { "tag": "WOWPASS T2", "place": "Терминал 2 · B1 Транспортный центр", "desc": "Напротив турникетов Airport Railroad" },
          { "tag": "T-money", "place": "1F Прилёт и магазины B1 (CU · GS25 · 7-Eleven)", "desc": "На кассах круглосуточно, пополнение в автоматах метро" }
        ]
      },
      "links": [
        { "label": "Официальная карта WOWPASS", "url": "https://www.wowpass.io/locations" },
        { "label": "Официальная информация T-money", "url": "https://pay.tmoney.co.kr/" },
        { "label": "Схема этажей аэропорта Инчхон", "url": "https://www.airport.kr/ap_ko/1461/subview.do" }
      ]
    },
    {
      "id": 11,
      "category": "convenience",
      "badge": "Магазины · Наличные",
      "title": "Кассы самообслуживания, наличные и правила утилизации мусора",
      "summary": "Как пользоваться кассами самообслуживания, когда пригодятся наличные и где выбрасывать мусор.",
      "detail": "В CU, GS25 и 7-Eleven часто стоят кассы самообслуживания. Наличные в KRW удобны для пополнения карты и на рынках. Уличных урн в людных кварталах мало, поэтому стаканчики и упаковку лучше уносить до отеля или станции.",
      "ctaLabel": "Советы по магазинам",
      "image": "./images/tip-convenience-cash.png",
      "locationGuide": {
        "heading": "Важные детали о кассах, наличных и мусоре",
        "items": [
          { "tag": "Самообслуживание", "place": "Сканирование → Выбор оплаты → Карта или наличные", "desc": "При сбое обратитесь к сотруднику." },
          { "tag": "Наличные (KRW)", "place": "Пополнение карты · Традиционные рынки · Небольшие кафе", "desc": "Учитывайте комиссии банкоматов и выбор валюты." },
          { "tag": "Мусор", "place": "Мало уличных урн в людных кварталах", "desc": "Выбрасывайте в отеле или на станциях." }
        ]
      }
    },
    {
      "id": 12,
      "category": "convenience",
      "badge": "Багаж · Заселение",
      "title": "Хранение багажа в дни переездов, заселение и сортировка",
      "summary": "Где оставить чемодан при переезде (ячейки на станциях, ресепшен) и правила проживания.",
      "detail": "Камеры хранения на крупных станциях и ресепшен облегчают переезды. Паспорт, наличные и электронику держите при себе, соблюдайте время заезда/выезда и сортировку мусора.",
      "ctaLabel": "Багаж и заселение",
      "image": "./images/tip-convenience.png",
      "locationGuide": {
        "heading": "Контрольные точки по багажу и проживанию",
        "items": [
          { "tag": "Багаж", "place": "Ячейки на станциях метро/KTX · Ресепшен", "desc": "Не оставляйте ценности в ячейках." },
          { "tag": "Заезд/Выезд", "place": "Заезд ~15:00 · выезд ~11:00", "desc": "Предупредите отель при позднем прилёте." },
          { "tag": "Сортировка", "place": "Обычный мусор · Вторсырьё · Пищевые отходы", "desc": "Следуйте правилам жилья." }
        ]
      }
    },
    {
      "id": 13,
      "category": "korean",
      "badge": "Корейский в поездке",
      "title": "Полезные фразы на корейском для путешественников",
      "summary": "Приветствие, извинения, заказ, счёт, острота, с собой, туалет и просьба сфотографировать.",
      "detail": "Короткие вежливые фразы на корейском помогают проще общаться в кафе и магазинах.",
      "ctaLabel": "Карточки фраз",
      "image": "./images/tip-korean.png",
      "phraseSheet": {
        "heading": "Корейские фразы по ситуациям",
        "items": [
          { "scene": "Приветствие", "kr": "안녕하세요", "pron": "Annyeonghaseyo", "meaning": "Здравствуйте / Привет (Hello)", "tip": "Базовое приветствие при входе." },
          { "scene": "Извинение", "kr": "죄송합니다", "pron": "Joesonghamnida", "meaning": "Извините / Простите (I'm sorry / Excuse me)", "tip": "Подходит при просьбе об извинении." },
          { "scene": "Сделать заказ", "kr": "주문할게요", "pron": "Jumunhalgeyo", "meaning": "Буду заказывать (I'd like to order)", "tip": "Удобно для вызова персонала." },
          { "scene": "Попросить счёт", "kr": "계산해 주세요", "pron": "Gyesanhae juseyo", "meaning": "Рассчитайте, пожалуйста (Bill / Check, please)", "tip": "На кассе или при оплате." },
          { "scene": "Менее остро", "kr": "맵지 않게 해 주세요", "pron": "Maepji anhge hae juseyo", "meaning": "Не слишком остро, пожалуйста (Not spicy, please)", "tip": "Для супов и лапши." },
          { "scene": "С собой", "kr": "포장해 주세요", "pron": "Pojanghae juseyo", "meaning": "С собой / Упакуйте (For takeout / Pack this)", "tip": "Для напитков и остатков еды." },
          { "scene": "Где туалет", "kr": "화장실 어디예요?", "pron": "Hwajangsil eodiyeyo?", "meaning": "Где туалет? (Where is the restroom?)", "tip": "На вокзалах и в торговых центрах." },
          { "scene": "Попросить фото", "kr": "사진 찍어 주실 수 있나요?", "pron": "Sajin jjigeo jusil su innayo?", "meaning": "Сфотографируете? (Could you take a photo?)", "tip": "Вежливая просьба у достопримечательностей." }
        ]
      }
    },
    {
      "id": 3,
      "category": "food",
      "badge": "Еда · Культура · Туалет",
      "title": "Правила в кафе, ресторанах, жилье и туалетах",
      "summary": "Без чаевых, заказ часто от 2 порций, снятие обуви и коды на дверях туалетов.",
      "detail": "Чаевые не приняты. В одиночку удобнее выбирать кимпаб, кукпаб или фуд-корты. В ханоках проверяйте правила обуви, а код двери туалета иногда печатают на чеке.",
      "ctaLabel": "Правила и туалеты",
      "image": "./images/tip-food.png",
      "locationGuide": {
        "heading": "На что обратить внимание в кафе, жилье и туалетах",
        "items": [
          { "tag": "Еда/Один", "place": "Без чаевых · Часто от 2 порций", "desc": "Удобны кимпаб, кукпаб, фуд-корты." },
          { "tag": "Кафе/Жильё", "place": "Киоски · Сменная обувь", "desc": "Проверяйте правила при входе в ханок." },
          { "tag": "Туалеты", "place": "Знаки М/Ж · Код двери", "desc": "Код иногда печатают на чеке." }
        ]
      }
    },
    {
      "id": 14,
      "category": "entry",
      "badge": "Въезд · Виза · Таможня",
      "title": "Правила въезда, проверка визы, таможня и Tax-Free",
      "summary": "Процедуры по прилёту, хранение паспорта, условия пребывания, таможня и возврат налога.",
      "detail": "Заранее проверьте визовые требования и берегите паспорт для Tax-Free и заселения. На таможне соблюдайте правила декларирования и лимиты.",
      "ctaLabel": "Въезд и таможня",
      "image": "./images/tip-entry.png",
      "locationGuide": {
        "heading": "Основные правила въезда, визы и таможни",
        "items": [
          { "tag": "Прилёт", "place": "Паспортный контроль", "desc": "Храните паспорт для Tax-Free." },
          { "tag": "Виза", "place": "Уточните безвиз или визу", "desc": "Проверьте срок пребывания." },
          { "tag": "Таможня и Tax-Free", "place": "Декларирование и лимиты", "desc": "Уточните правила ввоза." }
        ]
      },
      "links": [
        { "label": "Таможенная служба Кореи", "url": "https://www.customs.go.kr/english/main.do" },
        { "label": "HiKorea", "url": "https://www.hikorea.go.kr/" }
      ]
    },
    {
      "id": 4,
      "category": "transport",
      "badge": "Аэроэкспресс",
      "title": "Аэропорт Инчхон → Сеул: AREX Express или All-Stop",
      "summary": "Сравните экспресс и обычный поезд от транспортного центра на уровне B1.",
      "detail": "Экспресс идёт без остановок до Сеульского вокзала за 43 минуты, обычный — с остановками в Кимпхо, Хондэ и DMC.",
      "ctaLabel": "Сравнить остановки",
      "image": "./images/tip-arex.png",
      "comparison": {
        "heading": "Сравнение поездов Express и All-Stop",
        "express": { "title": "Поезд Express", "tag": "43 мин · Без остановок", "meta": "Фиксированные места · Оранжевый", "stops": "Терминалы 1/2 ↔ Сеульский вокзал." },
        "allStop": { "title": "Поезд All-Stop", "tag": "~66 мин · 14 станций", "meta": "T-money · Синий", "stops": "Терминалы 1/2, Унсо, Комам, Кеян, Кимпхо, Магоннару, DMC, Хондэ, Кондок, Сеул." }
      },
      "links": [{ "label": "Официальный сайт AREX", "url": "https://www.arex.or.kr/" }]
    },
    {
      "id": 5,
      "category": "apps",
      "badge": "Перевод и такси",
      "title": "Papago, Kakao T и Uber в Корее",
      "summary": "Переводите меню через Papago и вызывайте такси в Kakao T или Uber.",
      "detail": "Перевод по фото в Papago; Uber работает с местными такси и часто принимает зарубежные аккаунты и карты.",
      "ctaLabel": "Ссылки на Papago, Kakao T и Uber",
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
      "badge": "Круглосуточно",
      "title": "Горячая линия туризма и перевода 1330",
      "summary": "Бесплатный многоязычный перевод 24/7 и туристические справки.",
      "detail": "1330 — туризм, 112 — полиция, 119 — скорая и пожарные.",
      "ctaLabel": "Сайт по туризму",
      "image": "./images/tip-1330.png",
      "links": [{ "label": "Visit Korea", "url": "https://english.visitkorea.or.kr/" }]
    },
    {
      "id": 7,
      "category": "emergency",
      "badge": "Шаг 1 · Связь в аэропорту",
      "title": "Первый шаг по прилёту: eSIM, SIM-карта или Pocket Wi-Fi",
      "summary": "Стойки SKT, KT и LG U+ в зоне прилёта Инчхона и контакты поддержки.",
      "detail": "1) eSIM по QR, 2) SIM по паспорту, 3) Pocket Wi-Fi с возвратом перед вылетом.",
      "ctaLabel": "Стойки операторов и контакты",
      "image": "./images/tip-sim.png",
      "locationGuide": {
        "heading": "Операторы в аэропорту Инчхон (SKT · KT · LG U+)",
        "items": [
          { "tag": "SK Telecom", "place": "T1 1F / T2 1F", "desc": "Роуминг: +82-2-6343-9000" },
          { "tag": "KT Roaming", "place": "T1 1F / T2 1F", "desc": "Роуминг: +82-2-2190-0901" },
          { "tag": "LG U+", "place": "T1 1F / T2 1F", "desc": "Роуминг: +82-1544-0010" }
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
      "badge": "Шаг 2 · Автобус в город",
      "title": "Автобусы-лимузины из Инчхона: маршруты, номера и остановки",
      "summary": "Прямые рейсы с 1-го этажа в Сеул (Мёндон, Хондэ, Каннам) и другие города.",
      "detail": "Купите билет на 1-м этаже и пройдите к остановке; багаж загружает водитель.",
      "ctaLabel": "Номера автобусов и остановки",
      "image": "./images/tip-bus.png",
      "locationGuide": {
        "heading": "Основные направления и остановки T1 1F",
        "items": [
          { "tag": "№ 6001 / 6015", "place": "Мёндон · Ыльджиро · Тондэмун", "desc": "T1 1F 5B / 11B" },
          { "tag": "№ 6002", "place": "Хондэ · Синчхон · Чонно", "desc": "T1 1F 5B" },
          { "tag": "№ 6009 / 6000", "place": "Каннам · Каросу-гиль · COEX", "desc": "T1 1F 4A / 7A" },
          { "tag": "Междугородние", "place": "Пусан · Тэгу · Тэджон · Кёнджу · Сокчхо", "desc": "T1 1F выходы 11–13" }
        ]
      },
      "links": [
        { "label": "Маршруты автобусов Инчхона", "url": "https://www.airport.kr/ap_ko/1504/subview.do" },
        { "label": "Bustago", "url": "https://www.bustago.or.kr/" }
      ]
    },
    {
      "id": 10,
      "category": "transport",
      "badge": "Шаг 2 · Аренда авто",
      "title": "Аренда авто в Инчхоне: бронь, стойки и права IDP",
      "summary": "Бронируйте заранее и получайте на T1 1F / T2 B1 с оригиналом IDP.",
      "detail": "Паспорт, национальные права и бумажные IDP по Женевской конвенции.",
      "ctaLabel": "Арендовать авто",
      "image": "./images/tip-rentcar.png",
      "locationGuide": {
        "heading": "Стойки аренды авто в Инчхоне",
        "items": [
          { "tag": "Терминал 1", "place": "1F Прилёт Восток (выходы 13–14)", "desc": "Lotte Rent-a-Car и SK Rent-a-Car" },
          { "tag": "Терминал 2", "place": "B1 Транспортный центр", "desc": "Стойки у поездов и автобусов" }
        ]
      },
      "links": [
        { "label": "Аренда авто (Trip.com)", "url": "https://www.trip.com/t/mloZug29cX2" },
        { "label": "Lotte Rent-a-Car", "url": "https://www.lotterentacar.net/hp/eng/reservation/index.do" },
        { "label": "SK Rent-a-Car", "url": "https://www.skcarrental.com/eng/" }
      ]
    },
    {
      "id": 15,
      "category": "transport",
      "badge": "KTX · Билеты",
      "title": "Бронирование поездов KTX",
      "summary": "Основные маршруты KTX с Сеульского вокзала (Пусан, Тэджон, Ёсу, Чонджу) и ссылки на бронь.",
      "detail": "В выходные и высокий сезон билеты раскупают быстро, лучше бронировать заранее.",
      "ctaLabel": "Маршруты и бронь KTX",
      "image": "./images/tip-ktx.png",
      "locationGuide": {
        "heading": "Основные направления KTX от Сеульского вокзала",
        "items": [
          { "tag": "Сеул → Пусан", "place": "Линия Кёнбу KTX · ~2 ч 15 мин–2 ч 45 мин", "desc": "Хэундэ, Кваналли, Чагальчхи" },
          { "tag": "Сеул → Тэджон", "place": "Линия Кёнбу KTX · ~50 мин–1 ч", "desc": "Сонсимдан и центр" },
          { "tag": "Сеул → Ёсу Экспо", "place": "Линия Чолла KTX · ~3 ч", "desc": "Набережная и канатная дорога" },
          { "tag": "Сеул → Чонджу", "place": "Линия Чолла KTX · ~1 ч 40 мин–2 ч", "desc": "Деревня ханоков и рынок Намбу" }
        ]
      },
      "links": [
        { "label": "KTX Сеул → Пусан", "url": "https://www.trip.com/t/YLxtatC9cX2" },
        { "label": "KTX Сеул → Тэджон", "url": "https://www.trip.com/t/JrxxGgD9cX2" },
        { "label": "KTX Сеул → Ёсу", "url": "https://www.trip.com/t/MLO4XHE9cX2" },
        { "label": "KTX Сеул → Чонджу", "url": "https://www.trip.com/t/e9UyDpE9cX2" }
      ]
    }
  ],
  "fx": {
    "title": "Актуальный курс → KRW (Вона)",
    "subtitle": "Эквивалент 1 единицы валюты в вонах и быстрый калькулятор",
    "converterLabel": "Быстрый перевод в KRW",
    "amountPlaceholder": "Введите сумму",
    "updatedPrefix": "Обновлено:",
    "fallbackNote": "Ориентировочный курс",
    "currencies": {
      "USD": "Доллар США (USD)", "EUR": "Евро (EUR)", "JPY": "Японская иена (JPY)", "CNY": "Китайский юань (CNY)",
      "THB": "Тайский бат (THB)", "MXN": "Мексиканское песо (MXN)", "BRL": "Бразильский реал (BRL)",
      "SAR": "Саудовский риял (SAR)", "AED": "Дирхам ОАЭ (AED)", "RUB": "Российский рубль (RUB)",
      "KZT": "Казахстанский тенге (KZT)", "UZS": "Узбекский сум (UZS)", "MNT": "Монгольский тугрик (MNT)"
    }
  },
  "itineraries": {
    "sectionTitle": "Маршруты по регионам",
    "sectionSubtitle": "Переезды по дням и примерная стоимость для Сеула, Пусана, Канвондо, Чеджу, Инчхона, северного Кёнгидо, восточного Кёнгидо, южного Кёнгидо (Ёнъин), Чолладо и Тэджона.",
    "openBtn": "Подробнее по дням",
    "transitLabel": "Транспорт и переезды",
    "fareLabel": "Примерная цена",
    "plans": [
      {
        "id": "seoul-4d",
        "badge": "Сеул · 3 ночи 4 дня",
        "title": "Базовый маршрут по Сеулу за 3 ночи и 4 дня",
        "summary": "Кёнбоккун, Букчхон, Инсадон, Намсан/река Хан, Хондэ и Мёндон.",
        "image": "./images/city-seoul.png",
        "days": [
          { "day": "День 1", "title": "Прилёт в Инчхон · Карта · Мёндон", "detail": "Связь и карта → Сеул → уличная еда в Мёндоне.", "transit": "AREX или автобус (6001, 6015) + метро ветка 4", "oneWayFare": "~₩4 750–₩17 000", "image": "./images/seoul-day1-myeongdong.gif" },
          { "day": "День 2", "title": "Кёнбоккун · Букчхон · Инсадон/Иксондон", "detail": "Дворец → ханоки → чайные и кафе.", "transit": "Метро ветка 3 или автобусы (109, 171, 272)", "oneWayFare": "~₩1 400–₩1 550", "image": "./images/seoul-day2-gyeongbokgung.gif" },
          { "day": "День 3", "title": "Хондэ · Река Хан или N Seoul Tower", "detail": "Прогулка и вечерний вид.", "transit": "Метро ветка 2 + 4 или шаттлы Намсан", "oneWayFare": "~₩1 550–₩1 650", "image": "./images/seoul-day3-namsan-hanriver.gif" },
          { "day": "День 4", "title": "Сонсудон · Дорога в аэропорт", "detail": "Кафе и поп-апы → AREX или автобус.", "transit": "Метро ветка 2 → AREX или автобус", "oneWayFare": "~₩4 750–₩17 000", "image": "./images/seoul-day4-seongsu.gif" }
        ]
      },
      {
        "id": "busan-3d",
        "badge": "Пусан · 2 ночи 3 дня",
        "title": "Побережье и атмосфера Пусана за 2 ночи и 3 дня",
        "summary": "Blue Line Park в Хэундэ, Камчхон, Чагальчхи и Кваналли.",
        "image": "./images/city-busan.png",
        "days": [
          { "day": "День 1", "title": "Дорога в Пусан · Хэундэ и Blue Line Park", "detail": "KTX или перелёт → прибрежный поезд.", "transit": "KTX + метро ветка 2 или автобус 1003", "oneWayFare": "KTX ~₩54 400 / город ~₩1 500–₩2 100", "image": "./images/busan-day1-haeundae.gif" },
          { "day": "День 2", "title": "Камчхон · Чагальчхи и площадь BIFF", "detail": "Улочки и морепродукты.", "transit": "Метро ветка 1 + маршрутки", "oneWayFare": "~₩1 500–₩1 600", "image": "./images/busan-day2-gamcheon.gif" },
          { "day": "День 3", "title": "Вид на Кваналли · Возвращение", "detail": "Кафе у моста → вокзал или аэропорт.", "transit": "Метро ветка 2 или лёгкое метро", "oneWayFare": "~₩1 500–₩2 100", "image": "./images/busan-day3-gwangalli.gif" }
        ]
      },
      {
        "id": "gangwon-3d",
        "badge": "Канвондо (Сокчхо · Восток) · 2 ночи 3 дня",
        "title": "Сокчхо и восточное побережье за 2 ночи и 3 дня",
        "summary": "Пляжи, центральный рынок, Сораксан и переезды у моря.",
        "image": "./images/city-gangwon.png",
        "days": [
          { "day": "День 1", "title": "Пляж Сокчхо · Ёнгымджон · Рынок", "detail": "Прогулка и закуски на рынке.", "transit": "Междугородний автобус + 7, 7-1, 9, 9-1", "oneWayFare": "~₩1 530–₩1 700", "image": "./images/gangwon-day1-sokcho-beach.gif" },
          { "day": "День 2", "title": "Сораксан и восточный берег", "detail": "Канатная дорога или тропа.", "transit": "Автобус 7 или 7-1", "oneWayFare": "~₩1 530–₩2 500", "image": "./images/gangwon-day2-seoraksan.gif" },
          { "day": "День 3", "title": "Утро у моря · Возвращение", "detail": "Кафе → автовокзал.", "transit": "Автобус 7, 7-1 → терминал", "oneWayFare": "~₩1 530", "image": "./images/gangwon-day3-east-coast-morning.gif" }
        ]
      },
      {
        "id": "jeju-4d",
        "badge": "Чеджу · 3 ночи 4 дня",
        "title": "Природа и берег Чеджу за 3 ночи и 4 дня",
        "summary": "Сонсан Ильчульбон, кафе, чёрная свинина и цитрусы.",
        "image": "./images/city-jeju.png",
        "days": [
          { "day": "День 1", "title": "Прилёт на Чеджу и берег", "detail": "Аэропорт и прогулка у моря.", "transit": "Автобусы 200/300 или 600, 800", "oneWayFare": "~₩1 150–₩5 500", "image": "./images/jeju-day1-jeju-coast.gif" },
          { "day": "День 2", "title": "Сонсан Ильчульбон и восток", "detail": "Сонсан и Сопджикоджи.", "transit": "Автобусы 111 / 210", "oneWayFare": "~₩1 150–₩3 000", "image": "./images/jeju-day2-seongsan-ilchulbong.gif" },
          { "day": "День 3", "title": "Орым/чай и закат на западе", "detail": "Тропа и барбекю.", "transit": "Автобусы 150/250 или 600", "oneWayFare": "~₩1 150–₩4 500", "image": "./images/jeju-day3-jeju-sunset.gif" },
          { "day": "День 4", "title": "Рынок Тонмун · Вылет", "detail": "Сувениры → аэропорт Чеджу.", "transit": "Городские автобусы", "oneWayFare": "~₩1 150–₩1 200", "image": "./images/jeju-day4-dongmun-market.gif" }
        ]
      },
      {
        "id": "incheon-ganghwa-1n2d",
        "badge": "Инчхон · 1 ночь 2 дня",
        "title": "Инчхон (Сондо · Вольмидо) + Канхва 1Н2Д",
        "summary": "День 1 Сондо и Вольмидо; День 2 остров Канхва.",
        "image": "./images/incheon-day1-songdo-chinatown.gif",
        "days": [
          { "day": "День 1", "title": "Сондо · Чайнатаун · Вольмидо", "detail": "Набережная и ночёвка.", "transit": "Метро ветка 1 и автобусы", "oneWayFare": "~₩1 400–₩18 000", "image": "./images/incheon-day1-songdo-chinatown.gif" },
          { "day": "День 2", "title": "Чондынса · Гора Мани → Возвращение", "detail": "Храм и тропы на Канхва.", "transit": "Автобус или авто/такси", "oneWayFare": "~₩2 500–₩80 000", "image": "./images/incheon-ganghwa-jeondeungsa-daeungjeon.gif" }
        ]
      },
      {
        "id": "incheon-ganghwa-2n3d",
        "badge": "Инчхон · 2 ночи 3 дня",
        "title": "Инчхон и Канхва без спешки 2Н3Д",
        "summary": "Спокойный маршрут по Сондо, Вольмидо и Канхва.",
        "image": "./images/incheon-day2-seaside-airport.gif",
        "days": [
          { "day": "День 1", "title": "Сондо и Чайнатаун", "detail": "Огни набережной и отель.", "transit": "Метро и автобусы", "oneWayFare": "~₩1 400–₩1 650", "image": "./images/incheon-day1-songdo-chinatown.gif" },
          { "day": "День 2", "title": "Вольмидо → Чондынса", "detail": "Берег и храм на Канхва.", "transit": "Автобусы или авто", "oneWayFare": "~₩1 500–₩25 000", "image": "./images/incheon-ganghwa-jeondeungsa-daeungjeon.gif" },
          { "day": "День 3", "title": "Гора Мани · Возвращение", "detail": "Прогулка и выезд к аэропорту.", "transit": "Такси/авто → AREX", "oneWayFare": "~₩1 500–₩80 000", "image": "./images/incheon-ganghwa-manisan.gif" }
        ]
      },
      {
        "id": "gyeonggi-bukbu-2n3d",
        "badge": "Северный Кёнгидо · 2 ночи 3 дня",
        "title": "Северный Кёнгидо без спешки 2Н3Д",
        "summary": "Коян, Паджу, Тондучхон и Пхочхон.",
        "image": "./images/gyeonggi-bukbu-haengjusanseong-sunset.gif",
        "days": [
          { "day": "День 1", "title": "Коян · Паджу", "detail": "Озеро Ильсан и Имджингак.", "transit": "Электричка/автобус или авто", "oneWayFare": "~₩2 000–₩20 000", "image": "./images/gyeonggi-bukbu-haengjusanseong-sunset.gif" },
          { "day": "День 2", "title": "Паджу → Тондучхон → Пхочхон", "detail": "Нидзимори и Арт-вэлли.", "transit": "Авто или автобус + такси", "oneWayFare": "~₩45 000–₩85 000/день", "image": "./images/pocheon-art-valley.gif" },
          { "day": "День 3", "title": "Терра Фантазия · Возвращение", "detail": "Осмотр и путь в Сеул.", "transit": "Автобус + такси", "oneWayFare": "~₩4 000–₩25 000", "image": "./images/pocheon-terra-fantasia.gif" }
        ]
      },
      {
        "id": "gapyeong-1n2d",
        "badge": "Восточный Кёнгидо · Капхён 1Н2Д",
        "title": "Капхён: Нами, кемпинг и дендрарий 1Н2Д",
        "summary": "Остров Нами, кемпинг и природа.",
        "image": "./images/gyeonggi-dongbu-thumbnail.gif",
        "days": [
          { "day": "День 1", "title": "Остров Нами · Кемпинг", "detail": "Прогулка и отдых.", "transit": "Ветка Кёнчхун / ITX + такси", "oneWayFare": "~₩2 000–₩85 000", "image": "./images/gapyeong-nami-island.gif" },
          { "day": "День 2", "title": "Дендрарий · Возвращение", "detail": "Тропы и кафе.", "transit": "Авто или автобус/такси", "oneWayFare": "~₩2 000–₩85 000", "image": "./images/gapyeong-arboretum-camping.gif" }
        ]
      },
      {
        "id": "gapyeong-2n3d",
        "badge": "Восточный Кёнгидо · Капхён 2Н3Д",
        "title": "Спокойный Капхён 2Н3Д",
        "summary": "Нами, дендрарий и кемпинг.",
        "image": "./images/gyeonggi-dongbu-thumbnail.gif",
        "days": [
          { "day": "День 1", "title": "Остров Нами · Заселение", "detail": "Тропы и приезд.", "transit": "Кёнчхун / ITX / авто", "oneWayFare": "~₩2 000–₩85 000", "image": "./images/gapyeong-nami-island.gif" },
          { "day": "День 2", "title": "Дендрарий · Кемпинг", "detail": "Природа и вечер у костра.", "transit": "Авто или такси/автобус", "oneWayFare": "~₩10 000–₩85 000", "image": "./images/gapyeong-arboretum-camping.gif" },
          { "day": "День 3", "title": "Утреннее кафе · Возвращение", "detail": "Выезд через Капхён.", "transit": "Поезд или автобус", "oneWayFare": "~₩2 000–₩7 500", "image": "./images/gapyeong-arboretum-camping.gif" }
        ]
      },
      {
        "id": "yangpyeong-1n2d",
        "badge": "Восточный Кёнгидо · Янпхён 1Н2Д",
        "title": "Янпхён: веломаршрут Пхальдан и пансион 1Н2Д",
        "summary": "Велодорожка и отдых в пансионе.",
        "image": "./images/gyeonggi-dongbu-thumbnail.gif",
        "days": [
          { "day": "День 1", "title": "Веломаршрут · Пансион", "detail": "Поездка у реки и заселение.", "transit": "Кёнъи-Чунан / KTX", "oneWayFare": "~₩2 000–₩22 000", "image": "./images/yangpyeong-paldang-bike.gif" },
          { "day": "День 2", "title": "Утро и кафе · Возвращение", "detail": "Выезд и дорога домой.", "transit": "Поезд, автобус или такси", "oneWayFare": "~₩2 000–₩22 000", "image": "./images/yangpyeong-paldang-bike.gif" }
        ]
      },
      {
        "id": "yongin-1n2d",
        "badge": "Южный Кёнгидо · Ёнъин 1 ночь / 2 дня",
        "title": "Ёнъин: Корейская фольклорная деревня и Эверлэнд за 1 ночь и 2 дня",
        "summary": "Маршрут на 1 ночь и 2 дня в Ёнъине с фольклорной деревней и полным днём в Эверлэнде.",
        "image": "./images/yongin-thumbnai.png",
        "days": [
          { "day": "День 1", "title": "Корейская фольклорная деревня · Заселение", "detail": "Шоу эпохи Чосон и заселение у Кихына или Эверлэнда.", "transit": "Ветка Пундан + автобус от Сангаль или такси", "oneWayFare": "~₩1 800–₩3 500", "image": "./images/yongin-day1-folk-village.gif" },
          { "day": "День 2", "title": "Целый день в Эверлэнде · Возвращение", "detail": "Аттракционы, сады и парады перед возвращением.", "transit": "EverLine + ветка Пундан/автобус", "oneWayFare": "~₩2 000–₩4 200", "image": "./images/yongin-day2-everland.gif" }
        ]
      },
      {
        "id": "jeolla-3d",
        "badge": "Чолладо (Чонджу) · 2 ночи 3 дня",
        "title": "Деревня ханоков Чонджу и кухня Чолла 2Н3Д",
        "summary": "Ханоки, Кёнгиджон и рынок Намбу.",
        "image": "./images/city-jeolla.png",
        "days": [
          { "day": "День 1", "title": "Деревня ханоков и пибимпаб", "detail": "Улочки и местная кухня.", "transit": "Автобус 119 или 79", "oneWayFare": "~₩1 650–₩1 700", "image": "./images/jeolla-day1-jeonju-hanok.gif" },
          { "day": "День 2", "title": "Кёнгиджон · Ночной рынок", "detail": "Омокдэ и Намбу.", "transit": "Автобусы или такси", "oneWayFare": "~₩1 650–₩8 000", "image": "./images/jeolla-day2-nambu-night-market.gif" },
          { "day": "День 3", "title": "Чайная · Возвращение", "detail": "Финал маршрута.", "transit": "Автобусы 79, 119", "oneWayFare": "~₩1 650", "image": "./images/jeolla-day3-hanok-tea.gif" }
        ]
      },
      {
        "id": "daejeon-2d",
        "badge": "Тэджон · 1 ночь 2 дня",
        "title": "Сонсимдан и старый центр Тэджона 1Н2Д",
        "summary": "Пекарня Сонсимдан, центральный рынок и Тэчхонхо.",
        "image": "./images/city-daejeon.png",
        "days": [
          { "day": "День 1", "title": "Сонсимдан и рынок", "detail": "Кхальгуксу или тофу.", "transit": "Метро ветка 1 или автобус", "oneWayFare": "~₩1 400–₩1 550", "image": "./images/daejeon-day1-sungsimdang.gif" },
          { "day": "День 2", "title": "Парк / Тэчхонхо · Возвращение", "detail": "Прогулка и выезд.", "transit": "Автобусы и ветка 1", "oneWayFare": "~₩1 400–₩1 550", "image": "./images/daejeon-day2-daecheongho.gif" }
        ]
      }
    ]
  },
  "destinations": {
    "sectionTitle": "Маршруты по регионам",
    "sectionSubtitle": "Смотрите маршруты по Сеулу, Пусану, Канвондо, Чеджу, Инчхону, северному Кёнгидо, восточному Кёнгидо, южному Кёнгидо (Ёнъин), Чолладо и Тэджону.",
    "spots": []
  },
  "budget": {
    "sectionTitle": "Цены в Корее · Тарифы такси по городам и калькулятор бюджета",
    "sectionSubtitle": "Выберите длительность поездки, темп расходов и трансфер из аэропорта.",
    "daysLabel": "Длительность поездки (дней)",
    "styleLabel": "Ежедневный стиль расходов",
    "transferLabel": "Трансфер в аэропорт (туда-обратно)",
    "currencyLabel": "Валюта пересчёта",
    "styles": {
      "budget": { "label": "Эконом", "perDayKrw": 85000, "desc": "Закуски, метро и автобус" },
      "standard": { "label": "Стандарт", "perDayKrw": 155000, "desc": "Кафе, рестораны и билеты" },
      "comfort": { "label": "Комфорт", "perDayKrw": 260000, "desc": "Мясо, шопинг и такси" }
    },
    "transfers": {
      "allstop": { "label": "Поезд AREX All-Stop", "krw": 9500 },
      "express": { "label": "Поезд AREX Express", "krw": 22000 },
      "bus": { "label": "Автобус-лимузин", "krw": 34000 }
    },
    "estimatedTotalKrw": "Примерный итог (KRW)",
    "perDayAvg": "Еда, транспорт и прогулки / день",
    "transferCostLabel": "Трансфер туда-обратно",
    "priceBenchmarksTitle": "Ориентиры цен на месте",
    "benchmarks": [
      { "item": "Базовый проезд на метро / автобусе", "price": "~₩1 400–₩1 550" },
      { "item": "Кимбаб / закуска", "price": "₩8 000–₩13 000" },
      { "item": "Целая жареная курица", "price": "₩18 000–₩24 000" },
      { "item": "Американо / латте", "price": "₩4 500–₩6 500" },
      { "item": "Самгёпсаль / гриль (на человека)", "price": "₩18 000–₩30 000" }
    ],
    "taxiSectionTitle": "Базовые тарифы такси по городам",
    "taxiNote": "Ориентир.",
    "taxiFares": [
      { "region": "Сеул · Инчхон · Пусан", "fare": "₩4 800" },
      { "region": "Тэгу", "fare": "₩4 500" },
      { "region": "Тэджон · Кванджу · Чеджу · Канвон · Чолла", "fare": "₩4 000–₩4 800" }
    ]
  }
};
