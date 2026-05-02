'use strict';

// ===== DATA =====
const ATTRACTIONS = [
  {
    id: 'great-wall',
    city: 'beijing',
    cityLabel: 'Пекин',
    name: 'Великая Китайская стена',
    cn: '万里长城',
    badge: '⭐ Топ-1',
    img: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=600&q=80',
    desc: 'Одно из величайших сооружений человечества. Протяжённость — более 21 000 км. Строилась более 2000 лет.',
    longDesc: 'Великая Китайская стена — крупнейший архитектурный памятник мира. Строительство началось в III веке до н.э. при императоре Цинь Шихуан. Лучший участок для посещения — Бадалин (Bādálǐng), в 70 км от Пекина. Рекомендуем ехать в будни и рано утром, чтобы избежать толп.',
    facts: ['Стену видно из космоса — миф! На самом деле невооружённым глазом не видна', 'В строительстве участвовало более миллиона человек', 'Часть стены была разрушена и разобрана местными жителями на строительный материал', 'Участок Мутяньюй (Mutianyu) — менее людный и живописнее'],
    tags: ['История', 'Архитектура', 'ЮНЕСКО'],
    lat: 40.4319, lng: 116.5704,
    mapUrl: 'https://maps.google.com/?q=Great+Wall+of+China+Badaling',
    hours: '06:00 – 19:00', price: '65 ¥'
  },
  {
    id: 'forbidden-city',
    city: 'beijing',
    cityLabel: 'Пекин',
    name: 'Запретный город',
    cn: '故宫',
    badge: '🏛️ Мастхэв',
    img: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=600&q=80',
    desc: 'Дворцовый комплекс из 980 зданий — резиденция 24 китайских императоров на протяжении 500 лет.',
    longDesc: 'Запретный город (Гугун) — крупнейший дворцовый комплекс в мире. Площадь 720 000 м². Построен в 1406–1420 гг. при императоре Юнлэ. Расположен в центре Пекина. Вход через Ворота небесного спокойствия (Тяньаньмэнь).',
    facts: ['Комплекс насчитывает 9999 помещений — чуть меньше небесного дворца богов (10 000)', 'Запрещён для простых людей на протяжении почти 500 лет', 'Здесь 72 га территории — самый большой дворцовый ансамбль в мире', 'Билеты нужно бронировать онлайн заранее!'],
    tags: ['История', 'Императоры', 'ЮНЕСКО', 'Музей'],
    lat: 39.9163, lng: 116.3972,
    mapUrl: 'https://maps.google.com/?q=Forbidden+City+Beijing',
    hours: '08:30 – 17:00', price: '60 ¥'
  },
  {
    id: 'tiananmen',
    city: 'beijing',
    cityLabel: 'Пекин',
    name: 'Площадь Тяньаньмэнь',
    cn: '天安门广场',
    badge: '🇨🇳 Символ',
    img: 'https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?w=600&q=80',
    desc: 'Крупнейшая площадь в мире. Символ Китая. Здесь провозгласил КНР Мао Цзэдун 1 октября 1949 года.',
    longDesc: 'Площадь Тяньаньмэнь («Ворота небесного спокойствия») — политическое сердце Китая. Площадь 440 000 м². Вмещает до миллиона человек. Здесь находится мавзолей Мао Цзэдуна.',
    facts: ['Площадь — 44 гектара, крупнейшая в мире', 'Ежедневно на рассвете и закате проходит церемония подъёма и спуска флага', 'Камеры видеонаблюдения — на каждом шагу', 'Здание мавзолея Мао открыто для посещения бесплатно (пн-пт утром)'],
    tags: ['История', 'Политика', 'Архитектура'],
    lat: 39.9056, lng: 116.3976,
    mapUrl: 'https://maps.google.com/?q=Tiananmen+Square+Beijing',
    hours: '24/7 (открыто)', price: 'Бесплатно'
  },
  {
    id: 'temple-heaven',
    city: 'beijing',
    cityLabel: 'Пекин',
    name: 'Храм Неба',
    cn: '天坛',
    badge: '🌿 Спокойствие',
    img: 'https://images.unsplash.com/photo-1570877734395-7dc7cf81b565?w=600&q=80',
    desc: 'Грандиозный религиозный комплекс XV века. Здесь императоры молились о богатом урожае.',
    longDesc: 'Храм Неба (Тяньтань) — шедевр китайской архитектуры. Построен в 1420 году. Комплекс занимает 267 гектаров — вдвое больше Запретного города. Главный объект — Зал молитв об урожае (Циняньдянь).',
    facts: ['Диаметр Зала молитв — 30 метров, высота — 38 метров. Без единого гвоздя!', 'Расположен по принципу: круглое небо (Тяньтань) над квадратной землёй', 'По утрам местные жители занимаются тайцзицюань в парке — зрелище незабываемое', 'Акустика площади «Тройное эхо» — феномен архитектуры'],
    tags: ['Религия', 'Архитектура', 'ЮНЕСКО', 'Парк'],
    lat: 39.8822, lng: 116.4066,
    mapUrl: 'https://maps.google.com/?q=Temple+of+Heaven+Beijing',
    hours: '06:00 – 22:00', price: '35 ¥'
  },
  {
    id: 'summer-palace',
    city: 'beijing',
    cityLabel: 'Пекин',
    name: 'Летний дворец',
    cn: '颐和园',
    badge: '🌊 Живопись',
    img: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&q=80',
    desc: 'Огромный императорский парк с озером Куньминху. 700 гектаров природы и архитектуры.',
    longDesc: 'Летний дворец (Ихэюань) — крупнейший сохранившийся императорский сад Китая. Построен в XII веке, перестроен в 1886 г. На 3/4 состоит из искусственного озера Куньминху.',
    facts: ['Озеро Куньминху создано вручную — 100 000 рабочих вырыли его за 15 лет', 'Длинный коридор (728 м) — самый длинный расписной коридор в мире', 'Цыси использовала средства на флот для строительства — из-за этого Китай проиграл японцам', 'Мраморная лодка в озере — символ роскоши и безрассудства'],
    tags: ['История', 'Природа', 'ЮНЕСКО', 'Парк'],
    lat: 40.0006, lng: 116.2755,
    mapUrl: 'https://maps.google.com/?q=Summer+Palace+Beijing',
    hours: '06:30 – 20:00', price: '30 ¥'
  },
  {
    id: 'bund',
    city: 'shanghai',
    cityLabel: 'Шанхай',
    name: 'Набережная Вайтань (Бунд)',
    cn: '外滩',
    badge: '🌃 Ночной вид',
    img: 'https://images.unsplash.com/photo-1537531383842-38cb40f91c5a?w=600&q=80',
    desc: 'Знаменитая набережная с видом на небоскрёбы Пудун — символ контраста старого и нового Шанхая.',
    longDesc: 'Бунд — исторический центр Шанхая. Набережная реки Хуанпу протяжённостью 1,5 км. С одной стороны — колониальные здания XIX-XX веков, с другой — ультрасовременные небоскрёбы Пудун.',
    facts: ['«Бунд» происходит от индийского слова «набережная»', 'Здесь 52 исторических здания разных архитектурных стилей', 'Лучший вид — с противоположного берега (набережная Пудун)', 'Ночью небоскрёбы подсвечиваются — приходите после 20:00'],
    tags: ['Архитектура', 'Панорама', 'Прогулка', 'Фото'],
    lat: 31.2397, lng: 121.4900,
    mapUrl: 'https://maps.google.com/?q=The+Bund+Shanghai',
    hours: '24/7', price: 'Бесплатно'
  },
  {
    id: 'yu-garden',
    city: 'shanghai',
    cityLabel: 'Шанхай',
    name: 'Сад Юй (Юйюань)',
    cn: '豫园',
    badge: '🌺 Красота',
    img: 'https://images.unsplash.com/photo-1552168324-d612d77725e3?w=600&q=80',
    desc: 'Классический китайский сад XVI века в самом центре Шанхая. Пруды, скалы, беседки, карпы.',
    longDesc: 'Сад Юй (Юйюань) — один из лучших образцов классического китайского садово-паркового искусства. Создан в 1559 году. Площадь 2 гектара. Включает 40 живописных зон.',
    facts: ['Построен чиновником Пань Юньдуанем для родителей как место покоя', 'Сад 4 раза разрушался и восстанавливался за 400 лет истории', 'Дракон на стене сделан из осколков фарфора', 'Рядом — знаменитый базар с сяолунбао (пельмени с бульоном)'],
    tags: ['Сад', 'История', 'Архитектура', 'Еда'],
    lat: 31.2281, lng: 121.4928,
    mapUrl: 'https://maps.google.com/?q=Yu+Garden+Shanghai',
    hours: '09:00 – 17:30', price: '40 ¥'
  },
  {
    id: 'shanghai-tower',
    city: 'shanghai',
    cityLabel: 'Шанхай',
    name: 'Башня Шанхай',
    cn: '上海中心大厦',
    badge: '🏙️ 632 м',
    img: 'https://images.unsplash.com/photo-1467489048094-84f9e01c4d02?w=600&q=80',
    desc: '2-е по высоте здание в мире. Смотровая площадка на 118-м этаже на высоте 561 метр!',
    longDesc: 'Шанхайская башня — второе по высоте здание в мире (632 м). 128 этажей. Уникальная спиральная форма снижает ветровую нагрузку на 24%. Самый быстрый лифт в мире — 20 м/с.',
    facts: ['Лифт поднимается на смотровую площадку за 55 секунд', 'Башня вращается по спирали — это не для красоты, а для снижения ветровой нагрузки', 'В башне есть гостиница на верхних этажах — одна из самых высоких в мире', 'Ночной вид — фантастический, лучше дневного'],
    tags: ['Небоскрёб', 'Архитектура', 'Панорама', 'Рекорд'],
    lat: 31.2333, lng: 121.5058,
    mapUrl: 'https://maps.google.com/?q=Shanghai+Tower',
    hours: '10:00 – 22:00', price: '180 ¥'
  },
  {
    id: 'terracotta',
    city: 'xian',
    cityLabel: 'Сиань',
    name: 'Терракотовая армия',
    cn: '兵马俑',
    badge: '🏺 8-е чудо',
    img: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600&q=80',
    desc: 'Около 8000 глиняных воинов в натуральную величину — стража гробницы первого императора Китая.',
    longDesc: 'Терракотовая армия — один из самых значимых археологических открытий XX века. Найдена случайно в 1974 году крестьянами. Около 8000 уникальных статуй воинов, лошадей, колесниц. Каждая фигура — индивидуальна.',
    facts: ['Случайно открыта фермером Ян Чжифа, копавшим колодец в 1974 году', 'Каждый воин имеет уникальное лицо — считается, что это портреты реальных солдат', 'Гробница самого императора ещё не раскопана — боятся нарушить ртутную реку внутри', 'Яркая раскраска фигур исчезает при контакте с воздухом буквально за несколько минут'],
    tags: ['Archaeology', 'История', 'ЮНЕСКО', 'Уникальное'],
    lat: 34.3847, lng: 109.2783,
    mapUrl: 'https://maps.google.com/?q=Terracotta+Army+Xian',
    hours: '08:30 – 18:30', price: '150 ¥'
  },
  {
    id: 'xian-wall',
    city: 'xian',
    cityLabel: 'Сиань',
    name: 'Городская стена Сианя',
    cn: '西安城墙',
    badge: '🚲 Аренда',
    img: 'https://images.unsplash.com/photo-1566206827163-6bb42b80d148?w=600&q=80',
    desc: 'Самая сохранившаяся в Китае средневековая городская стена XIV века. Можно прокатиться на велосипеде!',
    longDesc: 'Городская стена Сианя — одна из наиболее хорошо сохранившихся в Китае. Длина периметра — 13,74 км. Высота — 12 метров. Построена в 1370-1378 гг. при династии Мин.',
    facts: ['Периметр стены — почти 14 км, весь можно объехать на велосипеде за ~2 часа', 'На стене можно взять напрокат велосипед или электросамокат', 'В стене 98 башен и 4 главных ворот', 'Ночью стена красиво подсвечивается — приходите после заката'],
    tags: ['История', 'Активный отдых', 'Велосипед', 'Архитектура'],
    lat: 34.2648, lng: 108.9540,
    mapUrl: 'https://maps.google.com/?q=Xian+City+Wall',
    hours: '08:00 – 22:00', price: '54 ¥'
  },
  {
    id: 'muslim-quarter',
    city: 'xian',
    cityLabel: 'Сиань',
    name: 'Мусульманский квартал',
    cn: '回民街',
    badge: '🍢 Еда!',
    img: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&q=80',
    desc: 'Живой рынок с уличной едой. Янроу паомо, роу цзяцзы, ламянь — всё здесь и очень дёшево.',
    longDesc: 'Мусульманский квартал (Хуэйминьцзе) — исторический район Сианя, где живут потомки арабских торговцев Шёлкового пути. Главная улица — настоящий рай уличной еды.',
    facts: ['Это самый старый мусульманский квартал в Китае — более 1300 лет истории', 'Янроу паомо (баранина с лепёшкой в бульоне) — must try!', 'Рынок лучше посещать вечером — тогда он оживает', 'Здесь находится Большая мечеть (Да Цинчжэньсы) — архитектурный шедевр'],
    tags: ['Еда', 'Культура', 'Рынок', 'История'],
    lat: 34.2667, lng: 108.9398,
    mapUrl: 'https://maps.google.com/?q=Muslim+Quarter+Xian',
    hours: '09:00 – 23:00', price: 'Бесплатно (еда от 10 ¥)'
  },
  {
    id: 'panda-base',
    city: 'chengdu',
    cityLabel: 'Чэнду',
    name: 'База исследования панд',
    cn: '大熊猫繁育研究基地',
    badge: '🐼 Панды!',
    img: 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=600&q=80',
    desc: 'Крупнейший в мире центр разведения большой панды. 300+ панд — взрослые и детёныши.',
    longDesc: 'Чэндуская исследовательская база разведения большой панды — главный центр сохранения этого вида. Основана в 1987 году. Здесь живут более 300 больших панд. Лучшее время — утро (панды активны с 8 до 10).',
    facts: ['Большая панда — символ Китая и одно из самых охраняемых животных', 'Приезжайте к 8-9 утра — панды едят бамбук и очень активны', 'Есть программа волонтёра: можно кормить детёнышей (дорого, но незабываемо!)', 'В красной панде тоже нет ничего от обычных панд — это отдельный вид'],
    tags: ['Животные', 'Природа', 'Семья', 'Уникальное'],
    lat: 30.7367, lng: 104.1495,
    mapUrl: 'https://maps.google.com/?q=Chengdu+Panda+Base',
    hours: '07:30 – 18:00', price: '100 ¥'
  },
  {
    id: 'leshan',
    city: 'chengdu',
    cityLabel: 'Чэнду',
    name: 'Гигантский Будда Лэшань',
    cn: '乐山大佛',
    badge: '🗿 71 метр',
    img: 'https://images.unsplash.com/photo-1519974719765-e6559eac2575?w=600&q=80',
    desc: 'Самая большая каменная статуя Будды в мире. Высота 71 метр. Строилась 90 лет.',
    longDesc: 'Лэшань Дафо — Великий Будда Лэшаня. Вырублен в скале на слиянии трёх рек. Строительство: 713–803 гг. При строительстве из скалы убирали камень так, что течения рек изменились и стали менее опасными для лодочников.',
    facts: ['Высота статуи — 71 метр. Для сравнения: статуя Свободы — 46 метров без постамента', 'Уши Будды длиной 7 метров, на каждом плече может стоять 100 человек', 'Строительство финансировал монах Хайтун, пожертвовавший собственные глаза', '130 км от Чэнду — можно поехать на однодневную экскурсию'],
    tags: ['Религия', 'Рекорд', 'История', 'ЮНЕСКО'],
    lat: 29.5454, lng: 103.7714,
    mapUrl: 'https://maps.google.com/?q=Leshan+Giant+Buddha',
    hours: '07:30 – 18:30', price: '90 ¥'
  },
  {
    id: 'li-river',
    city: 'guilin',
    cityLabel: 'Гуйлинь',
    name: 'Круиз по реке Лицзян',
    cn: '漓江',
    badge: '🚢 100 ¥ bill',
    img: 'https://images.unsplash.com/photo-1537531383878-a1a5455c8e43?w=600&q=80',
    desc: 'Самый живописный речной маршрут в мире. Пейзаж реки изображён на банкноте 20 юаней.',
    longDesc: 'Круиз по Лицзян от Гуйлиня до Яншо (Yangshuo) — 83 км среди карстовых гор. Это один из самых красивых пейзажей Китая. Именно эти горы вдохновили художников на картины «горы-иглы».',
    facts: ['Пейзаж реки изображён на оборотной стороне банкноты 20 юаней', 'Карстовые горы образовывались более 300 миллионов лет', 'Круиз занимает 4-5 часов. Яншо — уютный туристический городок на финише', 'Лучший вид — в туманное утро, когда горы «плывут» в облаках'],
    tags: ['Природа', 'Круиз', 'Фото', 'ЮНЕСКО'],
    lat: 25.2735, lng: 110.2997,
    mapUrl: 'https://maps.google.com/?q=Li+River+Guilin',
    hours: 'Круиз 09:00, ~5 часов', price: '210–490 ¥'
  },
  {
    id: 'longji',
    city: 'guilin',
    cityLabel: 'Гуйлинь',
    name: 'Рисовые террасы Лунцзи',
    cn: '龙脊梯田',
    badge: '🌾 Красота',
    img: 'https://images.unsplash.com/photo-1529788356-0f77f2e7c0e8?w=600&q=80',
    desc: 'Потрясающие террасные рисовые поля «Спина дракона» на горных склонах. Строились 650 лет.',
    longDesc: 'Террасные поля Лунцзи («Хребет дракона») расположены в 100 км от Гуйлиня. Строились с династии Юань (XIII в.) до начала XX века. Высота террас — от 300 до 1100 м над уровнем моря.',
    facts: ['Длина всех террасных ступеней — около 66 километров', 'Вид в апреле (залитые водой) и октябре (золотой урожай) — самый впечатляющий', 'Здесь живут народности Яо и Чжуан — можно познакомиться с культурой', 'Подъём на смотровую — пешком 40-60 минут или на кресельном подъёмнике'],
    tags: ['Природа', 'Культура', 'Треккинг', 'Фото'],
    lat: 25.7758, lng: 110.0736,
    mapUrl: 'https://maps.google.com/?q=Longji+Rice+Terraces+Guilin',
    hours: '06:00 – 19:00', price: '100 ¥'
  }
];

