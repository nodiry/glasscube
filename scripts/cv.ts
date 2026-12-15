import { mkdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { COVER_LETTER, CV, EMAIL, PHONE, UI } from "../src/content.ts";

const CHROME =
  process.env.CHROME ?? "/Applications/chrome.app/Contents/MacOS/Google Chrome";
const PUBLIC = `${import.meta.dir}/../public`;
const LINKS = ["glasscube.uz", "linkedin.com/in/nodirbek-bokiev", "github.com/nodiry"];

const JOBS = [
  {
    title: "Full-Stack Developer · Circular Solution",
    meta: "Busan, South Korea · Jul 2026 – Nov 2026",
    bullets: [
      "Integrated Toss Payments and Polar across 4+ B2B platforms",
      "Built USDC stablecoin payments that cut fees by about 5% per transaction",
    ],
  },
  {
    title: "Full-Stack Engineer · TARMOQDA",
    meta: "Remote · Dec 2025 – Jul 2026",
    bullets: [
      "Built a job platform serving 50,000 active users at 350-400 requests/s",
      "Integrated card payments directly with the bank, adding 5-7% profit",
    ],
  },
  {
    title: "Full-Stack Developer (part-time) · SRZ MEMOR",
    meta: "Remote · Feb 2025 – Nov 2025",
    bullets: ["Built an internal task tool that cut field coordination time by 35-40%"],
  },
];

const AWARDS = [
  "3rd place, DIVE 2025 Global Data Hackathon, Busan (team lead)",
  "Finalist, DIVE 2024 and 2026 (team lead)",
  "Outstanding Paper Presentation Award, KICSP 2025",
];

const SKILLS: [string, string][] = [
  ["Backend", "Python, FastAPI, Java, Spring Boot, TypeScript, NestJS"],
  ["Frontend & Mobile", "React, React Native, Flutter"],
  ["Payments", "Toss Payments, Polar, MoonPay, USDC"],
  ["Cloud & Data", "AWS, Docker, Kubernetes, PostgreSQL, MongoDB, Redis"],
];

const LETTER = [
  "Dear Hiring Manager,",
  "I am a full-stack developer with 2 years of experience building payment systems and B2B platforms. I want to keep doing the work I am best at: building products where money, data and real users meet, and making them simple enough that people never notice the complexity behind them.",
  "At Circular Solution in Busan, I spent most of my time on a B2B marketplace for manufacturers and brands. The platform ran two payment systems side by side: USDC stablecoin payments for marketplace trades, and fiat subscriptions through Toss Payments and Polar for memberships. Card processors charge a flat fee plus 5-7% of every transaction, while a blockchain transfer costs the same for $5 or $5 million, so this cut payment fees by about 5% per transaction. When I left, about 800 companies were on the waitlist for the marketplace launch.",
  "The hardest part was the user experience, not the code. Some steps of the blockchain payment are legally required and feel slow and confusing to regular users. Working within the company's legal position, I shaped the flow so that paying with stablecoins feels as simple as paying by card.",
  "At TARMOQDA, a job platform in Uzbekistan, I built the product end to end and owned the backend and APIs behind the mobile app. It served about 50,000 active users, with the API handling 350-400 requests per second in production. I worked closely with the mobile developer and adapted the API as the app changed. I also integrated card payments directly with Hamkorbank instead of a payment aggregator, which removed a middle step, made payments faster and added 5-7% to profit per transaction.",
  "At SRZ MEMOR, I built an internal tool that plans tasks and notifies on-site staff on their phones. It cut the time spent on coordination between management and field staff by 35-40%.",
  "Outside work, I led my team at the DIVE Global Data Hackathon in Busan three years in a row, placing 3rd in 2025 and reaching the finals in 2024 and 2026. I lead by listening first and building alongside my team rather than managing from above. My graduation project, a personalized study planner, won an Outstanding Paper Presentation Award.",
  "I work in Python, Java and TypeScript with FastAPI, Spring Boot, NestJS, React and React Native on AWS, and I am comfortable owning a feature from the database to the user interface. I am available immediately, open to relocation and remote work, and would welcome the chance to talk about how I can help your team.",
];

const page = (title: string, body: string) => `<!doctype html>
<html><head><meta charset="utf-8"><title>${title}</title>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;600&display=swap" rel="stylesheet">
<style>
  @page { size: A4; margin: 18mm 20mm; }
  body { margin: 0; font: 10.5pt/1.55 "IBM Plex Sans", sans-serif; color: #15171a; }
  h1 { font-size: 24pt; margin: 0; letter-spacing: -0.02em; }
  h2 { font-size: 9pt; letter-spacing: 0.12em; text-transform: uppercase; color: #c2410c; border-bottom: 1px solid #d4d4d4; padding-bottom: 3pt; margin: 18pt 0 8pt; }
  h3 { font-size: 10.5pt; margin: 0; }
  p, ul { margin: 0; }
  ul { padding-left: 14pt; }
  li::marker { color: #c2410c; }
  .accent { color: #c2410c; font-weight: 600; }
  .muted { color: #6b7078; }
  .row { display: flex; justify-content: space-between; gap: 12pt; }
  .job { margin-bottom: 10pt; }
  .grid { display: grid; grid-template-columns: 38mm 1fr; gap: 3pt 10pt; }
  .letter p { margin-bottom: 9pt; }
</style></head><body>
  <h1>${UI.name.en}</h1>
  <p class="accent">${UI.title.en}</p>
  <p class="muted">Busan, South Korea · ${PHONE.label} · ${EMAIL} · ${LINKS.join(" · ")}</p>
  ${body}
</body></html>`;

const cv = page(
  `${UI.name.en} CV`,
  `
  <p style="margin-top:12pt">Full-stack developer with 2 years of experience building payment systems and B2B platforms. Available immediately.</p>

  <h2>Experience</h2>
  ${JOBS.map(
    (job) => `<div class="job"><div class="row"><h3>${job.title}</h3><span class="muted">${job.meta}</span></div>
      <ul>${job.bullets.map((b) => `<li>${b}</li>`).join("")}</ul></div>`,
  ).join("")}

  <h2>Awards</h2>
  <ul>${AWARDS.map((a) => `<li>${a}</li>`).join("")}</ul>

  <h2>Skills</h2>
  <div class="grid">${SKILLS.map(([k, v]) => `<b>${k}</b><span>${v}</span>`).join("")}</div>

  <h2>Education & Languages</h2>
  <div class="row"><h3>Dongseo University · B.S. Computer Science</h3><span class="muted">Busan · 2021 – 2025</span></div>
  <p style="margin-top:6pt">English (fluent, IELTS 6.5) · Uzbek (native) · Korean (beginner)</p>`,
);

const letter = page(
  `${UI.name.en} Cover Letter`,
  `<div class="letter" style="margin-top:22pt">${LETTER.map((p) => `<p>${p}</p>`).join("")}
  <p>Sincerely,<br>${UI.name.en}</p></div>`,
);

async function pdf(html: string, out: string) {
  const file = `${tmpdir()}/cv-${crypto.randomUUID()}.html`;
  await Bun.write(file, html);
  const proc = Bun.spawn(
    [
      CHROME,
      "--headless=new",
      "--disable-gpu",
      "--no-pdf-header-footer",
      "--virtual-time-budget=10000",
      `--print-to-pdf=${PUBLIC}${out}`,
      `file://${file}`,
    ],
    { stdout: "ignore", stderr: "ignore" },
  );
  await proc.exited;
  console.log(`written ${out}`);
}

await mkdir(`${PUBLIC}/cv`, { recursive: true });
await pdf(cv, CV.en);
await pdf(letter, COVER_LETTER.en);
