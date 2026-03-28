export const WA_NUMBER = '79150353519'; // Алмаштыр өз номериңе

export type Lang = 'ky' | 'ru' | 'en';

export interface Movie {
  id: string;
  title: string;
  poster: string;
  trailer: string;
  sub: string;
  stars: string;
  rating: number;
  desc: string;
  age: string;
  genre: string;
  country: string;
  cats: string[];
  badge: { text: string; type: 'kg' | 'world' | 'child' | 'new' };
}

export const MOVIES: Movie[] = [
  {
    id: 'bereke',
    title: 'Берекет',
    poster: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&q=80',
    trailer: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    sub: '2026 · 105 МИН · ДРАМА · 🇰🇬',
    stars: '★★★★☆',
    rating: 4.5,
    desc: 'Кыргызстандын жүрөгүндөгү чыныгы окуя. Берекет жана анын үй-бүлөсүнүн таасирдүү кино-драмасы.',
    age: '12+', genre: 'ДРАМА', country: 'КЫРГЫЗСТАН',
    cats: ['kg', 'new'],
    badge: { text: '✨ ЖАҢЫ', type: 'new' },
  },
  {
    id: 'manas',
    title: 'Манас — Эпос',
    poster: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&q=80',
    trailer: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    sub: '2026 · 145 МИН · ТАРЫХ · 🇰🇬',
    stars: '★★★★★',
    rating: 4.8,
    desc: 'Кыргыз элинин улуу эпосу — Манас баатырдын жашоосу жана эрдиктери жаңыча кинодо.',
    age: '12+', genre: 'ТАРЫХ', country: 'КЫРГЫЗСТАН',
    cats: ['kg'],
    badge: { text: '🇰🇬 КЫРГЫЗ', type: 'kg' },
  },
  {
    id: 'alatoo',
    title: 'Ала-Тоо: Жашоо',
    poster: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600&q=80',
    trailer: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    sub: '2026 · 118 МИН · ДРАМА · 🇰🇬',
    stars: '★★★★☆',
    rating: 4.4,
    desc: 'Ала-Тоо тоолорунун фонунда өткөн сонун драмалык окуя. Жаш актёрлордун жаркыраган оюну.',
    age: '16+', genre: 'ДРАМА', country: 'КЫРГЫЗСТАН',
    cats: ['kg', 'new'],
    badge: { text: '✨ ЖАҢЫ', type: 'new' },
  },
  {
    id: 'dune3',
    title: 'Дюна — 3',
    poster: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?w=600&q=80',
    trailer: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    sub: '2026 · 158 МИН · ФАНТАСТИКА · USA',
    stars: '★★★★★',
    rating: 4.9,
    desc: 'Денис Вильневдин эпикалык фантастикасынын үчүнчү бөлүгү. IMAX жана Dolby Atmos форматта.',
    age: '16+', genre: 'ФАНТАСТИКА', country: 'USA',
    cats: ['world'],
    badge: { text: 'IMAX', type: 'world' },
  },
  {
    id: 'michael',
    title: 'Майкл (Michael)',
    poster: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&q=80',
    trailer: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    sub: '2026 · 138 МИН · БИОГРАФИЯ · USA',
    stars: '★★★★☆',
    rating: 4.1,
    desc: 'Поп-тарыхтын Королунун — Майкл Джексондун өмүрү жөнүндө таасирдүү биографиялык кино.',
    age: '12+', genre: 'БИОГРАФИЯ', country: 'USA',
    cats: ['world'],
    badge: { text: 'ЖАҢЫ', type: 'world' },
  },
  {
    id: 'captain',
    title: 'Капитан Америка',
    poster: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=600&q=80',
    trailer: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    sub: '2025 · 120 МИН · ЭКШН · USA',
    stars: '★★★☆☆',
    rating: 3.5,
    desc: 'Marvel киноааламынын жаңы капитаны эски душмандарга каршы чыгат.',
    age: '12+', genre: 'ЭКШН', country: 'USA',
    cats: ['world', 'new'],
    badge: { text: '✨ ЖАҢЫ', type: 'new' },
  },
  {
    id: 'moana2',
    title: 'Моана — 2',
    poster: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=600&q=80',
    trailer: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    sub: '2025 · 100 МИН · АНИМАЦИЯ · USA',
    stars: '★★★★★',
    rating: 4.7,
    desc: 'Балдардын сүйүктүү каарманы Моана жаңы деңизге сапар чегет.',
    age: '0+', genre: 'АНИМАЦИЯ', country: 'USA',
    cats: ['child'],
    badge: { text: '👶 БАЛДАР', type: 'child' },
  },
  {
    id: 'kungfu5',
    title: 'Кунг-Фу Панда — 5',
    poster: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80',
    trailer: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    sub: '2026 · 98 МИН · АНИМАЦИЯ · USA',
    stars: '★★★★☆',
    rating: 4.3,
    desc: 'По жана анын досторунун жаңы авантюрасы! Балдар жана чоңдор үчүн.',
    age: '6+', genre: 'АНИМАЦИЯ', country: 'USA',
    cats: ['child'],
    badge: { text: '👶 БАЛДАР', type: 'child' },
  },
  {
    id: 'lagoon',
    title: 'Синяя Лагуна',
    poster: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80',
    trailer: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    sub: '2026 · 112 МИН · РОМАНТИКА · FRANCE',
    stars: '★★★★☆',
    rating: 4.0,
    desc: 'Тропикалык аралда эки жаш жүрөктүн таттуу сүйүү окуясы.',
    age: '12+', genre: 'РОМАНТИКА', country: 'FRANCE',
    cats: ['world', 'new'],
    badge: { text: '✨ ЖАҢЫ', type: 'new' },
  },
  {
    id: 'tokoy',
    title: 'Токой',
    poster: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&q=80',
    trailer: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    sub: '2026 · 95 МИН · ТРИЛЛЕР · 🇰🇬',
    stars: '★★★★☆',
    rating: 4.2,
    desc: 'Кыргызстандын дремучий токойунда жоголгон экспедиция. Жаш режиссёрдун мыкты триллери.',
    age: '18+', genre: 'ТРИЛЛЕР', country: 'КЫРГЫЗСТАН',
    cats: ['kg', 'new'],
    badge: { text: '🇰🇬 КЫРГЫЗ', type: 'kg' },
  },
];