const WEATHER_CITIES = [
  { name: 'Beijing',   label: 'Пекин',   cn: '北京', query: 'Beijing' },
  { name: 'Shanghai',  label: 'Шанхай',  cn: '上海', query: 'Shanghai' },
  { name: 'Xian',      label: 'Сиань',   cn: '西安', query: 'Xian' },
  { name: 'Chengdu',   label: 'Чэнду',   cn: '成都', query: 'Chengdu' },
  { name: 'Guilin',    label: 'Гуйлинь', cn: '桂林', query: 'Guilin' },
];

const CHECKLIST_ITEMS = [
  { emoji: '📄', text: 'Загранпаспорт (срок >6 месяцев)' },
  { emoji: '🎫', text: 'Авиабилеты (скачать офлайн)' },
  { emoji: '🏨', text: 'Бронь отеля (распечатать)' },
  { emoji: '💊', text: 'Личные лекарства (с запасом)' },
  { emoji: '🔌', text: 'Переходник под розетку (тип A/I)' },
  { emoji: '🔋', text: 'Портативный аккумулятор (power bank)' },
  { emoji: '📱', text: 'VPN — установить ДО поездки!' },
  { emoji: '💬', text: 'WeChat и Alipay — настроить заранее' },
  { emoji: '💵', text: 'Наличные юани (на первое время)' },
  { emoji: '🧴', text: 'Солнцезащитный крем SPF 50+' },
  { emoji: '☂️', text: 'Компактный зонт (дожди часты!)' },
  { emoji: '👟', text: 'Удобная обувь (много ходьбы!)' },
  { emoji: '💧', text: 'Бутылка для воды (краны пить нельзя!)' },
  { emoji: '🧻', text: 'Влажные салфетки и туалетная бумага' },
  { emoji: '📵', text: 'Карта Baidu Maps скачана офлайн' },
  { emoji: '🔑', text: 'Страховой полис (с медпокрытием)' },
];

