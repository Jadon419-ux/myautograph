// Shared building blocks for the landing-page hero slides.
import { Link } from "react-router-dom";

const dollar =
  "M14 10.2c-.5-.7-1.2-1-2-1-1.2 0-2 .6-2 1.5s1 1.3 2 1.5 2 .6 2 1.5-.8 1.5-2 1.5c-.8 0-1.6-.3-2-1M12 8v1.2M12 15.2v1.2";
const smallStar = "M12 8.8l1 2 2.2.2-1.7 1.5.5 2.1-2-1.1-2 1.1.5-2.1-1.7-1.5 2.2-.2z";
const handPath = [
  "M2.5 15.5l4-1.5c1-.4 2-.3 2.9.2l2.6 1.3h3a1.5 1.5 0 010 3H11",
  "M15 18.5l4.6-2.6a1.6 1.6 0 012 2.4L16 21.5H8l-5.5-1.5",
];

const ICONS = {
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
      <path d="M8 3v4M16 3v4M3.5 10h17" />
      <path d="M12 12.3l1 2 2.2.2-1.7 1.5.5 2.1-2-1.1-2 1.1.5-2.1-1.7-1.5 2.2-.2z" fill="currentColor" stroke="none" />
    </>
  ),
  hand: (
    <>
      <path d="M8 4.5l9.5 2.5-1.8 6.8L6.2 11.3z" fill="currentColor" stroke="none" />
      {handPath.map((d) => <path key={d} d={d} />)}
    </>
  ),
  moneyHand: (
    <>
      <circle cx="14" cy="7" r="4.2" />
      <path d="M15.3 5.6c-.3-.4-.8-.6-1.3-.6-.7 0-1.3.4-1.3 1s.6.8 1.3.9 1.3.4 1.3 1-.6 1-1.3 1c-.5 0-1-.2-1.3-.6" />
      {handPath.map((d) => <path key={d} d={d} />)}
    </>
  ),
  star: (
    <path d="M12 3.5l2.5 5.2 5.7.6-4.3 3.9 1.2 5.6L12 16l-5.1 2.8 1.2-5.6-4.3-3.9 5.7-.6L12 3.5z" fill="currentColor" stroke="none" />
  ),
  starOutline: <path d="M12 3.5l2.5 5.2 5.7.6-4.3 3.9 1.2 5.6L12 16l-5.1 2.8 1.2-5.6-4.3-3.9 5.7-.6L12 3.5z" />,
  pin: (
    <>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0113 0c0 5.4-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.3" fill="currentColor" />
    </>
  ),
  screen: (
    <>
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <path d="M10.5 9.5v5l4-2.5z" fill="currentColor" stroke="none" />
      <path d="M9 21h6M9 3.5a4.5 4.5 0 016 0" />
    </>
  ),
  chat: (
    <>
      <path d="M4 5h11a2 2 0 012 2v5a2 2 0 01-2 2H9l-4 3v-3H4a2 2 0 01-2-2V7a2 2 0 012-2z" />
      <path d="M19 9h1a2 2 0 012 2v5a2 2 0 01-2 2h-1v3l-4-3h-4" />
    </>
  ),
  ticket: (
    <>
      <path d="M3 7.5A1.5 1.5 0 014.5 6h15A1.5 1.5 0 0121 7.5V10a2 2 0 000 4v2.5a1.5 1.5 0 01-1.5 1.5h-15A1.5 1.5 0 013 16.5V14a2 2 0 000-4z" />
      <path d={smallStar} fill="currentColor" stroke="none" />
    </>
  ),
  video: (
    <>
      <rect x="2" y="6" width="14" height="12" rx="2" />
      <path d="M16 10l5-3v10l-5-3" />
      <path d="M7.5 9.5v5l4-2.5z" fill="currentColor" stroke="none" />
    </>
  ),
  signature: (
    <>
      <path d="M3 16c2-4 3.5-9 5.5-9S8 15 10 15s2.5-4.5 4.5-4.5S14 14 16 14s3-2 5-3" />
      <path d="M3 20h18" strokeWidth="1.4" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
  moneyBag: (
    <>
      <path d="M9 3.5h6l-1.6 3.2h-2.8z" />
      <path d="M10.6 6.7C6.5 8.7 4.5 12.5 4.5 15.5a4.5 4.5 0 004.5 4.5h6a4.5 4.5 0 004.5-4.5c0-3-2-6.8-6.1-8.8" />
      <path d={dollar} transform="translate(0 2)" />
    </>
  ),
  userPlus: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c.5-3.5 3.2-5.5 6.5-5.5s6 2 6.5 5.5M18.5 8v6M15.5 11h6" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c.8-4 4-6.5 8-6.5s7.2 2.5 8 6.5" />
    </>
  ),
  people: (
    <>
      <circle cx="8" cy="9" r="3" />
      <circle cx="16" cy="9" r="3" />
      <path d="M2 20c.4-3 2.8-5 6-5s5.6 2 6 5M14.5 15.2c.5-.1 1-.2 1.5-.2 3.2 0 5.6 2 6 5" />
    </>
  ),
  coin: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d={dollar} />
    </>
  ),
  spotlight: (
    <>
      <path d="M4 20h16M8 20l2.5-8h3l2.5 8M12 3v4M5 6l3 3M19 6l-3 3" />
    </>
  ),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  heart: <path d="M12 20.5S3 15 3 9a4.5 4.5 0 019-1 4.5 4.5 0 019 1c0 6-9 11.5-9 11.5z" />,
  tag: (
    <>
      <path d="M3 12V4.5A1.5 1.5 0 014.5 3H12l9 9-9 9z" />
      <circle cx="7.5" cy="7.5" r="1.5" fill="currentColor" />
      <path d="M12.5 10.3l.8 1.6 1.7.2-1.3 1.2.4 1.7-1.6-.9-1.6.9.4-1.7-1.3-1.2 1.7-.2z" fill="currentColor" stroke="none" />
    </>
  ),
  gavel: (
    <>
      <path d="M13 3l8 8-3 3-8-8z" />
      <path d="M11.5 9.5L3 18l3 3 8.5-8.5M12 21h9" />
    </>
  ),
  stopwatch: (
    <>
      <circle cx="12" cy="13.5" r="7.5" />
      <path d="M12 10v3.5l2.5 2.5M10 2.5h4M12 2.5V6" />
    </>
  ),
  trophy: (
    <>
      <path d="M7 4h10v5a5 5 0 01-10 0z" />
      <path d="M7 6H4a3 3 0 003 4M17 6h3a3 3 0 01-3 4M12 14v3M9 17h6v4H9z" />
    </>
  ),
  cash: (
    <>
      <rect x="2" y="7" width="20" height="10" rx="1.5" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M6 10v4M18 10v4" />
    </>
  ),
  truck: (
    <>
      <path d="M2 6h11v10H2zM13 9h4l4 4v3h-8z" />
      <circle cx="6.5" cy="17.5" r="1.8" />
      <circle cx="17" cy="17.5" r="1.8" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="10.5" width="14" height="10" rx="2" />
      <path d="M8 10.5V7a4 4 0 018 0v3.5" />
      <circle cx="12" cy="15.5" r="1.3" fill="currentColor" />
    </>
  ),
  headset: (
    <>
      <path d="M4 15v-3a8 8 0 0116 0v3" />
      <rect x="3" y="14" width="4" height="6" rx="1.5" />
      <rect x="17" y="14" width="4" height="6" rx="1.5" />
      <path d="M19 20c0 1-1.5 2-4 2h-2" />
    </>
  ),
  qr: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <path d="M14 14h3v3h-3zM20 14v3M14 20h3M20 20h1" />
      <path d="M5.5 5.5h2v2h-2zM16.5 5.5h2v2h-2zM5.5 16.5h2v2h-2z" fill="currentColor" stroke="none" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.5 15.5L21 21" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z" />
    </>
  ),
  cheer: (
    <>
      <circle cx="12" cy="9" r="2.6" />
      <path d="M4 5l3.5 6.5h9L20 5M8.5 21v-5.5a3.5 3.5 0 017 0V21" />
    </>
  ),
};

