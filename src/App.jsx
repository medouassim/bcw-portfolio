import { useState, useEffect } from "react";
import { translations } from "./data/translations";
import Hero from "./components/Hero";
import CallIntro from "./components/CallIntro";
import Services from "./components/Services";

const LANGS = ["en", "fr"]; // add "ar" here once the Arabic text exists

const detectLang = () =>
  navigator.language?.toLowerCase().startsWith("fr") ? "fr" : "en";

export default function App() {
  const [lang, setLang] = useState(detectLang());
  const [started, setStarted] = useState(false);
  const t = translations[lang];
  const nextLang = LANGS[(LANGS.indexOf(lang) + 1) % LANGS.length];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  return (
    <div className="bg-ink text-paper min-h-screen">
      <header className="fixed top-0 inset-x-0 z-[60] flex items-center justify-between px-6 md:px-16 py-5">
        <span className="font-display font-extrabold text-lg">{t.brand}</span>
        <button
          onClick={() => setLang(nextLang)}
          className="bg-paper text-ink px-4 py-2 rounded-lg text-sm font-medium"
        >
          {nextLang.toUpperCase()}
        </button>
      </header>

      <CallIntro t={t.intro} onAnswered={() => setStarted(true)} />
      <Hero t={t.hero} started={started} />
      <Services t={t.services} />
    </div>
  );
}
