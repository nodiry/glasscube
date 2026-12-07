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
  status: {
    en: "Open to opportunities",
    ko: "구직 중",
    ru: "Открыт к предложениям",
    uz: "Takliflarga ochiq",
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
  cvEn: {
    en: "CV (English)",
    ko: "영문 CV",
    ru: "CV (английский)",
    uz: "CV (ingliz tilida)",
  },
  cvKo: {
    en: "이력서 (Korean)",
    ko: "국문 이력서",
    ru: "이력서 (корейский)",
    uz: "이력서 (koreys tilida)",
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
  cookedBefore: {
    en: "Cooked with love by ",
    ko: "",
    ru: "Приготовлено с любовью в ",
    uz: "",
  },
  cookedAfter: {
    en: " ♥️",
    ko: "가 사랑을 담아 요리했어요 ♥️",
    ru: " ♥️",
    uz: " tomonidan mehr bilan tayyorlandi ♥️",
  },
} satisfies Record<string, L>;

export const KEYWORDS = ["Payments", "Web3", "FastAPI", "React", "AWS"];

export const CV = {
  en: "/cv/Nodirbek_Bokiev_CV.pdf",
  ko: "/cv/Nodirbek_Bokiev_Iryeokseo.pdf",
};

export const GITHUB = "https://github.com/nodiry";
export const REPO = "https://github.com/nodiry/glasscube";

export const CONTACT = [
  { label: "worknadir95@gmail.com", href: "mailto:worknadir95@gmail.com" },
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

export const PROJECTS: {
  slug: string;
  name: string;
  featured?: boolean;
  tag?: L;
  description: L;
  stack: string[];
  demo?: string;
  github: string;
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
    stack: ["TypeScript", "WebRTC", "WebSocket", "Node.js", "React"],
    demo: "https://stranger.glasscube.uz",
    github: "https://github.com/nodiry/random-video-chat-demo",
  },
  {
    slug: "music",
    name: "Music",
    description: {
      en: "Music player with three curated playlists: Focus, Relax and Inspirational.",
      ko: "Focus, Relax, Inspirational 세 가지 큐레이션 플레이리스트가 있는 음악 플레이어.",
      ru: "Музыкальный плеер с тремя подборками: Focus, Relax и Inspirational.",
      uz: "Uchta tanlangan pleylistli musiqa pleyeri: Focus, Relax va Inspirational.",
    },
    stack: ["TypeScript", "React", "Framer Motion"],
    demo: "https://music.glasscube.uz",
    github: "https://github.com/nodiry/music",
  },
  {
    slug: "analytics",
    name: "Analytics",
    tag: { en: "Archived", ko: "보관됨", ru: "В архиве", uz: "Arxivlangan" },
    description: {
      en: "Self-hostable web analytics: add one script tag, get a full dashboard.",
      ko: "스크립트 한 줄로 쓰는 셀프 호스팅 웹 분석 대시보드.",
      ru: "Веб-аналитика на своём сервере: один тег script, и у вас полный дашборд.",
      uz: "O'z serveringizda veb-analitika: bitta script tegi qo'shing va to'liq panelga ega bo'ling.",
    },
    stack: ["TypeScript", "Bun", "Elysia", "MongoDB", "React"],
    demo: "https://analytics.glasscube.uz",
    github: "https://github.com/nodiry/web-analytics",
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
