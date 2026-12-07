import photo from "../../assets/hero-star-page.webp";
import { CtaLinks, Eyebrow, FeatureStrip, G, Icon, IconDisc, Row, SlideHero } from "./parts.jsx";

const perks = [
  {
    icon: "ticket",
    body: (
      <>
        <G>Buy your event ticket</G> directly from your star&rsquo;s My Autograph page.
      </>
    ),
  },
  {
    icon: "video",
    body: (
      <>
        For a small extra fee, you can also watch your star&rsquo;s <G>exclusive dedicated version</G> of
        the event livestream — from the beginning to the end, like your star backstage and all of the event.
      </>
    ),
  },
  {
    icon: "signature",
    body: (
      <>
        Get your personal attendant <G>autograph</G> from the star as a dedicated fan.
      </>
    ),
  },
];

const features = [
  { icon: "shield", title: "Safe & secure ticket purchase" },
  { icon: "video", title: "Exclusive star experience" },
  { icon: "signature", title: "Personal attendant autograph" },
  { icon: "moneyBag", title: "Stars earn more from dedicated fans" },
];

export default function StarPageSlide() {
  return (
    <>
      <SlideHero
        photo={photo}
        alt="A star in sunglasses holding up his My Autograph page with a Get Ticket button and his exclusive livestream"
      >
        <Eyebrow lead="Your Star. Your Ticket." accent="Your Moment." />
        <h2 className="mt-4 font-black uppercase leading-[0.95] tracking-tight">
          <span className="block text-5xl text-brand-charcoal sm:text-6xl">Your star</span>
          <span className="block text-4xl text-brand-greenDark sm:text-5xl">is attending?</span>
          <span className="mt-3 block text-3xl text-brand-charcoal sm:text-[2.6rem]">
            Get your ticket from their page!
            <Icon name="star" className="ml-2 inline h-8 w-8 align-baseline text-brand-greenDark" />
          </span>
        </h2>
        <span className="mt-4 block h-1 w-28 rounded-full bg-brand-greenDark" />

        <ul className="mt-6 max-w-lg divide-y divide-dashed divide-gray-300 rounded-2xl border border-brand-border bg-white px-5 shadow-sm">
          {perks.map((p) => (
            <li key={p.icon} className="flex items-center gap-4 py-4">
              <IconDisc name={p.icon} />
              <p className="text-[0.95rem] leading-snug text-gray-700">{p.body}</p>
            </li>
          ))}
        </ul>

        <CtaLinks
          primary={{ label: "Find your star", to: "/celebrities" }}
          secondary={{ label: "See upcoming events", to: "/concerts" }}
        />
      </SlideHero>

      <Row>
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 rounded-full border-2 border-brand-green bg-brand-ink px-8 py-5 text-white shadow-xl sm:flex-row sm:justify-center sm:gap-6 max-sm:rounded-3xl">
          <span className="flex items-center gap-3 text-lg font-extrabold uppercase">
            <Icon name="ticket" className="h-8 w-8 text-[#7BD34A]" />
            Watch the main event
          </span>
          <span className="text-4xl font-black text-brand-gold" aria-hidden>+</span>
          <span className="text-center text-lg font-extrabold uppercase leading-tight sm:border-l sm:border-white/30 sm:pl-6 sm:text-left">
            Follow your star
            <span className="block text-[#7BD34A]">exclusively</span>
          </span>
        </div>
      </Row>

      <Row className="pt-8">
        <div className="mx-auto flex max-w-6xl items-center justify-center gap-6 text-center">
          <span className="hidden h-20 w-20 items-center justify-center rounded-full border-2 border-brand-charcoal text-brand-greenDark sm:flex">
            <Icon name="ticket" className="h-10 w-10" />
          </span>
          <p className="text-2xl font-black uppercase leading-tight text-brand-charcoal sm:text-4xl">
            If your star is there…
            <span className="block text-brand-greenDark">You can be there too!</span>
          </p>
          <Icon name="cheer" className="hidden h-16 w-16 text-brand-greenDark sm:block" />
        </div>
      </Row>

      <FeatureStrip items={features} variant="green" />
    </>
  );
}