export const HERO_SLIDES = [
  { movie: MOVIES[0], bg: MOVIES[0].poster, label: '✦ Азыр кинодо' },
  { movie: MOVIES[3], bg: MOVIES[3].poster, label: '✦ IMAX · Dolby Atmos' },
  { movie: MOVIES[1], bg: MOVIES[1].poster, label: '✦ КЫРГЫЗ КИНОСУ' },
  { movie: MOVIES[2], bg: MOVIES[2].poster, label: '✦ ЖАҢЫ КИНО' },
];

export const SNACKS = [
  { id: 0, icon: '🍿', price: 180, key: 'snack.popcorn' },
  { id: 1, icon: '🥤', price: 120, key: 'snack.cola' },
  { id: 2, icon: '🌭', price: 220, key: 'snack.hotdog' },
  { id: 3, icon: '🍫', price: 150, key: 'snack.choco' },
  { id: 4, icon: '🍕', price: 350, key: 'snack.pizza' },
  { id: 5, icon: '☕', price: 100, key: 'snack.coffee' },
];

export const HALL_ROWS = [
  { l: 'J', t: 'kid' as const, s: 10, o: [3, 7] },
  { l: 'I', t: 'std' as const, s: 14, o: [4, 9, 13] },
  { l: 'H', t: 'std' as const, s: 14, o: [1, 6, 10] },
  { l: 'G', t: 'std' as const, s: 14, o: [2, 7, 9, 12] },
  { l: 'F', t: 'std' as const, s: 14, o: [1, 5, 8, 11] },
  { l: 'E', t: 'std' as const, s: 14, o: [4, 6, 13] },
  { l: 'D', t: 'std' as const, s: 14, o: [3, 9, 14] },
  { l: 'C', t: 'std' as const, s: 14, o: [2, 7, 12] },
  { l: 'B', t: 'vip' as const, s: 12, o: [2, 5, 9] },
  { l: 'A', t: 'vip' as const, s: 12, o: [1, 4, 7, 11] },
];

export const PRICES = { vip: 550, std: 350, kid: 200 };


