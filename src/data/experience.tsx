import type { ReactNode } from "react";
import { Icon } from "@/components/Icons";
import STUDIES from "./case-studies.json";

export type CaseStudy = {
  kick: string;
  title: string;
  sub: string;
  overview: string[];
  worked: string[];
};

export type BigTile = {
  kind: "big";
  key: string;
  pos: string;
  org: string;
  tags: string;
  role: string;
  logo?: string;
  /** Tile background; varied so neighbouring tiles don't all look the same. */
  tone?: "cream" | "wine" | "tan";
  /** Color of the blob that blooms in on hover. */
  accent?: "indigo" | "eggplant";
  /** The little mock cards shown on the tile (and repeated in the case study). */
  art: ReactNode;
  study: CaseStudy;
};

export type SmallTile = {
  kind: "small";
  pos: string;
  tone: "wine" | "paper" | "tan";
  tall?: boolean;
  hint?: string;
  motif: { flower: "fA" | "fB" | "fC" } | { tulip: "tu" | "tuC" } | { icon: "i-bow" | "i-sparkle" };
};

export type Tile = BigTile | SmallTile;

const bars = (rows: number[][]) =>
  rows.map((row, r) => (
    <span key={r}>
      {row.map((w, i) => (
        <i key={i} style={{ width: `${w}%` }}></i>
      ))}
    </span>
  ));

export const WORK: Tile[] = [
  {
    kind: "big",
    key: "ws",
    pos: "w1",
    accent: "indigo",
    org: "Whitespace Solutions",
    tags: "product, ai",
    role: "Product Manager Intern · 2026",
    logo: "/images/diary/logo-whitespace.webp",
    art: (
      <>
        <span className="mock a">
          <span className="m-pill">AI sales coaching</span>
          <span className="m-big">20 product menus</span>
          <span className="m-sm">designed &amp; prototyped in 6 weeks</span>
          <span className="m-dot"><Icon id="i-bulb" /></span>
        </span>
        <span className="mock b dark">
          <span className="m-kick">Competitive analysis</span>
          <span className="m-huge">APAC + US</span>
        </span>
      </>
    ),
    study: STUDIES.ws,
  },
  { kind: "small", pos: "wa", tone: "wine", motif: { flower: "fC" }, hint: "psst, hover me" },
  { kind: "small", pos: "wb", tone: "paper", motif: { tulip: "tu" } },
  { kind: "small", pos: "wc", tone: "tan", motif: { icon: "i-bow" } },
  { kind: "small", pos: "wd", tone: "paper", motif: { flower: "fA" } },
  {
    kind: "big",
    key: "bl",
    pos: "w2",
    accent: "indigo",
    tone: "wine",
    org: "Bay Laurel Catering",
    tags: "hospitality, operations",
    role: "Student Assistant · 2025 – present",
    logo: "/images/diary/logo-bay-laurel.webp",
    art: (
      <>
        <span className="mock a">
          <span className="m-title">Event order</span>
          <span className="m-line"><em>Faculty functions</em><b>catered</b></span>
          <span className="m-line"><em>Campus events</em><b>served</b></span>
          <span className="m-line"><em>Service issues</em><b>solved on the spot</b></span>
        </span>
        <span className="mock b dark">
          <span className="m-kick">Student + staff team</span>
          <span className="m-mid">Dining service, running smoothly</span>
        </span>
      </>
    ),
    study: STUDIES.bl,
  },
  {
    kind: "big",
    key: "le",
    pos: "w3",
    accent: "eggplant",
    tone: "tan",
    org: "Lemon8",
    tags: "content, social media",
    role: "Content Creator · 2023",
    logo: "/images/diary/logo-lemon8.webp",
    art: (
      <>
        <span className="mock a">
          <span className="m-pill">beauty &amp; lifestyle</span>
          <span className="m-big">68,000+ views</span>
          <span className="m-sm">on my top posts</span>
          <span className="m-dot"><Icon id="i-sparkle" /></span>
        </span>
        <span className="mock b tan">
          <span className="m-kick">Designed in Canva</span>
          <span className="m-mid">Strategy from engagement data</span>
        </span>
      </>
    ),
    study: STUDIES.le,
  },
  { kind: "small", pos: "we", tone: "wine", tall: true, motif: { tulip: "tuC" } },
  { kind: "small", pos: "wf", tone: "paper", tall: true, motif: { flower: "fB" } },
  {
    kind: "big",
    key: "ho",
    pos: "w4",
    accent: "indigo",
    tone: "wine",
    org: "Gajahmada Graha Hotel",
    tags: "accounting, data",
    role: "Accounting Data Coordinator Intern · 2023",
    logo: "/images/diary/logo-gajahmada.webp",
    art: (
      <>
        <span className="mock a">
          <span className="m-head">FY2020–2023 expenses</span>
          <span className="m-table">
            {bars([
              [70, 40, 55],
              [45, 80, 35],
              [85, 50, 60],
              [35, 65, 75],
              [60, 30, 45],
              [75, 55, 40],
            ])}
          </span>
          <span className="m-sm">6 departments · one master file</span>
        </span>
        <span className="mock b tan">
          <span className="m-huge">&lt;1%</span>
          <span className="m-sm">unreconciled balances</span>
        </span>
      </>
    ),
    study: STUDIES.ho,
  },
  {
    kind: "big",
    key: "og",
    pos: "w5",
    accent: "eggplant",
    org: "Ogura Cake Business",
    tags: "founder, small business",
    role: "Founder · 2022",
    logo: "/images/diary/logo-ogura.webp",
    art: (
      <>
        <span className="mock a">
          <span className="m-title">Ogura Cake</span>
          <span className="m-line"><em>Weekly orders</em><b>15+</b></span>
          <span className="m-line"><em>Recurring customers</em><b>5+</b></span>
          <span className="m-line"><em>New flavor line</em><b>launched</b></span>
        </span>
        <span className="mock b dark">
          <span className="m-kick">End to end</span>
          <span className="m-mid">Pricing, sourcing &amp; fulfillment</span>
        </span>
      </>
    ),
    study: STUDIES.og,
  },
  { kind: "small", pos: "wg", tone: "paper", motif: { icon: "i-sparkle" } },
  { kind: "small", pos: "wh", tone: "wine", motif: { icon: "i-bow" } },
];

