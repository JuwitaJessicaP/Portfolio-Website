import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent, type MouseEvent as RMouseEvent } from "react";
import { Flower, Icon, Tulip } from "./Icons";
import { LEADERSHIP, PROJECTS, WORK, type BigTile, type SmallTile, type Tile } from "@/data/experience";
import { prefersReducedMotion } from "@/lib/motion";

/* ---------------- small tiles: petal splash ---------------- */

type Spark = { id: number; kind: "petal" | "dot" | "star"; style: CSSProperties };
const KINDS: Spark["kind"][] = ["petal", "petal", "dot", "star"];
let sparkSeq = 0;

function makeSparks(x: number, y: number, dark: boolean): Spark[] {
  const cols = dark ? ["#FFFCEF", "#EEDFBF", "#F8F0DA"] : ["#66001F", "#851335", "#EEDFBF"];
  return Array.from({ length: 16 }, (_, i) => {
    const kind = KINDS[i % KINDS.length];
    const ang = Math.random() * Math.PI * 2;
    const dist = 50 + Math.random() * 90;
    const size = (kind === "dot" ? 5 : 9) + Math.random() * 8;
    return {
      id: ++sparkSeq,
      kind,
      style: {
        "--x": `${x}px`,
        "--y": `${y}px`,
        "--s": `${size}px`,
        "--dx": `${(Math.cos(ang) * dist).toFixed(1)}px`,
        "--dy": `${(Math.sin(ang) * dist).toFixed(1)}px`,
        "--r": `${(Math.random() * 540 - 270).toFixed(0)}deg`,
        background: cols[i % cols.length],
      } as CSSProperties,
    };
  });
}

const Motif = ({ motif }: { motif: SmallTile["motif"] }) => {
  if ("flower" in motif) return <Flower id={motif.flower} />;
  if ("tulip" in motif) return <Tulip id={motif.tulip} />;
  return <Icon id={motif.icon} />;
};

const SmallTileView = ({ tile }: { tile: SmallTile }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [sparks, setSparks] = useState<Spark[]>([]);
  const [popping, setPopping] = useState(false);
  const last = useRef(0);
  const popTimer = useRef<number>();

  useEffect(() => () => window.clearTimeout(popTimer.current), []);

  const fire = (clientX?: number, clientY?: number, force = false) => {
    const now = Date.now();
    if (!force && now - last.current < 450) return;
    last.current = now;
    if (prefersReducedMotion() || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = clientX ? clientX - r.left : r.width / 2;
    const y = clientY ? clientY - r.top : r.height / 2;
    const burst = makeSparks(x, y, tile.tone === "wine");
    const ids = new Set(burst.map((s) => s.id));
    setSparks((prev) => [...prev, ...burst]);
    window.setTimeout(() => setSparks((prev) => prev.filter((s) => !ids.has(s.id))), 1000);
    setPopping(true);
    window.clearTimeout(popTimer.current);
    popTimer.current = window.setTimeout(() => setPopping(false), 450);
  };

  const onPointer = (e: RPointerEvent | RMouseEvent) => fire(e.clientX, e.clientY);

  return (
    <div
      ref={ref}
      className={`tile small ${tile.pos} ${tile.tone}${tile.tall ? " tall" : ""}${popping ? " popping" : ""}`}
      tabIndex={0}
      role="button"
      // The accessible name must include any visible text (WCAG 2.5.3).
      aria-label={tile.hint ? `${tile.hint} — click for a little surprise` : "Decoration — click for a little surprise"}
      onPointerEnter={onPointer}
      onClick={onPointer}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          fire(undefined, undefined, true);
        }
      }}
    >
      <span className="pop">
        <Motif motif={tile.motif} />
      </span>
      {tile.hint && <span className="hint">{tile.hint}</span>}
      {sparks.map((s) => (
        <span key={s.id} className={`spark ${s.kind}`} style={s.style} />
      ))}
    </div>
  );
};

/* ---------------- big tiles + case-study dialogs ---------------- */

const BigTileView = ({ tile, onOpen }: { tile: BigTile; onOpen: (key: string, opener: HTMLElement) => void }) => (
  <button
    className={`tile big ${tile.pos} tone-${tile.tone ?? "cream"} accent-${tile.accent ?? "indigo"}`}
    type="button"
    aria-haspopup="dialog"
    aria-controls={`case-${tile.key}`}
    onClick={(e) => onOpen(tile.key, e.currentTarget)}
  >
    <span className="art">{tile.art}</span>
    <span className="tile-label">
      <b>{tile.org}</b> <i>{tile.tags}</i>
    </span>
    {tile.logo ? (
      <span className="tile-top">
        <img className="logo-chip" src={tile.logo} alt="" width={160} height={160} loading="lazy" decoding="async" />
        <span className="tile-role">{tile.role}</span>
      </span>
    ) : (
      <span className="tile-role">{tile.role}</span>
    )}
    <span className="go">
      <Icon id="i-arrow" />
    </span>
  </button>
);