export function Icon({ name, className = "h-7 w-7" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {ICONS[name]}
    </svg>
  );
}

/** Small "Your Star. Your Ticket. Your Moment." style line above each headline. */
export function Eyebrow({ lead, accent }) {
  return (
    <p className="text-sm font-medium text-gray-600">
      {lead} <span className="font-semibold text-brand-greenDark">{accent}</span>
    </p>
  );
}

/** Highlighted words inside body copy. */
export function G({ children }) {
  return <span className="font-semibold text-brand-greenDark">{children}</span>;
}

/** Concentric rings behind the photo, echoing the flyers' background. */
function Rings() {
  return (
    <div
      className="pointer-events-none absolute -right-40 top-10 h-[46rem] w-[46rem] rounded-full opacity-60"
      style={{
        background:
          "repeating-radial-gradient(circle, transparent 0 46px, rgba(67,160,71,0.07) 46px 48px)",
      }}
      aria-hidden
    />
  );
}

/**
 * Two-column hero: copy on the left, a cut-out photo on the right that bleeds to the
 * edge of the screen on large displays and drops below the copy on small ones.
 * With `overlap`, the photo's foot tucks under whatever follows (which should be
 * `relative z-10`); leave it off when the bottom of the photo has something worth seeing.
 */
export function SlideHero({ photo, alt, overlap = false, children }) {
  return (
    <section className="relative">
      <Rings />
      <div className="relative mx-auto max-w-6xl px-6 pt-12 lg:pb-28 lg:pt-16">
        <div className="relative z-10 lg:w-1/2">{children}</div>
      </div>
      <div
        className={`relative mt-8 flex justify-end lg:absolute lg:bottom-0 lg:right-0 lg:mb-0 lg:mt-0 lg:h-full lg:w-[48%] lg:items-end ${
          overlap ? "-mb-20" : "mb-6 lg:pb-6"
        }`}
      >
        <img
          src={photo}
          alt={alt}
          className={`w-[92%] max-w-lg lg:h-auto lg:w-auto lg:max-w-full lg:object-contain lg:object-right-bottom ${
            overlap ? "lg:-mb-24 lg:max-h-[calc(100%+4rem)]" : "lg:max-h-[calc(100%-1.5rem)]"
          }`}
        />
      </div>
    </section>
  );
}

