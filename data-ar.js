window.travelData = window.travelData || {};
var travelData = window.travelData;
travelData["ar"] = {
  "badge": "دليل المسافر لأول مرة إلى كوريا",
  "heroTitle": "اختبر نبض كوريا الحيوي",
  "heroSubtitle": "تطبيقات أساسية، مواصلات، ثقافة، ونصائح عملية لرحلتك الأولى إلى كوريا الجنوبية.",
  "searchPlaceholder": "ابحث عن نصائح (مثل: المترو، البقالة، الكورية الأساسية، دورات المياه، الجمارك)...",
  "readMore": "اقرأ الدليل الكامل",
  "footer": "© 2026 Korisky Trip Guide. موقع دليل سفر شخصي إلى كوريا الجنوبية.",
  "footerCopyright": "All rights reserved. محتوى وأدلة هذا الموقع الشخصي محمية بحقوق الطبع والنشر.",
  "footerInquiryLabel": "استفسارات الرعاية والشراكات:",
  "navTips": "نصائح السفر",
  "navPlanner": "الصرف · الجداول · الميزانية",
  "navDestinations": "الوجهات حسب المنطقة",
  "categories": [
    { "id": "all", "name": "عرض الكل" },
    { "id": "apps", "name": "تطبيقات مهمة" },
    { "id": "transport", "name": "المواصلات والدفع" },
    { "id": "convenience", "name": "خدمات يومية" },
    { "id": "korean", "name": "كورية للمسافر" },
    { "id": "food", "name": "الطعام والثقافة" },
    { "id": "entry", "name": "الدخول / التأشيرة / الجمارك" },
    { "id": "emergency", "name": "الطوارئ والاتصال" }
  ],
  "tips": [
    {
      "id": 1,
      "category": "apps",
      "badge": "أساسي",
      "title": "استخدم Naver Map أو KakaoMap بدلاً من خرائط Google",
      "summary": "تُقيَّد ميزات الملاحة ومسارات المشي في خرائط Google داخل كوريا الجنوبية لأسباب تنظيمية وأمنية.",
      "detail": "ثبّت تطبيق Naver Map أو KakaoMap قبل الوصول. يوفّران واجهات بلغات أجنبية ومواعيد المترو الفورية وأرقام المخارج المناسبة للتبديل.",
      "ctaLabel": "عرض روابط الخرائط",
      "image": "./images/tip-map.png",
      "links": [
        { "label": "فتح Naver Map", "url": "https://map.naver.com/" },
        { "label": "فتح KakaoMap", "url": "https://map.kakao.com/" }
      ]
    },
    {
      "id": 2,
      "category": "transport",
      "badge": "بطاقة مواصلات",
      "title": "أماكن شراء واستلام بطاقة T-money وWOWPASS في المطار",
      "summary": "ادفع للمترو والحافلات ومتاجر البقالة ببطاقة واحدة! تحقّق من مواقعها داخل المطار.",
      "detail": "يمكنك شراء بطاقة T-money وشحنها نقداً في منطقة الوصول بالطابق الأول أو متاجر البقالة في الطابق السفلي B1 (CU وGS25 و7-Eleven)، أو استخدام أكشاك WOWPASS للجمع بين صرف العملات وبطاقة المواصلات.",
      "ctaLabel": "عرض المواقع والخرائط",
      "image": "./images/tip-tmoney.png",
      "locationGuide": {
        "heading": "مواقع الشراء والإصدار في مطار إنتشون حسب الطابق",
        "items": [
          { "tag": "WOWPASS T1", "place": "المبنى 1 · B1 أمام بوابات AREX و1F الوصول", "desc": "أكشاك برتقالية قرب بوابات القطار العادي وبالقرب من البوابتين 7–8 في الطابق الأول" },
          { "tag": "WOWPASS T2", "place": "المبنى 2 · B1 مركز المواصلات", "desc": "داخل مركز المواصلات مقابل بوابات قطار المطار" },
          { "tag": "T-money", "place": "1F الوصول ومتاجر البقالة B1 (CU · GS25 · 7-Eleven)", "desc": "متاحة عند الصندوق على مدار الساعة مع إمكانية الشحن النقدي في أجهزة محطات المترو" }
        ]
      },
      "links": [
        { "label": "خريطة نقاط WOWPASS الرسمية", "url": "https://www.wowpass.io/locations" },
        { "label": "دليل T-money الرسمي", "url": "https://pay.tmoney.co.kr/" },
        { "label": "دليل طوابق مطار إنتشون", "url": "https://www.airport.kr/ap_ko/1461/subview.do" }
      ]
    },
    {
      "id": 11,
      "category": "convenience",
      "badge": "البقالة · النقد",
      "title": "الدفع الذاتي في البقالة، النقد، وتنبيهات النفايات",
      "summary": "طريقة استخدام أجهزة الدفع الذاتي في متاجر البقالة، متى يفيد النقد، وسلال المهملات.",
      "detail": "تنتشر أجهزة الدفع الذاتي في CU وGS25 و7-Eleven. يفيد حمل بعض الوون النقدي (KRW) لشحن البطاقات وفي الأسواق التقليدية والمحال الصغيرة. وبما أن سلال المهملات قليلة في الشوارع المزدحمة، يُفضّل الاحتفاظ بالأكواب والعبوات حتى مكان الإقامة أو المحطة.",
      "ctaLabel": "عرض نصائح البقالة",
      "image": "./images/tip-convenience-cash.png",
      "locationGuide": {
        "heading": "نقاط مهمة للدفع الذاتي والنقد والنفايات",
        "items": [
          { "tag": "الدفع الذاتي", "place": "مسح الباركود → اختيار الدفع → بطاقة أو نقد", "desc": "اطلب مساعدة الموظف عند تعذّر المسح." },
          { "tag": "النقد (KRW)", "place": "شحن بطاقة المواصلات · الأسواق التقليدية · المطاعم الصغيرة", "desc": "تحقّق من رسوم البطاقات الأجنبية واختيار العملة عند السحب." },
          { "tag": "النفايات", "place": "قلة سلال المهملات في الأحياء التجارية المزدحمة", "desc": "احتفظ بالأكواب والعبوات حتى الإقامة أو المحطة." }
        ]
      }
    },
    {
      "id": 12,
      "category": "convenience",
      "badge": "الأمتعة · تسجيل الدخول",
      "title": "حفظ الأمتعة في أيام التنقل، تسجيل الدخول، وفرز النفايات",
      "summary": "تخزين الحقائب أثناء التنقل (خزائن المحطات، الاستقبال) وقواعد الإقامة وفرز المخلفات.",
      "detail": "تسهّل خزائن المحطات الرئيسية أو حفظ الأمتعة في الاستقبال حركة التنقل. احتفظ بجواز السفر والنقد والأجهزة معك دائماً، والتزم بمواعيد الدخول والمغادرة وتعليمات الفرز.",
      "ctaLabel": "عرض الأمتعة وتسجيل الدخول",
      "image": "./images/tip-convenience.png",
      "locationGuide": {
        "heading": "نقاط التحقق للأمتعة والإقامة",
        "items": [
          { "tag": "الأمتعة", "place": "خزائن محطات المترو/KTX الرئيسية · مكتب استقبال الإقامة", "desc": "لا تترك المقتنيات الثمينة في الخزائن." },
          { "tag": "الدخول/المغادرة", "place": "غالباً الدخول قرابة 15:00 · المغادرة قرابة 11:00", "desc": "أبلغ الفندق مسبقاً إذا كان وصولك متأخراً." },
          { "tag": "فرز النفايات", "place": "فصل النفايات العامة · القابلة للتدوير · بقايا الطعام", "desc": "اتبع إرشادات الفرز في مكان الإقامة." }
        ]
      }
    },
    {
      "id": 13,
      "category": "korean",
      "badge": "كورية للمسافر",
      "title": "عبارات كورية عملية جاهزة للاستخدام أثناء السفر",
      "summary": "التحية، الاعتذار، الطلب، الحساب، تعديل الحدة، السفري، دورة المياه، وطلب التصوير.",
      "detail": "العبارات الكورية القصيرة والمؤدبة تجعل الطلب والتسوق والسؤال عن الاتجاهات أكثر سلاسة.",
      "ctaLabel": "عرض بطاقات العبارات",
      "image": "./images/tip-korean.png",
      "phraseSheet": {
        "heading": "بطاقات اللغة الكورية حسب الموقف",
        "items": [
          { "scene": "التحية العامة", "kr": "안녕하세요", "pron": "Annyeonghaseyo", "meaning": "مرحباً (Hello)", "tip": "التحية المهذبة الأساسية عند دخول المتجر." },
          { "scene": "الاعتذار", "kr": "죄송합니다", "pron": "Joesonghamnida", "meaning": "أنا آسف / عذراً (I'm sorry / Excuse me)", "tip": "مناسبة عند الاصطدام العرضي أو طلب العذر." },
          { "scene": "طلب الطعام", "kr": "주문할게요", "pron": "Jumunhalgeyo", "meaning": "أودّ الطلب (I'd like to order)", "tip": "مفيدة لمناداة الموظف أو بدء الطلب." },
          { "scene": "طلب الحساب", "kr": "계산해 주세요", "pron": "Gyesanhae juseyo", "meaning": "الحساب من فضلك (Bill / Check, please)", "tip": "تُستخدم عند المحاسبة أو طلب الدفع." },
          { "scene": "تقليل الحدة", "kr": "맵지 않게 해 주세요", "pron": "Maepji anhge hae juseyo", "meaning": "بدون حار من فضلك (Not spicy, please)", "tip": "مفيدة عند طلب الحساء أو المعكرونة." },
          { "scene": "للسفري أو التغليف", "kr": "포장해 주세요", "pron": "Pojanghae juseyo", "meaning": "للسفري / غلّف هذا من فضلك (For takeout / Pack this)", "tip": "للمشروبات أو الحلويات أو تغليف البقايا." },
          { "scene": "دورة المياه", "kr": "화장실 어디예요?", "pron": "Hwajangsil eodiyeyo?", "meaning": "أين دورة المياه؟ (Where is the restroom?)", "tip": "مباشرة ومفيدة في المحطات والمطاعم." },
          { "scene": "طلب صورة", "kr": "사진 찍어 주실 수 있나요?", "pron": "Sajin jjigeo jusil su innayo?", "meaning": "هل يمكنك التقاط صورة؟ (Could you take a photo?)", "tip": "عبارة مهذبة عند طلب التصوير." }
        ]
      }
    },
    {
      "id": 3,
      "category": "food",
      "badge": "الطعام · الثقافة · دورات المياه",
      "title": "آداب المطاعم والمقاهي والإقامة ونصائح دورات المياه",
      "summary": "لا يوجد إكرامية، حد أدنى للطلب في بعض الأطباق، خلع الأحذية، ورموز أبواب دورات المياه.",
      "detail": "البقشيش ليس معتاداً في كوريا. قد تتطلب المشاوي حدّاً أدنى لشخصين، لذا يفضّل المسافر بمفرده الكيمباب أو الغوكباب أو ردهات الطعام. تحقّق من خلع الحذاء في الهانوك، وقد يُطبع رمز باب دورة المياه على الإيصال.",
      "ctaLabel": "عرض الآداب ودورات المياه",
      "image": "./images/tip-food.png",
      "locationGuide": {
        "heading": "نقاط التحقق للطعام والإقامة ودورات المياه",
        "items": [
          { "tag": "الطعام/منفرد", "place": "بلا بقشيش · زر استدعاء · انتبه لحدّ حِصّتين", "desc": "للوجبات الفردية تناسب الكيمباب أو الغوكباب أو ردهات الطعام." },
          { "tag": "المقهى/الإقامة", "place": "أجهزة طلب · خلع الأحذية", "desc": "تحقّق من خلع الحذاء عند مدخل الهانوك." },
          { "tag": "دورات المياه", "place": "لافتات الرجال/النساء · رمز الباب", "desc": "يُطبع رمز الباب أحياناً على الإيصال." }
        ]
      }
    },
    {
      "id": 14,
      "category": "entry",
      "badge": "الدخول · التأشيرة · الجمارك",
      "title": "إجراءات الوصول، التأشيرة، والجمارك والإعفاء الضريبي",
      "summary": "خطوات الدخول، حمل الجواز، التحقق من التأشيرة، وقواعد الجمارك والتسوق المعفى من الضرائب.",
      "detail": "تحقّق من متطلبات التأشيرة قبل السفر واحتفظ بجواز سفرك بأمان للتسوق المعفى من الضرائب (Tax-Free) وتسجيل الفندق، والتزم بقواعد الإقرار الجمركي.",
      "ctaLabel": "عرض الدخول والجمارك",
      "image": "./images/tip-entry.png",
      "locationGuide": {
        "heading": "أساسيات الدخول والتأشيرة والجمارك",
        "items": [
          { "tag": "الوصول", "place": "إجراءات الجوازات والتحقق من الهوية", "desc": "حافظ على جواز السفر جيداً." },
          { "tag": "التأشيرة", "place": "تأكيد الإعفاء أو التصريح مسبقاً", "desc": "تحقّق من مدة الإقامة المسموحة." },
          { "tag": "الجمارك وTax-Free", "place": "الإقرار عن المواد المقيدة", "desc": "راجع ضوابط المنتجات الحيوانية والنباتية." }
        ]
      },
      "links": [
        { "label": "مصلحة الجمارك الكورية", "url": "https://www.customs.go.kr/english/main.do" },
        { "label": "HiKorea", "url": "https://www.hikorea.go.kr/" }
      ]
    },
    {
      "id": 4,
      "category": "transport",
      "badge": "قطار المطار",
      "title": "مطار إنتشون ← سيول: قطار AREX السريع مقابل العادي",
      "summary": "قارن بين القطار المباشر والقطار المتوقف في المحطات من مركز المواصلات في الطابق B1.",
      "detail": "يصل القطار السريع إلى محطة سيول دون توقف خلال 43 دقيقة، بينما يتوقف القطار العادي في مطار غيمبو وهونغداي وDMC.",
      "ctaLabel": "مقارنة المحطات",
      "image": "./images/tip-arex.png",
      "comparison": {
        "heading": "مقارنة القطار السريع مقابل القطار العادي",
        "express": { "title": "القطار السريع", "tag": "43 دقيقة · دون توقف", "meta": "مقعد محدّد · برتقالي", "stops": "مباني إنتشون 1/2 ↔ محطة سيول مباشرة." },
        "allStop": { "title": "القطار العادي", "tag": "~66 دقيقة · 14 محطة", "meta": "بطاقة T-money · أزرق", "stops": "مباني إنتشون 1/2، أونسيو، غيومام، غييانغ، غيمبو، ماغونغ نارو، DMC، هونغداي، غونغدوك، سيول." }
      },
      "links": [{ "label": "الموقع الرسمي لـ AREX", "url": "https://www.arex.or.kr/" }]
    },
    {
      "id": 5,
      "category": "apps",
      "badge": "الترجمة والتاكسي",
      "title": "استخدام Papago وKakao T وUber في كوريا",
      "summary": "ترجم القوائم عبر Papago واطلب سيارة أجرة عبر Kakao T أو Uber.",
      "detail": "الترجمة بالصور في Papago سريعة؛ ويرتبط Uber بسيارات الأجرة المحلية ويدعم الحسابات والبطاقات الدولية.",
      "ctaLabel": "روابط Papago وKakao T وUber",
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
      "badge": "دعم على مدار الساعة",
      "title": "الخط الساخن للسياحة والترجمة 1330",
      "summary": "ترجمة فورية مجانية بعدة لغات على مدار 24 ساعة وإرشاد سياحي.",
      "detail": "اتصل بـ 1330 للمساعدة؛ الطوارئ: الشرطة 112، الإطفاء والإسعاف 119.",
      "ctaLabel": "زيارة موقع السياحة",
      "image": "./images/tip-1330.png",
      "links": [{ "label": "Visit Korea (متعدد اللغات)", "url": "https://english.visitkorea.or.kr/" }]
    },
    {
      "id": 7,
      "category": "emergency",
      "badge": "الخطوة 1 · اتصال المطار",
      "title": "مهمة الوصول الأولى: eSIM أو شريحة SIM أو Pocket Wi-Fi",
      "summary": "مواقع مكاتب SKT وKT وLG U+ في وصول إنتشون وأرقام الدعم.",
      "detail": "1) eSIM عبر QR، 2) شريحة فعلية بجواز السفر، 3) Pocket Wi-Fi يُعاد عند المغادرة.",
      "ctaLabel": "مواقع الشركات وأرقام التواصل",
      "image": "./images/tip-sim.png",
      "locationGuide": {
        "heading": "شركات الاتصالات في مطار إنتشون (SKT · KT · LG U+)",
        "items": [
          { "tag": "SK Telecom", "place": "T1 1F الوصول (قرب المخارج 2–3 و12–13) / T2 1F", "desc": "التجوال: +82-2-6343-9000" },
          { "tag": "KT Roaming", "place": "T1 1F الوصول (قرب المخارج 4–5 و9–10) / T2 1F", "desc": "التجوال: +82-2-2190-0901" },
          { "tag": "LG U+", "place": "T1 1F الوصول (قرب المخارج 6–8 و10–11) / T2 1F", "desc": "التجوال: +82-1544-0010" }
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
      "badge": "الخطوة 2 · حافلة المطار",
      "title": "حافلات ليموزين إنتشون: المسارات، الأرقام، والمواقف",
      "summary": "حافلات مباشرة من مواقف الطابق الأول إلى سيول (ميونغدونغ، هونغداي، غانغنام) ومدن أخرى.",
      "detail": "اشترِ التذكرة من الطابق الأول وتوجّه إلى رقم الموقف؛ يساعد السائق في تحميل الأمتعة.",
      "ctaLabel": "عرض أرقام الحافلات والمواقف",
      "image": "./images/tip-bus.png",
      "locationGuide": {
        "heading": "الوجهات الرئيسية ومواقف T1 1F",
        "items": [
          { "tag": "6001 / 6015", "place": "ميونغدونغ · أولجيرو · دونغدايمون", "desc": "T1 1F 5B / 11B" },
          { "tag": "6002", "place": "هونغداي · شينتشون · جونغنو", "desc": "T1 1F 5B" },
          { "tag": "6009 / 6000", "place": "غانغنام · غاروسوغيل · COEX", "desc": "T1 1F 4A / 7A" },
          { "tag": "بين المدن", "place": "بوسان · دايغو · دايجون · غيونغجو · سوكشو", "desc": "T1 1F البوابات 11–13" }
        ]
      },
      "links": [
        { "label": "مسارات حافلات إنتشون", "url": "https://www.airport.kr/ap_ko/1504/subview.do" },
        { "label": "Bustago", "url": "https://www.bustago.or.kr/" }
      ]
    },
    {
      "id": 10,
      "category": "transport",
      "badge": "الخطوة 2 · تأجير السيارات",
      "title": "تأجير السيارات في مطار إنتشون: الحجز، المكاتب، ورخصة IDP",
      "summary": "احجز مسبقاً واستلم من T1 الطابق الأول أو T2 الطابق B1 مع رخصة IDP الأصلية.",
      "detail": "الجواز والرخصة الوطنية وIDP الفعلي وفق اتفاقية جنيف مطلوبة؛ لا تُقبل النسخ الرقمية غالباً.",
      "ctaLabel": "حجز سيارة",
      "image": "./images/tip-rentcar.png",
      "locationGuide": {
        "heading": "مكاتب تأجير السيارات في إنتشون",
        "items": [
          { "tag": "المبنى 1", "place": "1F الوصول الشرقي (قرب البوابتين 13–14)", "desc": "Lotte Rent-a-Car وSK Rent-a-Car" },
          { "tag": "المبنى 2", "place": "B1 مركز المواصلات", "desc": "مكاتب التأجير قرب القطار والحافلات" }
        ]
      },
      "links": [
        { "label": "حجز سيارة (Trip.com)", "url": "https://www.trip.com/t/mloZug29cX2" },
        { "label": "Lotte Rent-a-Car", "url": "https://www.lotterentacar.net/hp/eng/reservation/index.do" },
        { "label": "SK Rent-a-Car", "url": "https://www.skcarrental.com/eng/" }
      ]
    },
    {
      "id": 15,
      "category": "transport",
      "badge": "KTX · حجز القطارات",
      "title": "حجز قطار KTX",
      "summary": "أبرز مسارات KTX من محطة سيول (بوسان، دايجون، يوسو، جونجو) مع روابط الحجز المباشرة.",
      "detail": "تنفد المقاعد في عطلات نهاية الأسبوع والمواسم المزدحمة بسرعة، لذا يُفضّل الحجز المبكر.",
      "ctaLabel": "عرض مسارات وحجز KTX",
      "image": "./images/tip-ktx.png",
      "locationGuide": {
        "heading": "مسارات KTX الرئيسية من محطة سيول",
        "items": [
          { "tag": "سيول → بوسان", "place": "خط غيونغبو KTX · ~2 س 15 د–2 س 45 د", "desc": "هايونداي وغوانغالي وجاغالتشي" },
          { "tag": "سيول → دايجون", "place": "خط غيونغبو KTX · ~50 د–1 س", "desc": "سونغسيمدانغ والبلدة القديمة" },
          { "tag": "سيول → يوسو إكسبو", "place": "خط جولا KTX · ~3 س", "desc": "الواجهة البحرية والتلفريك" },
          { "tag": "سيول → جونجو", "place": "خط جولا KTX · ~1 س 40 د–2 س", "desc": "قرية الهانوك وسوق نامبو" }
        ]
      },
      "links": [
        { "label": "حجز KTX سيول → بوسان", "url": "https://www.trip.com/t/YLxtatC9cX2" },
        { "label": "حجز KTX سيول → دايجون", "url": "https://www.trip.com/t/JrxxGgD9cX2" },
        { "label": "حجز KTX سيول → يوسو", "url": "https://www.trip.com/t/MLO4XHE9cX2" },
        { "label": "حجز KTX سيول → جونجو", "url": "https://www.trip.com/t/e9UyDpE9cX2" }
      ]
    }
  ],
  "fx": {
    "title": "أسعار الصرف المباشرة ← KRW (وون)",
    "subtitle": "معادل الوحدة الواحدة بالوون الكوري وحاسبة سريعة",
    "converterLabel": "محوّل سريع إلى KRW",
    "amountPlaceholder": "أدخل المبلغ",
    "updatedPrefix": "آخر تحديث:",
    "fallbackNote": "أسعار استرشادية",
    "currencies": {
      "USD": "الدولار الأمريكي (USD)", "EUR": "اليورو (EUR)", "JPY": "الين الياباني (JPY)", "CNY": "اليوان الصيني (CNY)",
      "THB": "الباهت التايلندي (THB)", "MXN": "البيزو المكسيكي (MXN)", "BRL": "الريال البرازيلي (BRL)",
      "SAR": "الريال السعودي (SAR)", "AED": "الدرهم الإماراتي (AED)", "RUB": "الروبل الروسي (RUB)",
      "KZT": "التينغ الكازاخستاني (KZT)", "UZS": "السوم الأوزبكي (UZS)", "MNT": "التوغروغ المنغولي (MNT)"
    }
  },
  "itineraries": {
    "sectionTitle": "الوجهات حسب المنطقة",
    "sectionSubtitle": "تنقلات يومية وتكاليف تقديرية لسيول، بوسان، غانغوون، جيجو، إنتشون، شمال غيونغي، شرق غيونغي، جنوب غيونغي (يونغين)، جولا، ودايجون.",
    "openBtn": "عرض التفاصيل اليومية",
    "transitLabel": "المواصلات العامة والتنقل",
    "fareLabel": "التكلفة التقديرية",
    "plans": [
      {
        "id": "seoul-4d",
        "badge": "سيول · 3 ليالٍ 4 أيام",
        "title": "البرنامج الأساسي لسيول 3 ليالٍ 4 أيام",
        "summary": "مسار يضم غيونغبوكغونغ، بوكشون، إنسادونغ، نامسان/نهر الهان، هونغداي، وميونغدونغ.",
        "image": "./images/city-seoul.png",
        "days": [
          { "day": "اليوم 1", "title": "الوصول إلى إنتشون · بطاقة المواصلات · ميونغدونغ", "detail": "شريحة/eSIM وبطاقة → سيول → جولة ميونغدونغ.", "transit": "AREX أو حافلة (6001, 6015) + مترو الخط 4", "oneWayFare": "~₩4,750–₩17,000", "image": "./images/seoul-day1-myeongdong.gif" },
          { "day": "اليوم 2", "title": "غيونغبوكغونغ · بوكشون · إنسادونغ/إيكسوندونغ", "detail": "القصر → أزقة الهانوك → المقاهي والشاي.", "transit": "مترو الخط 3 أو حافلات (109, 171, 272)", "oneWayFare": "~₩1,400–₩1,550", "image": "./images/seoul-day2-gyeongbokgung.gif" },
          { "day": "اليوم 3", "title": "هونغداي · نهر الهان أو برج إن سيول", "detail": "التسوق والمنظر الليلي.", "transit": "مترو الخط 2 + 4 أو حافلات نامسان", "oneWayFare": "~₩1,550–₩1,650", "image": "./images/seoul-day3-namsan-hanriver.gif" },
          { "day": "اليوم 4", "title": "سونغسودونغ · التوجه إلى المطار", "detail": "مقاهٍ ومتاجر مؤقتة → AREX أو حافلة.", "transit": "مترو الخط 2 → AREX أو حافلة", "oneWayFare": "~₩4,750–₩17,000", "image": "./images/seoul-day4-seongsu.gif" }
        ]
      },
      {
        "id": "busan-3d",
        "badge": "بوسان · ليلتان 3 أيام",
        "title": "ساحل وأجواء بوسان ليلتان 3 أيام",
        "summary": "قطار الساحل في هايونداي، غامتشون، جاغالتشي، وغوانغالي.",
        "image": "./images/city-busan.png",
        "days": [
          { "day": "اليوم 1", "title": "السفر إلى بوسان · هايونداي وBlue Line Park", "detail": "KTX أو طيران → القطار الساحلي.", "transit": "KTX + مترو الخط 2 أو حافلة 1003", "oneWayFare": "KTX ~₩54,400 / محلي ~₩1,500–₩2,100", "image": "./images/busan-day1-haeundae.gif" },
          { "day": "اليوم 2", "title": "غامتشون · جاغالتشي وساحة BIFF", "detail": "أزقة ملونة ومأكولات بحرية.", "transit": "مترو الخط 1 + حافلات صغيرة", "oneWayFare": "~₩1,500–₩1,600", "image": "./images/busan-day2-gamcheon.gif" },
          { "day": "اليوم 3", "title": "إطلالة غوانغالي · العودة", "detail": "مقهى مطل → محطة بوسان أو مطار غيمهاي.", "transit": "مترو الخط 2 أو القطار الخفيف", "oneWayFare": "~₩1,500–₩2,100", "image": "./images/busan-day3-gwangalli.gif" }
        ]
      },
      {
        "id": "gangwon-3d",
        "badge": "غانغوون (سوكشو · الساحل الشرقي) · ليلتان 3 أيام",
        "title": "سوكشو والساحل الشرقي ليلتان 3 أيام",
        "summary": "شواطئ البحر الشرقي، سوق سوكشو، سوراغسان، والتنقل الساحلي.",
        "image": "./images/city-gangwon.png",
        "days": [
          { "day": "اليوم 1", "title": "شاطئ سوكشو · يونغغومجونغ · السوق المركزي", "detail": "نزهة ساحلية ومأكولات السوق.", "transit": "حافلة + حافلات 7, 7-1, 9, 9-1", "oneWayFare": "~₩1,530–₩1,700", "image": "./images/gangwon-day1-sokcho-beach.gif" },
          { "day": "اليوم 2", "title": "منتزه سوراغسان والساحل الشرقي", "detail": "تلفريك أو مسار جبلي وتنقل ساحلي.", "transit": "حافلة 7 أو 7-1", "oneWayFare": "~₩1,530–₩2,500", "image": "./images/gangwon-day2-seoraksan.gif" },
          { "day": "اليوم 3", "title": "صباح البحر الشرقي · العودة", "detail": "مقهى بحري → محطة الحافلات.", "transit": "حافلة 7, 7-1 → المحطة", "oneWayFare": "~₩1,530", "image": "./images/gangwon-day3-east-coast-morning.gif" }
        ]
      },
      {
        "id": "jeju-4d",
        "badge": "جيجو · 3 ليالٍ 4 أيام",
        "title": "طبيعة وساحل جيجو 3 ليالٍ 4 أيام",
        "summary": "سونغسان إيلتشولبونغ، مقاهٍ، لحم الخنزير الأسود، والحمضيات.",
        "image": "./images/city-jeju.png",
        "days": [
          { "day": "اليوم 1", "title": "الوصول إلى جيجو والساحل", "detail": "المطار ومقاهٍ ساحلية.", "transit": "حافلات 200/300 أو 600, 800", "oneWayFare": "~₩1,150–₩5,500", "image": "./images/jeju-day1-jeju-coast.gif" },
          { "day": "اليوم 2", "title": "سونغسان إيلتشولبونغ والشرق", "detail": "سونغسان وسيوبجيكوجي.", "transit": "حافلات 111 / 210", "oneWayFare": "~₩1,150–₩3,000", "image": "./images/jeju-day2-seongsan-ilchulbong.gif" },
          { "day": "اليوم 3", "title": "أوريوم/شاي وغروب الغرب", "detail": "مسار ومشويات اللحوم.", "transit": "حافلات 150/250 أو 600", "oneWayFare": "~₩1,150–₩4,500", "image": "./images/jeju-day3-jeju-sunset.gif" },
          { "day": "اليوم 4", "title": "سوق دونغمون · المغادرة", "detail": "هدايا → مطار جيجو.", "transit": "حافلات المدينة", "oneWayFare": "~₩1,150–₩1,200", "image": "./images/jeju-day4-dongmun-market.gif" }
        ]
      },
      {
        "id": "incheon-ganghwa-1n2d",
        "badge": "إنتشون · ليلة ويومان",
        "title": "إنتشون (سونغدو · وولميدو) + غانغهوا ليلة ويومان",
        "summary": "اليوم 1 سونغدو ووولميدو؛ اليوم 2 جزيرة غانغهوا.",
        "image": "./images/incheon-day1-songdo-chinatown.gif",
        "days": [
          { "day": "اليوم 1", "title": "سونغدو · الحي الصيني · وولميدو", "detail": "الواجهة البحرية والإقامة.", "transit": "مترو الخط 1 وحافلات", "oneWayFare": "~₩1,400–₩18,000", "image": "./images/incheon-day1-songdo-chinatown.gif" },
          { "day": "اليوم 2", "title": "جيوندونغسا · جبل ماني → العودة", "detail": "المعبد ومسارات غانغهوا.", "transit": "حافلة أو سيارة/تاكسي", "oneWayFare": "~₩2,500–₩80,000", "image": "./images/incheon-ganghwa-jeondeungsa-daeungjeon.gif" }
        ]
      },
      {
        "id": "incheon-ganghwa-2n3d",
        "badge": "إنتشون · ليلتان 3 أيام",
        "title": "إنتشون وغانغهوا بهدوء ليلتان 3 أيام",
        "summary": "مسار مريح بين سونغدو ووولميدو وغانغهوا.",
        "image": "./images/incheon-day2-seaside-airport.gif",
        "days": [
          { "day": "اليوم 1", "title": "سونغدو والحي الصيني", "detail": "أضواء المساء والإقامة.", "transit": "مترو وحافلات", "oneWayFare": "~₩1,400–₩1,650", "image": "./images/incheon-day1-songdo-chinatown.gif" },
          { "day": "اليوم 2", "title": "وولميدو → جيوندونغسا", "detail": "الساحل والمعبد في غانغهوا.", "transit": "حافلات أو سيارة", "oneWayFare": "~₩1,500–₩25,000", "image": "./images/incheon-ganghwa-jeondeungsa-daeungjeon.gif" },
          { "day": "اليوم 3", "title": "جبل ماني · العودة", "detail": "نزهة والربط بالمطار.", "transit": "تاكسي/سيارة → AREX", "oneWayFare": "~₩1,500–₩80,000", "image": "./images/incheon-ganghwa-manisan.gif" }
        ]
      },
      {
        "id": "gyeonggi-bukbu-2n3d",
        "badge": "شمال غيونغي · ليلتان 3 أيام",
        "title": "شمال غيونغي بلا استعجال ليلتان 3 أيام",
        "summary": "غويانغ، باجو، دونغدوتشيون، وبوتشيون.",
        "image": "./images/gyeonggi-bukbu-haengjusanseong-sunset.gif",
        "days": [
          { "day": "اليوم 1", "title": "غويانغ · باجو", "detail": "بحيرة إيلسان وإيمجينغاك.", "transit": "قطار/حافلة أو سيارة", "oneWayFare": "~₩2,000–₩20,000", "image": "./images/gyeonggi-bukbu-haengjusanseong-sunset.gif" },
          { "day": "اليوم 2", "title": "باجو → دونغدوتشيون → بوتشيون", "detail": "نيجيموري ووادي الفنون.", "transit": "سيارة أو حافلة + تاكسي", "oneWayFare": "~₩45,000–₩85,000/يوم", "image": "./images/pocheon-art-valley.gif" },
          { "day": "اليوم 3", "title": "تيرا فانتازيا · العودة", "detail": "زيارة والعودة لسيول.", "transit": "حافلة + تاكسي", "oneWayFare": "~₩4,000–₩25,000", "image": "./images/pocheon-terra-fantasia.gif" }
        ]
      },
      {
        "id": "gapyeong-1n2d",
        "badge": "شرق غيونغي · غابيونغ ليلة ويومان",
        "title": "غابيونغ: نامي، تخييم، ومشتل ليلة ويومان",
        "summary": "جزيرة نامي، التخييم، والطبيعة.",
        "image": "./images/gyeonggi-dongbu-thumbnail.gif",
        "days": [
          { "day": "اليوم 1", "title": "جزيرة نامي · التخييم", "detail": "نزهة ومبيت في المخيم.", "transit": "خط غيونغتشون / ITX + تاكسي", "oneWayFare": "~₩2,000–₩85,000", "image": "./images/gapyeong-nami-island.gif" },
          { "day": "اليوم 2", "title": "المشتل · العودة", "detail": "مسارات ومقهى.", "transit": "سيارة أو حافلة/تاكسي", "oneWayFare": "~₩2,000–₩85,000", "image": "./images/gapyeong-arboretum-camping.gif" }
        ]
      },
      {
        "id": "gapyeong-2n3d",
        "badge": "شرق غيونغي · غابيونغ ليلتان 3 أيام",
        "title": "غابيونغ المريح ليلتان 3 أيام",
        "summary": "نامي والمشتل والتخييم في ليلتين.",
        "image": "./images/gyeonggi-dongbu-thumbnail.gif",
        "days": [
          { "day": "اليوم 1", "title": "جزيرة نامي · الوصول", "detail": "مسارات وتسجيل الدخول.", "transit": "غيونغتشون / ITX / سيارة", "oneWayFare": "~₩2,000–₩85,000", "image": "./images/gapyeong-nami-island.gif" },
          { "day": "اليوم 2", "title": "المشتل · التخييم", "detail": "طبيعة وأمسية خارجية.", "transit": "سيارة أو تاكسي/حافلة", "oneWayFare": "~₩10,000–₩85,000", "image": "./images/gapyeong-arboretum-camping.gif" },
          { "day": "اليوم 3", "title": "مقهى الصباح · العودة", "detail": "المغادرة عبر غابيونغ.", "transit": "قطار أو حافلة", "oneWayFare": "~₩2,000–₩7,500", "image": "./images/gapyeong-arboretum-camping.gif" }
        ]
      },
      {
        "id": "yangpyeong-1n2d",
        "badge": "شرق غيونغي · يانغبيونغ ليلة ويومان",
        "title": "يانغبيونغ: دراجات بالدانغ وإقامة ليلة ويومان",
        "summary": "مسار دراجات وإقامة ريفية.",
        "image": "./images/gyeonggi-dongbu-thumbnail.gif",
        "days": [
          { "day": "اليوم 1", "title": "مسار الدراجات · الإقامة", "detail": "جولة على الواجهة المائية.", "transit": "غيونغوي-جونغانغ / KTX", "oneWayFare": "~₩2,000–₩22,000", "image": "./images/yangpyeong-paldang-bike.gif" },
          { "day": "اليوم 2", "title": "صباح ومقهى · العودة", "detail": "المغادرة والعودة.", "transit": "قطار أو حافلة أو تاكسي", "oneWayFare": "~₩2,000–₩22,000", "image": "./images/yangpyeong-paldang-bike.gif" }
        ]
      },
      {
        "id": "yongin-1n2d",
        "badge": "جنوب غيونغي · يونغين ليلة ويومان",
        "title": "يونغين: القرية الشعبية الكورية وإيفرلاند في ليلة ويومين",
        "summary": "برنامج مخصص لليلة ويومين في يونغين يجمع بين الهانوك والعروض التقليدية ويوم كامل في إيفرلاند.",
        "image": "./images/yongin-thumbnai.png",
        "days": [
          { "day": "اليوم 1", "title": "جولة القرية الشعبية الكورية · تسجيل الدخول", "detail": "استكشف أزقة جوسون ثم سجّل الدخول قرب غيهونغ أو إيفرلاند.", "transit": "خط بوندانغ + حافلات من سانغال أو تاكسي", "oneWayFare": "~₩1,800–₩3,500", "image": "./images/yongin-day1-folk-village.gif" },
          { "day": "اليوم 2", "title": "يوم كامل في إيفرلاند · العودة", "detail": "ألعاب وحدائق وعروض إيفرلاند قبل العودة.", "transit": "قطار EverLine + خط بوندانغ/حافلة", "oneWayFare": "~₩2,000–₩4,200", "image": "./images/yongin-day2-everland.gif" }
        ]
      },
      {
        "id": "jeolla-3d",
        "badge": "جولا (جونجو) · ليلتان 3 أيام",
        "title": "قرية الهانوك في جونجو ومأكولات جولا ليلتان 3 أيام",
        "summary": "الهانوك، غيونغغيجون، وسوق نامبو.",
        "image": "./images/city-jeolla.png",
        "days": [
          { "day": "اليوم 1", "title": "قرية الهانوك وبيبيمباب", "detail": "أزقة ومأكولات محلية.", "transit": "حافلة 119 أو 79", "oneWayFare": "~₩1,650–₩1,700", "image": "./images/jeolla-day1-jeonju-hanok.gif" },
          { "day": "اليوم 2", "title": "غيونغغيجون · السوق الليلي", "detail": "أوموكداي ونامبو.", "transit": "حافلات أو تاكسي", "oneWayFare": "~₩1,650–₩8,000", "image": "./images/jeolla-day2-nambu-night-market.gif" },
          { "day": "اليوم 3", "title": "مقهى شاي · العودة", "detail": "ختام الطعام.", "transit": "حافلات 79, 119", "oneWayFare": "~₩1,650", "image": "./images/jeolla-day3-hanok-tea.gif" }
        ]
      },
      {
        "id": "daejeon-2d",
        "badge": "دايجون · ليلة ويومان",
        "title": "سونغسيمدانغ ووسط دايجون ليلة ويومان",
        "summary": "مخبز سونغسيمدانغ، السوق المركزي، وبحيرة دايتشيونغهو.",
        "image": "./images/city-daejeon.png",
        "days": [
          { "day": "اليوم 1", "title": "سونغسيمدانغ والسوق المركزي", "detail": "كالغوكسو أو توفو حار.", "transit": "مترو الخط 1 أو حافلة", "oneWayFare": "~₩1,400–₩1,550", "image": "./images/daejeon-day1-sungsimdang.gif" },
          { "day": "اليوم 2", "title": "المنتزه / دايتشيونغهو · العودة", "detail": "نزهة والمغادرة.", "transit": "حافلات والخط 1", "oneWayFare": "~₩1,400–₩1,550", "image": "./images/daejeon-day2-daecheongho.gif" }
        ]
      }
    ]
  },
  "destinations": {
    "sectionTitle": "الوجهات حسب المنطقة",
    "sectionSubtitle": "استعرض مسارات سيول، بوسان، غانغوون، جيجو، إنتشون، شمال غيونغي، شرق غيونغي، جنوب غيونغي (يونغين)، جولا، ودايجون.",
    "spots": []
  },
  "budget": {
    "sectionTitle": "أسعار السفر في كوريا · أجرة التاكسي حسب المدينة وحاسبة الميزانية",
    "sectionSubtitle": "اختر مدة الرحلة، نمط الإنفاق اليومي، وتنقل المطار لتقدير التكلفة.",
    "daysLabel": "مدة الرحلة (أيام)",
    "styleLabel": "نمط الإنفاق اليومي",
    "transferLabel": "تنقل المطار (ذهاب وعودة)",
    "currencyLabel": "عملة التحويل",
    "styles": {
      "budget": { "label": "اقتصادي", "perDayKrw": 85000, "desc": "وجبات خفيفة ومترو وحافلات" },
      "standard": { "label": "متوازن", "perDayKrw": 155000, "desc": "مطاعم ومقاهٍ وتذاكر" },
      "comfort": { "label": "مريح", "perDayKrw": 260000, "desc": "مشاوٍ وتسوق وتاكسي" }
    },
    "transfers": {
      "allstop": { "label": "قطار AREX العادي (ذهاب وعودة)", "krw": 9500 },
      "express": { "label": "قطار AREX السريع (ذهاب وعودة)", "krw": 22000 },
      "bus": { "label": "حافلة ليموزين المطار (ذهاب وعودة)", "krw": 34000 }
    },
    "estimatedTotalKrw": "الميزانية الإجمالية التقديرية (KRW)",
    "perDayAvg": "الطعام والتنقل والجولات / يوم",
    "transferCostLabel": "تنقل المطار ذهاباً وعودة",
    "priceBenchmarksTitle": "متوسط الأسعار المحلية الاسترشادية",
    "benchmarks": [
      { "item": "أجرة المترو / الحافلة الأساسية", "price": "~₩1,400–₩1,550" },
      { "item": "كيمباب / وجبة خفيفة", "price": "₩8,000–₩13,000" },
      { "item": "دجاج مقلي كامل", "price": "₩18,000–₩24,000" },
      { "item": "أمريكانو / لاتيه", "price": "₩4,500–₩6,500" },
      { "item": "سامغيوبسال / مشاوي (للشخص)", "price": "₩18,000–₩30,000" }
    ],
    "taxiSectionTitle": "بداية عداد التاكسي القياسي حسب المدينة",
    "taxiNote": "قيمة استرشادية.",
    "taxiFares": [
      { "region": "سيول · إنتشون · بوسان", "fare": "₩4,800" },
      { "region": "دايغو", "fare": "₩4,500" },
      { "region": "دايجون · غوانغجو · جيجو · غانغوون · جولا", "fare": "₩4,000–₩4,800" }
    ]
  }
};
