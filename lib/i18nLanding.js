export const CATEGORY_TRANSLATIONS = {
  'Электроника': { ru: 'Электроника', uz: 'Elektronika', en: 'Electronics' },
  'Аксессуары для телефонов': { ru: 'Аксессуары для телефонов', uz: 'Telefon aksessuarlari', en: 'Phone Accessories' },
  'Товары для дома': { ru: 'Товары для дома', uz: 'Uy-ro‘zg‘or buyumlari', en: 'Home Goods' },
  'Бытовая техника': { ru: 'Бытовая техника', uz: 'Maishiy texnika', en: 'Home Appliances' },
  'Красота и уход': { ru: 'Красота и уход', uz: 'Go‘zallik va parvarish', en: 'Beauty & Care' },
  'Автотовары': { ru: 'Автотовары', uz: 'Avto tovarlar', en: 'Automotive' },
  'Одежда и аксессуары': { ru: 'Одежда и аксессуары', uz: 'Kiyim va aksessuarlar', en: 'Fashion & Accessories' },
  'Детские товары': { ru: 'Детские товары', uz: 'Bolalar mahsulotlari', en: 'Kids & Toys' },
  'Спорт и отдых': { ru: 'Спорт и отдых', uz: 'Sport va dam olish', en: 'Sports & Outdoors' },
};

export function translateCategory(name, lang = 'ru') {
  return CATEGORY_TRANSLATIONS[name]?.[lang] || name;
}

export function translateLevel(level, lang = 'ru') {
  const map = {
    low: { ru: 'Низкая', uz: 'Past', en: 'Low' },
    medium: { ru: 'Средняя', uz: "O'rtacha", en: 'Medium' },
    high: { ru: 'Высокая', uz: 'Yuqori', en: 'High' },
  };
  return map[level]?.[lang] || level;
}