/** Full-width row under the hero; stacks above the photo so it can overlap its foot. */
export function Row({ children, className = "" }) {
  return <div className={`relative z-10 px-4 sm:px-6 ${className}`}>{children}</div>;
}

const stripStyles = {
  green: {
    wrap: "bg-brand-greenDark text-white",
    icon: "text-white",
    divider: "md:border-white/30",
    sub: "text-white/80",
  },
  light: {
    wrap: "border border-brand-border bg-white",
    icon: "text-brand-greenDark",
    divider: "md:border-brand-border",
    sub: "text-gray-500",
  },
  dark: {
    wrap: "bg-brand-ink text-white",
    icon: "text-[#7BD34A]",
    divider: "md:border-white/20",
    sub: "text-white/70",
  },
};

/** Row of trust badges along the bottom of a slide. */
export function FeatureStrip({ items, variant = "green" }) {
  const s = stripStyles[variant];
  return (
    <Row className="pt-6">
      <ul
        className={`mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-5 rounded-2xl px-6 py-5 shadow-md md:grid-cols-4 md:gap-0 ${s.wrap}`}
      >
        {items.map((item, i) => (
          <li
            key={item.title}
            className={`flex items-center gap-3 md:px-5 ${i > 0 ? `md:border-l ${s.divider}` : ""}`}
          >
            <Icon name={item.icon} className={`h-8 w-8 shrink-0 ${s.icon}`} />
            <span className="text-xs font-bold uppercase leading-snug sm:text-sm">
              {item.title}
              {item.sub && (
                <span className={`block text-xs font-medium normal-case ${s.sub}`}>{item.sub}</span>
              )}
            </span>
          </li>
        ))}
      </ul>
    </Row>
  );
}

/** Green icon disc used beside list items. */
export function IconDisc({ name, className = "bg-brand-greenDark text-white", size = "h-14 w-14" }) {
  return (
    <span className={`flex shrink-0 items-center justify-center rounded-full shadow-sm ${size} ${className}`}>
      <Icon name={name} className="h-7 w-7" />
    </span>
  );
}

/** Pill-shaped call-to-action links shown under each slide's copy. */
export function CtaLinks({ primary, secondary }) {
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      <Link
        to={primary.to}
        className="inline-flex items-center gap-2 rounded-full bg-brand-greenDark px-6 py-3 text-base font-semibold text-white shadow-md transition hover:bg-brand-green"
      >
        {primary.label}
        <Icon name="arrow" className="h-4 w-4" />
      </Link>
      {secondary && (
        <Link
          to={secondary.to}
          className="inline-flex items-center rounded-full border-2 border-current px-6 py-3 text-base font-semibold text-brand-charcoal transition hover:border-brand-greenDark hover:text-brand-greenDark"
        >
          {secondary.label}
        </Link>
      )}
    </div>
  );
}
