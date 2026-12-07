import { Link } from "react-router-dom";
import photo from "../../assets/hero-agent.webp";
import { Eyebrow, FeatureStrip, G, Icon, IconDisc, Row, SlideHero } from "./parts.jsx";

const steps = [
  { icon: "userPlus", title: "Register", body: "as a Ticket Agent." },
  { icon: "shield", title: "Get approved", body: "by an Event Planner or Star." },
  { icon: "ticket", title: "Sell", body: "their event tickets to your network." },
  { icon: "coin", title: "Earn commission", body: "on every ticket you sell." },
];

const features = [
  { icon: "shield", title: "Trusted platform" },
  { icon: "lock", title: "Safe & secure transactions" },
  { icon: "headset", title: "Dedicated agent support" },
  { icon: "star", title: "Grow your income.", sub: "Grow your future." },
];

const signupAsAgent = "/signup?role=sales_agent";

export default function AgentSlide() {
  return (
    <>
      <SlideHero
        photo={photo}
        alt="A ticket agent celebrating at her desk as sales come in on her phone"
      >
        <Eyebrow lead="Your Star. Your Ticket." accent="Your Moment." />
        <h2 className="mt-4 font-black uppercase leading-[0.9] tracking-tight">
          <span className="block text-4xl text-brand-charcoal sm:text-5xl">Sell tickets.</span>
          <span className="block text-7xl text-brand-greenDark sm:text-8xl">
            Earn
            <span className="ml-4 inline-flex h-16 w-16 -rotate-6 items-center justify-center rounded-full bg-brand-greenDark align-middle text-white sm:h-20 sm:w-20">
              <Icon name="moneyBag" className="h-9 w-9 sm:h-11 sm:w-11" />
            </span>
          </span>
          <span className="block text-5xl text-brand-charcoal sm:text-6xl">Commission.</span>
        </h2>

        <p className="mt-6 inline-block rounded-xl bg-brand-greenDark px-5 py-3 text-lg font-extrabold uppercase leading-tight text-white shadow-md">
          Turn your network
          <span className="block">
            into an <span className="text-brand-gold">opportunity.</span>
          </span>
        </p>

        <div className="mt-6 flex max-w-md items-center gap-3">
          <span className="text-sm font-extrabold uppercase text-brand-greenDark">How it works</span>
          <span className="h-px flex-1 bg-brand-border" />
        </div>
        <ol className="mt-3 max-w-md space-y-2.5">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="flex items-center gap-4 rounded-2xl border border-brand-border bg-white p-3 shadow-sm"
            >
              <IconDisc name={s.icon} size="h-12 w-12" />
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-greenDark text-sm font-bold text-white">
                {i + 1}
              </span>
              <p className="text-sm leading-snug text-gray-700">
                <span className="font-extrabold uppercase text-brand-charcoal">{s.title}</span> {s.body}
              </p>
            </li>
          ))}
        </ol>
      </SlideHero>

      <Row>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-6 rounded-3xl border border-brand-border bg-white p-6 shadow-xl md:grid-cols-[1.4fr_1fr] md:p-8">
          <div className="flex items-center gap-5">
            <Icon name="people" className="h-14 w-14 shrink-0 text-brand-greenDark" />
            <p className="text-base leading-relaxed text-gray-700">
              Now Ticket Organizers and Stars can sell more tickets to more people and{" "}
              <G>make more money</G> by leveraging experienced Agent Platforms.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 md:border-l md:border-brand-border md:pl-6">
            {[
              { icon: "spotlight", a: "Bigger reach.", b: "More tickets." },
              { icon: "moneyHand", a: "More sales.", b: "More money." },
            ].map((x) => (
              <div key={x.a} className="flex flex-col items-center text-center">
                <IconDisc name={x.icon} size="h-20 w-20" className="bg-brand-ink text-[#7BD34A]" />
                <p className="mt-3 text-sm font-extrabold uppercase leading-tight text-brand-charcoal">
                  {x.a}
                  <span className="block text-brand-greenDark">{x.b}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </Row>

      <Row className="pt-6">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-6 rounded-3xl bg-brand-greenDark px-8 py-6 text-white shadow-lg md:grid-cols-[auto_auto_1fr] md:rounded-full">
          <p className="text-lg font-extrabold uppercase leading-tight">
            Register. Get approved.
            <span className="block text-4xl font-black text-brand-gold">Start selling!</span>
          </p>
          <Link
            to={signupAsAgent}
            aria-label="Register as a ticket agent"
            className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#1C1C1E] shadow-md transition hover:scale-105"
          >
            <Icon name="arrow" className="h-8 w-8" />
          </Link>
          <div className="flex items-center gap-4 md:border-l md:border-white/40 md:pl-8">
            <Icon name="ticket" className="h-10 w-10 shrink-0" />
            <p className="text-sm font-bold uppercase leading-snug">
              Be part of the experience.
              <span className="block">
                Be part of the <span className="text-brand-gold">success.</span>
              </span>
            </p>
          </div>
        </div>
      </Row>

      <FeatureStrip items={features} variant="light" />
    </>
  );
}
