import { Link } from "react-router-dom";
import photo from "../../assets/hero-auction.webp";
import { BRAND } from "../../brand.js";
import { CtaLinks, FeatureStrip, G, Icon, Row, SlideHero } from "./parts.jsx";

const steps = [
  { icon: "tag", title: "Star lists it", body: "An autographed item is placed for auction." },
  { icon: "gavel", title: "You place your bid", body: "Choose your favourite item and bid for it." },
  { icon: "stopwatch", title: "Auction ends", body: "Keep an eye on the bids until the auction closes." },
  { icon: "trophy", title: "Highest bid wins", body: "Win the item and make it part of your personal collection." },
];

const features = [
  { icon: "shield", title: "Verified & authentic", sub: "100% trusted items." },
  { icon: "lock", title: "Secure bidding", sub: "Safe and easy." },
  { icon: "truck", title: "Fast & safe delivery", sub: "To your doorstep." },
  { icon: "star", title: "Own. Keep. Treasure.", sub: "Your star. Your story." },
];

const site = BRAND.website.replace(/^www\./, "");

export default function AuctionSlide() {
  return (
    <>
      <SlideHero
        photo={photo}
        alt="A smiling fan holding a framed, signed photo of her star, beside the live Star Auction screen in the app"
      >
        <span className="inline-flex items-center gap-2 rounded-full bg-brand-ink py-1.5 pl-1.5 pr-4 text-sm font-extrabold uppercase text-white shadow-md">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-greenDark">
            <Icon name="gavel" className="h-4 w-4" />
          </span>
          Star <span className="-ml-1 text-[#7BD34A]">auction</span>
        </span>
        <h2 className="mt-4 font-black uppercase leading-[0.92] tracking-tight">
          <span className="block text-5xl text-brand-charcoal sm:text-6xl">
            Your star
            <Icon name="starOutline" className="ml-3 inline h-12 w-12 align-top text-brand-gold" />
          </span>
          <span className="block text-5xl text-brand-charcoal sm:text-6xl">signed it.</span>
          <span className="mt-1 block text-5xl text-brand-greenDark sm:text-6xl">Now you</span>
          <span className="block text-5xl text-brand-greenDark sm:text-6xl">can own it!</span>
        </h2>
        <p className="mt-5 max-w-md text-lg text-gray-700">
          Your favourite Star can auction their already-autographed items <G>directly to fans.</G>
        </p>

        <p className="mt-5 inline-flex max-w-md items-center gap-4 rounded-full bg-brand-ink py-3 pl-3 pr-6 text-sm font-extrabold uppercase leading-snug text-white shadow-md">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#7BD34A] text-[#7BD34A]">
            <Icon name="heart" className="h-6 w-6" />
          </span>
          <span>
            More than an autograph. It&rsquo;s a piece of your{" "}
            <span className="text-[#7BD34A]">star&rsquo;s story.</span>
          </span>
        </p>

        <CtaLinks
          primary={{ label: "Browse auctions", to: "/star-auctions" }}
          secondary={{ label: "Create an account", to: "/signup" }}
        />
      </SlideHero>

      <Row>
        <div className="mx-auto max-w-6xl rounded-3xl border border-brand-border bg-white p-6 shadow-xl sm:p-8">
          <span className="inline-block rounded-lg bg-brand-greenDark px-4 py-1.5 text-sm font-extrabold uppercase text-white">
            How it works
          </span>
          <ol className="mt-6 grid grid-cols-2 gap-6 md:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="relative flex flex-col items-center text-center">
                {i < steps.length - 1 && (
                  <span
                    className="absolute left-[calc(50%+3rem)] top-[3.3rem] hidden w-[calc(100%-6rem)] border-t-2 border-dotted border-gray-400 md:block"
                    aria-hidden
                  />
                )}
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-greenDark text-sm font-bold text-white">
                  {i + 1}
                </span>
                <span
                  className={`mt-2 flex h-16 w-16 items-center justify-center rounded-full bg-brand-ink ${
                    s.icon === "trophy" ? "text-brand-gold" : "text-white"
                  }`}
                >
                  <Icon name={s.icon} className="h-8 w-8" />
                </span>
                <p className="mt-3 text-sm font-extrabold uppercase text-brand-charcoal">{s.title}</p>
                <p className="mt-1 text-sm text-gray-600">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </Row>

      <Row className="pt-6">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-5 rounded-3xl bg-brand-ink px-6 py-6 text-white shadow-lg md:grid-cols-3">
          <div className="flex items-center gap-4">
            <Icon name="people" className="h-10 w-10 shrink-0 text-[#7BD34A]" />
            <p className="text-sm font-bold uppercase leading-snug">
              Bigger fan connection. Exclusive experiences.
            </p>
          </div>
          <p className="rounded-2xl border-2 border-[#7BD34A] px-4 py-3 text-center text-base font-extrabold uppercase leading-tight shadow-[0_0_18px_rgba(123,211,74,0.35)]">
            Your bid today,
            <span className="block text-[#7BD34A]">a memory forever!</span>
          </p>
          <div className="flex items-center gap-4">
            <Icon name="cash" className="h-10 w-10 shrink-0 text-[#7BD34A]" />
            <p className="text-sm leading-snug text-white/85">
              <span className="block font-extrabold uppercase text-[#7BD34A]">For stars:</span>
              Turn your autographed memorabilia into value and exclusive fan experiences.
            </p>
          </div>
        </div>
      </Row>

      <Row className="pt-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 rounded-3xl bg-brand-greenDark px-8 py-6 text-white shadow-lg sm:flex-row sm:justify-between md:rounded-full">
          <div className="flex items-center gap-5">
            <Icon name="ticket" className="hidden h-12 w-12 shrink-0 sm:block" />
            <p className="text-3xl font-black uppercase leading-none sm:text-4xl">
              Bid. Win. Own.
              <span className="mt-1 block text-base font-extrabold">
                A piece of <span className="text-brand-gold">the moment.</span>
              </span>
            </p>
          </div>
          <div className="flex flex-col items-center gap-1 rounded-2xl bg-brand-gold px-5 py-3 text-[#1C1C1E]">
            <Link
              to="/star-auctions"
              className="rounded-full bg-[#1C1C1E] px-5 py-2 text-sm font-extrabold uppercase text-brand-gold transition hover:bg-black"
            >
              Join the auction now!
            </Link>
            <a href={`https://${site}`} className="flex items-center gap-1.5 text-sm font-semibold hover:underline">
              <Icon name="globe" className="h-4 w-4" />
              {site}
            </a>
          </div>
        </div>
      </Row>

      <FeatureStrip items={features} variant="light" />
    </>
  );
}
