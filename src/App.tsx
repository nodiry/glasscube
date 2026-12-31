import {
  Fragment,
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  ArrowDownToLine,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Mail,
  Phone,
} from "lucide-react";
import {
  COVER_LETTER,
  CV,
  EDUCATION,
  EMAIL,
  EXPERIENCE,
  PHONE,
  PROJECTS,
  SKILLS,
  SOCIALS,
  UI,
  type L,
  type Lang,
} from "@/content";
import { LOGOS, SOCIAL_ICONS, type Glyph } from "@/icons";
import { LangMenu } from "@/LangMenu";
import { detectLang, saveLang } from "@/lang";
import { StatusPage } from "./StatusPage";

const loadBackstage = () => import("@/Backstage");
const Backstage = lazy(loadBackstage);

const WRAP = "mx-auto max-w-300 px-5 md:px-10";
const BUTTON = "group flex w-fit items-center gap-1 py-2 transition-colors";
const PRIMARY = `${BUTTON} bg-accent pl-4 pr-3 text-white hover:bg-ink hover:text-bg`;
const OUTLINE = `${BUTTON} border border-accent text-accent hover:bg-accent hover:text-white`;
const SLIDE = "size-6 transition-transform group-hover:translate-x-1";

const stagger = (i: number): CSSProperties => ({
  animationDelay: `${i * 100}ms`,
});

const brandColor = (hex: string) => {
  const n = parseInt(hex, 16);
  const luma = 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255);
  return luma < 40 || luma > 220 ? undefined : `#${hex}`;
};

function BrandIcon({ icon, className }: { icon: Glyph; className: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`fill-current ${className}`}
      style={{ color: brandColor(icon.hex) }}
      aria-hidden="true"
    >
      <path d={icon.path} />
    </svg>
  );
}

function Logo({ name }: { name: string }) {
  const icon = LOGOS[name.split(" (")[0]];
  if (!icon) return null;
  if (typeof icon === "string")
    return (
      <img
        src={icon}
        alt=""
        className="size-5 shrink-0 rounded-sm object-contain"
      />
    );
  if (!("path" in icon)) {
    const Glyph = icon;
    return <Glyph className="size-5 shrink-0 text-muted" strokeWidth={1.75} />;
  }
  return <BrandIcon icon={icon} className="size-5 shrink-0" />;
}

function Link({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className={`hover:text-accent ${className ?? ""}`}
    >
      {children}
    </a>
  );
}