const MAP_CITY_COLORS = {
  beijing: '#c0392b',
  shanghai: '#2980b9',
  xian: '#e67e22',
  chengdu: '#27ae60',
  guilin: '#8e44ad',
};

// ===== STATE =====
let currentRate = null;
let map = null;
let mapInitialized = false;

// ===== CLOCK =====
function updateClock() {
  const now = new Date();
  const chinaOffset = 8 * 60;
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const china = new Date(utc + chinaOffset * 60000);

  const hh = String(china.getHours()).padStart(2, '0');
  const mm = String(china.getMinutes()).padStart(2, '0');
  const ss = String(china.getSeconds()).padStart(2, '0');

  const days = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
  const months = ['янв','фев','мар','апр','май','июн','июл','авг','сен','окт','ноя','дек'];
  const dayStr = days[china.getDay()];
  const dateStr = `${china.getDate()} ${months[china.getMonth()]} • Пекин UTC+8`;

  const el = document.getElementById('headerTime');
  const elD = document.getElementById('headerDate');
  if (el) el.textContent = `${hh}:${mm}:${ss}`;
  if (elD) elD.textContent = dateStr;
}
setInterval(updateClock, 1000);
updateClock();

// ===== NAVIGATION =====
function showPage(name, btn) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
  document.getElementById('page' + name).classList.add('active');
  btn.classList.add('active');

  if (name === 'Map' && !mapInitialized) initMap();
  if (name === 'Weather') fetchAllWeather();
  if (name === 'Currency') fetchRate();
}

