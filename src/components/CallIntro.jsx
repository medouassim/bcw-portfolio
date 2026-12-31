import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" className="w-10 h-10" fill="currentColor">
    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
  </svg>
);

export default function CallIntro({ t, onLeave, onDone }) {
  const root = useRef(null);
  const phone = useRef(null);
  const answeredRef = useRef(false);
  const leavingRef = useRef(false);
  const [answered, setAnswered] = useState(false);

  // lift the screen; the Skip button calls this directly
  const leave = () => {
    if (leavingRef.current) return;
    leavingRef.current = true;
    answeredRef.current = true; // the auto-answer timer must do nothing now

    onLeave();
    gsap.to(root.current, {
      yPercent: -100,
      duration: 0.8,
      ease: "power4.inOut",
      onComplete: onDone,
    });
  };

  const answer = () => {
    if (answeredRef.current) return;
    answeredRef.current = true;
    setAnswered(true);

    gsap.killTweensOf([phone.current, ".ring-wave"]);
    gsap.to(phone.current, { rotate: 0, scale: 0.9, duration: 0.2 });
    gsap.to(".ring-wave", { autoAlpha: 0, duration: 0.2 });

    // let the "connected" text breathe, then leave
    gsap.delayedCall(1, leave);
  };

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const ctx = gsap.context(() => {
      // expanding rings
      gsap.fromTo(
        ".ring-wave",
        { scale: 1, autoAlpha: 0.6 },
        { scale: 2.4, autoAlpha: 0, duration: 1.6, repeat: -1, stagger: 0.5, ease: "power1.out" }
      );
      // shaking handset, in bursts like a real ring
      gsap
        .timeline({ repeat: -1, repeatDelay: 0.9 })
        .to(phone.current, { rotate: 14, duration: 0.06, repeat: 9, yoyo: true })
        .to(phone.current, { rotate: 0, duration: 0.06 });
    }, root);

    const auto = setTimeout(answer, 3000);

    return () => {
      clearTimeout(auto);
      ctx.revert();
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={root}
      className="fixed inset-0 z-50 bg-ink flex flex-col items-center justify-center gap-8 px-6 text-center"
    >
      <p className="text-sm text-paper/60">{answered ? t.connected : t.incoming}</p>

      <div className="relative grid place-items-center w-28 h-28">
        <span className="ring-wave absolute inset-0 rounded-full border border-accent/60" />
        <span className="ring-wave absolute inset-0 rounded-full border border-accent/60" />
        <div
          ref={phone}
          className="relative w-24 h-24 rounded-full bg-accent text-ink grid place-items-center"
        >
          <PhoneIcon />
        </div>
      </div>

      <h2 className="font-display font-extrabold text-3xl md:text-6xl max-w-3xl leading-tight">
        {answered ? t.speaking : t.caller}
      </h2>

      <div className="h-14">
        {!answered && (
          <button
            onClick={answer}
            className="bg-paper text-ink px-8 py-3 rounded-lg font-medium hover:bg-accent-light transition-colors"
          >
            {t.pickup}
          </button>
        )}
      </div>

      <button
        onClick={leave}
        className="absolute bottom-8 min-h-11 px-6 text-sm text-paper/70 underline underline-offset-4 hover:text-accent-light transition-colors"
      >
        {t.skip}
      </button>
    </div>
  );
}
