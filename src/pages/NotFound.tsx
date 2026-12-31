import { Sprite, Flower, Wordmark } from "@/components/Icons";
import { NotFoundSeo } from "@/components/Seo";

const NotFound = () => (
  <>
    <NotFoundSeo />
    <Sprite />
    <main className="hero" style={{ justifyContent: "center", textAlign: "center" }}>
      <div className="hero-copy" style={{ maxWidth: "36rem", textAlign: "center" }}>
        <a className="logo" href="/" aria-label="Jessica — home" style={{ justifyContent: "center", textDecoration: "none", marginBottom: 28 }}>
          <Wordmark />
        </a>
        <p className="kick">404</p>
        <h1>
          This page isn’t in my <em>diary</em>
        </h1>
        <p className="tag" style={{ margin: "0 auto 32px" }}>
          The link may be old or mistyped.
        </p>
        <a className="btn" href="/">
          Back to the homepage
        </a>
        <div style={{ width: 120, margin: "40px auto 0" }}>
          <Flower id="fB" />
        </div>
      </div>
    </main>
  </>
);

export default NotFound;