export const PRODUCT_NAME_TRANSLATIONS = {
  'Беспроводные наушники TWS Pro ANC': {
    uz: 'Simsiz quloqchinlar TWS Pro ANC',
    en: 'Wireless Earbuds TWS Pro ANC',
  },
  'Магнитный кабель USB-C 100W + адаптер GaN 33W': {
    uz: 'Magnit kabel USB-C 100W + GaN 33W adapter',
    en: 'Magnetic USB-C 100W Cable + 33W GaN Adapter',
  },
  'Увлажнитель воздуха ультразвуковой 4L': {
    uz: 'Ultratovushli havo namlagich 4L',
    en: 'Ultrasonic Air Humidifier 4L',
  },
  'Аэрогриль цифровой 5.5L с сенсорной панелью': {
    uz: 'Sensor panelli raqamli aerogril 5.5L',
    en: 'Digital Air Fryer 5.5L Touch Panel',
  },
  'Сыворотка для лица с ниацинамидом 10% + цинк': {
    uz: 'Yuz uchun niatsinamid 10% + rux zardobi',
    en: 'Face Serum Niacinamide 10% + Zinc',
  },
  'Видеорегистратор FullHD с ночным режимом Wi-Fi': {
    uz: 'Tungi rejimli FullHD Wi-Fi videoregistrator',
    en: 'FullHD Dashcam with Night Vision & Wi-Fi',
  },
  'Рюкзак городской водонепроницаемый 15.6"': {
    uz: 'Suv o‘tkazmaydigan shahar ryukzagi 15.6"',
    en: 'Waterproof Urban Laptop Backpack 15.6"',
  },
  'Развивающий магнитный конструктор 84 детали': {
    uz: 'Rivojlantiruvchi magnit konstruktor 84 detal',
    en: 'Educational Magnetic Building Set 84 pcs',
  },
  'Смарт-часы AMOLED с NFC и измерением SpO2': {
    uz: 'NFC va SpO2 o‘lchovli AMOLED smart-soat',
    en: 'AMOLED Smartwatch with NFC & SpO2',
  },
  'Повербанк 20000 mAh быстрая зарядка 22.5W': {
    uz: 'Poverbank 20000 mAh tez quvvatlash 22.5W',
    en: 'Powerbank 20000 mAh Fast Charge 22.5W',
  },
  'Робот-пылесос с влажной уборкой LiDAR': {
    uz: 'Nam tozalash funksiyali LiDAR robot-changyutgich',
    en: 'LiDAR Robot Vacuum with Wet Mopping',
  },
  'Набор фитнес-резинок 5 уровней нагрузки + чехол': {
    uz: '5 darajali fitnes-rezinkalar to‘plami + g‘ilof',
    en: 'Resistance Bands Set (5 Levels) + Bag',
  },
  'LED-лампа настольная с беспроводной зарядкой': {
    uz: 'Simsiz quvvatlashli stol usti LED-chirog‘i',
    en: 'LED Desk Lamp with Wireless Charging',
  },
  'Фен-стайлер 5 в 1 с ионизацией воздуха': {
    uz: 'Havo ionizatsiyali 5 tasi 1 da fen-stayler',
    en: '5-in-1 Hair Dryer Styler with Ionization',
  },
  'Портативный автомобильный компрессор цифровой': {
    uz: 'Raqamli portativ avtomobil kompressori',
    en: 'Portable Digital Car Air Compressor',
  },
  'Чехол MagSafe прозрачный с защитой камеры': {
    uz: 'Kamera himoyali shaffof MagSafe g‘ilof',
    en: 'Clear MagSafe Case with Camera Protection',
  },
  'Напольные смарт-весы Xiaomi Mi Body Composition Scale 2': {
    uz: 'Aqlli tarozi Xiaomi Mi Body Composition Scale 2',
    en: 'Xiaomi Mi Body Composition Scale 2',
  },
  'Электрическая зубная щетка Oral-B Vitality Pro': {
    uz: 'Elektr tish cho‘tkasi Oral-B Vitality Pro',
    en: 'Oral-B Vitality Pro Electric Toothbrush',
  },
  'Робот-мойщик окон с распылением воды': {
    uz: 'Suv purkagichli oyna tozalovchi robot',
    en: 'Robot Window Cleaner with Water Spray',
  },
  'Сенсорный автоматический дозатор для жидкого мыла': {
    uz: 'Suyuq sovun uchun sensorli avtomatik dozator',
    en: 'Touchless Automatic Liquid Soap Dispenser',
  },
  'Кольцевая лампа + штатив 4-в-1 для съемки на телефон': {
    uz: 'Telefon uchun 4-v-1 halqali chiroq + shtativ',
    en: '4-in-1 Ring Light + Tripod for Smartphone',
  },
  'Смартфон Samsung Galaxy A55 5G 8/128GB': {
    uz: 'Smartfon Samsung Galaxy A55 5G 8/128GB',
    en: 'Samsung Galaxy A55 5G 8/128GB Smartphone',
  },
};

export function translateProductName(name, lang = 'ru') {
  if (!name || lang === 'ru') return name;
  return PRODUCT_NAME_TRANSLATIONS[name]?.[lang] || name;
}

export function translateMonth(month, lang = 'ru') {
  const map = {
    'Июль': { uz: 'Iyul', en: 'Jul' },
    'Авг': { uz: 'Avg', en: 'Aug' },
    'Сент': { uz: 'Sen', en: 'Sep' },
    'Окт': { uz: 'Okt', en: 'Oct' },
    'Нояб': { uz: 'Noy', en: 'Nov' },
    'Дек': { uz: 'Dek', en: 'Dec' },
  };
  if (lang === 'ru') return month;
  return map[month]?.[lang] || month;
}