export const LEADERSHIP: Tile[] = [
  { kind: "small", pos: "s6", tone: "tan", tall: true, motif: { icon: "i-sparkle" } },
  {
    kind: "big",
    key: "pr",
    pos: "b4",
    accent: "indigo",
    tone: "wine",
    org: "Bellevue College Indonesian Club",
    tags: "leadership, events",
    role: "President · 2024–2025",
    art: (
      <>
        <span className="mock a ticket">
          <span className="m-kick w">Admit all</span>
          <span className="m-mid w">International Night Market</span>
          <span className="m-sm">200+ attendees</span>
        </span>
        <span className="mock b tan">
          <span className="m-huge">13</span>
          <span className="m-sm">officers led</span>
        </span>
      </>
    ),
    study: STUDIES.pr,
  },
  {
    kind: "big",
    key: "tr",
    pos: "b5",
    accent: "eggplant",
    tone: "tan",
    org: "Business Leadership Community",
    tags: "finance, budgeting",
    role: "Treasurer · 2024–2025",
    art: (
      <>
        <span className="mock a">
          <span className="m-huge w">$68K</span>
          <span className="m-sm">annual budget</span>
          <span className="m-bars">
            {[45, 70, 55, 90, 65].map((h, i) => (
              <i key={i} style={{ height: `${h}%` }}></i>
            ))}
          </span>
        </span>
        <span className="mock b dark">
          <span className="m-kick">With Clark Nuber</span>
          <span className="m-mid">Accounting Preview Day</span>
        </span>
      </>
    ),
    study: STUDIES.tr,
  },
  { kind: "small", pos: "s7", tone: "wine", motif: { icon: "i-sparkle" } },
  { kind: "small", pos: "s8", tone: "paper", motif: { flower: "fB" } },
];

export type Project = {
  flower: "fA" | "fB" | "fC";
  icon: "i-trophy" | "i-bulb" | "i-chart";
  event: string;
  date?: string;
  title: string;
  body: string;
  tags: string[];
  link?: { href: string; label: string };
};

export const PROJECTS: Project[] = [
  {
    flower: "fB",
    icon: "i-trophy",
    event: "1st Place · Claude Hackathon @ UW",
    date: "Nov 2025",
    title: "AI Transfer Evaluation Tool",
    body: "I shaped the product and the winning pitch for a tool that turns transcripts into UW transfer-equivalency reports, built around real student and advisor pain points.",
    tags: ["Product strategy", "AI", "Pitching"],
    link: { href: "https://transfer.joechamdani.cloud/", label: "See the demo" },
  },
  {
    flower: "fC",
    icon: "i-bulb",
    event: "Google Cloud Run Hackathon",
    date: "Oct 2025",
    title: "IShowStream: AI Co-Pilot for Streamers",
    body: "I used market and competitor research to position the product and scope an MVP of five real-time AI agents for Twitch chat.",
    tags: ["Market research", "MVP scoping", "AI agents"],
    link: {
      href: "https://medium.com/@jessica.fiona2004/ishowstream-ai-that-reads-twitch-chat-so-streamers-dont-miss-a-moment-112342be7e32",
      label: "Read the write-up",
    },
  },
  {
    flower: "fB",
    icon: "i-chart",
    event: "Case Competition · Unify @ UW",
    title: "BNPL Strategy Analysis",
    body: "I formulated a shared-risk BNPL market entry strategy by analyzing industry trends and customer segments, presenting a phased rollout and risk mitigation plan that balanced revenue growth with credit risk exposure.",
    tags: ["Market entry", "Financial strategy", "Risk analysis"],
  },
];
