import { SPRITE_DEFS } from "./sprite-defs";

/** The shared symbol sheet. Render once near the top of <body>. */
export const Sprite = () => (
  <svg
    className="sprite"
    aria-hidden="true"
    focusable="false"
    dangerouslySetInnerHTML={{ __html: SPRITE_DEFS }}
  />
);

type LineIconId =
  | "i-phone" | "i-book" | "i-case" | "i-bulb" | "i-flag" | "i-pin" | "i-mail" | "i-in" | "i-cap"
  | "i-sprig" | "i-trophy" | "i-arrow" | "i-bow" | "i-sparkle" | "i-close" | "i-chart";

/** 24px stroke icon from the sprite. */
export const Icon = ({ id, className = "" }: { id: LineIconId; className?: string }) => (
  <svg className={`ic${className ? ` ${className}` : ""}`} viewBox="0 0 24 24" aria-hidden="true">
    <use href={`#${id}`} />
  </svg>
);

export type FlowerId = "fA" | "fB" | "fC";

/** Hand-drawn flower from the sprite (200×200 artboard). */
export const Flower = ({ id, className }: { id: FlowerId; className?: string }) => (
  <svg className={className} viewBox="0 0 200 200" aria-hidden="true">
    <use href={`#${id}`} width="200" height="200" />
  </svg>
);

/** Tulip from the sprite; "tuC" is the cream variant for dark tiles. */
export const Tulip = ({ id }: { id: "tu" | "tuC" }) => (
  <svg viewBox="0 0 124.31 138.65" aria-hidden="true">
    <use href={`#${id}`} width="124.31" height="138.65" />
  </svg>
);

/** The bouncy "jessica" wordmark. */
export const Wordmark = () => (
  <>
    {"jessica".split("").map((ch, i) => (
      <span key={i}>{ch}</span>
    ))}
  </>
);
