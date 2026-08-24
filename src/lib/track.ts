// Umami analytics helpers for juwitajessica.com.
// The tracker is loaded with data-auto-track="false" (see index.html), so
// pageviews are sent from here: Umami's auto-track double-fires on Chrome
// iOS, whose navigation layer emits extra history events.
type Umami = {
  track: (
    arg?: string | ((props: Record<string, string>) => Record<string, string>),
    data?: Record<string, string>
  ) => void;
};

function umami(): Umami | undefined {
  return (window as unknown as { umami?: Umami }).umami;
}

/** Fire a custom event, e.g. track("resume-download"). Safe no-op if blocked. */
export function track(name: string, data?: Record<string, string>) {
  try {
    umami()?.track(name, data);
  } catch {
    // analytics must never break the UI
  }
}

export function initPageTracking() {
  if (typeof window === "undefined") return;
  let lastUrl = "";
  let lastAt = 0;

  const send = () => {
    const url = location.pathname + location.search;
    const now = Date.now();
    // collapse the duplicate history events Chrome iOS emits
    if (url === lastUrl && now - lastAt < 800) return;
    const referrer = lastUrl ? location.origin + lastUrl : document.referrer;
    lastUrl = url;
    lastAt = now;
    try {
      // MUST be the function form: a plain object replaces the whole payload
      // and drops the website id, which makes every send fail with a 400.
      umami()?.track((props) => ({
        ...props,
        url,
        title: document.title,
        referrer,
      }));
    } catch {
      // ignore
    }
  };

  // small delay so document.title has settled before the payload is built
  const schedule = () => setTimeout(send, 300);

  for (const m of ["pushState", "replaceState"] as const) {
    const orig = history[m].bind(history);
    (history[m] as unknown) = (...args: unknown[]) => {
      const r = (orig as (...a: unknown[]) => unknown)(...args);
      schedule();
      return r;
    };
  }
  window.addEventListener("popstate", schedule);

  // the tracker script is deferred, so poll briefly for the first pageview
  let tries = 0;
  const initial = () => {
    if (umami()) send();
    else if (tries++ < 50) setTimeout(initial, 100);
  };
  initial();
}

/** Fires "outbound-link" for any click leaving the site. */
export function initOutboundTracking() {
  if (typeof document === "undefined") return;
  document.addEventListener(
    "click",
    (e) => {
      const el = e.target as Element | null;
      const a = el?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      try {
        const url = new URL(a.href, location.href);
        if (
          url.host !== location.host &&
          (url.protocol === "http:" || url.protocol === "https:")
        ) {
          track("outbound-link", { url: url.host + url.pathname });
        }
      } catch {
        // ignore unparsable hrefs
      }
    },
    { capture: true }
  );
}
