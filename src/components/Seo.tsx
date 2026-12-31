import { Helmet } from "react-helmet-async";

export const SITE_URL = "https://juwitajessica.com";
const NAME = "Juwita Jessica Pangestu";
const TITLE = `${NAME} | Finance & Information Systems @ UW Foster`;
const DESCRIPTION =
  "Juwita Jessica Pangestu is a Finance & Information Systems student at UW Foster and Product Manager Intern at Whitespace Solutions, working across strategy, finance, product and AI.";
// Branded 1200×630 card (jp logo, name, photo) for WhatsApp, iMessage,
// LinkedIn, Slack and X previews. New filename so apps don't reuse a cached image.
const OG_IMAGE = `${SITE_URL}/images/og/jessica-share-v2.jpg`;
const OG_ALT = "Juwita Jessica Pangestu: Finance & Information Systems at UW Foster, with her jp logo and photo";

const personLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${SITE_URL}/`,
  name: TITLE,
  mainEntity: {
    "@type": "Person",
    name: NAME,
    alternateName: "Jessica Pangestu",
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/images/og/jessica-share-v2.jpg`,
    email: "mailto:jessica.fiona2004@gmail.com",
    jobTitle: "Product Manager Intern",
    worksFor: { "@type": "Organization", name: "Whitespace Solutions" },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "University of Washington Foster School of Business",
    },
    address: { "@type": "PostalAddress", addressLocality: "Seattle", addressRegion: "WA", addressCountry: "US" },
    knowsAbout: ["Finance", "Information Systems", "Product management", "Strategy", "Artificial intelligence", "Financial analysis"],
    sameAs: [
      "https://www.linkedin.com/in/juwita-jessica-pangestu/",
      "https://www.instagram.com/juwitajessicaa/",
      "https://github.com/JuwitaJessicaP",
    ],
  },
};

/** Head tags for the home page. Prerendered into dist/index.html at build time. */
export const HomeSeo = () => (
  <Helmet>
    <title>{TITLE}</title>
    <meta name="description" content={DESCRIPTION} />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <link rel="canonical" href={`${SITE_URL}/`} />

    <meta property="og:type" content="profile" />
    <meta property="og:site_name" content={NAME} />
    <meta property="og:locale" content="en_US" />
    <meta property="og:url" content={`${SITE_URL}/`} />
    <meta property="og:title" content={TITLE} />
    <meta property="og:description" content={DESCRIPTION} />
    <meta property="og:image" content={OG_IMAGE} />
    <meta property="og:image:secure_url" content={OG_IMAGE} />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content={OG_ALT} />
    <meta property="profile:first_name" content="Juwita Jessica" />
    <meta property="profile:last_name" content="Pangestu" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={TITLE} />
    <meta name="twitter:description" content={DESCRIPTION} />
    <meta name="twitter:image" content={OG_IMAGE} />
    <meta name="twitter:image:alt" content={OG_ALT} />

    <script type="application/ld+json">{JSON.stringify(personLd)}</script>
  </Helmet>
);

export const NotFoundSeo = () => (
  <Helmet>
    <title>{`Page not found | ${NAME}`}</title>
    <meta name="robots" content="noindex, follow" />
  </Helmet>
);
