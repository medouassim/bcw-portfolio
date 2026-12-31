import { useEffect } from "react";
import gsap from "gsap";
import { CONTACT } from "../data/translations";

export default function Hero({ t, started }) {
  useEffect(() => {
    if (!started) return;
    gsap.fromTo(
      ".hero-item",
      { y: 40, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.12, ease: "power3.out" }
    );
  }, [started]);

  return (
    <section className="min-h-screen flex items-center px-6 md:px-16 pt-24">
      <div className="max-w-4xl">
        <p className="hero-item opacity-0 text-sm md:text-base text-paper/70 mb-6">{t.eyebrow}</p>

        <h1 className="hero-item opacity-0 font-display font-extrabold leading-[0.95] text-5xl md:text-8xl tracking-tight">
          {t.title}
        </h1>

        <p className="hero-item opacity-0 mt-8 max-w-xl text-paper/80 leading-relaxed">{t.sub}</p>

        <div className="hero-item opacity-0 mt-10 flex flex-wrap gap-4">
          <a
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="bg-paper text-ink px-6 py-3 rounded-lg font-medium hover:bg-accent transition-colors"
          >
            {t.whatsapp}
          </a>
          <a
            href={CONTACT.email}
            className="border border-paper/40 px-6 py-3 rounded-lg hover:border-accent hover:text-accent-light transition-colors"
          >
            {t.email}
          </a>
        </div>
      </div>
    </section>
  );
}
