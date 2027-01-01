import type { Lang } from "@/lang";

export type { Lang };
export type L = Record<Lang, string>;

export const LANGS: Record<Lang, string> = {
  en: "English",
  ko: "한국어",
  ru: "Русский",
  uz: "O'zbekcha",
};

export const UI = {
  name: {
    en: "Nodirbek Bokiev",
    ko: "보키예프 노디르벡",
    ru: "Нодирбек Бокиев",
    uz: "Nodirbek Bokiev",
  },
  title: {
    en: "Full-Stack Developer",
    ko: "풀스택 개발자",
    ru: "Full-stack разработчик",
    uz: "Full-stack dasturchi",
  },
  greeting: {
    en: "Hello,",
    ko: "안녕하세요,",
    ru: "Здравствуйте,",
    uz: "Assalomu alaykum,",
  },
  introBefore: { en: "I'm ", ko: "", ru: "я ", uz: "men " },
  introAfter: { en: ".", ko: "입니다.", ru: ".", uz: "." },
  summary: {
    en: "Full-stack developer in South Korea. I build payment systems with Toss, Polar and USDC stablecoins, and the FastAPI and React apps around them.",
    ko: "한국에 거주하는 풀스택 개발자입니다. Toss, Polar, USDC 스테이블코인으로 결제 시스템을 만들고, 이를 둘러싼 FastAPI와 React 서비스를 개발합니다.",
    ru: "Full-stack разработчик в Южной Корее. Создаю платёжные системы на Toss, Polar и стейблкоине USDC, а также сервисы на FastAPI и React вокруг них.",
    uz: "Janubiy Koreyadagi full-stack dasturchi. Toss, Polar va USDC steyblkoini bilan to'lov tizimlarini hamda ular atrofidagi FastAPI va React xizmatlarini yarataman.",
  },
  contact: {
    en: "Contact",
    ko: "연락하기",
    ru: "Связаться",
    uz: "Bog'lanish",
  },
  downloadCv: {
    en: "Download CV",
    ko: "이력서 다운로드",
    ru: "Скачать CV",
    uz: "CV yuklab olish",
  },
  workTogether: {
    en: "Let’s work together",
    ko: "함께 일해요",
    ru: "Давайте работать вместе",
    uz: "Keling, birga ishlaymiz",
  },
  workTogetherNote: {
    en: "Open to full-time roles and freelance projects.",
    ko: "정규직과 프리랜서 프로젝트 모두 열려 있습니다.",
    ru: "Открыт к работе в штате и фриланс-проектам.",
    uz: "Doimiy ish va frilans loyihalarga ochiqman.",
  },
  followMe: {
    en: "Follow me",
    ko: "팔로우",
    ru: "Подписывайтесь",
    uz: "Kuzatib boring",
  },
  experience: { en: "Experience", ko: "경력", ru: "Опыт", uz: "Tajriba" },
  work: {
    en: "Selected work",
    ko: "프로젝트",
    ru: "Избранные проекты",
    uz: "Tanlangan loyihalar",
  },
  skills: { en: "Skills", ko: "기술", ru: "Навыки", uz: "Ko'nikmalar" },
  education: {
    en: "Education",
    ko: "학력",
    ru: "Образование",
    uz: "Ta'lim",
  },
  present: { en: "Present", ko: "현재", ru: "Сейчас", uz: "Hozir" },
  demo: { en: "Live", ko: "라이브", ru: "Открыть", uz: "Ochish" },
  code: { en: "Code", ko: "코드", ru: "Код", uz: "Kod" },
  back: { en: "Back", ko: "뒤로", ru: "Назад", uz: "Orqaga" },
  next: {
    en: "Next project",
    ko: "다음 프로젝트",
    ru: "Следующий проект",
    uz: "Keyingi loyiha",
  },
  viewAll: { en: "View all", ko: "전체 보기", ru: "Все", uz: "Barchasi" },
  allProjects: {
    en: "All projects",
    ko: "전체 프로젝트",
    ru: "Все проекты",
    uz: "Barcha loyihalar",
  },
  backstage: {
    en: "Backstage",
    ko: "백스테이지",
    ru: "Закулисье",
    uz: "Sahna ortida",
  },
  exit: { en: "Exit", ko: "나가기", ru: "Выйти", uz: "Chiqish" },
  dark: { en: "Dark", ko: "다크", ru: "Тёмная", uz: "Qorong'i" },
  light: { en: "Light", ko: "라이트", ru: "Светлая", uz: "Yorug'" },
  walk: {
    en: "WASD to walk · mouse to look · click what the dot is on · Esc to pause",
    ko: "WASD 이동 · 마우스로 둘러보기 · 점이 가리키는 대상 클릭 · Esc 일시정지",
    ru: "WASD для ходьбы · мышь чтобы смотреть · клик по тому, на что указывает точка · Esc пауза",
    uz: "WASD yurish · sichqoncha bilan qarash · nuqta turgan narsani bosing · Esc pauza",
  },
  resume: {
    en: "Click to look around · Esc to exit",
    ko: "클릭해서 둘러보기 · Esc 나가기",
    ru: "Кликните, чтобы осмотреться · Esc для выхода",
    uz: "Atrofga qarash uchun bosing · Esc chiqish",
  },
  open: {
    en: "Click to open",
    ko: "클릭해서 열기",
    ru: "Кликните, чтобы открыть",
    uz: "Ochish uchun bosing",
  },
} satisfies Record<string, L>;

export const KEYWORDS = ["Payments", "Web3", "FastAPI", "React", "AWS"];

export const CV = {
  en: "/cv/Nodirbek_Bokiev_CV.pdf",
  ko: "/cv/Nodirbek_Bokiev_Iryeokseo.pdf",
};

export const COVER_LETTER = {
  en: "/cv/Nodirbek_Bokiev_Cover_Letter.pdf",
  ko: "/cv/Nodirbek_Bokiev_Jagisogaeseo.pdf",
};

export const GITHUB = "https://github.com/nodiry";
export const REPO = "https://github.com/nodiry/glasscube";

export const EMAIL = "worknadir95@gmail.com";
export const PHONE = { label: "+82 10-8173-7778", href: "tel:+821081737778" };

export const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nodirbek-bokiev" },
  { label: "GitHub", href: GITHUB },
  { label: "Telegram", href: "https://t.me/RBNNB" },
];

const fullTime: L = {
  en: "Full-time",
  ko: "풀타임",
  ru: "Полная занятость",
  uz: "To'liq stavka",
};

export const EXPERIENCE: {
  company: string;
  url?: string;
  role: L;
  type: L;
  place: L;
  bullets: L[];
  stack: string[];
  start: string;
  end?: string;
}[] = [
  {
    company: "Circular Solution",
    url: "https://circularsolution.net",
    role: {
      en: "Full-Stack Platform Developer",
      ko: "풀스택 플랫폼 개발자",
      ru: "Full-stack разработчик платформ",
      uz: "Full-stack platforma dasturchisi",
    },
    type: fullTime,
    place: {
      en: "Busan, South Korea · On-site",
      ko: "부산 · 상주",
      ru: "Пусан, Южная Корея · В офисе",
      uz: "Pusan, Janubiy Koreya · Ofisda",
    },
    bullets: [
      {
        en: "Integrated Toss Payments and Polar across 4+ company platforms, covering subscriptions and one-time payments end to end.",
        ko: "회사 플랫폼 4곳 이상에 Toss Payments와 Polar를 연동해 구독 및 단건 결제 전 과정을 구현.",
        ru: "Интегрировал Toss Payments и Polar в 4+ платформы компании: подписки и разовые платежи от начала до конца.",
        uz: "Kompaniyaning 4 dan ortiq platformasiga Toss Payments va Polarni ulab, obuna va bir martalik to'lovlarni to'liq amalga oshirdim.",
      },
      {
        en: "Built USDC stablecoin payments for B2B trade on the company marketplace, with MoonPay for fiat ramping.",
        ko: "회사 마켓플레이스의 B2B 거래용 USDC 스테이블코인 결제를 개발하고 MoonPay 램프를 연동.",
        ru: "Разработал платежи в стейблкоине USDC для B2B-торговли на маркетплейсе компании с MoonPay для обмена фиата.",
        uz: "Kompaniya marketpleysida B2B savdo uchun USDC steyblkoin to'lovlarini va fiat almashinuvi uchun MoonPayni qo'shdim.",
      },
      {
        en: "Built backend services in FastAPI, Spring Boot and NestJS, with React frontends.",
        ko: "FastAPI, Spring Boot, NestJS로 백엔드 서비스를, React로 프론트엔드를 개발.",
        ru: "Разрабатывал бэкенд-сервисы на FastAPI, Spring Boot и NestJS и фронтенд на React.",
        uz: "FastAPI, Spring Boot va NestJS da backend xizmatlarini, React da frontendni yaratdim.",
      },
    ],
    stack: [
      "Python",
      "FastAPI",
      "Spring Boot",
      "NestJS",
      "Toss",
      "Polar",
      "USDC",
    ],
    start: "2026-07",
    end: "2026-11",
  },
  {
    company: "TARMOQDA",
    url: "https://tarmoqda.uz",
    role: {
      en: "Full-Stack Engineer",
      ko: "풀스택 엔지니어",
      ru: "Full-stack инженер",
      uz: "Full-stack muhandis",
    },
    type: fullTime,
    place: {
      en: "Uzbekistan · Remote",
      ko: "우즈베키스탄 · 원격",
      ru: "Узбекистан · Удалённо",
      uz: "O'zbekiston · Masofaviy",
    },
    bullets: [
      {
        en: "Built a job posting platform end to end and owned the backend and APIs used by the mobile team.",
        ko: "채용 공고 플랫폼을 풀스택으로 개발하고 모바일 팀이 사용하는 백엔드와 API를 담당.",
        ru: "С нуля создал платформу вакансий и отвечал за бэкенд и API, которыми пользовалась мобильная команда.",
        uz: "Ish e'lonlari platformasini noldan qurdim, mobil jamoa foydalanadigan backend va APIlar uchun javob berdim.",
      },
      {
        en: "Integrated Hamkorbank card payments.",
        ko: "Hamkorbank(우즈베키스탄 은행) 카드 결제 연동.",
        ru: "Интегрировал оплату картами Hamkorbank.",
        uz: "Hamkorbank karta to'lovlarini ulab berdim.",
      },
    ],
    stack: [
      "TypeScript",
      "Express",
      "Memcached",
      "HamkorBank integration",
      "React",
    ],
    start: "2025-12",
    end: "2026-07",
  },
  {
    company: "SRZ MEMOR",
    url: "https://srzmemor.uz",
    role: {
      en: "Full-Stack Developer",
      ko: "풀스택 개발자",
      ru: "Full-stack разработчик",
      uz: "Full-stack dasturchi",
    },
    type: {
      en: "Part-time",
      ko: "파트타임",
      ru: "Частичная занятость",
      uz: "Yarim stavka",
    },
    place: {
      en: "Namangan, Uzbekistan · Remote",
      ko: "우즈베키스탄 나망간 · 원격",
      ru: "Наманган, Узбекистан · Удалённо",
      uz: "Namangan, O'zbekiston · Masofaviy",
    },
    bullets: [
      {
        en: "Built and maintained the company website for a construction materials manufacturer.",
        ko: "건설 자재 제조사의 회사 웹사이트 개발 및 유지보수.",
        ru: "Разработал и поддерживал сайт производителя строительных материалов.",
        uz: "Qurilish materiallari ishlab chiqaruvchisining saytini yaratdim va qo'llab-quvvatladim.",
      },
      {
        en: "Built and maintained custom internal tools for the company.",
        ko: "회사 내부용 맞춤 도구 개발 및 유지보수.",
        ru: "Разрабатывал и поддерживал внутренние инструменты компании.",
        uz: "Kompaniya uchun ichki vositalarni yaratdim va qo'llab-quvvatladim.",
      },
    ],
    stack: ["TypeScript", "Electron", "Memcached", "Express", "React"],
    start: "2025-02",
    end: "2025-11",
  },
];

