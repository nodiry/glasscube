import { Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { LANGS, type Lang } from "@/content";

const CODES: Record<Lang, string> = { en: "EN", ko: "KR", ru: "RU", uz: "UZ" };

export function LangMenu({ lang, setLang }: { lang: Lang; setLang: (lang: Lang) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative flex">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Language"
        aria-expanded={open}
        className="transition-colors hover:text-accent"
      >
        {CODES[lang]}
      </button>
      {open && (
        <ul className="absolute right-0 top-full z-50 mt-2 min-w-36 border border-line bg-bg p-1 shadow-lg">
          {(Object.keys(LANGS) as Lang[]).map((l) => (
            <li key={l}>
              <button
                onClick={() => {
                  setLang(l);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between gap-3 px-3 py-1.5 text-left hover:bg-line/50 ${l === lang ? "text-ink" : ""}`}
              >
                {LANGS[l]}
                {l === lang && <Check className="size-3.5" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