function showCity(city) {
  filterAttractions(city, null);
  document.querySelectorAll('.nav-item').forEach((b, i) => {
    b.classList.remove('active');
    if (i === 1) b.classList.add('active');
  });
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('pageAttractions').classList.add('active');
}

// ===== ATTRACTIONS =====
function renderAttractions(filter) {
  const grid = document.getElementById('attractionsGrid');
  const list = filter === 'all' ? ATTRACTIONS : ATTRACTIONS.filter(a => a.city === filter);

  grid.innerHTML = list.map(a => `
    <div class="attr-card" data-city="${a.city}" onclick="openAttraction('${a.id}')">
      <div class="attr-img-wrap">
        <img src="${a.img}" alt="${a.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/600x300/c0392b/ffffff?text=${encodeURIComponent(a.name)}'"/>
        <span class="attr-badge">${a.badge}</span>
        <span class="attr-city-badge">${a.cityLabel}</span>
      </div>
      <div class="attr-body">
        <div class="attr-name">${a.name}</div>
        <div class="attr-cn">${a.cn}</div>
        <div class="attr-desc">${a.desc}</div>
        <div class="attr-footer">
          <div class="attr-tags">${a.tags.slice(0,3).map(t => `<span class="attr-tag">${t}</span>`).join('')}</div>
          <button class="attr-more">Подробнее</button>
        </div>
      </div>
    </div>
  `).join('');
}