/**
 * One closed <dialog> per case study. Unlike the original (which built the
 * dialog HTML on click), the full write-up is rendered up front so it's in the
 * prerendered page for search engines; opening just calls showModal().
 */
const CaseDialog = ({ tile, register }: { tile: BigTile; register: (key: string, el: HTMLDialogElement | null) => void }) => {
  const d = tile.study;
  return (
    <dialog
      className="case"
      id={`case-${tile.key}`}
      aria-labelledby={`case-title-${tile.key}`}
      ref={(el) => register(tile.key, el)}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      <button className="case-close" type="button" aria-label="Close" onClick={(e) => e.currentTarget.closest("dialog")?.close()}>
        <Icon id="i-close" />
      </button>
      <article className="case-body">
        {tile.logo && <img className="case-logo" src={tile.logo} alt="" width={160} height={160} loading="lazy" decoding="async" />}
        <p className="kick">{d.kick}</p>
        <h3 className="case-title" id={`case-title-${tile.key}`}>
          {d.title}
        </h3>
        <p className="case-sub">{d.sub}</p>
        <div className="case-cards">
          <div className="cc">
            <h4>Role overview</h4>
            {d.overview.map((x) => (
              <p key={x}>{x}</p>
            ))}
          </div>
          <div className="cc">
            <h4>What I worked on:</h4>
            <ul>
              {d.worked.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="case-art" aria-hidden="true">
          <span className="art">{tile.art}</span>
        </div>
      </article>
    </dialog>
  );
};

const Bento = ({ tiles, className, onOpen }: { tiles: Tile[]; className: string; onOpen: (key: string, opener: HTMLElement) => void }) => (
  <div className={`bento ${className}`}>
    {tiles.map((t) =>
      t.kind === "big" ? <BigTileView key={t.key} tile={t} onOpen={onOpen} /> : <SmallTileView key={t.pos} tile={t} />,
    )}
  </div>
);

const bigTiles = [...WORK, ...LEADERSHIP].filter((t): t is BigTile => t.kind === "big");

export const Experience = () => {
  const dialogs = useRef(new Map<string, HTMLDialogElement>());
  const opener = useRef<HTMLElement | null>(null);

  const register = (key: string, el: HTMLDialogElement | null) => {
    if (el) dialogs.current.set(key, el);
    else dialogs.current.delete(key);
  };

  // Return focus to the tile that opened the dialog.
  useEffect(() => {
    const onClose = () => opener.current?.focus();
    const els = [...dialogs.current.values()];
    els.forEach((d) => d.addEventListener("close", onClose));
    return () => els.forEach((d) => d.removeEventListener("close", onClose));
  }, []);

  const open = (key: string, from: HTMLElement) => {
    const dlg = dialogs.current.get(key);
    if (!dlg) return;
    opener.current = from;
    if (typeof dlg.showModal === "function") dlg.showModal();
    else dlg.setAttribute("open", "");
    dlg.scrollTop = 0;
  };

  return (
    <section id="experience" className="section xp">
      <p className="kick center">Experience</p>
      <h2 className="h2">
        Work experiences
        <br />
        &amp; <em>projects</em>
      </h2>
      <p className="sub">Where I’ve put strategy, finance and product to work.</p>

      <p className="label">
        <span>01</span>Work experience
      </p>
      <Bento tiles={WORK} className="work" onOpen={open} />

      <p className="label">
        <span>02</span>Leadership
      </p>
      <Bento tiles={LEADERSHIP} className="lead" onOpen={open} />

      <p className="label">
        <span>03</span>Projects &amp; competitions
      </p>
      <div className="projects">
        {PROJECTS.map((p) => (
          <article className="proj" key={p.title}>
            <div className="corner">
              <Flower id={p.flower} />
            </div>
            <div className="meta">
              <span>
                <Icon id={p.icon} />
                {p.event}
              </span>
              {p.date && <span>{p.date}</span>}
            </div>
            <h3>{p.title}</h3>
            <p>{p.body}</p>
            <div className="tags">
              {p.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            {p.link && (
              <a className="proj-link" href={p.link.href} target="_blank" rel="noopener">
                {p.link.label}
                <Icon id="i-arrow" />
              </a>
            )}
          </article>
        ))}
      </div>

      {bigTiles.map((t) => (
        <CaseDialog key={t.key} tile={t} register={register} />
      ))}
    </section>
  );
};