export const LANDING_COPY = {
  ru: {
    preview: {
      title: 'BozorStat Intelligence',
      tracked: 'Отслеживается товаров',
      topScore: 'Top Opportunity Score',
      topGrowth: 'Рост ниши (Топ)',
      niche: 'Аксессуары',
      demandIndex: 'Индекс спроса: Uzum Market vs Olcha.uz',
      months: '6 мес.',
      aiTitle: 'AI-консультант BozorStat',
      aiQuote: '«В категории Аксессуары для телефонов спрос на GaN-адаптеры вырос на +34%. Оптимальная маржа при цене 145 000 UZS — 24.5%.»',
    },
    mpTitle: 'Поддерживаемые маркетплейсы Узбекистана (модульная архитектура)',
    featuresTag: 'Возможности платформы',
    featuresTitle: 'Всё необходимое для роста продаж на маркетплейсах',
    featuresSub: 'От поиска ниш и расчёта маржи до AI-рекомендаций и мониторинга конкурентов в едином интерфейсе.',
    features: [
      { title: 'Аналитика маркетплейсов', desc: 'Сравнивайте цены, рейтинги, отзывы и наличие одного товара сразу на Uzum Market, Olcha.uz, Asaxiy, Sello и ZoodMall.' },
      { title: 'Поиск товаров (Product Hunter)', desc: 'Находите перспективные ниши с высоким спросом, низкой конкуренцией и прозрачным Opportunity Score (0–100).' },
      { title: 'Поиск трендов', desc: 'Отслеживайте быстрорастущие категории, рост и снижение цен, а также сезонные всплески интереса в Узбекистане.' },
      { title: 'Мониторинг конкурентов', desc: 'Контролируйте изменения цен и остатков конкурентов с автоматическими уведомлениями в веб-панели.' },
      { title: 'AI бизнес-консультант', desc: 'Получайте структурированные рекомендации по ценообразованию, выбору ниш и стратегии на основе данных платформы.' },
      { title: 'Калькулятор прибыли', desc: 'Мгновенно рассчитывайте чистую прибыль, маржинальность, ROI и точку безубыточности с учётом комиссий и логистики.' },
    ],
    howTag: 'Как работает BozorStat',
    howTitle: 'Три шага к обоснованным бизнес-решениям',
    steps: [
      { step: '01', title: 'Изучите рынок и тренды', desc: 'Откройте Product Hunter и Trend Finder, чтобы увидеть категории с высоким спросом и низкой конкуренцией.' },
      { step: '02', title: 'Проверьте экономику товара', desc: 'Рассчитайте чистую прибыль, комиссию Uzum/Olcha/Asaxiy и точку безубыточности за 10 секунд.' },
      { step: '03', title: 'Получите AI-стратегию и алерты', desc: 'Задайте вопрос AI-консультанту и отслеживайте изменения цен конкурентов в единой панели.' },
    ],
    aiCardSub: 'Анализирует данные платформы без выдуманной статистики',
    aiQuestion: 'Какая ситуация в категории аксессуаров для телефонов на Uzum Market?',
    aiPriceLabel: 'Совет по цене:',
    aiLangNote: 'Доступно на русском, узбекском и английском',
    aiTryBtn: 'Попробовать AI',
    pricingTag: 'Тарифы',
    pricingTitle: 'Прозрачные планы для любого этапа бизнеса',
    pricingSub: 'Начните бесплатно. Переходите на PRO или BUSINESS по мере роста вашего магазина.',
    popular: 'Популярный',
    plans: [
      { name: 'FREE', price: '0 UZS', period: '/ навсегда', desc: 'Для знакомства с платформой и первых расчётов.', features: ['Базовый поиск товаров', 'Ограниченная аналитика рынка', '10 AI-консультаций в месяц', 'Калькулятор прибыли'], cta: 'Начать бесплатно', popular: false },
      { name: 'PRO', price: '59 990 UZS', period: '/ месяц', desc: 'Для активных продавцов на Uzum, WB, Ozon и Olcha.', features: ['Расширенная аналитика 8 маркетплейсов', 'Мониторинг до 25 конкурентов', 'Opportunity Score (0–100)', '100 AI-консультаций в месяц'], cta: 'Выбрать PRO', popular: true },
      { name: 'BUSINESS', price: '249 990 UZS', period: '/ месяц', desc: 'Для брендов, дистрибьюторов и команд e-commerce.', features: ['Полная аналитика и расширенные отчёты', 'До 200 конкурентов в отслеживании', 'Расширенные AI-рекомендации', 'Приоритетная поддержка и API-готовность'], cta: 'Выбрать BUSINESS', popular: false },
    ],
    faqTag: 'FAQ и О платформе',
    faqTitle: 'Частые вопросы',
    faqs: [
      { q: 'Откуда берутся данные о маркетплейсах Узбекистана?', a: 'BozorStat построен на модульной архитектуре интеграций. Данные собираются из маркетплейсов через подключаемые адаптеры.' },
      { q: 'Как работает Opportunity Score (0–100)?', a: 'Оценка рассчитывается по прозрачной формуле на основе индикаторов спроса, уровня конкуренции, ценовой динамики, тренда категории и качества данных. Это аналитический ориентир, а не гарантия продаж.' },
      { q: 'Как работает AI бизнес-консультант?', a: 'AI-консультант анализирует актуальные данные маркетплейсов, динамику цен конкурентов и выбранные категории, выдавая структурированные рекомендации на русском, узбекском и английском языках.' },
      { q: 'Нужна ли банковская карта для регистрации?', a: 'Нет, тариф FREE полностью бесплатный. Платёжные шлюзы подключаются только после настройки учётных данных провайдера.' },
    ],
    footerRights: 'E-Commerce Analytics & AI Intelligence for Uzbekistan.',
    footerRegister: 'Регистрация',
  },
  uz: {
    preview: {
      title: 'BozorStat Intelligence',
      tracked: 'Kuzatilayotgan mahsulotlar',
      topScore: 'Top Opportunity Score',
      topGrowth: "Eng tez o'sish",
      niche: 'Aksessuarlar',
      demandIndex: 'Talab indeksi: Uzum Market vs Olcha.uz',
      months: '6 oy',
      aiTitle: 'BozorStat AI-maslahatchi',
      aiQuote: '«Telefon aksessuarlari kategoriyasida GaN-adapterlarga talab +34% oshdi. 145 000 UZS narxda optimal marja — 24.5%.»',
    },
    mpTitle: "O'zbekistonning qo'llab-quvvatlanadigan marketpleyslari (modulli arxitektura)",
    featuresTag: 'Platforma imkoniyatlari',
    featuresTitle: 'Marketpleyslarda savdoni oshirish uchun barcha vositalar',
    featuresSub: "Istiqbolli tovar qidirish va foyda hisoblashdan tortib AI-tavsiyalar hamda raqobatchilar nazoratigacha yagona tizimda.",
    features: [
      { title: 'Marketpleyslar tahlili', desc: 'Bitta mahsulotning narxi, reytingi, sharhlari va mavjudligini Uzum Market, Olcha.uz, Asaxiy, Sello va ZoodMall da solishtiring.' },
      { title: 'Mahsulot qidirish (Product Hunter)', desc: "Talab yuqori, raqobati past va shaffof Opportunity Score (0–100) ga ega istiqbolli nishalarni toping." },
      { title: 'Trendlarni topish', desc: "O'zbekistonda tez o'sayotgan kategoriyalar, narxlar o'zgarishi va mavsumiy talabni kuzatib boring." },
      { title: 'Raqobatchilar monitoringi', desc: 'Raqobatchilarning narx va ombor qoldig‘i o‘zgarishlarini veb-panelda kuzatib boring.' },
      { title: 'AI biznes-maslahatchi', desc: "Platforma ma'lumotlari asosida narx belgilash, nisha tanlash va strategiya bo'yicha aniq tavsiyalar oling." },
      { title: 'Foyda kalkulyatori', desc: 'Marketpleys komissiyasi va yetkazib berishni hisobga olib sof foyda, marja, ROI va zararsizlik nuqtasini hisoblang.' },
    ],
    howTag: 'BozorStat qanday ishlaydi',
    howTitle: 'Asoslangan biznes qarorlariga uch qadam',
    steps: [
      { step: '01', title: "Bozor va trendlarni o'rganing", desc: 'Talab yuqori va raqobat past kategoriyalarni ko‘rish uchun Product Hunter va Trend Finder ni oching.' },
      { step: '02', title: 'Mahsulot iqtisodiyotini tekshiring', desc: '10 soniyada sof foyda, Uzum/Olcha/Asaxiy komissiyasi va zararsizlik nuqtasini hisoblang.' },
      { step: '03', title: 'AI-strategiya va bildirishnomalar oling', desc: 'AI-maslahatchiga savol bering va raqobatchilar narxlarini yagona panelda kuzating.' },
    ],
    aiCardSub: "Uydirma statistikasiz haqiqiy platforma ma'lumotlarini tahlil qiladi",
    aiQuestion: "Uzum Market da telefon aksessuarlari kategoriyasida vaziyat qanday?",
    aiPriceLabel: 'Narx bo‘yicha maslahat:',
    aiLangNote: "O'zbek, rus va ingliz tillarida ishlaydi",
    aiTryBtn: "AI ni sinab ko'rish",
    pricingTag: 'Tariflar',
    pricingTitle: 'Biznesingizning har bir bosqichi uchun shaffof rejalar',
    pricingSub: "Bepul boshlang. Do'koningiz o'sishi bilan PRO yoki BUSINESS ga o'ting.",
    popular: 'Ommabop',
    plans: [
      { name: 'FREE', price: '0 UZS', period: '/ doimiy', desc: 'Platforma bilan tanishish va dastlabki hisob-kitoblar uchun.', features: ['Asosiy mahsulot qidiruvi', 'Cheklangan bozor tahlili', 'Oyiga 10 ta AI maslahat', 'Foyda kalkulyatori'], cta: 'Bepul boshlash', popular: false },
      { name: 'PRO', price: '59 990 UZS', period: '/ oyiga', desc: 'Uzum, WB, Ozon va Olcha dagi faol sotuvchilar uchun.', features: ['8 ta marketpleys kengaytirilgan tahlili', '25 tagacha raqobatchi nazorati', 'Opportunity Score (0–100)', 'Oyiga 100 ta AI maslahat'], cta: 'PRO ni tanlash', popular: true },
      { name: 'BUSINESS', price: '249 990 UZS', period: '/ oyiga', desc: 'Brendlar, distribyutorlar va e-commerce jamoalar uchun.', features: ["To'liq tahlil va kengaytirilgan hisobotlar", '200 tagacha raqobatchilar monitoringi', 'Kengaytirilgan AI tavsiyalar', "Ustuvor qo'llab-quvvatlash va API"], cta: 'BUSINESS ni tanlash', popular: false },
    ],
    faqTag: 'FAQ va Platforma haqida',
    faqTitle: "Ko'p beriladigan savollar",
    faqs: [
      { q: "O'zbekiston marketpleyslari ma'lumotlari qayerdan olinadi?", a: "BozorStat modulli integratsiya arxitekturasida qurilgan. Ma'lumotlar marketpleyslardan ulanadigan adapterlar orqali yig'iladi." },
      { q: 'Opportunity Score (0–100) qanday ishlaydi?', a: "Ball talab ko'rsatkichlari, raqobat darajasi, narx dinamikasi, kategoriya trendi va ma'lumot sifatiga asoslangan shaffof formula bo'yicha hisoblanadi. Bu savdo kafolati emas, tahliliy ko'rsatkichdir." },
      { q: 'AI biznes-maslahatchi qanday ishlaydi?', a: "AI-maslahatchi marketpleyslardagi joriy ma'lumotlar, raqobatchilar narxi va kategoriyalarni tahlil qilib, o'zbek, rus va ingliz tillarida tizimli tavsiyalar beradi." },
      { q: "Ro'yxatdan o'tish uchun bank kartasi kerakmi?", a: "Yo'q, FREE tarifi mutlaqo bepul. To'lov shlyuzlari faqat provayder sozlamalari kiritilgandan so'ng ulanadi." },
    ],
    footerRights: "O'zbekiston uchun E-Commerce tahlil va AI platformasi.",
    footerRegister: "Ro'yxatdan o'tish",
  },
  en: {
    preview: {
      title: 'BozorStat Intelligence',
      tracked: 'Tracked Products',
      topScore: 'Top Opportunity Score',
      topGrowth: 'Top Niche Growth',
      niche: 'Accessories',
      demandIndex: 'Demand Index: Uzum Market vs Olcha.uz',
      months: '6 mo',
      aiTitle: 'BozorStat AI Advisor',
      aiQuote: '“In Phone Accessories, demand for GaN adapters grew +34%. Optimal margin at 145,000 UZS is 24.5%.”',
    },
    mpTitle: 'Supported Uzbekistan Marketplaces (Modular Architecture)',
    featuresTag: 'Platform Features',
    featuresTitle: 'Everything you need to scale marketplace sales',
    featuresSub: 'From niche discovery and unit economics to AI recommendations and competitor monitoring in one workspace.',
    features: [
      { title: 'Marketplace Analytics', desc: 'Compare prices, ratings, reviews, and stock for the same product across Uzum Market, Olcha.uz, Asaxiy, Sello, and ZoodMall.' },
      { title: 'Product Hunter', desc: 'Find high-demand, low-competition niches with a transparent Opportunity Score (0–100).' },
      { title: 'Trend Finder', desc: 'Track fast-growing categories, rising/falling price trends, and seasonal demand spikes in Uzbekistan.' },
      { title: 'Competitor Tracker', desc: 'Monitor competitor price and stock changes with automated notifications inside your dashboard.' },
      { title: 'AI Business Advisor', desc: 'Receive structured pricing, niche selection, and strategy recommendations grounded in platform data.' },
      { title: 'Profit Calculator', desc: 'Instantly calculate net profit, profit margin, ROI, and break-even price including marketplace fees.' },
    ],
    howTag: 'How BozorStat Works',
    howTitle: 'Three steps to data-driven business decisions',
    steps: [
      { step: '01', title: 'Explore market & trends', desc: 'Open Product Hunter and Trend Finder to spot high-demand, low-competition categories.' },
      { step: '02', title: 'Verify unit economics', desc: 'Calculate net profit, Uzum/Olcha/Asaxiy fees, and break-even price in 10 seconds.' },
      { step: '03', title: 'Get AI strategy & alerts', desc: 'Ask the AI Advisor and monitor competitor price changes from one unified dashboard.' },
    ],
    aiCardSub: 'Analyzes actual platform data without fabricated sales statistics',
    aiQuestion: 'What is the current situation in Phone Accessories on Uzum Market?',
    aiPriceLabel: 'Pricing advice:',
    aiLangNote: 'Available in Russian, Uzbek, and English',
    aiTryBtn: 'Try AI Advisor',
    pricingTag: 'Pricing',
    pricingTitle: 'Transparent plans for every stage of growth',
    pricingSub: 'Start for free. Upgrade to PRO or BUSINESS as your store scales.',
    popular: 'Popular',
    plans: [
      { name: 'FREE', price: '0 UZS', period: '/ forever', desc: 'Explore the platform and run your first calculations.', features: ['Basic product search', 'Limited market analytics', '10 AI consultations / month', 'Profit calculator'], cta: 'Start Free', popular: false },
      { name: 'PRO', price: '59 990 UZS', period: '/ month', desc: 'For active sellers on Uzum, WB, Ozon, and Olcha.', features: ['Advanced 8-marketplace analytics', 'Track up to 25 competitors', 'Opportunity Score (0–100)', '100 AI consultations / month'], cta: 'Choose PRO', popular: true },
      { name: 'BUSINESS', price: '249 990 UZS', period: '/ month', desc: 'For brands, distributors, and e-commerce teams.', features: ['Full analytics & extended reports', 'Up to 200 tracked competitors', 'Extended AI recommendations', 'Priority support & API readiness'], cta: 'Choose BUSINESS', popular: false },
    ],
    faqTag: 'FAQ & About',
    faqTitle: 'Frequently Asked Questions',
    faqs: [
      { q: 'Where does Uzbekistan marketplace data come from?', a: 'BozorStat uses a modular integration architecture. Data is collected from marketplaces through pluggable adapters.' },
      { q: 'How does Opportunity Score (0–100) work?', a: 'The score is computed using a transparent formula based on demand indicators, competition level, price dynamics, category trend, and data quality. It is an analytical estimate, not a sales guarantee.' },
      { q: 'How does the AI Business Advisor work?', a: 'The AI Advisor analyzes available marketplace data, competitor prices, and categories to deliver structured recommendations in Russian, Uzbek, and English.' },
      { q: 'Do I need a credit card to sign up?', a: 'No, the FREE plan is completely free. Payment gateways are only enabled once provider credentials are configured.' },
    ],
    footerRights: 'E-Commerce Analytics & AI Intelligence for Uzbekistan.',
    footerRegister: 'Sign up',
  },
};

