import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { Flower, Icon } from "./Icons";
import { prefersReducedMotion, useOnceInView } from "@/lib/motion";

const LEAVES = 2;
const LABELS = ["Cover", "Pages 1–2", "Pages 3–4"];
const TURN_MS = 1100;
const isDesktop = () => window.innerWidth >= 760;

/**
 * The "diary" About section. Every page's text is always in the DOM, so it is
 * in the prerendered HTML for search engines no matter which spread is open;
 * flipping only changes transforms.
 */
export const AboutBook = () => {
  const [spread, setSpread] = useState(0);
  const [turning, setTurning] = useState<number | null>(null);
  const spreadRef = useRef(0);
  const turnTimer = useRef<number>();
  const bookRef = useRef<HTMLDivElement>(null);

  const go = useCallback((delta: number) => {
    const current = spreadRef.current;
    const next = current + delta;
    if (next < 0 || next > LEAVES) return;
    spreadRef.current = next;
    setSpread(next);
    setTurning(delta > 0 ? current : next);
    window.clearTimeout(turnTimer.current);
    turnTimer.current = window.setTimeout(() => setTurning(null), TURN_MS);
  }, []);

  useEffect(() => () => window.clearTimeout(turnTimer.current), []);

  // Open the diary on its own once it scrolls into view.
  useOnceInView(bookRef, 0.55, () => {
    window.setTimeout(() => {
      if (spreadRef.current === 0) go(1);
    }, prefersReducedMotion() ? 0 : 500);
  });

  const closed = spread === 0;

  const leafProps = (i: number) => ({
    className: `leaf${i < spread ? " flipped" : ""}${turning === i ? " turning" : ""}`,
    style: { zIndex: i < spread ? 10 + i : 10 + LEAVES - i },
  });

  const forward = (e: MouseEvent) => {
    if ((e.target as HTMLElement).closest("a")) return;
    if (isDesktop()) go(1);
  };
  const back = () => {
    if (isDesktop()) go(-1);
  };
  const openFromCover = () => {
    if (spreadRef.current === 0) go(1);
  };
  const coverKey = (e: KeyboardEvent) => {
    if ((e.key === "Enter" || e.key === " ") && spreadRef.current === 0) {
      e.preventDefault();
      go(1);
    }
  };

  return (
    <section id="about" className="section about">
      <p className="kick center">About</p>
      <h2 className="h2">
        A little <em>about</em> me
      </h2>
      <div className={`book-wrap${closed ? " is-closed" : ""}`}>
        <div className={`book${closed ? " closed" : ""}`} ref={bookRef}>
          <div {...leafProps(0)}>
            <div
              className="face front cover"
              role="button"
              tabIndex={0}
              onClick={openFromCover}
              onKeyDown={coverKey}
            >
              <Flower id="fC" className="cv-fl" />
              <Flower id="fB" className="cv-fl2" />
              <Icon id="i-book" />
              <h2>
                Juwita Jessica
                <br />
                Pangestu
              </h2>
              <p>Finance &amp; Information Systems @ UW Foster</p>
              <span className="open-hint">Tap to open</span>
            </div>
            <div className="face back page left photo-page" onClick={back}>
              <img
                src="/images/diary/jessica-hillside.webp"
                srcSet="/images/diary/jessica-hillside-320.webp 320w, /images/diary/jessica-hillside-400.webp 400w, /images/diary/jessica-hillside.webp 560w"
                sizes="(max-width: 759px) 82vw, 360px"
                alt="Juwita Jessica Pangestu smiling on a grassy hillside under a blue sky"
                width={560}
                height={596}
                style={{ height: "auto" }}
                loading="lazy"
                decoding="async"
              />
              <p className="caption">Welcome to my diary</p>
              <div className="folio">1</div>
            </div>
          </div>

          <div {...leafProps(1)}>
            <div className="face front page right about-page" onClick={forward}>
              <div style={{ margin: "auto 0" }}>
                <h3>
                  Nice to <em>meet</em> you
                </h3>
                <p>
                  I’m a Finance and Information Systems student interested in how finance, strategy,
                  and AI can come together to solve real business problems. I enjoy working with data
                  and structured thinking, but I’m also drawn to product design and creative
                  problem-solving. I’m most excited by work that blends analytical insight,
                  technology, and thoughtful design.
                </p>
                <Flower id="fA" className="doodle" />
              </div>
              <div className="folio">2</div>
            </div>
            <div className="face back page left" onClick={back}>
              <div style={{ margin: "auto 0" }}>
                <p className="p-head">
                  What I’m <em>into</em>
                </p>
                <ul className="into">
                  <li><Flower id="fA" />Finance and strategy</li>
                  <li><Flower id="fB" />Working with data and structured thinking</li>
                  <li><Flower id="fA" />AI that solves real business problems</li>
                  <li><Flower id="fB" />Product design and creative problem-solving</li>
                </ul>
              </div>
              <div className="folio">3</div>
            </div>
          </div>

          <div className="base page right study" onClick={forward}>
            <div style={{ margin: "auto 0", display: "flex", flexDirection: "column", alignItems: "center" }}>
              <Icon id="i-cap" />
              <p className="study-title">
                Finance &amp; Information Systems
                <br />
                <em>UW Foster School of Business</em>
              </p>
              <p className="study-note">
                Most excited by work that blends analytical insight, technology, and thoughtful design.
              </p>
              <Flower id="fB" className="tulip" />
              <a className="to-contact" href="#contact">
                Say hi
              </a>
            </div>
            <div className="folio">4</div>
          </div>
        </div>

        <div className="book-ctrl">
          <button type="button" disabled={spread === 0} onClick={() => go(-1)}>
            Previous page
          </button>
          <span className="count" aria-live="polite">
            {LABELS[spread]}
          </span>
          <button type="button" disabled={spread === LEAVES} onClick={() => go(1)}>
            {spread === 0 ? "Open the book" : "Next page"}
          </button>
        </div>
      </div>
    </section>
  );
};