function filterAttractions(city, btn) {
  if (btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  renderAttractions(city);
}

// ===== ATTRACTION MODAL =====
function openAttraction(id) {
  const a = ATTRACTIONS.find(x => x.id === id);
  if (!a) return;

  const body = document.getElementById('modalBody');
  body.innerHTML = `
    <img class="modal-img" src="${a.img}" alt="${a.name}" onerror="this.src='https://via.placeholder.com/600x300/c0392b/ffffff?text=${encodeURIComponent(a.name)}'"/>
    <div class="modal-body">
      <div class="modal-name">${a.name}</div>
      <div class="modal-cn">${a.cn} · ${a.cityLabel}</div>

      <div class="modal-section">
        <h4>Описание</h4>
        <p>${a.longDesc}</p>
      </div>

      <div class="modal-section">
        <h4>⏰ Часы работы и цены</h4>
        <p>🕐 ${a.hours}<br>🎟️ Вход: ${a.price}</p>
      </div>

      <div class="modal-section modal-facts">
        <h4 style="margin-bottom:8px">🌟 Интересные факты</h4>
        ${a.facts.map(f => `<div class="modal-fact">${f}</div>`).join('')}
      </div>

      <div class="modal-links">
        <a href="${a.mapUrl}" target="_blank" rel="noopener" class="modal-link primary">🗺️ Открыть карту</a>
        <button onclick="copyCoords('${a.lat}','${a.lng}')" class="modal-link secondary">📋 Координаты</button>
      </div>
    </div>
  `;

  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

function copyCoords(lat, lng) {
  const text = `${lat}, ${lng}`;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => alert('Координаты скопированы: ' + text));
  } else {
    alert('Координаты: ' + text);
  }
}