export const AUTH_COPY = {
  ru: {
    loginTitle: 'Добро пожаловать',
    loginSub: 'Войдите в аналитический кабинет BozorStat',
    email: 'Email',
    password: 'Пароль',
    forgot: 'Забыли пароль?',
    loginBtn: 'Войти в кабинет',
    loggingIn: 'Вход...',
    noAccount: 'Нет аккаунта?',
    registerLink: 'Зарегистрироваться бесплатно',
    registerTitle: 'Создать аккаунт',
    registerSub: 'Начните анализировать маркетплейсы Узбекистана бесплатно',
    fullName: 'Полное имя',
    businessName: 'Название бизнеса / магазина',
    passwordPlaceholder: 'Минимум 6 символов',
    registerBtn: 'Зарегистрироваться',
    registering: 'Создание аккаунта...',
    haveAccount: 'Уже есть аккаунт?',
    loginLink: 'Войти',
    forgotTitle: 'Восстановление пароля',
    forgotSub: 'Укажите email, привязанный к вашему аккаунту',
    sendInstruction: 'Отправить инструкцию',
    sending: 'Отправка...',
    backToLogin: 'Вернуться ко входу',
  },
  uz: {
    loginTitle: 'Xush kelibsiz',
    loginSub: 'BozorStat tahlil kabinetiga kiring',
    email: 'Email',
    password: 'Parol',
    forgot: 'Parolni unutdingizmi?',
    loginBtn: 'Kabinetga kirish',
    loggingIn: 'Kirilmoqda...',
    noAccount: "Akkauntingiz yo'qmi?",
    registerLink: "Bepul ro'yxatdan o'tish",
    registerTitle: 'Akkaunt yaratish',
    registerSub: "O'zbekiston marketpleyslarini bepul tahlil qilishni boshlang",
    fullName: "To'liq ism",
    businessName: "Biznes / do'kon nomi",
    passwordPlaceholder: 'Kamida 6 ta belgi',
    registerBtn: "Ro'yxatdan o'tish",
    registering: 'Akkaunt yaratilmoqda...',
    haveAccount: 'Akkauntingiz bormi?',
    loginLink: 'Kirish',
    forgotTitle: 'Parolni tiklash',
    forgotSub: 'Akkauntingizga biriktirilgan emailni kiriting',
    sendInstruction: "Ko'rsatma yuborish",
    sending: 'Yuborilmoqda...',
    backToLogin: 'Kirishga qaytish',
  },
  en: {
    loginTitle: 'Welcome back',
    loginSub: 'Sign in to your BozorStat analytics workspace',
    email: 'Email',
    password: 'Password',
    forgot: 'Forgot password?',
    loginBtn: 'Sign in',
    loggingIn: 'Signing in...',
    noAccount: "Don't have an account?",
    registerLink: 'Sign up for free',
    registerTitle: 'Create an account',
    registerSub: 'Start analyzing Uzbekistan marketplaces for free',
    fullName: 'Full Name',
    businessName: 'Business / Store Name',
    passwordPlaceholder: 'At least 6 characters',
    registerBtn: 'Sign up',
    registering: 'Creating account...',
    haveAccount: 'Already have an account?',
    loginLink: 'Log in',
    forgotTitle: 'Reset password',
    forgotSub: 'Enter the email associated with your account',
    sendInstruction: 'Send instructions',
    sending: 'Sending...',
    backToLogin: 'Back to login',
  },
};
