import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import TicketSlide from "../components/landing/TicketSlide.jsx";
import StarPageSlide from "../components/landing/StarPageSlide.jsx";
import AgentSlide from "../components/landing/AgentSlide.jsx";
import AuctionSlide from "../components/landing/AuctionSlide.jsx";
import VerifySlide from "../components/landing/VerifySlide.jsx";
import { Icon } from "../components/landing/parts.jsx";

const SLIDE_MS = 30_000;

const SLIDES = [
  { key: "tickets", label: "Buy your event ticket", Component: TicketSlide },
  { key: "star-page", label: "Get your ticket from your star's page", Component: StarPageSlide },
  { key: "agents", label: "Sell tickets, earn commission", Component: AgentSlide },
  { key: "auction", label: "Star auction", Component: AuctionSlide },
  { key: "verify", label: "Verify an autograph", Component: VerifySlide },
];

const roles = [
  {
    title: "Celebrities",
    description:
      "Claim your sector, share autographs directly with fans, and go live whenever you want to connect.",
    to: "/celebrities",
  },
  {
    title: "Fans",
    description:
      "Request autographs from the celebrities you follow, collect what they share, and tune into their streams.",
    to: "/signup?role=fan",
  },
  {
    title: "Agents",
    description:
      "Bring concerts onto the platform and link the celebrities performing at each event.",
    to: "/concerts",
  },
  {
    title: "Managers",
    description:
      "Onboard the artists and celebrities you represent, and manage their presence on My Autograph.",
    to: "/signup?role=manager",
  },
];

function ArrowButton({ direction, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "prev" ? "Previous slide" : "Next slide"}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-border bg-white text-brand-charcoal shadow-sm transition hover:border-brand-greenDark hover:text-brand-greenDark"
    >
      <Icon name="arrow" className={`h-5 w-5 ${direction === "prev" ? "rotate-180" : ""}`} />
    </button>
  );
}

export default function Landing() {
  // ?slide=<key> (e.g. ?slide=auction) opens the page on that slide, for links from flyers and posts.
  const [searchParams] = useSearchParams();
  const [index, setIndex] = useState(() =>
    Math.max(0, SLIDES.findIndex((s) => s.key === searchParams.get("slide")))
  );
  // Bumped whenever the countdown restarts, so the progress bar restarts with it.
  const [run, setRun] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setIndex((i) => (i + 1) % SLIDES.length), SLIDE_MS);
    return () => clearTimeout(timer);
  }, [index, run]);

  // The slides are stacked in one grid cell; the frame animates to the height of the
  // active one so shorter slides don't leave a gap above the controls.
  const slideRefs = useRef([]);
  const [height, setHeight] = useState();
  useLayoutEffect(() => {
    const el = slideRefs.current[index];
    if (!el) return undefined;
    const measure = () => setHeight(el.offsetHeight);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [index]);

  const goTo = (i) => {
    setIndex((i + SLIDES.length) % SLIDES.length);
    setRun((r) => r + 1);
  };

  return (
    <div className="overflow-hidden">
      <section
        className="bg-white pb-12"
        aria-roledescription="carousel"
        aria-label="What you can do on My Autograph"
      >
        <div
          className="grid overflow-hidden transition-[height] duration-700 ease-in-out motion-reduce:transition-none"
          style={{ height }}
        >
          {SLIDES.map(({ key, label, Component }, i) => {
            const active = i === index;
            return (
              <div
                key={key}
                ref={(el) => (slideRefs.current[i] = el)}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${SLIDES.length}: ${label}`}
                aria-hidden={!active}
                inert={active ? undefined : ""}
                className={`self-start pb-3 [grid-area:1/1] transition-opacity duration-700 motion-reduce:transition-none ${
                  active ? "z-10 opacity-100" : "pointer-events-none z-0 opacity-0"
                }`}
              >
                <Component />
              </div>
            );
          })}
        </div>

        <div className="relative z-20 mx-auto mt-6 flex max-w-6xl items-center justify-center gap-4 px-6">
          <ArrowButton direction="prev" onClick={() => goTo(index - 1)} />
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-2">
              {SLIDES.map((s, i) => (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Show slide ${i + 1}: ${s.label}`}
                  aria-current={i === index ? "true" : undefined}
                  className={`h-2.5 rounded-full transition-all ${
                    i === index ? "w-8 bg-brand-greenDark" : "w-2.5 bg-gray-300 hover:bg-gray-400"
                  }`}
                />
              ))}
            </div>
            <div className="h-1 w-40 overflow-hidden rounded-full bg-gray-200" aria-hidden>
              <div
                key={`${index}-${run}`}
                className="h-full origin-left bg-brand-greenDark"
                style={{ animation: `slide-progress ${SLIDE_MS}ms linear forwards` }}
              />
            </div>
          </div>
          <ArrowButton direction="next" onClick={() => goTo(index + 1)} />
        </div>
      </section>

      {/* Ecosystem */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center text-2xl font-semibold text-brand-charcoal">
            Built for every part of the ecosystem
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {roles.map((role) => (
              <Link
                key={role.title}
                to={role.to}
                className="card block transition-shadow hover:-translate-y-0.5 hover:shadow-md"
              >
                <h3 className="text-lg font-semibold text-brand-green">{role.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{role.description}</p>
                <span className="mt-4 inline-block text-sm font-medium text-brand-charcoal">
                  Enter this sector
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
