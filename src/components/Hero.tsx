import { Flower, Icon, Wordmark } from "./Icons";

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

const CLUSTER: { cls: string; id: "fA" | "fB" }[] = [
  { cls: "f1", id: "fA" },
  { cls: "f2", id: "fB" },
  { cls: "f3", id: "fA" },
  { cls: "f4", id: "fB" },
  { cls: "f5", id: "fA" },
];

export const Hero = () => (
  <section id="home" className="hero">
    <div className="cluster" aria-hidden="true">
      {CLUSTER.map(({ cls, id }) => (
        <div key={cls} className={`f ${cls}`}>
          <Flower id={id} />
        </div>
      ))}
    </div>

    <div className="hero-copy">
      <Icon id="i-sprig" className="sprig" />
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
      <p className="status">
        <i></i>Open to full-time roles in strategy, finance &amp; product · 2027
      </p>
    </div>

    <a className="cue" href="#about" aria-label="Open my diary">
      <Icon id="i-book" />
    </a>
  </section>
);