export const TRANSLATIONS: Record<Lang, Record<string, string>> = {
  ky: {
    'nav.movies': 'Фильмдер', 'nav.schedule': 'Расписание', 'nav.snacks': 'Тамак-аш', 'nav.about': 'Биз жөнүндө',
    'section.movies': 'Азыркы фильмдер', 'section.schedule': 'Сеанстардын расписаниесы',
    'section.hall': 'Орун тандоо', 'section.snacks': 'Тамак-аш & Суусундуктар', 'section.about': 'Биз жөнүндө',
    'btn.trailer': '▶ Трейлер', 'btn.book': 'Билет алуу', 'btn.buy': 'БИЛЕТ АЛУУ',
    'filter.all': 'Баары', 'filter.kg': '🇰🇬 Кыргыз', 'filter.world': '🌍 Дүйнөлүк', 'filter.child': '👶 Балдар', 'filter.new': '✨ Жаңы',
    'legend.std': 'Стандарт — 350 сом', 'legend.vip': 'VIP — 550 сом', 'legend.kid': 'Балдар — 200 сом', 'legend.occ': 'Ээленген',
    'snack.popcorn': 'Чоң Попкорн', 'snack.cola': 'Кока-Кола', 'snack.hotdog': 'Хот-Дог', 'snack.choco': 'Шоколад', 'snack.pizza': 'Пицца', 'snack.coffee': 'Кофе',
    'screen': 'ЭКРАН',
    'about.text1': 'Кыргызстандагы эң заманбап кинотеатрлардын бири — АЛА-ТОО. Биз 2003-жылдан бери Бишкек шаарынын жүрөгүндө жайгашып, кино өнөрүн сүйгөндөрдүн сүйүктүү орду болуп келебиз.',
    'about.text2': '3 залыбызда Dolby Atmos жана 4K технологиялары орнотулган. Кыргыз жана дүйнөлүк фильмдердин кең тандоосу.',
    'stat.halls': 'Зал', 'stat.years': 'Жыл', 'stat.quality': 'Сапат',
    'footer.tagline': 'КИНОТЕАТР · БИШКЕК · 2003',
    'footer.desc': 'г.Бишкек, пр. Чынгыза Айтматова 47А',
    'footer.links': 'Шилтемелер', 'footer.worktime': 'Иш убактысы',
    'footer.hours': 'Дүйшөмбү — Жекшемби\n09:00 — 01:00\n\nКассалар:\n09:00 — 23:30',
    'bp.seats': 'Тандалган орундар', 'bp.total': 'ЖАЛПЫ',
    'modal.title': 'БРОНЬ ЫРАСТАЛДЫ!', 'modal.close': 'ЖАБУУ',
    'modal.wa': 'WhatsApp аркылуу жөнөтүү',
    'select.seat.alert': 'Биринчи орун тандаңыз!',
    'booking.confirm.seats': 'орун',
    'booking.total': 'сом',
  },
  ru: {
    'nav.movies': 'Фильмы', 'nav.schedule': 'Расписание', 'nav.snacks': 'Еда', 'nav.about': 'О нас',
    'section.movies': 'Сейчас в кино', 'section.schedule': 'Расписание сеансов',
    'section.hall': 'Выбор мест', 'section.snacks': 'Еда & Напитки', 'section.about': 'О кинотеатре',
    'btn.trailer': '▶ Трейлер', 'btn.book': 'Купить билет', 'btn.buy': 'КУПИТЬ БИЛЕТ',
    'filter.all': 'Все', 'filter.kg': '🇰🇬 Кыргызские', 'filter.world': '🌍 Мировые', 'filter.child': '👶 Детские', 'filter.new': '✨ Новинки',
    'legend.std': 'Стандарт — 350 сом', 'legend.vip': 'VIP — 550 сом', 'legend.kid': 'Детский — 200 сом', 'legend.occ': 'Занято',
    'snack.popcorn': 'Большой Попкорн', 'snack.cola': 'Кока-Кола', 'snack.hotdog': 'Хот-Дог', 'snack.choco': 'Шоколад', 'snack.pizza': 'Пицца', 'snack.coffee': 'Кофе',
    'screen': 'ЭКРАН',
    'about.text1': 'АЛА-ТОО — один из самых современных кинотеатров Кыргызстана. С 2003 года мы находимся в самом сердце Бишкека.',
    'about.text2': 'В наших 3 залах установлены технологии Dolby Atmos и 4K. Широкий выбор кыргызского и мирового кино.',
    'stat.halls': 'Зала', 'stat.years': 'Лет', 'stat.quality': 'Качество',
    'footer.tagline': 'КИНОТЕАТР · БИШКЕК · 2003',
    'footer.desc': 'г.Бишкек, пр. Чынгыза Айтматова 47А',
    'footer.links': 'Ссылки', 'footer.worktime': 'Часы работы',
    'footer.hours': 'Понедельник — Воскресенье\n09:00 — 01:00\n\nКассы:\n09:00 — 23:30',
    'bp.seats': 'Выбранные места', 'bp.total': 'ИТОГО',
    'modal.title': 'БРОНЬ ПОДТВЕРЖДЕНА!', 'modal.close': 'ЗАКРЫТЬ',
    'modal.wa': 'Отправить через WhatsApp',
    'select.seat.alert': 'Сначала выберите места!',
    'booking.confirm.seats': 'мест',
    'booking.total': 'сом',
  },
  en: {
    'nav.movies': 'Movies', 'nav.schedule': 'Schedule', 'nav.snacks': 'Food', 'nav.about': 'About',
    'section.movies': 'Now Showing', 'section.schedule': 'Showtimes',
    'section.hall': 'Select Seats', 'section.snacks': 'Food & Drinks', 'section.about': 'About Us',
    'btn.trailer': '▶ Trailer', 'btn.book': 'Buy Ticket', 'btn.buy': 'BUY TICKET',
    'filter.all': 'All', 'filter.kg': '🇰🇬 Kyrgyz', 'filter.world': '🌍 World', 'filter.child': '👶 Children', 'filter.new': '✨ New',
    'legend.std': 'Standard — 350 som', 'legend.vip': 'VIP — 550 som', 'legend.kid': 'Children — 200 som', 'legend.occ': 'Taken',
    'snack.popcorn': 'Large Popcorn', 'snack.cola': 'Coca-Cola', 'snack.hotdog': 'Hot Dog', 'snack.choco': 'Chocolate', 'snack.pizza': 'Pizza', 'snack.coffee': 'Coffee',
    'screen': 'SCREEN',
    'about.text1': 'ALA-TOO is one of the most modern cinemas in Kyrgyzstan. Since 2003, we have been the favorite destination for film lovers in Bishkek.',
    'about.text2': 'Our 3 halls feature Dolby Atmos and 4K technology. Wide selection of Kyrgyz and world cinema.',
    'stat.halls': 'Halls', 'stat.years': 'Years', 'stat.quality': 'Quality',
    'footer.tagline': 'CINEMA · BISHKEK · 2003',
    'footer.desc': 'Bishkek, Chingiz Aitmatov Ave 47A',
    'footer.links': 'Links', 'footer.worktime': 'Working Hours',
    'footer.hours': 'Monday — Sunday\n09:00 — 01:00\n\nBox Office:\n09:00 — 23:30',
    'bp.seats': 'Selected Seats', 'bp.total': 'TOTAL',
    'modal.title': 'BOOKING CONFIRMED!', 'modal.close': 'CLOSE',
    'modal.wa': 'Send via WhatsApp',
    'select.seat.alert': 'Please select seats first!',
    'booking.confirm.seats': 'seats',
    'booking.total': 'som',
  },
};

export const PROMOS: Record<Lang, string[]> = {
  ky: ['ЖАҢЫ ФИЛЬМДЕР ХЕР ЖУМА', 'VIP ЗАЛДАР — 550 СОМ', 'DOLBY ATMOS СИСТЕМАСЫ', 'АКЫСЫЗ ПАРКИНГ', 'СТУДЕНТТЕРГЕ 20% АРЗАНДАТУУ', 'АЛА-ТОО КИНОТЕАТР — БИШКЕК'],
  ru: ['НОВЫЕ ФИЛЬМЫ КАЖДУЮ ПЯТНИЦУ', 'VIP ЗАЛЫ — 550 СОМ', 'СИСТЕМА DOLBY ATMOS', 'БЕСПЛАТНАЯ ПАРКОВКА', 'СКИДКА 20% СТУДЕНТАМ', 'АЛА-ТОО КИНОТЕАТР — БИШКЕК'],
  en: ['NEW FILMS EVERY FRIDAY', 'VIP HALLS — 550 SOM', 'DOLBY ATMOS SYSTEM', 'FREE PARKING', '20% STUDENT DISCOUNT', 'ALA-TOO CINEMA — BISHKEK'],
};
