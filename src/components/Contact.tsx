import { useEffect, useRef, useState } from "react";
import { Flower, Icon, Wordmark } from "./Icons";
import { useOnceInView } from "@/lib/motion";

export const Contact = () => {
  const inviteRef = useRef<HTMLDivElement>(null);
  const envRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  // Size the envelope to the invitation card, as the original script did.
  useEffect(() => {
    const fit = () => {
      const card = cardRef.current;
      const env = envRef.current;
      const inv = inviteRef.current;
      if (!card || !env || !inv) return;
      const h = card.offsetHeight;
      env.style.height = `${Math.round(h / 0.88)}px`;
      inv.style.paddingTop = `${Math.round(h * 0.56)}px`;
    };
    fit();
    window.addEventListener("resize", fit);
    document.fonts?.ready.then(fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  useOnceInView(inviteRef, 0.45, () => setOpen(true));

  return (
    <section id="contact" className="section contact">
      <Flower id="fA" className="deco" />
      <div className={`invite${open ? " open" : ""}`} ref={inviteRef}>
        <div className="envelope" ref={envRef}>
          <div className="env-back"></div>
          <div className="card-inv" ref={cardRef}>
            <div className="cf tl">
              <Flower id="fA" />
            </div>
            <div className="cf br">
              <Flower id="fB" />
            </div>
            <Icon id="i-phone" className="ring" />
            <p className="kicker">You’re invited to</p>
            <h2 className="h2">
              Get in <em>touch</em>
            </h2>
            <p className="lede2">
              Whether it's an opportunity, a collaboration, or just to say hi — my inbox is always open.
            </p>
            <div className="contacts">
              <a href="mailto:jessica.fiona2004@gmail.com">
                <Icon id="i-mail" />
                <span>
                  <small>Email</small>
                  <b>jessica.fiona2004@gmail.com</b>
                </span>
              </a>
              <a href="https://www.linkedin.com/in/juwita-jessica-pangestu/" target="_blank" rel="noopener">
                <Icon id="i-in" />
                <span>
                  <small>LinkedIn</small>
                  <b>juwita-jessica-pangestu</b>
                </span>
              </a>
            </div>
            <p className="sign">with love, Jessica</p>
          </div>
          <div className="env-front"></div>
          <div className="env-bottom"></div>
          <div className="env-flap"></div>
          <div className="seal">
            <Flower id="fC" />
          </div>
        </div>
      </div>
    </section>
  );
};

export const Footer = () => (
  <footer className="foot">
    <span className="logo" aria-hidden="true">
      <Wordmark />
    </span>
    © 2026 Juwita Jessica Pangestu
  </footer>
);

/** Floating "Say hi" button; tucks away while the contact section is on screen. */
export const CallButton = () => {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const target = document.getElementById("contact");
    if (!target || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((es) => setHidden(es[0].isIntersecting), { threshold: 0.25 });
    io.observe(target);
    return () => io.disconnect();
  }, []);

  return (
    <a className={`call${hidden ? " hide" : ""}`} href="#contact" aria-label="Get in touch">
      <Icon id="i-phone" />
      <span>Say hi</span>
    </a>
  );
};
