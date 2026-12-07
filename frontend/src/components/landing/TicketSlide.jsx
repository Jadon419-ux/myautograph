import { Link } from "react-router-dom";
import photo from "../../assets/landing-hero.webp";
import { BRAND } from "../../brand.js";
import { CtaLinks, Eyebrow, Icon, Row, SlideHero } from "./parts.jsx";

const ticketSources = [
  { eyebrow: "From", title: "The event planner", to: "/concerts", circle: "bg-brand-greenDark text-white", icon: "calendar" },
  { eyebrow: "From", title: "Approved ticketing agents", to: "/concerts", circle: "bg-brand-gold text-[#1C1C1E]", icon: "hand" },
  { eyebrow: "Directly from", title: "Your attending star", to: "/celebrities", circle: "bg-brand-purple text-white", icon: "star" },
];

const comfortZones = [
  { accent: "Be there", rest: "physically", body: "Feel the energy. Live the moment.", circle: "bg-brand-greenDark", accentColor: "text-brand-greenDark", icon: "pin" },
  { accent: "Watch online", rest: "via your favourite streaming", body: "Enjoy from anywhere in the world.", circle: "bg-brand-purple", accentColor: "text-brand-purple", icon: "screen" },
  { accent: "Comment &", rest: "interact live!", body: "Share your thoughts. Be part of the conversation!", circle: "bg-brand-gold", accentColor: "text-[#D99A00]", icon: "chat" },
];

const site = BRAND.website.replace(/^www\./, "");

function TicketBadge() {
  return (
    <span className="relative ml-3 inline-flex -rotate-12 items-center align-middle" aria-hidden>
      <span className="absolute -right-4 -top-5 flex gap-1 text-brand-greenDark">
        <span className="block h-3 w-0.5 rotate-[-30deg] rounded bg-current" />
        <span className="block h-3 w-0.5 rounded bg-current" />
        <span className="block h-3 w-0.5 rotate-[30deg] rounded bg-current" />
      </span>
      <span className="flex h-14 w-20 items-center justify-center rounded-lg bg-brand-greenDark text-white shadow-lg sm:h-20 sm:w-28">
        <Icon name="star" className="h-8 w-8 sm:h-11 sm:w-11" />
      </span>
    </span>
  );
}

export default function TicketSlide() {
  return (
    <>
      <SlideHero
        overlap
        photo={photo}
        alt="A smiling fan pointing at the My Autograph app on his phone, ready to get his ticket"
      >
        <Eyebrow lead="Your Star. Your Ticket." accent="Your Moment." />
        <h1 className="mt-4 font-black uppercase leading-[0.9] tracking-tight">
          <span className="block text-4xl text-brand-charcoal sm:text-5xl">Buy your</span>
          <span className="block text-6xl text-brand-greenDark sm:text-8xl">
            Event
            <TicketBadge />
          </span>
          <span className="block text-6xl text-brand-charcoal sm:text-8xl">Ticket</span>
        </h1>

        <div className="mt-6 inline-block rounded-full bg-brand-greenDark px-5 py-2.5 text-sm font-bold uppercase text-white shadow-md sm:text-base">
          Get your event ticket — <span className="text-brand-gold">3 easy ways!</span>
        </div>

        <ul className="mt-5 space-y-3">
          {ticketSources.map((s) => (
            <li key={s.title}>
              <Link
                to={s.to}
                className="group flex max-w-md items-center gap-4 rounded-2xl border border-brand-border bg-white p-3 pr-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <span className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full ${s.circle}`}>
                  <Icon name={s.icon} className="h-8 w-8" />
                </span>
                <span className="border-l border-brand-border pl-4">
                  <span className="block text-sm font-bold uppercase text-brand-greenDark">{s.eyebrow}</span>
                  <span className="block text-lg font-extrabold uppercase leading-tight text-brand-charcoal">
                    {s.title}
                  </span>
                </span>
                <span className="ml-auto text-brand-greenDark opacity-0 transition group-hover:opacity-100">→</span>
              </Link>
            </li>
          ))}
        </ul>

        <CtaLinks
          primary={{ label: "Get your ticket", to: "/concerts" }}
          secondary={{ label: "Create an account", to: "/signup" }}
        />
      </SlideHero>

      {/* Choose your comfort zone */}
      <Row>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 rounded-3xl border border-brand-border bg-white p-6 shadow-xl sm:p-8 md:grid-cols-4 md:gap-0">
          <div className="md:pr-6">
            <h2 className="text-2xl font-black uppercase leading-tight text-brand-charcoal">
              Choose your
              <span className="block text-brand-greenDark">comfort zone.</span>
            </h2>
            <span className="mt-2 block h-1 w-20 rounded-full bg-brand-greenDark" />
            <p className="mt-3 text-sm text-gray-600">
              Get your ticket and choose how you want to experience the event:
            </p>
          </div>
          {comfortZones.map((z) => (
            <div
              key={z.accent}
              className="flex flex-col items-center text-center md:border-l md:border-brand-border md:px-6"
            >
              <span className={`flex h-20 w-20 items-center justify-center rounded-full text-white shadow-md ${z.circle}`}>
                <Icon name={z.icon} className="h-9 w-9" />
              </span>
              <p className={`mt-4 text-sm font-extrabold uppercase ${z.accentColor}`}>{z.accent}</p>
              <p className="text-sm font-extrabold uppercase text-brand-charcoal">{z.rest}</p>
              <p className="mt-2 text-sm text-gray-600">{z.body}</p>
            </div>
          ))}
        </div>
      </Row>

      {/* Bottom banner */}
      <Row className="pt-6">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-6 rounded-3xl bg-brand-greenDark px-8 py-6 text-white shadow-lg md:grid-cols-2 md:rounded-full">
          <div className="flex items-center gap-5">
            <span className="flex h-14 w-20 shrink-0 items-center justify-center rounded-lg bg-white text-[#1C1C1E]">
              <Icon name="ticket" className="h-9 w-9" />
            </span>
            <p className="border-l border-white/40 pl-5 text-sm font-bold uppercase leading-snug sm:text-base">
              Choose your source.
              <span className="block font-semibold">Get your ticket from your</span>
              <span className="block text-brand-gold">comfort zone.</span>
            </p>
          </div>
          <div className="md:border-l md:border-white/40 md:pl-8">
            <p className="text-base font-extrabold uppercase sm:text-lg">Be there physically or online</p>
            <p className="text-xs font-semibold uppercase text-white/85 sm:text-sm">
              Via your favourite streaming and commenting!
            </p>
            <a href={`https://${site}`} className="mt-2 inline-block text-sm font-semibold text-brand-gold hover:underline">
              {site}
            </a>
          </div>
        </div>
      </Row>
    </>
  );
}
