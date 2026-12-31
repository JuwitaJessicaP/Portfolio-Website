import { useEffect, useRef } from "react";
import { Flower, Icon, Wordmark } from "./Icons";
import { prefersReducedMotion } from "@/lib/motion";

export const Header = () => (
  <header className="top">
    <a className="logo" href="#home" aria-label="Jessica — home">
      <Wordmark />
    </a>
    <nav className="links" aria-label="Main">
      <a href="#about">about me</a>
      <a href="#experience">experience</a>
      <a href="#contact">contact</a>
    </nav>
  </header>
);

/** `delay` matches each flower's slide-in (bloom) delay in diary.css. */
const CLUSTER: { cls: string; id: "fA" | "fB"; delay: number; dir: 1 | -1 }[] = [
  { cls: "f1", id: "fA", delay: 100, dir: 1 },
  { cls: "f2", id: "fB", delay: 300, dir: -1 },
  { cls: "f3", id: "fA", delay: 500, dir: 1 },
  { cls: "f4", id: "fB", delay: 600, dir: -1 },
  { cls: "f5", id: "fA", delay: 700, dir: 1 },
];

const SETTLE = "cubic-bezier(.2,.75,.25,1.08)"; // quick start, soft overshoot, settle

/**
 * A hero flower that spins once by itself right after it slides in, then
 * rests; touching it (mouse hover or a tap) spins it again. Uses the Web
 * Animations API on the inner <svg> so it doesn't fight the CSS slide-in on
 * the wrapper. Skipped entirely for reduced-motion users.
 */
const SpinFlower = ({ cls, id, delay, dir }: (typeof CLUSTER)[number]) => {
  const ref = useRef<HTMLDivElement>(null);

  const spin = (opts: { duration: number; delay?: number }) => {
    const svg = ref.current?.querySelector("svg");
    if (!svg || prefersReducedMotion()) return;
    if (svg.getAnimations().some((a) => a.playState === "running")) return;
    svg.animate([{ transform: "rotate(0deg)" }, { transform: `rotate(${dir * 360}deg)` }], {
      duration: opts.duration,
      delay: opts.delay ?? 0,
      easing: SETTLE,
    });
  };

  // Intro: spin once after the slide-in finishes.
  useEffect(() => {
    spin({ duration: 1800, delay: delay + 900 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={ref} className={`f ${cls}`} onPointerEnter={() => spin({ duration: 1200 })}>
      <Flower id={id} />
    </div>
  );
};

export const Hero = () => (
  <section id="home" className="hero">
    <div className="cluster" aria-hidden="true">
      {CLUSTER.map((f) => (
        <SpinFlower key={f.cls} {...f} />
      ))}
    </div>

    <div className="hero-copy">
      <p className="hi">Hi, I’m</p>
      <h1>
        Juwita Jessica
        <br />
        <em>Pangestu</em>
      </h1>
      <p className="role">
        Finance &amp; Information Systems <span>@ UW Foster</span>
      </p>
      <p className="tag">
        Finance, strategy and AI, shaped with <em>creativity</em>.
      </p>
      <hr className="dash" />
      <a className="btn" href="#about">
        Get to know me
      </a>
      <p className="status">Open to full-time roles in strategy, finance &amp; product · 2027</p>
    </div>

    <a className="cue" href="#about" aria-label="Open my diary">
      <Icon id="i-book" />
    </a>
  </section>
);