// ===== MAP =====
function initMap() {
  mapInitialized = true;
  map = L.map('mapContainer', { zoomControl: true }).setView([35.5, 105.0], 4);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap',
    maxZoom: 18
  }).addTo(map);

  ATTRACTIONS.forEach(a => {
    const color = MAP_CITY_COLORS[a.city] || '#c0392b';
    const icon = L.divIcon({
      className: '',
      html: `<div style="
        width:32px;height:32px;border-radius:50% 50% 50% 0;
        background:${color};border:3px solid #fff;
        box-shadow:0 2px 8px rgba(0,0,0,.4);
        transform:rotate(-45deg);
        display:flex;align-items:center;justify-content:center;
      "></div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 32],
      popupAnchor: [0, -36]
    });

    L.marker([a.lat, a.lng], { icon })
      .addTo(map)
      .bindPopup(`
        <div class="map-popup">
          <h3>${a.name}</h3>
          <p>${a.cn} · ${a.cityLabel}</p>
          <p style="margin-bottom:8px">${a.desc.slice(0, 80)}...</p>
          <a href="javascript:void(0)" onclick="openAttraction('${a.id}');closePopup()">Подробнее →</a>
        </div>
      `);
  });
}

function closePopup() {
  if (map) map.closePopup();
}

// ===== EXCHANGE RATE =====
async function fetchRate() {
  const display = document.getElementById('rateDisplay');
  const updated = document.getElementById('rateUpdated');
  display.innerHTML = '<div class="rate-loading">Загрузка курса...</div>';

  try {
    const res = await fetch('https://api.frankfurter.app/latest?from=RUB&to=CNY');
    const data = await res.json();
    const rateCNY = data.rates.CNY;
    const rateRUB = (1 / rateCNY).toFixed(2);
    currentRate = rateCNY;

    display.innerHTML = `
      <div class="rate-main">1 ₽ = ${rateCNY.toFixed(4)} ¥</div>
      <div class="rate-sub">1 ¥ = ${rateRUB} ₽</div>
    `;
    updated.textContent = `Обновлено: ${new Date().toLocaleTimeString('ru-RU')}`;
  } catch {
    display.innerHTML = '<div class="rate-loading">⚠️ Ошибка загрузки. Проверьте интернет.</div>';
    currentRate = 0.079; // fallback approximate rate
  }
}

function calcFromRub() {
  if (!currentRate) return;
  const val = parseFloat(document.getElementById('rubInput').value);
  if (!isNaN(val)) {
    document.getElementById('yuanInput').value = (val * currentRate).toFixed(2);
  } else {
    document.getElementById('yuanInput').value = '';
  }
}

function calcFromYuan() {
  if (!currentRate) return;
  const val = parseFloat(document.getElementById('yuanInput').value);
  if (!isNaN(val)) {
    document.getElementById('rubInput').value = (val / currentRate).toFixed(2);
  } else {
    document.getElementById('rubInput').value = '';
  }
}

function setRub(amount) {
  document.getElementById('rubInput').value = amount;
  calcFromRub();
}

// ===== WEATHER =====
function getWeatherEmoji(desc) {
  const d = desc.toLowerCase();
  if (d.includes('sunny') || d.includes('clear')) return '☀️';
  if (d.includes('cloud') || d.includes('overcast')) return '☁️';
  if (d.includes('rain') || d.includes('drizzle')) return '🌧️';
  if (d.includes('thunder') || d.includes('storm')) return '⛈️';
  if (d.includes('snow') || d.includes('blizzard')) return '❄️';
  if (d.includes('fog') || d.includes('mist')) return '🌫️';
  if (d.includes('partly')) return '⛅';
  return '🌤️';
}

function getWeatherClass(temp) {
  if (temp > 30) return 'hot';
  if (temp < 5) return 'night';
  return '';
}

async function fetchCityWeather(city) {
  try {
    const res = await fetch(`https://wttr.in/${city.query}?format=j1`);
    const data = await res.json();
    const cur = data.current_condition[0];
    return {
      temp: parseInt(cur.temp_C),
      feels: parseInt(cur.FeelsLikeC),
      humidity: cur.humidity,
      desc: cur.weatherDesc[0].value,
      wind: cur.windspeedKmph,
    };
  } catch {
    return null;
  }
}

async function fetchAllWeather() {
  const container = document.getElementById('weatherCities');
  container.innerHTML = '<div class="weather-loading">🌐 Загрузка погоды...</div>';

  const results = await Promise.all(WEATHER_CITIES.map(c => fetchCityWeather(c)));

  container.innerHTML = WEATHER_CITIES.map((city, i) => {
    const w = results[i];
    if (!w) {
      return `
        <div class="weather-card">
          <div class="weather-icon">🌡️</div>
          <div class="weather-city-info">
            <div class="weather-city-name">${city.label} ${city.cn}</div>
            <div class="weather-desc">Нет данных</div>
          </div>
        </div>`;
    }
    const emoji = getWeatherEmoji(w.desc);
    const cls = getWeatherClass(w.temp);
    return `
      <div class="weather-card ${cls}">
        <div class="weather-icon">${emoji}</div>
        <div class="weather-city-info">
          <div class="weather-city-name">${city.label}</div>
          <div class="weather-city-cn">${city.cn}</div>
          <div class="weather-desc">${w.desc}</div>
          <div class="weather-extras">
            <span class="weather-extra">💧 ${w.humidity}%</span>
            <span class="weather-extra">🌬️ ${w.wind} км/ч</span>
            <span class="weather-extra">Ощущается ${w.feels}°</span>
          </div>
        </div>
        <div class="weather-temp-main">${w.temp}°</div>
      </div>`;
  }).join('');
}

// ===== CHECKLIST =====
function renderChecklist() {
  const el = document.getElementById('checklist');
  el.innerHTML = CHECKLIST_ITEMS.map((item, i) => `
    <div class="check-item" onclick="toggleCheck(this)" id="ci-${i}">
      <div class="check-box"></div>
      <span class="check-emoji">${item.emoji}</span>
      <span class="check-text">${item.text}</span>
    </div>
  `).join('');
}

function toggleCheck(el) {
  el.classList.toggle('checked');
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  renderAttractions('all');
  renderChecklist();
  fetchRate();
});