export type Details = {
  facts?: { label: L; value: L }[];
  sections?: {
    title: L;
    body?: L[];
    images?: { src: string; caption?: L }[];
  }[];
};

const OVERVIEW: L = {
  en: "Overview",
  ko: "개요",
  ru: "Обзор",
  uz: "Umumiy ma'lumot",
};

const HOW: L = {
  en: "How it works",
  ko: "작동 방식",
  ru: "Как это работает",
  uz: "Qanday ishlaydi",
};

const LANDING: L = {
  en: "Landing page",
  ko: "랜딩 페이지",
  ru: "Главная страница",
  uz: "Bosh sahifa",
};

const STORAGE: L = {
  en: "Storage",
  ko: "저장",
  ru: "Хранение",
  uz: "Saqlash",
};

export const PROJECTS: {
  slug: string;
  name: string;
  featured?: boolean;
  tag?: L;
  description: L;
  stack: string[];
  demo?: string;
  github?: string;
  details?: Details;
}[] = [
  {
    slug: "breeze",
    featured: true,
    name: "Breeze",
    tag: {
      en: "3rd place · DIVE 2025",
      ko: "DIVE 2025 3위",
      ru: "3 место · DIVE 2025",
      uz: "3-o'rin · DIVE 2025",
    },
    description: {
      en: "Smartwatch app for safety at sea: tap-to-call emergency, typhoon alerts and AI fishing advice. I led the team.",
      ko: "해상 안전 스마트워치 앱: 탭 긴급 호출, 태풍 경보, AI 낚시 분석. 팀장으로 참여.",
      ru: "Приложение для смарт-часов для безопасности в море: экстренный вызов в одно касание, оповещения о тайфунах и советы ИИ для рыбалки. Я руководил командой.",
      uz: "Dengizda xavfsizlik uchun smart-soat ilovasi: bir tegishda favqulodda qo'ng'iroq, tayfun ogohlantirishlari va baliq ovi uchun AI maslahatlari. Jamoani men boshqardim.",
    },
    stack: ["Swift", "SwiftUI", "Kotlin", "Gemini", "HealthKit"],
    github: "https://github.com/nodiry/DIVE2025",
    details: {
      facts: [
        {
          label: { en: "Event", ko: "대회", ru: "Событие", uz: "Tadbir" },
          value: {
            en: "DIVE 2025, Busan",
            ko: "DIVE 2025, 부산",
            ru: "DIVE 2025, Пусан",
            uz: "DIVE 2025, Pusan",
          },
        },
        {
          label: { en: "Result", ko: "결과", ru: "Результат", uz: "Natija" },
          value: {
            en: "3rd place, Coastal Big Data Platform track",
            ko: "연안빅데이터 플랫폼 트랙 3위",
            ru: "3 место, трек «Платформа прибрежных больших данных»",
            uz: "3-o'rin, «Qirg'oq katta ma'lumotlari platformasi» treki",
          },
        },
        {
          label: { en: "Team", ko: "팀", ru: "Команда", uz: "Jamoa" },
          value: {
            en: "3 people, I was the team lead",
            ko: "3명, 팀장으로 참여",
            ru: "3 человека, я был тимлидом",
            uz: "3 kishi, men jamoa yetakchisi edim",
          },
        },
        {
          label: {
            en: "Platforms",
            ko: "플랫폼",
            ru: "Платформы",
            uz: "Platformalar",
          },
          value: {
            en: "Apple Watch, Wear OS",
            ko: "Apple Watch, Wear OS",
            ru: "Apple Watch, Wear OS",
            uz: "Apple Watch, Wear OS",
          },
        },
      ],
      sections: [
        {
          title: OVERVIEW,
          body: [
            {
              en: "According to the Ministry of Oceans and Fisheries, at least 8.5 million people in Korea fished as a hobby in 2024, and every year at least 3,000 of them have accidents at sea. Breeze is a smartwatch app that predicts the best fishing conditions with AI and watches over your safety on the water.",
              ko: "해양수산부에 따르면 2024년 기준 한국의 낚시 인구는 최소 850만 명이며, 이 중 매년 최소 3천 명이 해양 활동 관련 사고를 겪습니다. Breeze는 AI로 최적의 낚시 조건을 예측하고 바다 위 안전을 지켜보는 스마트워치 앱입니다.",
              ru: "По данным Министерства океанов и рыболовства, в 2024 году в Корее рыбалкой увлекались не менее 8,5 млн человек, и каждый год не менее 3 000 из них попадают в происшествия на море. Приложение Breeze для смарт-часов с помощью ИИ подбирает лучшие условия для рыбалки и следит за безопасностью на воде.",
              uz: "Dengiz va baliqchilik vazirligi ma'lumotiga ko'ra, 2024-yilda Koreyada kamida 8,5 million kishi baliq ovi bilan shug'ullangan va har yili ulardan kamida 3 000 nafari dengizda baxtsiz hodisaga uchraydi. Breeze smart-soat ilovasi AI yordamida baliq ovi uchun eng yaxshi sharoitni bashorat qiladi va suvdagi xavfsizlikni kuzatadi.",
            },
            {
              en: "Three of us built it at the DIVE 2025 hackathon in Busan and won 3rd place in the Coastal Big Data Platform track. I led the team and wrote the Apple Watch app in Swift with Zhen, while Jamshidbek built the Wear OS version in Kotlin.",
              ko: "부산에서 열린 DIVE 2025 해커톤에서 3명이 함께 만들어 연안빅데이터 플랫폼 트랙 3위를 수상했습니다. 저는 팀장으로 Zhen과 함께 Swift로 Apple Watch 앱을 개발했고, Jamshidbek이 Kotlin으로 Wear OS 버전을 개발했습니다.",
              ru: "Мы сделали его втроём на хакатоне DIVE 2025 в Пусане и заняли 3 место в треке «Платформа прибрежных больших данных». Я руководил командой и вместе с Zhen писал приложение для Apple Watch на Swift, а Jamshidbek сделал версию для Wear OS на Kotlin.",
              uz: "Uni Pusandagi DIVE 2025 xakatonida uch kishi bo'lib yaratdik va «Qirg'oq katta ma'lumotlari platformasi» trekida 3-o'rinni egalladik. Men jamoani boshqardim va Zhen bilan birga Swift'da Apple Watch ilovasini yozdim, Jamshidbek esa Kotlin'da Wear OS versiyasini yaratdi.",
            },
          ],
          images: [
            {
              src: "/projects/breeze/team.jpg",
              caption: {
                en: "Our team on stage with the 3rd place award",
                ko: "3위 시상 무대에 선 우리 팀",
                ru: "Наша команда на сцене с наградой за 3 место",
                uz: "Jamoamiz 3-o'rin mukofoti bilan sahnada",
              },
            },
            {
              src: "/projects/breeze/ai-fishing.jpg",
              caption: {
                en: "Gemini fishing analysis: score, best time and spot",
                ko: "Gemini 낚시 분석: 점수, 최적 시간, 추천 장소",
                ru: "Анализ рыбалки от Gemini: оценка, лучшее время и место",
                uz: "Gemini baliq ovi tahlili: ball, eng yaxshi vaqt va joy",
              },
            },
          ],
        },
        {
          title: {
            en: "Sea data on your wrist",
            ko: "손목 위의 해양 정보",
            ru: "Данные о море на запястье",
            uz: "Bilagingizdagi dengiz ma'lumotlari",
          },
          body: [
            {
              en: "Swipeable cards show the tide schedule with the lunar phase, current weather with wind, waves and sea temperature, a 7-day forecast, and fishing points with depth, seabed type and target species. Gemini turns all of it into a fishing score from 0 to 10 with the best hours and the fish to target.",
              ko: "스와이프 카드로 월령이 포함된 물때, 바람·파도·수온을 포함한 현재 날씨, 7일 예보, 수심·저질·대상 어종을 담은 낚시 포인트 정보를 보여줍니다. Gemini가 이 데이터를 종합해 0~10점 낚시 점수와 최적 시간, 추천 어종을 알려줍니다.",
              ru: "Карточки, которые листаются свайпом, показывают таблицу приливов с фазой луны, текущую погоду с ветром, волнами и температурой воды, прогноз на 7 дней и рыболовные места с глубиной, типом дна и видами рыб. Gemini сводит всё это в оценку рыбалки от 0 до 10 с лучшими часами и рекомендуемой рыбой.",
              uz: "Surib almashtiriladigan kartalar oy fazasi bilan suv ko'tarilish jadvalini, shamol, to'lqin va suv harorati bilan joriy ob-havoni, 7 kunlik prognozni hamda chuqurlik, tub turi va baliq turlari ko'rsatilgan baliq ovi joylarini ko'rsatadi. Gemini bularning barchasini 0 dan 10 gacha baliq ovi bahosiga, eng yaxshi soatlar va tavsiya etilgan baliqlarga aylantiradi.",
            },
          ],
          images: [
            {
              src: "/projects/breeze/tide.jpg",
              caption: {
                en: "Tide graph",
                ko: "물때 그래프",
                ru: "График приливов",
                uz: "Suv ko'tarilish grafigi",
              },
            },
            {
              src: "/projects/breeze/weather.jpg",
              caption: {
                en: "Weather at Haeundae, Busan",
                ko: "부산 해운대 날씨",
                ru: "Погода в Хэундэ, Пусан",
                uz: "Pusan, Xeundedagi ob-havo",
              },
            },
            {
              src: "/projects/breeze/forecast.jpg",
              caption: {
                en: "7-day forecast",
                ko: "7일 예보",
                ru: "Прогноз на 7 дней",
                uz: "7 kunlik prognoz",
              },
            },
            {
              src: "/projects/breeze/fishing-point.jpg",
              caption: {
                en: "Fishing point on the map",
                ko: "지도 위 낚시 포인트",
                ru: "Рыболовное место на карте",
                uz: "Xaritadagi baliq ovi joyi",
              },
            },
          ],
        },
        {
          title: {
            en: "Safety",
            ko: "안전 기능",
            ru: "Безопасность",
            uz: "Xavfsizlik",
          },
          body: [
            {
              en: "A tap gesture starts an emergency call to 112. Through HealthKit the watch reads heart rate and blood pressure and raises an alarm when they reach dangerous levels. Typhoon warnings come from the Korea Meteorological Administration's open API, and on Wear OS push notifications warn about events like an approaching high tide.",
              ko: "탭 제스처로 112 긴급 전화를 겁니다. HealthKit으로 심박수와 혈압을 읽어 위험 수준이면 경고합니다. 태풍 경보는 기상청 태풍정보 조회서비스 오픈 API를 사용하며, Wear OS에서는 만조 임박 같은 상황을 푸시 알림으로 알려줍니다.",
              ru: "Жест касанием запускает экстренный вызов по номеру 112. Через HealthKit часы считывают пульс и давление и поднимают тревогу при опасных значениях. Предупреждения о тайфунах приходят из открытого API Корейского метеорологического управления, а на Wear OS push-уведомления сообщают о таких событиях, как приближение прилива.",
              uz: "Tegish ishorasi 112 raqamiga favqulodda qo'ng'iroqni boshlaydi. HealthKit orqali soat yurak urishi va qon bosimini o'qiydi va xavfli darajaga yetganda ogohlantiradi. Tayfun ogohlantirishlari Koreya meteorologiya boshqarmasining ochiq API'sidan keladi, Wear OS'da esa push-bildirishnomalar suv ko'tarilishi yaqinlashayotgani kabi hodisalar haqida xabar beradi.",
            },
          ],
          images: [
            {
              src: "/projects/breeze/emergency-call.jpg",
              caption: {
                en: "Emergency call to 112",
                ko: "112 긴급 통화",
                ru: "Экстренный вызов 112",
                uz: "112 ga favqulodda qo'ng'iroq",
              },
            },
            {
              src: "/projects/breeze/heart-rate.jpg",
              caption: {
                en: "Heart rate and blood pressure alarm",
                ko: "심박수·혈압 경고",
                ru: "Тревога по пульсу и давлению",
                uz: "Yurak urishi va qon bosimi ogohlantirishi",
              },
            },
            {
              src: "/projects/breeze/typhoon-alert.jpg",
              caption: {
                en: "Typhoon check",
                ko: "태풍 정보 확인",
                ru: "Проверка тайфунов",
                uz: "Tayfun tekshiruvi",
              },
            },
            {
              src: "/projects/breeze/wear-os-alert.jpg",
              caption: {
                en: "High tide notification on Wear OS",
                ko: "Wear OS 만조 알림",
                ru: "Уведомление о приливе на Wear OS",
                uz: "Wear OS'da suv ko'tarilishi bildirishnomasi",
              },
            },
          ],
        },
        {
          title: {
            en: "How it was built",
            ko: "개발 방식",
            ru: "Как это сделано",
            uz: "Qanday yaratilgan",
          },
          body: [
            {
              en: "There is no backend. The watch calls the public Badatime API and the KMA typhoon API directly and combines their data with Gemini's answer on the device. The Apple Watch app uses SwiftUI and MapKit, and the Wear OS app uses Jetpack Compose and Google Maps.",
              ko: "별도의 백엔드는 없습니다. 워치가 바다타임 공개 API와 기상청 태풍 API를 직접 호출하고, 기기 안에서 데이터와 Gemini 응답을 통합합니다. Apple Watch 앱은 SwiftUI와 MapKit, Wear OS 앱은 Jetpack Compose와 Google Maps를 사용합니다.",
              ru: "Бэкенда нет. Часы напрямую обращаются к открытому API Badatime и API тайфунов KMA и объединяют данные с ответом Gemini прямо на устройстве. Приложение для Apple Watch написано на SwiftUI с MapKit, для Wear OS на Jetpack Compose с Google Maps.",
              uz: "Backend yo'q. Soat Badatime ochiq API'si va KMA tayfun API'siga to'g'ridan-to'g'ri murojaat qiladi va ma'lumotlarni Gemini javobi bilan qurilmaning o'zida birlashtiradi. Apple Watch ilovasi SwiftUI va MapKit'da, Wear OS ilovasi Jetpack Compose va Google Maps'da yozilgan.",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "smartscheduler",
    featured: true,
    name: "Study",
    tag: {
      en: "Award-winning paper",
      ko: "논문상 수상",
      ru: "Отмеченная наградой статья",
      uz: "Mukofotlangan maqola",
    },
    description: {
      en: "Graduation project: webcam focus tracking and adaptive study plans.",
      ko: "졸업 프로젝트: 웹캠 집중도 추적과 맞춤형 학습 일정.",
      ru: "Дипломный проект: отслеживание концентрации по веб-камере и адаптивные учебные планы.",
      uz: "Bitiruv loyihasi: veb-kamera orqali diqqatni kuzatish va moslashuvchan o'quv rejalari.",
    },
    stack: [
      "TypeScript",
      "React",
      "MediaPipe",
      "Three.js",
      "Express",
      "MongoDB",
    ],
    demo: "https://study.glasscube.uz",
    github: "https://github.com/nodiry/smart-study-scheduler",
    details: {
      facts: [
        {
          label: { en: "Type", ko: "구분", ru: "Тип", uz: "Turi" },
          value: {
            en: "Graduation project, Dongseo University",
            ko: "동서대학교 졸업 프로젝트",
            ru: "Дипломный проект, Университет Тонсо",
            uz: "Bitiruv loyihasi, Dongseo universiteti",
          },
        },
        {
          label: {
            en: "Languages",
            ko: "지원 언어",
            ru: "Языки",
            uz: "Tillar",
          },
          value: {
            en: "English, Korean, Russian",
            ko: "영어, 한국어, 러시아어",
            ru: "английский, корейский, русский",
            uz: "ingliz, koreys, rus",
          },
        },
      ],
      sections: [
        {
          title: OVERVIEW,
          body: [
            {
              en: "Study watches how you study and builds a schedule around you. The idea behind it: 30 minutes of deep focus beats 3 hours of distracted work. It tracks your focus through the webcam, learns your personality and body clock from three tests, and plans your week around your best hours.",
              ko: "Study는 공부하는 모습을 관찰하고 나에게 맞는 일정을 만들어 줍니다. 핵심 아이디어는 산만한 3시간보다 깊이 집중한 30분이 낫다는 것입니다. 웹캠으로 집중도를 추적하고, 세 가지 검사로 성격과 생체 리듬을 파악해 가장 집중이 잘 되는 시간에 맞춰 한 주를 계획합니다.",
              ru: "Study наблюдает за тем, как вы учитесь, и строит расписание под вас. Идея простая: 30 минут глубокой концентрации лучше 3 часов рассеянной работы. Приложение отслеживает концентрацию через веб-камеру, по трём тестам узнаёт вашу личность и биоритм и планирует неделю вокруг ваших лучших часов.",
              uz: "Study qanday o'qishingizni kuzatadi va jadvalni aynan sizga moslab tuzadi. G'oyasi oddiy: chalg'igan holda 3 soat ishlashdan ko'ra 30 daqiqa chuqur diqqat afzal. Ilova veb-kamera orqali diqqatni kuzatadi, uchta test orqali shaxsiyatingiz va biologik ritmingizni aniqlaydi va haftani eng samarali soatlaringiz atrofida rejalashtiradi.",
            },
          ],
          images: [
            { src: "/projects/smartscheduler/landing.jpg", caption: LANDING },
          ],
        },
        {
          title: HOW,
          body: [
            {
              en: "MediaPipe FaceMesh reads how open your eyes are and the tilt and turn of your head on every frame. Looking away or closing your eyes drains the focus score, and a steady gaze restores it. A pink Three.js owl with gold glasses mirrors your head pose, and its eyes glow brighter when you focus.",
              ko: "MediaPipe FaceMesh가 매 프레임마다 눈을 뜬 정도와 고개의 상하·좌우 각도를 읽습니다. 시선을 돌리거나 눈을 감으면 집중 점수가 떨어지고, 시선을 유지하면 회복됩니다. 금색 안경을 쓴 분홍색 Three.js 부엉이가 머리 움직임을 따라 하고, 집중할수록 눈이 더 밝게 빛납니다.",
              ru: "MediaPipe FaceMesh на каждом кадре считывает, насколько открыты глаза, а также наклон и поворот головы. Если отвести взгляд или закрыть глаза, оценка концентрации падает, а устойчивый взгляд её восстанавливает. Розовая сова на Three.js в золотых очках повторяет движения головы, и её глаза светятся ярче, когда вы сосредоточены.",
              uz: "MediaPipe FaceMesh har bir kadrda ko'zlar qanchalik ochiqligini hamda boshning egilishi va burilishini o'qiydi. Boshqa tomonga qarasangiz yoki ko'zingizni yumsangiz diqqat bali pasayadi, barqaror nigoh esa uni tiklaydi. Oltin ko'zoynakli pushti Three.js boyqushi boshingiz harakatini takrorlaydi va diqqatingiz oshgani sari ko'zlari yorqinroq yonadi.",
            },
            {
              en: "Three tests shape the plan: a 60-question Big Five (OCEAN) test mapped to 32 personality types, the 18-question ASRS attention screener and the MCTQ chronotype form. The schedule is generated in the browser, and every session is saved on the device as an hourly focus history.",
              ko: "세 가지 검사가 일정을 결정합니다. 32가지 성격 유형으로 연결되는 60문항 Big Five(OCEAN) 검사, 18문항 ASRS 주의력 검사, MCTQ 크로노타입 설문입니다. 일정은 브라우저에서 생성되며, 모든 세션은 시간대별 집중 기록으로 기기에 저장됩니다.",
              ru: "План строится по трём тестам: Big Five (OCEAN) из 60 вопросов с 32 типами личности, опросник внимания ASRS из 18 вопросов и анкета хронотипа MCTQ. Расписание генерируется в браузере, а каждая сессия сохраняется на устройстве как почасовая история концентрации.",
              uz: "Reja uchta testga asoslanadi: 32 shaxsiyat turiga bog'langan 60 savollik Big Five (OCEAN) testi, 18 savollik ASRS diqqat testi va MCTQ xronotip so'rovnomasi. Jadval brauzerda yaratiladi, har bir sessiya esa soatma-soat diqqat tarixi sifatida qurilmada saqlanadi.",
            },
            {
              en: "The API runs on Bun with Express and MongoDB. Sessions use a JWT in an httpOnly cookie tied to a device ID, and passwords are hashed with Argon2.",
              ko: "API는 Bun, Express, MongoDB로 만들었습니다. 세션은 기기 ID에 묶인 httpOnly 쿠키의 JWT를 사용하고, 비밀번호는 Argon2로 해시합니다.",
              ru: "API работает на Bun с Express и MongoDB. Сессия хранится в JWT в httpOnly-cookie, привязанной к ID устройства, а пароли хешируются Argon2.",
              uz: "API Bun, Express va MongoDB'da ishlaydi. Sessiya qurilma ID'siga bog'langan httpOnly cookie ichidagi JWT'da saqlanadi, parollar esa Argon2 bilan xeshlanadi.",
            },
          ],
          images: [
            {
              src: "/projects/smartscheduler/how-it-works.jpg",
              caption: {
                en: "Five inputs flow through the adaptive engine into four outputs",
                ko: "다섯 가지 입력이 적응형 엔진을 거쳐 네 가지 결과로",
                ru: "Пять входных данных проходят через адаптивный движок и дают четыре результата",
                uz: "Beshta kirish ma'lumoti moslashuvchan dvigateldan o'tib, to'rtta natija beradi",
              },
            },
          ],
        },
      ],
    },
  },
  {
    slug: "usdc-wallet",
    featured: true,
    name: "Wallet",
    tag: { en: "Testnet", ko: "테스트넷", ru: "Тестнет", uz: "Testnet" },
    description: {
      en: "USDC wallet on Base with gasless transfers and a MoonPay on-ramp.",
      ko: "가스리스 송금과 MoonPay 온램프를 갖춘 Base USDC 지갑.",
      ru: "USDC-кошелёк в сети Base с переводами без комиссии за газ и пополнением через MoonPay.",
      uz: "Base tarmog'idagi USDC hamyon: gaz to'lovisiz o'tkazmalar va MoonPay orqali to'ldirish.",
    },
    stack: [
      "TypeScript",
      "Express",
      "MongoDB",
      "viem",
      "Coinbase CDP",
      "React",
    ],
    demo: "https://wallet.glasscube.uz",
    github: "https://github.com/nodiry/wallet",
    details: {
      facts: [
        {
          label: { en: "Network", ko: "네트워크", ru: "Сеть", uz: "Tarmoq" },
          value: {
            en: "Base Sepolia testnet",
            ko: "Base Sepolia 테스트넷",
            ru: "Тестнет Base Sepolia",
            uz: "Base Sepolia testneti",
          },
        },
        {
          label: {
            en: "Custody",
            ko: "보관 방식",
            ru: "Хранение ключей",
            uz: "Kalitlar saqlanishi",
          },
          value: {
            en: "Custodial, keys held by Coinbase CDP",
            ko: "수탁형, 키는 Coinbase CDP가 보관",
            ru: "Кастодиальный, ключи у Coinbase CDP",
            uz: "Kastodial, kalitlar Coinbase CDP'da",
          },
        },
      ],
      sections: [
        {
          title: OVERVIEW,
          body: [
            {
              en: "A USDC wallet that works like a bank account: sign up with an email, get a wallet instantly, send money without ever touching gas, and open it from any device. Buying USDC goes through the MoonPay on-ramp in sandbox mode.",
              ko: "은행 계좌처럼 쓰는 USDC 지갑입니다. 이메일로 가입하면 바로 지갑이 생기고, 가스비를 신경 쓰지 않고 송금하며, 어느 기기에서나 접속할 수 있습니다. USDC 구매는 샌드박스 모드의 MoonPay 온램프로 연결됩니다.",
              ru: "USDC-кошелёк, который работает как банковский счёт: регистрация по email, кошелёк создаётся сразу, переводы без газа и доступ с любого устройства. Покупка USDC идёт через MoonPay в режиме песочницы.",
              uz: "Bank hisobi kabi ishlaydigan USDC hamyon: email orqali ro'yxatdan o'tasiz, hamyon darhol yaratiladi, gaz haqida o'ylamasdan pul yuborasiz va istalgan qurilmadan kirasiz. USDC sotib olish sandbox rejimidagi MoonPay orqali amalga oshadi.",
            },
          ],
          images: [
            { src: "/projects/usdc-wallet/landing.jpg", caption: LANDING },
          ],
        },
        {
          title: {
            en: "Gasless transfers",
            ko: "가스리스 송금",
            ru: "Переводы без газа",
            uz: "Gazsiz o'tkazmalar",
          },
          body: [
            {
              en: "Transfers are gasless thanks to EIP-3009, not a paymaster. The user's key, held by Coinbase CDP, signs a TransferWithAuthorization message off chain, then my operator wallet submits it and pays the gas. No ERC-4337, no bundler, no smart accounts. The operator holds no user funds and can only broadcast a transfer the user already signed.",
              ko: "가스리스 송금은 페이마스터가 아니라 EIP-3009로 구현했습니다. Coinbase CDP가 보관하는 사용자 키가 오프체인에서 TransferWithAuthorization 메시지에 서명하고, 제 운영자 지갑이 이를 제출하며 가스비를 냅니다. ERC-4337, 번들러, 스마트 계정은 쓰지 않습니다. 운영자 지갑은 사용자 자금을 보유하지 않고, 사용자가 이미 서명한 송금만 전송할 수 있습니다.",
              ru: "Переводы без газа работают на EIP-3009, а не через paymaster. Ключ пользователя, который хранит Coinbase CDP, подписывает сообщение TransferWithAuthorization вне блокчейна, а мой операторский кошелёк отправляет его и платит за газ. Без ERC-4337, бандлеров и смарт-аккаунтов. Оператор не хранит средства пользователей и может отправить только перевод, который пользователь уже подписал.",
              uz: "Gazsiz o'tkazmalar paymaster emas, EIP-3009 orqali ishlaydi. Coinbase CDP saqlaydigan foydalanuvchi kaliti blokcheyndan tashqarida TransferWithAuthorization xabarini imzolaydi, mening operator hamyonim esa uni yuboradi va gaz uchun to'laydi. ERC-4337, bundler va smart-akkauntlar yo'q. Operator foydalanuvchi mablag'larini saqlamaydi va faqat foydalanuvchi allaqachon imzolagan o'tkazmani yubora oladi.",
            },
          ],
          images: [
            {
              src: "/projects/usdc-wallet/dashboard.jpg",
              caption: {
                en: "Balance and activity",
                ko: "잔액과 거래 내역",
                ru: "Баланс и история операций",
                uz: "Balans va amallar tarixi",
              },
            },
          ],
        },
        {
          title: {
            en: "Security",
            ko: "보안",
            ru: "Безопасность",
            uz: "Xavfsizlik",
          },
          body: [
            {
              en: "Every send emails a 6-digit code bound to that exact amount and recipient, so a code phished for one payment cannot move another. Access and refresh tokens live in httpOnly cookies, refresh tokens rotate on every use with reuse detection, and nginx rate-limits the API. The trade-off is stated plainly: the wallet is custodial, which is what makes access from any device possible.",
              ko: "송금할 때마다 금액과 수신자에 묶인 6자리 코드를 이메일로 보내므로, 한 결제용으로 탈취된 코드로 다른 송금을 할 수 없습니다. 액세스·리프레시 토큰은 httpOnly 쿠키에 있고, 리프레시 토큰은 사용할 때마다 교체되며 재사용을 감지합니다. API 요청은 nginx로 제한합니다. 수탁형 지갑이라는 한계도 분명히 밝혀 두었으며, 바로 그 덕분에 어느 기기에서나 접속할 수 있습니다.",
              ru: "Каждый перевод подтверждается 6-значным кодом из письма, привязанным к сумме и получателю, поэтому украденный код не сработает для другого платежа. Access- и refresh-токены хранятся в httpOnly-cookie, refresh-токен меняется при каждом использовании с обнаружением повторного применения, а nginx ограничивает частоту запросов к API. Компромисс указан честно: кошелёк кастодиальный, и именно это даёт доступ с любого устройства.",
              uz: "Har bir o'tkazma uchun email orqali summa va qabul qiluvchiga bog'langan 6 xonali kod yuboriladi, shuning uchun bitta to'lov uchun o'g'irlangan kod boshqasiga ishlamaydi. Access va refresh tokenlar httpOnly cookie'da saqlanadi, refresh token har safar almashadi va qayta ishlatilishi aniqlanadi, nginx esa API so'rovlarini cheklaydi. Kamchilik ochiq aytilgan: hamyon kastodial, aynan shu istalgan qurilmadan kirish imkonini beradi.",
            },
          ],
          images: [
            {
              src: "/projects/usdc-wallet/settings.jpg",
              caption: {
                en: "Settings: wallet address and account deletion",
                ko: "설정: 지갑 주소와 계정 삭제",
                ru: "Настройки: адрес кошелька и удаление аккаунта",
                uz: "Sozlamalar: hamyon manzili va akkauntni o'chirish",
              },
            },
          ],
        },
      ],
    },
  },
  {
    slug: "polire",
    featured: true,
    name: "Polire",
    tag: {
      en: "Korean for Uzbek speakers",
      ko: "우즈베크어 사용자를 위한 한국어",
      ru: "Корейский для говорящих на узбекском",
      uz: "O'zbek tilida koreyscha",
    },
    description: {
      en: "Learn Korean one word at a time: 4,604 words, spaced repetition and 1,040 interview questions.",
      ko: "한 단어씩 배우는 한국어: 단어 4,604개, 간격 반복, 질문 카드 1,040개.",
      ru: "Корейский по одному слову: 4604 слова, интервальные повторения и 1040 вопросов для разговора.",
      uz: "Koreys tilini bitta so'zdan o'rganing: 4 604 ta so'z, oraliqli takrorlash va 1 040 ta suhbat savoli.",
    },
    stack: ["TypeScript", "Bun", "Express", "PostgreSQL", "React"],
    demo: "https://polire.glasscube.uz",
    details: {
      facts: [
        {
          label: {
            en: "Content",
            ko: "콘텐츠",
            ru: "Материалы",
            uz: "Materiallar",
          },
          value: {
            en: "4,604 words, 1,040 question cards",
            ko: "단어 4,604개, 질문 카드 1,040개",
            ru: "4604 слова, 1040 карточек с вопросами",
            uz: "4 604 ta so'z, 1 040 ta savol kartasi",
          },
        },
        {
          label: {
            en: "Sign-in",
            ko: "로그인",
            ru: "Вход",
            uz: "Kirish",
          },
          value: {
            en: "6-digit code by email, no password",
            ko: "비밀번호 없이 이메일 6자리 코드",
            ru: "Код из 6 цифр по email, без пароля",
            uz: "Email orqali 6 xonali kod, parolsiz",
          },
        },
        {
          label: {
            en: "Releases",
            ko: "배포",
            ru: "Релизы",
            uz: "Relizlar",
          },
          value: {
            en: "Tested, then staging, then production with rollback",
            ko: "테스트, 스테이징, 프로덕션 순서로 배포, 실패 시 롤백",
            ru: "Тесты, стейджинг, затем продакшен с откатом",
            uz: "Testlar, staging, keyin production, xato bo'lsa orqaga qaytadi",
          },
        },
      ],
      sections: [
        {
          title: OVERVIEW,
          body: [
            {
              en: "A Korean course with Uzbek translations that I built for my own job search in Korea. Words come in packs of 20 with pictures, grouped by TOPIK topic, software topic or word class. Anyone can browse the words and question cards without an account.",
              ko: "한국에서 구직하며 직접 쓰려고 만든 한국어 학습 앱으로, 우즈베크어 번역을 제공합니다. 단어는 그림과 함께 20개씩 묶여 있고 TOPIK 주제, 소프트웨어 주제, 품사별로 볼 수 있습니다. 단어와 질문 카드는 가입 없이 볼 수 있습니다.",
              ru: "Курс корейского с узбекским переводом, который я сделал для собственного поиска работы в Корее. Слова собраны в наборы по 20 с картинками и сгруппированы по темам TOPIK, темам для разработчиков или частям речи. Слова и карточки с вопросами доступны без аккаунта.",
              uz: "Koreyada ish qidirish uchun o'zimga yaratgan, o'zbekcha tarjimali koreys tili kursi. So'zlar rasmlar bilan 20 tadan to'plamlarga bo'lingan va TOPIK mavzusi, dasturlash mavzusi yoki so'z turkumi bo'yicha guruhlangan. So'zlar va savol kartalarini akkauntsiz ham ko'rish mumkin.",
            },
          ],
          images: [
            {
              src: "/projects/polire/landing.webp",
              caption: LANDING,
            },
          ],
        },
        {
          title: HOW,
          body: [
            {
              en: "A word starts in Explore, moves to Practice where you type it from memory, and reaches Enriched after two right answers on different days. From there the FSRS algorithm picks the next repeat. The API is Bun and Express with PostgreSQL, and every push is tested before it is deployed.",
              ko: "단어는 탐색에서 시작해 기억으로 직접 입력하는 연습을 거치고, 서로 다른 날에 두 번 맞히면 완성 단계로 넘어갑니다. 이후에는 FSRS 알고리즘이 다음 복습 시점을 정합니다. API는 Bun과 Express, PostgreSQL로 만들었고 모든 푸시는 배포 전에 테스트를 거칩니다.",
              ru: "Слово начинается в Explore, переходит в Practice, где его нужно набрать по памяти, и попадает в Enriched после двух верных ответов в разные дни. Дальше алгоритм FSRS выбирает время повторения. API написан на Bun и Express с PostgreSQL, каждый push проходит тесты до деплоя.",
              uz: "So'z Explore'da boshlanadi, Practice'da uni yoddan yozasiz va turli kunlarda ikki marta to'g'ri javobdan keyin Enriched'ga o'tadi. Keyingi takrorlash vaqtini FSRS algoritmi tanlaydi. API Bun va Express'da, PostgreSQL bilan yozilgan, har bir push deploydan oldin testdan o'tadi.",
            },
          ],
          images: [
            {
              src: "/projects/polire/words.webp",
              caption: {
                en: "Word packs",
                ko: "단어 묶음",
                ru: "Наборы слов",
                uz: "So'z to'plamlari",
              },
            },
          ],
        },
      ],
    },
  },
  {
    slug: "dev",
    featured: true,
    name: "dev",
    description: {
      en: "Practice system design, languages and developer tools, and type faster. No account.",
      ko: "시스템 설계, 언어, 개발 도구를 연습하고 타자 속도도 높이는 사이트. 가입 없음.",
      ru: "Практика system design, языков и инструментов разработчика и скорости печати. Без аккаунта.",
      uz: "System design, dasturlash tillari va vositalarini mashq qiling, tezroq yozing. Akkauntsiz.",
    },
    stack: ["TypeScript", "React", "Web Workers", "Mermaid"],
    demo: "https://dev.glasscube.uz",
    details: {
      facts: [
        {
          label: {
            en: "Cards",
            ko: "카드",
            ru: "Карточки",
            uz: "Kartalar",
          },
          value: {
            en: "202, plus 15 long reads with diagrams",
            ko: "202개, 다이어그램이 있는 긴 글 15편",
            ru: "202 и 15 статей с диаграммами",
            uz: "202 ta va diagrammali 15 ta maqola",
          },
        },
        {
          label: STORAGE,
          value: {
            en: "Progress stays in your browser",
            ko: "진행 상황은 브라우저에만 저장",
            ru: "Прогресс хранится в браузере",
            uz: "Natijalar brauzeringizda qoladi",
          },
        },
      ],
      sections: [
        {
          title: OVERVIEW,
          body: [
            {
              en: "Short cards on system design, JavaScript, TypeScript, Python, Java, SQL, Git, Docker, Kubernetes and more. Read a card, answer one question, then practice it by hand in rounds of eight.",
              ko: "시스템 설계, JavaScript, TypeScript, Python, Java, SQL, Git, Docker, Kubernetes 등을 다루는 짧은 카드입니다. 카드를 읽고 질문 하나에 답한 뒤, 8개씩 직접 연습합니다.",
              ru: "Короткие карточки по system design, JavaScript, TypeScript, Python, Java, SQL, Git, Docker, Kubernetes и другим темам. Прочитайте карточку, ответьте на вопрос, а затем закрепите на практике раундами по восемь.",
              uz: "System design, JavaScript, TypeScript, Python, Java, SQL, Git, Docker, Kubernetes va boshqalar bo'yicha qisqa kartalar. Kartani o'qing, bitta savolga javob bering, keyin sakkiztadan qo'lda mashq qiling.",
            },
          ],
          images: [
            {
              src: "/projects/dev/home.webp",
              caption: LANDING,
            },
          ],
        },
        {
          title: HOW,
          body: [
            {
              en: "Your JavaScript runs against real tests in a Web Worker that stops after 3 seconds. Commands are compared after spaces, quotes and separators are normalized, so any correct form counts. The typing trainer has English and Korean words, real shell commands and code.",
              ko: "작성한 JavaScript는 3초 뒤 멈추는 Web Worker에서 실제 테스트로 검증됩니다. 명령어는 공백, 따옴표, 구분자를 정규화한 뒤 비교합니다. 타자 연습은 영어와 한국어 단어, 실제 셸 명령어, 코드를 지원합니다.",
              ru: "Ваш JavaScript проверяется настоящими тестами в Web Worker, который останавливается через 3 секунды. Команды сравниваются после нормализации пробелов, кавычек и разделителей. В тренажёре печати есть английские и корейские слова, настоящие команды и код.",
              uz: "JavaScript kodingiz 3 soniyadan keyin to'xtaydigan Web Worker'da haqiqiy testlar bilan tekshiriladi. Buyruqlar bo'shliq, qo'shtirnoq va ajratgichlar bir xillashtirilgach solishtiriladi. Yozish mashqida inglizcha va koreyscha so'zlar, haqiqiy buyruqlar va kod bor.",
            },
          ],
          images: [
            {
              src: "/projects/dev/typist.webp",
              caption: {
                en: "Typing a real command",
                ko: "실제 명령어 타자 연습",
                ru: "Набор настоящей команды",
                uz: "Haqiqiy buyruqni yozish",
              },
            },
          ],
        },
      ],
    },
  },
  {
    slug: "secure-chat",
    featured: true,
    name: "Secure Chat",
    tag: {
      en: "Used by my team",
      ko: "팀 내 실사용",
      ru: "Использует моя команда",
      uz: "Jamoam foydalanadi",
    },
    description: {
      en: "End-to-end encrypted chat that stores nothing. My team shares credentials on it.",
      ko: "아무것도 저장하지 않는 종단간 암호화 채팅. 팀 내 계정 공유용으로 사용 중.",
      ru: "Чат со сквозным шифрованием, который ничего не хранит. Моя команда передаёт в нём доступы.",
      uz: "Hech narsa saqlamaydigan uchdan-uchgacha shifrlangan chat. Jamoam unda kirish ma'lumotlarini ulashadi.",
    },
    stack: ["TypeScript", "Bun", "Socket.io", "Web Crypto", "React"],
    demo: "https://chat.glasscube.uz",
    github: "https://github.com/nodiry/chat-demo",
    details: {
      facts: [
        {
          label: STORAGE,
          value: {
            en: "Memory only, nothing on disk",
            ko: "메모리만 사용, 디스크 저장 없음",
            ru: "Только в памяти, ничего на диске",
            uz: "Faqat xotirada, diskda hech narsa yo'q",
          },
        },
        {
          label: {
            en: "Encryption",
            ko: "암호화",
            ru: "Шифрование",
            uz: "Shifrlash",
          },
          value: {
            en: "ECDH P-256 + AES-GCM",
            ko: "ECDH P-256 + AES-GCM",
            ru: "ECDH P-256 + AES-GCM",
            uz: "ECDH P-256 + AES-GCM",
          },
        },
      ],
      sections: [
        {
          title: OVERVIEW,
          body: [
            {
              en: "A two-person chat that stores nothing. Messages are encrypted in the browser with ECDH P-256 and AES-GCM, so the server only ever holds ciphertext. My team uses it to share credentials.",
              ko: "아무것도 저장하지 않는 1:1 채팅입니다. 메시지는 브라우저에서 ECDH P-256과 AES-GCM으로 암호화되어 서버에는 암호문만 남습니다. 저희 팀은 계정 정보를 공유할 때 사용합니다.",
              ru: "Чат на двоих, который ничего не хранит. Сообщения шифруются в браузере с помощью ECDH P-256 и AES-GCM, поэтому на сервере есть только шифротекст. Моя команда передаёт в нём доступы.",
              uz: "Hech narsa saqlamaydigan ikki kishilik chat. Xabarlar brauzerda ECDH P-256 va AES-GCM bilan shifrlanadi, shuning uchun serverda faqat shifrlangan matn bo'ladi. Jamoam undan kirish ma'lumotlarini ulashish uchun foydalanadi.",
            },
            {
              en: "Messages expire after 24 hours, and when both people close the chat everything is wiped from memory at once. There is no database and no external service.",
              ko: "메시지는 24시간 후 만료되고, 두 사람이 모두 채팅을 닫으면 즉시 메모리에서 모두 삭제됩니다. 데이터베이스도 외부 서비스도 없습니다.",
              ru: "Сообщения удаляются через 24 часа, а когда оба собеседника закрывают чат, всё сразу стирается из памяти. Ни базы данных, ни внешних сервисов.",
              uz: "Xabarlar 24 soatdan keyin o'chadi, ikkala suhbatdosh chatni yopganda esa hammasi darhol xotiradan o'chiriladi. Ma'lumotlar bazasi ham, tashqi xizmatlar ham yo'q.",
            },
          ],
          images: [
            { src: "/projects/secure-chat/landing.jpg", caption: LANDING },
          ],
        },
        {
          title: {
            en: "Burning files",
            ko: "사라지는 파일",
            ru: "Самоуничтожающиеся файлы",
            uz: "O'z-o'zini yo'q qiluvchi fayllar",
          },
          body: [
            {
              en: "Files up to 100 MB are uploaded in parallel 512 KB chunks with live progress. They stay in server memory for 15 minutes, with a 1 GB cap overall, and either person can burn them earlier. The sidebar shows the live socket ping and React render time.",
              ko: "최대 100MB 파일을 512KB 청크로 병렬 업로드하며 진행률을 실시간으로 보여줍니다. 파일은 서버 메모리에 15분간 보관되고(전체 1GB 제한), 둘 중 누구든 먼저 삭제할 수 있습니다. 사이드바에는 실시간 소켓 핑과 React 렌더링 시간이 표시됩니다.",
              ru: "Файлы до 100 МБ загружаются параллельно частями по 512 КБ с прогрессом в реальном времени. Они хранятся в памяти сервера 15 минут при общем лимите 1 ГБ, и любой из собеседников может сжечь их раньше. В боковой панели виден пинг сокета и время рендера React.",
              uz: "100 MB gacha fayllar 512 KB lik bo'laklarda parallel yuklanadi va jarayon jonli ko'rsatiladi. Ular server xotirasida 15 daqiqa saqlanadi (umumiy chegara 1 GB) va istalgan suhbatdosh ularni oldinroq yo'q qilishi mumkin. Yon panelda soket pingi va React render vaqti jonli ko'rinadi.",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "qr-studio",
    name: "QR Studio",
    tag: {
      en: "In regular use",
      ko: "실사용 중",
      ru: "Регулярно используется",
      uz: "Doimiy foydalanishda",
    },
    description: {
      en: "Custom QR codes with logos and gradients. Stores nothing.",
      ko: "로고와 그라디언트를 지원하는 QR 생성기. 저장 없음.",
      ru: "QR-коды с логотипами и градиентами. Ничего не хранит.",
      uz: "Logotip va gradientli QR kodlar. Hech narsa saqlamaydi.",
    },
    stack: ["TypeScript", "Bun", "React"],
    demo: "https://qr.glasscube.uz",
    github: "https://github.com/nodiry/qr-demo",
    details: {
      facts: [
        {
          label: STORAGE,
          value: {
            en: "None, everything stays in your browser",
            ko: "없음, 모든 작업이 브라우저에서 처리됨",
            ru: "Нет, всё остаётся в браузере",
            uz: "Yo'q, hammasi brauzeringizda qoladi",
          },
        },
        {
          label: { en: "Export", ko: "내보내기", ru: "Экспорт", uz: "Eksport" },
          value: {
            en: "SVG and PNG",
            ko: "SVG, PNG",
            ru: "SVG и PNG",
            uz: "SVG va PNG",
          },
        },
      ],
      sections: [
        {
          title: OVERVIEW,
          body: [
            {
              en: "A generator for QR codes that look good: five dot styles, three corner frame styles, solid colors or linear and radial gradients, and your own logo in the middle. The preview updates live as you type.",
              ko: "보기 좋은 QR 코드를 만드는 생성기입니다. 다섯 가지 도트 스타일, 세 가지 모서리 프레임, 단색 또는 선형·방사형 그라디언트, 가운데 로고까지 지원하며 입력하는 즉시 미리보기가 바뀝니다.",
              ru: "Генератор красивых QR-кодов: пять стилей точек, три стиля угловых рамок, сплошные цвета или линейные и радиальные градиенты и ваш логотип в центре. Превью обновляется прямо во время ввода.",
              uz: "Chiroyli QR kodlar generatori: beshta nuqta uslubi, uchta burchak ramkasi uslubi, bir xil rang yoki chiziqli va radial gradientlar hamda markazda o'z logotipingiz. Ko'rinish yozish davomida jonli yangilanadi.",
            },
          ],
          images: [
            { src: "/projects/qr-studio/landing.jpg", caption: LANDING },
          ],
        },
        {
          title: HOW,
          body: [
            {
              en: "The browser draws the SVG with a renderer I wrote, so there is no server and your links never leave your device. PNGs are exported at 3x for sharp prints, and on phones the code can be shared through the native share sheet. The UI is in Korean, English and Russian.",
              ko: "직접 만든 렌더러로 브라우저에서 SVG를 그리므로 서버가 없고, 입력한 링크가 기기 밖으로 나가지 않습니다. PNG는 3배 해상도로 변환되고, 모바일에서는 기본 공유 기능으로 바로 공유할 수 있습니다. UI는 한국어, 영어, 러시아어를 지원합니다.",
              ru: "Браузер рисует SVG моим собственным рендерером, поэтому сервера нет и ссылки не покидают ваше устройство. PNG создаётся в 3-кратном разрешении, а на телефоне кодом можно поделиться через системное меню. Интерфейс на корейском, английском и русском.",
              uz: "SVG'ni brauzerning o'zi men yozgan renderer bilan chizadi, shuning uchun server yo'q va havolalaringiz qurilmangizdan chiqmaydi. PNG 3 baravar aniqlikda yaratiladi, telefonda esa kodni tizimning ulashish menyusi orqali yuborish mumkin. Interfeys koreys, ingliz va rus tillarida.",
            },
          ],
          images: [
            {
              src: "/projects/qr-studio/gradient.jpg",
              caption: {
                en: "Round dots with a linear gradient",
                ko: "원형 도트와 선형 그라디언트",
                ru: "Круглые точки с линейным градиентом",
                uz: "Chiziqli gradientli dumaloq nuqtalar",
              },
            },
          ],
        },
      ],
    },
  },
  {
    slug: "algorithm-visualizer",
    name: "Algorithms",
    description: {
      en: "Step through 19 algorithms with animations and synced code in TypeScript, Rust and Java.",
      ko: "19개 알고리즘을 애니메이션과 TypeScript·Rust·Java 코드 하이라이트로 단계별 학습.",
      ru: "19 алгоритмов шаг за шагом: анимации и синхронный код на TypeScript, Rust и Java.",
      uz: "19 ta algoritm qadamma-qadam: animatsiyalar va TypeScript, Rust, Java dagi sinxron kod.",
    },
    stack: ["TypeScript", "React", "Framer Motion"],
    demo: "https://algorithm.glasscube.uz",
    github: "https://github.com/nodiry/algorithms",
    details: {
      facts: [
        {
          label: {
            en: "Algorithms",
            ko: "알고리즘",
            ru: "Алгоритмы",
            uz: "Algoritmlar",
          },
          value: { en: "19", ko: "19개", ru: "19", uz: "19 ta" },
        },
        {
          label: {
            en: "Code shown in",
            ko: "코드 언어",
            ru: "Код на",
            uz: "Kod tillari",
          },
          value: {
            en: "TypeScript, Rust, Java",
            ko: "TypeScript, Rust, Java",
            ru: "TypeScript, Rust, Java",
            uz: "TypeScript, Rust, Java",
          },
        },
      ],
      sections: [
        {
          title: OVERVIEW,
          body: [
            {
              en: "An interactive visualizer for 19 algorithms. Every step is an animation frame, and the matching line of code lights up next to it in TypeScript, Rust or Java. You can play, pause, step back and forward and change the speed.",
              ko: "19개 알고리즘을 위한 인터랙티브 시각화 도구입니다. 모든 단계가 애니메이션 프레임이며, 옆에서 TypeScript, Rust, Java 코드의 해당 줄이 함께 강조됩니다. 재생, 일시정지, 앞뒤 단계 이동, 속도 조절이 가능합니다.",
              ru: "Интерактивный визуализатор 19 алгоритмов. Каждый шаг показан кадром анимации, а рядом подсвечивается соответствующая строка кода на TypeScript, Rust или Java. Можно запускать, ставить на паузу, шагать вперёд и назад и менять скорость.",
              uz: "19 ta algoritm uchun interaktiv vizualizator. Har bir qadam animatsiya kadri sifatida ko'rsatiladi, yonida esa TypeScript, Rust yoki Java kodining mos qatori yonadi. Ishga tushirish, pauza qilish, oldinga va orqaga qadam tashlash hamda tezlikni o'zgartirish mumkin.",
            },
          ],
          images: [
            {
              src: "/projects/algorithm-visualizer/landing.jpg",
              caption: LANDING,
            },
          ],
        },
        {
          title: {
            en: "What's inside",
            ko: "구성",
            ru: "Что внутри",
            uz: "Ichida nima bor",
          },
          body: [
            {
              en: "Conway's Game of Life on square and hexagonal grids, five sorting algorithms, BFS and DFS, Dijkstra and A* on a weighted grid, Kruskal and Prim, Fibonacci and knapsack dynamic programming, N-Queens backtracking, KMP string search, a binary search tree and a max heap. On the grids you can draw walls and generate mazes.",
              ko: "정사각형·육각형 격자의 콘웨이 생명 게임, 5가지 정렬, BFS와 DFS, 가중치 격자 위의 다익스트라와 A*, 크루스칼과 프림, 피보나치와 배낭 문제 DP, N-Queens 백트래킹, KMP 문자열 검색, 이진 탐색 트리, 최대 힙이 있습니다. 격자에서는 벽을 그리거나 미로를 생성할 수 있습니다.",
              ru: "Игра «Жизнь» Конвея на квадратной и шестиугольной сетках, пять сортировок, BFS и DFS, Дейкстра и A* на взвешенной сетке, Краскал и Прим, динамическое программирование для Фибоначчи и рюкзака, N ферзей с возвратом, поиск подстроки KMP, двоичное дерево поиска и max-куча. На сетках можно рисовать стены и генерировать лабиринты.",
              uz: "Kvadrat va olti burchakli to'rlarda Konveyning «Hayot» o'yini, beshta saralash algoritmi, BFS va DFS, vaznli to'rda Deykstra va A*, Kruskal va Prim, Fibonachchi va ryukzak uchun dinamik dasturlash, N farzin masalasi, KMP satr qidiruvi, ikkilik qidiruv daraxti va max-heap. To'rlarda devor chizish va labirint yaratish mumkin.",
            },
          ],
          images: [
            {
              src: "/projects/algorithm-visualizer/a-star.jpg",
              caption: {
                en: "A* running on a weighted grid with synced code",
                ko: "가중치 격자 위의 A* 실행과 코드 동기화",
                ru: "A* на взвешенной сетке с синхронным кодом",
                uz: "Vaznli to'rda A* va sinxron kod",
              },
            },
          ],
        },
      ],
    },
  },
  {
    slug: "hello-stranger",
    name: "Stranger",
    description: {
      en: "Anonymous random video chat over WebRTC. No accounts, no history.",
      ko: "WebRTC 기반 익명 랜덤 영상 채팅. 계정과 기록 없음.",
      ru: "Анонимный случайный видеочат на WebRTC. Без аккаунтов и истории.",
      uz: "WebRTC asosidagi anonim tasodifiy videochat. Hisob va tarix yo'q.",
    },
    stack: ["TypeScript", "WebRTC", "Socket.io", "Bun", "React"],
    demo: "https://stranger.glasscube.uz",
    github: "https://github.com/nodiry/random-video-chat-demo",
    details: {
      facts: [
        {
          label: { en: "Accounts", ko: "계정", ru: "Аккаунты", uz: "Hisoblar" },
          value: {
            en: "None, just a nickname",
            ko: "없음, 닉네임만 사용",
            ru: "Нет, только никнейм",
            uz: "Yo'q, faqat taxallus",
          },
        },
        {
          label: { en: "Video", ko: "영상", ru: "Видео", uz: "Video" },
          value: {
            en: "Peer to peer over WebRTC",
            ko: "WebRTC P2P",
            ru: "P2P через WebRTC",
            uz: "WebRTC orqali P2P",
          },
        },
      ],
      sections: [
        {
          title: OVERVIEW,
          body: [
            {
              en: "Pick a nickname and get matched with a random stranger for a live video call. No accounts, no history, no database: when you leave, your name is freed and the session is gone.",
              ko: "닉네임을 정하면 랜덤 상대와 연결되어 바로 영상 통화를 합니다. 계정도 기록도 데이터베이스도 없습니다. 나가는 순간 닉네임이 풀리고 세션이 사라집니다.",
              ru: "Выберите никнейм, и вас соединят со случайным собеседником для видеозвонка. Ни аккаунтов, ни истории, ни базы данных: как только вы уходите, имя освобождается, а сессия исчезает.",
              uz: "Taxallus tanlang va tasodifiy suhbatdosh bilan jonli videoqo'ng'iroqqa ulaning. Hisob ham, tarix ham, ma'lumotlar bazasi ham yo'q: chiqishingiz bilan taxallus bo'shaydi va sessiya yo'qoladi.",
            },
          ],
          images: [
            { src: "/projects/hello-stranger/landing.jpg", caption: LANDING },
          ],
        },
        {
          title: HOW,
          body: [
            {
              en: "A Bun server with Socket.IO handles matchmaking and signaling. Once two people are matched they exchange a WebRTC offer and answer, and the video then flows directly between the browsers without passing through the server. There is no TURN server yet, so very strict networks can block the call.",
              ko: "Bun과 Socket.IO 서버가 매칭과 시그널링을 담당합니다. 두 사람이 매칭되면 WebRTC offer와 answer를 교환하고, 이후 영상은 서버를 거치지 않고 브라우저 사이에서 직접 전송됩니다. 아직 TURN 서버가 없어 제한이 엄격한 네트워크에서는 연결되지 않을 수 있습니다.",
              ru: "Сервер на Bun с Socket.IO отвечает за подбор пары и сигналинг. После совпадения собеседники обмениваются WebRTC offer и answer, и видео идёт напрямую между браузерами, минуя сервер. TURN-сервера пока нет, поэтому в очень строгих сетях звонок может не пройти.",
              uz: "Bun va Socket.IO serveri juftlik tanlash va signalingni boshqaradi. Ikki kishi topilgach, ular WebRTC offer va answer almashadi, so'ng video serverdan o'tmasdan to'g'ridan-to'g'ri brauzerlar o'rtasida uzatiladi. Hozircha TURN server yo'q, shuning uchun juda qattiq cheklangan tarmoqlarda qo'ng'iroq ulanmasligi mumkin.",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "analytics",
    name: "Analytics",
    description: {
      en: "Self-hostable web analytics: add one script tag, get a full dashboard.",
      ko: "스크립트 한 줄로 쓰는 셀프 호스팅 웹 분석 대시보드.",
      ru: "Веб-аналитика на своём сервере: один тег script, и у вас полный дашборд.",
      uz: "O'z serveringizda veb-analitika: bitta script tegi qo'shing va to'liq panelga ega bo'ling.",
    },
    stack: ["TypeScript", "Bun", "Elysia", "MongoDB", "React"],
    demo: "https://analytics.glasscube.uz",
    github: "https://github.com/nodiry/web-analytics",
    details: {
      facts: [
        {
          label: {
            en: "Aggregation",
            ko: "집계 주기",
            ru: "Агрегация",
            uz: "Yig'ish",
          },
          value: {
            en: "Every 15 minutes",
            ko: "15분마다",
            ru: "Каждые 15 минут",
            uz: "Har 15 daqiqada",
          },
        },
        {
          label: { en: "Sign-in", ko: "로그인", ru: "Вход", uz: "Kirish" },
          value: {
            en: "6-digit code by email, no password",
            ko: "비밀번호 없이 이메일 6자리 코드",
            ru: "Код из 6 цифр по email, без пароля",
            uz: "Email orqali 6 xonali kod, parolsiz",
          },
        },
      ],
      sections: [
        {
          title: OVERVIEW,
          body: [
            {
              en: "Self-hostable web analytics. Add one script tag to your site and get a dashboard with page views, sessions, bounce rate, countries, devices and referrers.",
              ko: "직접 호스팅할 수 있는 웹 분석 도구입니다. 사이트에 스크립트 한 줄을 넣으면 페이지뷰, 세션, 이탈률, 국가, 기기, 유입 경로를 대시보드로 볼 수 있습니다.",
              ru: "Веб-аналитика, которую можно развернуть у себя. Добавьте на сайт один тег script и получите дашборд с просмотрами, сессиями, показателем отказов, странами, устройствами и источниками трафика.",
              uz: "O'z serveringizga o'rnatsa bo'ladigan veb-analitika. Saytingizga bitta script tegi qo'shing va sahifa ko'rishlari, sessiyalar, rad etish darajasi, mamlakatlar, qurilmalar va trafik manbalari ko'rsatilgan panelga ega bo'ling.",
            },
          ],
          images: [
            {
              src: "/projects/analytics/dashboard.webp",
              caption: {
                en: "Dashboard for a tracked site",
                ko: "추적 중인 사이트의 대시보드",
                ru: "Дашборд отслеживаемого сайта",
                uz: "Kuzatilayotgan sayt paneli",
              },
            },
          ],
        },
        {
          title: HOW,
          body: [
            {
              en: "The embed script sends each visit with navigator.sendBeacon to a small Bun server, which looks up the country with DB-IP and stores the raw event in MongoDB. Every 15 minutes a cron job in the Elysia API rolls the events up into metrics, and the React dashboard charts them for the last 24 hours, 7 days, 30 days or all time.",
              ko: "임베드 스크립트가 navigator.sendBeacon으로 방문 데이터를 작은 Bun 서버에 보내면, 서버가 DB-IP로 국가를 확인하고 원본 이벤트를 MongoDB에 저장합니다. Elysia API의 크론 작업이 15분마다 이벤트를 지표로 집계하고, React 대시보드가 최근 24시간, 7일, 30일, 전체 기간으로 차트를 그립니다.",
              ru: "Скрипт отправляет каждый визит через navigator.sendBeacon на небольшой сервер на Bun, который определяет страну через DB-IP и сохраняет сырое событие в MongoDB. Каждые 15 минут cron-задача в API на Elysia сворачивает события в метрики, а дашборд на React строит графики за 24 часа, 7 дней, 30 дней или за всё время.",
              uz: "Skript har bir tashrifni navigator.sendBeacon orqali kichik Bun serveriga yuboradi, server DB-IP yordamida mamlakatni aniqlaydi va xom hodisani MongoDB'ga saqlaydi. Har 15 daqiqada Elysia API'dagi cron vazifasi hodisalarni metrikalarga yig'adi, React paneli esa so'nggi 24 soat, 7 kun, 30 kun yoki butun davr uchun grafiklar chizadi.",
            },
          ],
          images: [
            {
              src: "/projects/analytics/metrics.webp",
              caption: {
                en: "Visitor trends and devices",
                ko: "방문 추이와 기기 분포",
                ru: "Динамика посещений и устройства",
                uz: "Tashriflar dinamikasi va qurilmalar",
              },
            },
          ],
        },
      ],
    },
  },
  {
    slug: "antiyoy",
    name: "Antiyoy",
    tag: {
      en: "Browser port",
      ko: "브라우저 포팅",
      ru: "Порт для браузера",
      uz: "Brauzer versiyasi",
    },
    description: {
      en: "Browser port of yiotro's hex strategy game, with AI opponents and mobile support.",
      ko: "yiotro의 헥스 전략 게임 Antiyoy 브라우저 포팅. AI 상대와 모바일 지원.",
      ru: "Браузерный порт гексагональной стратегии yiotro с ИИ-соперниками и поддержкой мобильных.",
      uz: "yiotro ning olti burchakli strategiya o'yinining brauzer versiyasi: AI raqiblar va mobil qo'llab-quvvatlash.",
    },
    stack: ["TypeScript", "React", "Bun"],
    demo: "https://antiyoy.glasscube.uz",
    github: "https://github.com/nodiry/web-antiyoy",
    details: {
      facts: [
        {
          label: {
            en: "Original game",
            ko: "원작",
            ru: "Оригинал",
            uz: "Asl o'yin",
          },
          value: {
            en: "Antiyoy by yiotro",
            ko: "yiotro의 Antiyoy",
            ru: "Antiyoy от yiotro",
            uz: "yiotro'ning Antiyoy o'yini",
          },
        },
        {
          label: {
            en: "Opponents",
            ko: "상대",
            ru: "Соперники",
            uz: "Raqiblar",
          },
          value: {
            en: "Up to 9 AIs",
            ko: "최대 9명의 AI",
            ru: "До 9 ИИ-соперников",
            uz: "9 tagacha AI raqib",
          },
        },
      ],
      sections: [
        {
          title: OVERVIEW,
          body: [
            {
              en: "A browser port of Antiyoy, the hex strategy game by yiotro. Capture territory, grow an economy of provinces and farms, and destroy every enemy capital. Play one on one or against up to 9 AIs on large maps, on desktop with keyboard shortcuts or on mobile with pinch to zoom.",
              ko: "yiotro의 헥스 전략 게임 Antiyoy를 브라우저로 옮긴 작품입니다. 영토를 점령하고, 주와 농장으로 경제를 키우고, 모든 적의 수도를 무너뜨리세요. 1대1 또는 큰 지도에서 최대 9명의 AI와 대결할 수 있으며, 데스크톱에서는 단축키로, 모바일에서는 핀치 줌으로 플레이합니다.",
              ru: "Браузерный порт Antiyoy, гексагональной стратегии от yiotro. Захватывайте территорию, развивайте экономику провинций и ферм и уничтожайте все вражеские столицы. Играйте один на один или против 9 ИИ на больших картах: на компьютере с горячими клавишами, на телефоне с масштабированием щипком.",
              uz: "yiotro'ning olti burchakli strategiya o'yini Antiyoy'ning brauzer versiyasi. Hududlarni egallang, viloyatlar va fermalar iqtisodini rivojlantiring va dushmanning barcha poytaxtlarini yo'q qiling. Birga-bir yoki katta xaritalarda 9 tagacha AI bilan o'ynang: kompyuterda klaviatura yorliqlari bilan, telefonda chimdib kattalashtirish bilan.",
            },
          ],
          images: [{ src: "/projects/antiyoy/landing.jpg", caption: LANDING }],
        },
        {
          title: HOW,
          body: [
            {
              en: "The game logic is a pure state machine in TypeScript: moves, purchases, captures, upkeep, and provinces that split and get their own capital when cut apart. The map is drawn as SVG on an axial hex grid, every map grows a new coastline from a radial and sinusoidal boundary with peninsulas, and the AI plays aggressively on hand-written heuristics.",
              ko: "게임 로직은 TypeScript로 작성한 순수 상태 머신입니다. 이동, 구매, 점령, 유지비, 그리고 영토가 끊기면 각자 수도를 갖는 주 분리까지 처리합니다. 지도는 축 좌표 헥스 격자 위에 SVG로 그려지고, 방사형·사인파 경계와 반도로 매번 다른 해안선을 만들며, AI는 직접 작성한 휴리스틱으로 공격적으로 플레이합니다.",
              ru: "Логика игры написана на TypeScript как чистая машина состояний: ходы, покупки, захваты, содержание армии и провинции, которые при разрыве делятся и получают свои столицы. Карта рисуется в SVG на гексагональной сетке в осевых координатах, береговая линия каждый раз строится из радиальной и синусоидальной границы с полуостровами, а ИИ играет агрессивно на написанных вручную эвристиках.",
              uz: "O'yin mantiqi TypeScript'da sof holat mashinasi sifatida yozilgan: yurishlar, xaridlar, egallash, armiya xarajatlari hamda bo'linganda o'z poytaxtiga ega bo'ladigan viloyatlar. Xarita eksial koordinatali olti burchakli to'rda SVG bilan chiziladi, qirg'oq chizig'i har safar radial va sinusoidal chegara hamda yarimorollardan yaratiladi, AI esa qo'lda yozilgan evristikalar bilan hujumkor o'ynaydi.",
            },
          ],
          images: [
            {
              src: "/projects/antiyoy/game.jpg",
              caption: {
                en: "A new game: blue against red",
                ko: "새 게임: 파랑 대 빨강",
                ru: "Новая партия: синие против красных",
                uz: "Yangi o'yin: ko'k va qizil",
              },
            },
          ],
        },
      ],
    },
  },
  {
    slug: "music",
    name: "Music",
    description: {
      en: "A calm music player with playlists for focus, rest and inspiration. No sign-up, no ads.",
      ko: "집중, 휴식, 영감을 위한 플레이리스트가 있는 차분한 음악 플레이어. 가입도 광고도 없음.",
      ru: "Спокойный плеер с плейлистами для концентрации, отдыха и вдохновения. Без регистрации и рекламы.",
      uz: "Diqqat, dam olish va ilhom uchun pleylistli sokin musiqa pleyeri. Ro'yxatdan o'tishsiz, reklamasiz.",
    },
    stack: ["TypeScript", "React", "Bun"],
    demo: "https://music.glasscube.uz",
    details: {
      facts: [
        {
          label: {
            en: "Controls",
            ko: "조작",
            ru: "Управление",
            uz: "Boshqaruv",
          },
          value: {
            en: "Shuffle, repeat, Space to play",
            ko: "셔플, 반복, 스페이스로 재생",
            ru: "Перемешивание, повтор, пробел",
            uz: "Aralashtirish, takrorlash, probel",
          },
        },
      ],
      sections: [
        {
          title: OVERVIEW,
          body: [
            {
              en: "Open it, pick a playlist and press play. It has shuffle, repeat, a full-screen view and a list of what plays next. Space plays and pauses.",
              ko: "열고, 플레이리스트를 고르고, 재생을 누르면 끝입니다. 셔플, 반복, 전체 화면 보기, 다음 곡 안내를 지원하고 스페이스로 재생하거나 멈춥니다.",
              ru: "Откройте, выберите плейлист и нажмите play. Есть перемешивание, повтор, полноэкранный режим и следующий трек. Пробел включает и ставит на паузу.",
              uz: "Oching, pleylistni tanlang va play bosing. Aralashtirish, takrorlash, to'liq ekran va keyingi trek bor. Probel ijro etadi va to'xtatadi.",
            },
          ],
          images: [
            {
              src: "/projects/music/home.webp",
              caption: LANDING,
            },
          ],
        },
      ],
    },
  },
  {
    slug: "frozen-stones",
    name: "Frozen Stones",
    description: {
      en: "A 3D scene of stones frozen in clear ice. The webcam tracks your head and the view shifts with it.",
      ko: "맑은 얼음 속에 얼어붙은 돌을 담은 3D 장면. 웹캠이 머리 움직임을 추적해 시점이 함께 바뀝니다.",
      ru: "3D-сцена с камнями, застывшими в прозрачном льду. Веб-камера следит за головой, и ракурс меняется вместе с ней.",
      uz: "Tiniq muz ichida qotib qolgan toshlarning 3D sahnasi. Veb-kamera boshingizni kuzatadi va ko'rinish u bilan birga o'zgaradi.",
    },
    stack: ["TypeScript", "React", "Three.js", "MediaPipe", "Bun"],
    demo: "https://stones.glasscube.uz",
    github: "https://github.com/nodiry/frozen-stones",
    details: {
      facts: [
        {
          label: {
            en: "Controls",
            ko: "조작",
            ru: "Управление",
            uz: "Boshqaruv",
          },
          value: {
            en: "Your head, or the mouse",
            ko: "머리 움직임 또는 마우스",
            ru: "Движения головы или мышь",
            uz: "Bosh harakati yoki sichqoncha",
          },
        },
        {
          label: {
            en: "Privacy",
            ko: "개인정보",
            ru: "Приватность",
            uz: "Maxfiylik",
          },
          value: {
            en: "Video never leaves the browser",
            ko: "영상은 브라우저 밖으로 나가지 않음",
            ru: "Видео не покидает браузер",
            uz: "Video brauzerdan tashqariga chiqmaydi",
          },
        },
      ],
      sections: [
        {
          title: OVERVIEW,
          body: [
            {
              en: "About 5,000 stones, from grit to boulders, hang still in light blue ice. Press Play, allow the camera and move your head: the screen acts as a window into the ice, and near stones shift against the far ones. Without a camera, the mouse does the same.",
              ko: "작은 알갱이부터 큰 바위까지 약 5,000개의 돌이 연한 푸른 얼음 속에 멈춰 있습니다. Play를 누르고 카메라를 허용한 뒤 머리를 움직이면 화면이 얼음 속을 들여다보는 창이 되고, 가까운 돌과 먼 돌이 서로 다르게 움직여 보입니다. 카메라가 없으면 마우스로도 볼 수 있습니다.",
              ru: "Около 5000 камней, от крошки до валунов, неподвижно застыли в голубом льду. Нажмите Play, разрешите камеру и двигайте головой: экран становится окном в лёд, а ближние камни смещаются относительно дальних. Без камеры то же самое делает мышь.",
              uz: "Mayda zarralardan yirik xarsanglargacha 5000 ga yaqin tosh och ko'k muz ichida qimirlamay turadi. Play tugmasini bosing, kameraga ruxsat bering va boshingizni harakatlantiring: ekran muz ichiga ochilgan derazaga aylanadi, yaqin toshlar uzoqdagilarga nisbatan siljiydi. Kamera bo'lmasa, sichqoncha ham shu ishni bajaradi.",
            },
          ],
          images: [{ src: "/projects/frozen-stones/home.jpg", caption: LANDING }],
        },
        {
          title: HOW,
          body: [
            {
              en: "MediaPipe finds the face in each webcam frame, and a One Euro filter removes the shake while the head is still. The head position then drives an off-axis camera, so the perspective is recalculated as if the screen were a pane of glass. The stones are shaped with simplex noise and drawn as instanced meshes, and the frost and fractures are GLSL shaders.",
              ko: "MediaPipe가 웹캠 프레임마다 얼굴을 찾고, One Euro 필터가 머리를 가만히 두었을 때의 떨림을 없앱니다. 머리 위치로 비대칭 투영(off-axis) 카메라를 움직여 화면이 유리창인 것처럼 원근을 다시 계산합니다. 돌은 심플렉스 노이즈로 모양을 만들어 인스턴싱으로 그리고, 서리와 균열은 GLSL 셰이더로 표현했습니다.",
              ru: "MediaPipe находит лицо в каждом кадре, а фильтр One Euro убирает дрожание, когда голова неподвижна. Положение головы управляет камерой с внеосевой проекцией, и перспектива пересчитывается так, будто экран это стекло. Форма камней создана симплексным шумом, рисуются они через инстансинг, а иней и трещины сделаны шейдерами GLSL.",
              uz: "MediaPipe har bir kadrda yuzni topadi, One Euro filtri esa bosh qimirlamay turganda titrashni yo'qotadi. Bosh holati o'qdan siljigan proyeksiyali kamerani boshqaradi va perspektiva ekran xuddi oyna bo'lgandek qayta hisoblanadi. Toshlar shakli simpleks shovqin bilan yaratilib, instancing orqali chiziladi, qirov va yoriqlar esa GLSL sheyderlarida yozilgan.",
            },
          ],
          images: [
            {
              src: "/projects/frozen-stones/ice.jpg",
              caption: {
                en: "The view while head tracking is on",
                ko: "머리 추적이 켜진 화면",
                ru: "Вид при включённом слежении за головой",
                uz: "Bosh kuzatuvi yoqilgandagi ko'rinish",
              },
            },
          ],
        },
      ],
    },
  },
];

export const FEATURED = PROJECTS.filter((p) => p.featured);

export const SKILLS: { title: L; items: string[] }[] = [
  {
    title: { en: "Payments", ko: "결제", ru: "Платежи", uz: "To'lovlar" },
    items: ["Toss Payments", "Polar", "Hamkorbank", "MoonPay"],
  },
  {
    title: { en: "Web3", ko: "Web3", ru: "Web3", uz: "Web3" },
    items: ["Ethereum", "USDC", "Circle", "Coinbase CDP"],
  },
  {
    title: {
      en: "AI Integration",
      ko: "AI 연동",
      ru: "Интеграция ИИ",
      uz: "AI integratsiyasi",
    },
    items: ["Gemini", "DeepSeek", "Ollama"],
  },
  {
    title: {
      en: "Languages",
      ko: "언어",
      ru: "Языки",
      uz: "Dasturlash tillari",
    },
    items: ["Python", "TypeScript", "Java"],
  },
  {
    title: { en: "Backend", ko: "백엔드", ru: "Бэкенд", uz: "Backend" },
    items: ["FastAPI", "Spring Boot", "NestJS", "Express"],
  },
  {
    title: {
      en: "Frontend",
      ko: "프론트엔드",
      ru: "Фронтенд",
      uz: "Frontend",
    },
    items: ["React", "Vue.js"],
  },
  {
    title: {
      en: "Infra & Tools",
      ko: "인프라 & 도구",
      ru: "Инфраструктура и инструменты",
      uz: "Infratuzilma va vositalar",
    },
    items: [
      "AWS (EC2, S3, Lambda, CloudFront, Route 53, Lightsail)",
      "Kubernetes",
      "Docker",
      "GitLab CI/CD",
      "Linux",
    ],
  },
  {
    title: {
      en: "Databases",
      ko: "데이터베이스",
      ru: "Базы данных",
      uz: "Ma'lumotlar bazalari",
    },
    items: ["PostgreSQL", "MongoDB", "Redis", "Memcached"],
  },
  {
    title: { en: "APIs", ko: "API", ru: "API", uz: "API" },
    items: ["REST", "WebSocket"],
  },
];

export const EDUCATION = {
  school: {
    en: "Dongseo University",
    ko: "동서대학교",
    ru: "Университет Тонсо",
    uz: "Dongseo universiteti",
  },
  degree: {
    en: "Computer Science",
    ko: "컴퓨터공학",
    ru: "Компьютерные науки",
    uz: "Kompyuter fanlari",
  },
  place: {
    en: "Busan, South Korea",
    ko: "부산",
    ru: "Пусан, Южная Корея",
    uz: "Pusan, Janubiy Koreya",
  },
  start: "2021",
  end: "2025",
};
