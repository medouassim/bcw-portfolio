import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Services({ t }) {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".service-card", {
        y: 60,
        autoAlpha: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={root} className="px-6 md:px-16 py-24">
      <h2 className="font-display font-extrabold text-4xl md:text-7xl tracking-tight mb-14">
        {t.title}
      </h2>

      <div className="grid md:grid-cols-2 gap-5">
        {t.items.map((item, i) => (
          <article
            key={item.name}
            className="service-card border border-paper/15 rounded-xl p-8 hover:border-accent transition-colors"
          >
            <span className="text-sm text-paper/40">0{i + 1}</span>
            <p className="mt-6 text-accent-light">{item.problem}</p>
            <h3 className="mt-2 font-display font-extrabold text-2xl md:text-3xl">
              {item.name}
            </h3>
            <p className="mt-4 text-paper/70 leading-relaxed">{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