function Socials() {
  return (
    <ul className="flex items-center gap-5">
      {SOCIALS.map((s) => (
        <li key={s.href} className="flex">
          <Link
            href={s.href}
            className="transition-transform hover:-translate-y-1 hover:scale-110"
          >
            <BrandIcon icon={SOCIAL_ICONS[s.label]} className="size-8" />
            <span className="sr-only">{s.label}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

const Bar = () => <span aria-hidden="true">|</span>;

function Display({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h2
      id={id}
      className="h-[0.79em] overflow-clip text-9xl font-black uppercase text-outline"
    >
      <span data-reveal="unmask" className="block">
        <span data-sweep>{children}</span>
      </span>
    </h2>
  );
}

type Project = (typeof PROJECTS)[number];
type T = (s: L) => string;

const ALL_HREF = "/work";
const projectHref = (slug: string) => `${ALL_HREF}/${slug}`;
const isRoute = (path: string) => path === "/" || path.startsWith(ALL_HREF);
const exists = (path: string) =>
  path === "/" ||
  path === ALL_HREF ||
  PROJECTS.some((p) => path === projectHref(p.slug));
const currentPath = () => location.pathname.replace(/(.)\/$/, "$1");
const dotted = (ym: string) => ym.replace("-", ".");

function Back({ href, t }: { href: string; t: T }) {
  return (
    <nav className="pb-10 pt-10 md:pt-16">
      <a href={href} className={`${OUTLINE} pl-3 pr-4`}>
        <ArrowLeft className="size-6 transition-transform group-hover:-translate-x-1" />
        {t(UI.back)}
      </a>
    </nav>
  );
}

function ProjectTitle({ p }: { p: Project }) {
  return (
    <a href={projectHref(p.slug)} className="after:absolute after:inset-0">
      {p.name}
    </a>
  );
}

function ProjectLinks({
  p,
  t,
  className,
}: {
  p: Project;
  t: T;
  className?: string;
}) {
  const links = [
    ...(p.demo ? [{ href: p.demo, label: t(UI.demo) }] : []),
    ...(p.github ? [{ href: p.github, label: t(UI.code) }] : []),
  ];
  return (
    <p className={`relative z-10 flex gap-8 md:leading-7 ${className ?? ""}`}>
      {links.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          className="group/link flex items-center gap-2"
        >
          {l.label}
          <ArrowUpRight className="size-5 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
        </Link>
      ))}
    </p>
  );
}

function ProjectCard({
  p,
  t,
  style,
  className,
}: {
  p: Project;
  t: T;
  style: CSSProperties;
  className?: string;
}) {
  return (
    <li
      data-reveal
      data-pointer="glow"
      style={style}
      className={`group relative flex flex-col justify-between gap-5 border border-muted p-5 transition hover:-translate-y-1 hover:border-accent ${className ?? ""}`}
    >
      <div className="flex min-h-39 flex-col gap-3">
        <div className="flex flex-col gap-2">
          {p.tag && <span className="text-sm text-accent">{t(p.tag)}</span>}
          <h3 className="text-xl font-bold transition-colors group-hover:text-accent">
            <ProjectTitle p={p} />
          </h3>
        </div>
        <p className="md:leading-7">{t(p.description)}</p>
      </div>
      <div className="flex flex-col gap-5">
        <p className="min-h-9 text-xs leading-4.5 text-muted">
          {p.stack.join("\u00a0· ")}
        </p>
        <ProjectLinks
          p={p}
          t={t}
          className="justify-end border-t border-ink pt-5"
        />
      </div>
    </li>
  );
}

function Carousel({ t }: { t: T }) {
  const track = useRef<HTMLUListElement>(null);
  const [{ index, stops }, setPosition] = useState({ index: 0, stops: 1 });

  const measure = () => {
    const el = track.current;
    if (!el) return 0;
    const [a, b] = el.children;
    const step =
      b.getBoundingClientRect().left - a.getBoundingClientRect().left;
    const max = el.scrollWidth - el.clientWidth;
    const stops = Math.ceil(max / step - 0.01) + 1;
    const index =
      el.scrollLeft >= max - 1 ? stops - 1 : Math.round(el.scrollLeft / step);
    setPosition({ index, stops });
    return step;
  };

  useEffect(() => {
    const observer = new ResizeObserver(() => measure());
    observer.observe(track.current!);
    return () => observer.disconnect();
  }, []);

  const go = (to: number) =>
    track.current!.scrollTo({ left: to * measure(), behavior: "smooth" });

  return (
    <div className="min-w-0">
      <ul
        ref={track}
        onScroll={measure}
        className="no-scrollbar -mr-5 -my-1 flex snap-x snap-mandatory gap-6 overflow-x-auto py-1 md:-mr-10"
      >
        {PROJECTS.map((p, i) => (
          <ProjectCard
            key={p.slug}
            p={p}
            t={t}
            style={stagger(Math.min(i, 2))}
            className="w-72 shrink-0 snap-start md:w-89.25"
          />
        ))}
      </ul>
      <div className="mt-5 flex items-center justify-between gap-5">
        <div className="flex gap-5">
          {[
            { to: index - 1, label: UI.back, Icon: ArrowLeft },
            { to: index + 1, label: UI.next, Icon: ArrowRight },
          ].map(({ to, label, Icon }) => (
            <button
              key={label.en}
              onClick={() => go(to)}
              disabled={to < 0 || to >= stops}
              aria-label={t(label)}
              className="text-accent transition-transform enabled:hover:scale-110 disabled:text-line"
            >
              <Icon className="size-10" />
            </button>
          ))}
        </div>
        <div className="flex min-w-0 justify-end gap-2">
          {Array.from({ length: stops }, (_, i) => (
            <span
              key={i}
              className={`h-1 ${i === index ? "w-20 bg-accent" : "w-15 bg-line"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function Timeline({
  title,
  last,
  children,
}: {
  title: string;
  last?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="relative grid gap-y-6 pl-8 md:col-span-2 md:grid-cols-subgrid md:pl-0">
      <h3 data-reveal className="text-lg font-bold">
        {title}
      </h3>
      <div className="flex flex-col gap-20 md:relative md:pl-15">
        <span
          data-reveal="draw"
          className={`absolute left-0 w-px origin-top bg-line ${last ? "top-0 h-2" : "top-2 -bottom-20"}`}
        />
        <span
          data-track
          className={`absolute left-0 hidden w-px origin-top bg-accent ${last ? "top-0 h-2" : "top-2 -bottom-20"}`}
        />
        <span
          data-reveal="pop"
          className="absolute left-0 top-2 size-3.25 -translate-x-1.5 rounded-full bg-accent"
        />
        {children}
      </div>
    </div>
  );
}

function Entry({
  head,
  sub,
  children,
}: {
  head: ReactNode[];
  sub: string;
  children?: ReactNode;
}) {
  return (
    <article data-reveal className="flex flex-col gap-4">
      <div className="flex flex-col gap-3">
        <h4 className="flex flex-wrap items-center gap-x-5 text-lg font-bold">
          {head.map((h, i) => (
            <Fragment key={i}>
              {i > 0 && <Bar />}
              {h}
            </Fragment>
          ))}
        </h4>
        <p>{sub}</p>
      </div>
      {children}
    </article>
  );
}

function Typed({ text }: { text: string }) {
  const [shown, setShown] = useState(() =>
    matchMedia("(prefers-reduced-motion: reduce)").matches ? text.length : 0,
  );

  useEffect(() => {
    if (shown >= text.length) return;
    const id = setTimeout(() => setShown(shown + 1), 60);
    return () => clearTimeout(id);
  }, [shown, text]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.slice(0, shown)}
        <span className="animate-blink">_</span>
      </span>
    </>
  );
}

function Home({ t, lang }: { t: T; lang: Lang }) {
  const docLang = lang === "ko" ? "ko" : "en";
  return (
    <>
      <section className="flex flex-col gap-10 py-12 md:py-20 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-7 lg:max-w-156.25">
          <div className="flex flex-col gap-3">
            <div className="flex flex-col items-start gap-5 lg:max-w-143.25">
              <span
                data-reveal
                style={stagger(0)}
                className="border border-accent px-4 py-1 text-sm text-accent"
              >
                <Typed key={lang} text={t(UI.title)} />
              </span>
              <h1 className="text-5xl">
                {[
                  t(UI.greeting),
                  <>
                    {t(UI.introBefore)}
                    <strong className="font-bold text-accent">{t(UI.name)}</strong>
                    {t(UI.introAfter)}
                  </>,
                ].map((line, i) => (
                  <span key={i} className="block overflow-clip">
                    <span data-reveal="unmask" style={stagger(i + 1)} className="block">
                      {line}
                    </span>
                  </span>
                ))}
              </h1>
            </div>
            <p data-reveal style={stagger(2)}>
              {t(UI.summary)}
            </p>
          </div>
          <div
            data-reveal
            style={stagger(3)}
            className="flex flex-wrap items-center gap-6"
          >
            <a
              href={CV[docLang]}
              download
              onClick={() => window.open(COVER_LETTER[docLang], "_blank", "noopener")}
              className={PRIMARY}
            >
              {t(UI.downloadCv)}
              <ArrowDownToLine className="size-6 transition-transform group-hover:translate-y-0.5" />
            </a>
            <Socials />
          </div>
        </div>
        <img
          data-reveal="wipe"
          data-pointer="tilt"
          style={stagger(1)}
          src="/me.jpeg"
          alt={t(UI.name)}
          className="aspect-453/358 w-full shrink-0 rounded-3xl object-cover lg:w-113.25"
        />
      </section>

      <Display>About</Display>
      <section className="grid gap-y-20 py-20 md:grid-cols-[minmax(3rem,auto)_1fr] md:gap-x-14 md:pl-7">
        <Timeline title={t(UI.experience)}>
          {EXPERIENCE.map((job) => (
            <Entry
              key={job.company}
              head={[
                `${dotted(job.start)} - ${job.end ? dotted(job.end) : t(UI.present)}`,
                job.url ? (
                  <Link href={job.url}>{job.company}</Link>
                ) : (
                  job.company
                ),
              ]}
              sub={`${t(job.role)} / ${t(job.type)} · ${t(job.place)}`}
            >
              <ul data-cascade className="flex flex-col gap-3 text-muted">
                {job.bullets.map((b, i) => (
                  <li
                    key={b.en}
                    style={stagger(i + 2)}
                    className="relative pl-2.5 before:absolute before:left-0 before:content-['-']"
                  >
                    {t(b)}
                  </li>
                ))}
              </ul>
              <p className="text-accent">{job.stack.join("\u00a0· ")}</p>
            </Entry>
          ))}
        </Timeline>
        <Timeline title={t(UI.education)} last>
          <Entry
            head={[EDUCATION.end, t(EDUCATION.school)]}
            sub={t(EDUCATION.degree)}
          />
        </Timeline>
      </section>

      <Display id="work">Work</Display>
      <section className="grid gap-6 pb-10 pt-20 md:grid-cols-[12rem_1fr] md:gap-0">
        <a href={ALL_HREF} className={`${OUTLINE} self-start pl-4 pr-3`}>
          {t(UI.viewAll)}
          <ArrowRight className={SLIDE} />
        </a>
        <Carousel t={t} />
      </section>

      <Display>Skill</Display>
      <section className="grid grid-cols-1 gap-6 py-20 sm:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map((s, i) => (
          <div
            key={s.title.en}
            data-reveal
            style={stagger(i % 3)}
            className="flex min-h-52.25 flex-col gap-5 border border-ink p-5"
          >
            <h3 className="text-lg font-bold">{t(s.title)}</h3>
            <ul data-cascade className="flex flex-wrap gap-3">
              {s.items.map((item, j) => (
                <li
                  key={item}
                  style={stagger((i % 3) + j + 1)}
                  title={item}
                  className="flex max-w-full items-center gap-1 rounded-sm bg-surface px-3 py-1"
                >
                  <Logo name={item} />
                  <span className="truncate">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </>
  );
}

function AllProjects({ t }: { t: T }) {
  return (
    <>
      <Back href="/" t={t} />
      <h1 className="sr-only">{t(UI.allProjects)}</h1>
      <Display>Work</Display>
      <ul className="grid grid-cols-1 gap-6 py-20 sm:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.slug} p={p} t={t} style={stagger(i % 3)} />
        ))}
      </ul>
    </>
  );
}

function ProjectPage({
  index,
  back,
  t,
}: {
  index: number;
  back: string;
  t: T;
}) {
  const p = PROJECTS[index];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  return (
    <article className="mx-auto max-w-4xl pb-20">
      <Back href={back} t={t} />

      <header data-reveal className="flex flex-col gap-5">
        {p.tag && (
          <span className="w-fit border border-accent px-4 py-1 text-sm text-accent">
            {t(p.tag)}
          </span>
        )}
        <h1 className="text-5xl font-bold">{p.name}</h1>
        <p className="md:leading-8">{t(p.description)}</p>
        {p.details?.facts && (
          <dl className="border-t border-line">
            {p.details.facts.map((f) => (
              <div
                key={f.label.en}
                className="grid gap-1 border-b border-line py-3 sm:grid-cols-[12rem_1fr] sm:gap-8"
              >
                <dt className="text-muted">{t(f.label)}</dt>
                <dd>{t(f.value)}</dd>
              </div>
            ))}
          </dl>
        )}
        <p className="text-sm text-muted">{p.stack.join(" · ")}</p>
        <ProjectLinks p={p} t={t} />
      </header>

      {p.details?.sections?.map((s, i) => (
        <section key={s.title.en} className="mt-20">
          <h2
            data-reveal
            className="flex gap-3 border-b border-ink pb-3 text-lg font-bold"
          >
            <span className="text-accent">
              {String(i + 1).padStart(2, "0")}
            </span>
            {t(s.title)}
          </h2>
          {s.body?.map((b) => (
            <p key={b.en} data-reveal className="mt-5 md:leading-8">
              {t(b)}
            </p>
          ))}
          {s.images && (
            <div className="mt-8 grid items-start gap-6 sm:grid-cols-2">
              {s.images.map((img, j) => (
                <figure
                  key={img.src}
                  data-reveal="wipe"
                  style={stagger(j % 2)}
                  className={s.images?.length === 1 ? "sm:col-span-2" : ""}
                >
                  <img
                    src={img.src}
                    alt={img.caption ? t(img.caption) : ""}
                    loading="lazy"
                    className="w-full rounded-2xl border border-line"
                  />
                  {img.caption && (
                    <figcaption className="mt-2 text-sm text-muted">
                      {t(img.caption)}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          )}
        </section>
      ))}

      <a
        href={projectHref(next.slug)}
        className="group mt-20 flex items-center justify-between border-y border-ink py-8"
      >
        <span className="flex flex-col gap-2">
          <span className="text-sm text-muted">{t(UI.next)}</span>
          <span className="text-xl font-bold transition-colors group-hover:text-accent">
            {next.name}
          </span>
        </span>
        <ArrowRight className={SLIDE} />
      </a>
    </article>
  );
}

function App() {
  const [lang, setLangState] = useState(detectLang);
  const setLang = (l: Lang) => {
    saveLang(l);
    setLangState(l);
  };
  const [dark, setDark] = useState(false);
  const [stage, setStage] = useState<number | null>(null);
  const [route, setRoute] = useState({
    path: currentPath(),
    from: "",
    fromList: false,
  });
  const open = PROJECTS.findIndex((p) => route.path === projectHref(p.slug));
  const listing = route.path === ALL_HREF;
  const t = (s: L) => s[lang];

  useEffect(() => {
    if (!matchMedia("(min-width: 40rem)").matches) return;
    const prefetch = () => {
      const run = () => void loadBackstage();
      if ("requestIdleCallback" in window) requestIdleCallback(run);
      else setTimeout(run, 200);
    };
    if (document.readyState === "complete") prefetch();
    else addEventListener("load", prefetch, { once: true });
    return () => removeEventListener("load", prefetch);
  }, []);

  useEffect(() => {
    const onPop = () =>
      setRoute((r) => {
        const path = currentPath();
        const project = path.startsWith(`${ALL_HREF}/`);
        return {
          path,
          from: r.path,
          fromList: project && (r.path === ALL_HREF || r.fromList),
        };
      });
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest("a");
      if (!a || a.target || a.hasAttribute("download")) return;
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const url = new URL(a.href);
      if (url.origin !== location.origin || url.hash || !isRoute(url.pathname))
        return;
      e.preventDefault();
      history.pushState(null, "", url.pathname);
      onPop();
    };
    addEventListener("popstate", onPop);
    document.addEventListener("click", onClick);
    return () => {
      removeEventListener("popstate", onPop);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    if (route.path === "/" && route.from.startsWith(ALL_HREF))
      document.getElementById("work")?.scrollIntoView({ behavior: "instant" });
    else
      (document.querySelector("[data-stage]") ?? window).scrollTo({
        top: 0,
        behavior: "instant",
      });
  }, [route]);

  useEffect(() => {
    const page =
      open >= 0 ? PROJECTS[open].name : listing ? UI.allProjects[lang] : "";
    document.documentElement.lang = lang;
    document.title = page
      ? `${page} · ${UI.name[lang]}`
      : `${UI.name[lang]} · ${UI.title[lang]}`;
  }, [lang, open, listing]);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          (e.target as HTMLElement).dataset.in = "";
          observer.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    document
      .querySelectorAll("[data-reveal]:not([data-in])")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [route.path, stage]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const el = (e.target as Element).closest<HTMLElement>("[data-pointer]");
      if (!el || e.pointerType !== "mouse") return;
      const { left, top, width, height } = el.getBoundingClientRect();
      el.style.setProperty("--px", String((e.clientX - left) / width));
      el.style.setProperty("--py", String((e.clientY - top) / height));
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);

  const exitStage = (top: number) => {
    setStage(null);
    requestAnimationFrame(() => scrollTo({ top, behavior: "instant" }));
  };

  const openProject = (href: string) => {
    setStage(null);
    history.pushState(null, "", href);
    dispatchEvent(new PopStateEvent("popstate"));
  };

  if (!exists(route.path)) return <StatusPage code={404} />;

  const page = (
    <div>
      <header className="border-b border-line">
        <div className={`${WRAP} flex h-20 items-center justify-between gap-4`}>
          <a href="/" className="text-xl font-extrabold">
            {t(UI.name)}
          </a>
          <div className="flex items-center gap-4">
            <nav className="flex items-center gap-5 text-sm text-muted">
              <button
                onClick={() =>
                  stage === null ? setStage(scrollY) : exitStage(0)
                }
                className="hidden transition-colors hover:text-accent sm:inline"
              >
                {t(stage === null ? UI.backstage : UI.exit)}
              </button>
              <span className="hidden sm:inline">
                <Bar />
              </span>
              <LangMenu lang={lang} setLang={setLang} />
              <Bar />
              <button
                onClick={() => setDark(!dark)}
                className="transition-colors hover:text-accent"
              >
                {t(dark ? UI.light : UI.dark)}
              </button>
            </nav>
            <a
              href="#contact"
              className="group hidden h-9 items-center gap-1 bg-accent py-1 pl-3 pr-2 text-white transition-colors hover:bg-ink hover:text-bg sm:flex"
            >
              {t(UI.contact)}
              <ArrowRight className={SLIDE} />
            </a>
          </div>
        </div>
      </header>

      <main className={WRAP}>
        {open >= 0 ? (
          <ProjectPage
            index={open}
            back={route.fromList ? ALL_HREF : "/"}
            t={t}
          />
        ) : listing ? (
          <AllProjects t={t} />
        ) : (
          <Home t={t} lang={lang} />
        )}
      </main>

      <footer id="contact" className="border-t border-line">
        <div className={`${WRAP} grid gap-10 py-10 lg:grid-cols-3 lg:gap-6`}>
          <div data-reveal className="flex flex-col items-start gap-6">
            <div className="flex flex-col gap-5 uppercase">
              <h2 className="text-lg font-bold text-accent">
                {t(UI.workTogether)}
              </h2>
              <p className="font-bold">{t(UI.workTogetherNote)}</p>
            </div>
            <a href={`mailto:${EMAIL}`} className={PRIMARY}>
              {t(UI.contact)}
              <ArrowRight className={SLIDE} />
            </a>
          </div>
          <div
            data-reveal
            style={stagger(1)}
            className="flex flex-col items-start gap-6 lg:col-start-3"
          >
            <div className="flex flex-col gap-3">
              <h2 className="text-sm font-bold uppercase text-accent">
                {t(UI.followMe)}
              </h2>
              <Socials />
            </div>
            {[
              { href: `mailto:${EMAIL}`, label: EMAIL, Icon: Mail },
              { href: PHONE.href, label: PHONE.label, Icon: Phone },
            ].map(({ href, label, Icon }) => (
              <Link
                key={href}
                href={href}
                className="group flex items-center gap-3 transition-colors"
              >
                <Icon className="size-6 text-accent transition-transform group-hover:-rotate-12 group-hover:scale-110" />
                {label}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );

  if (stage === null) return page;
  return (
    <Suspense fallback={page}>
      <Backstage
        scrollY={stage}
        lang={lang}
        onExit={exitStage}
        onOpen={openProject}
      >
        {page}
      </Backstage>
    </Suspense>
  );
}

export default App;
