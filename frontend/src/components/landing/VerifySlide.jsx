import photo from "../../assets/hero-verify.webp";
import { BRAND } from "../../brand.js";
import { CtaLinks, FeatureStrip, G, Icon, IconDisc, Row, SlideHero } from "./parts.jsx";

const points = [
  {
    icon: "qr",
    body: (
      <>
        Scan the <G>QR code</G> or use the verification link.
      </>
    ),
  },
  {
    icon: "shield",
    body: (
      <>
        My Autograph allows you to check whether the autograph has been <G>recorded and verified</G> by
        the Star.
      </>
    ),
  },
  {
    icon: "user",
    body: (
      <>
        You can see the <G>registered information</G> connected to the autograph — including the fan it
        was originally given to, where applicable.
      </>
    ),
  },
];

const trust = [
  { icon: "shield", title: "100% authentic", sub: "Verified by the Star." },
  { icon: "lock", title: "Secure & trusted", sub: "Your proof. Always safe." },
  { icon: "people", title: "Transparent & connected", sub: "The story stays with it." },
];

const footer = [
  { icon: "shield", title: "Real autographs.", sub: "Real proof." },
  { icon: "qr", title: "Scan. Check.", sub: "Be sure." },
  { icon: "people", title: "Powered by Stars.", sub: "Trusted by Fans." },
  { icon: "globe", title: BRAND.website.replace(/^www\./, ""), sub: "Verify anywhere." },
];

export default function VerifySlide() {
  return (
    <>
      <SlideHero
        photo={photo}
        alt="A doubtful fan holding a framed signed photo, checking it with the My Autograph verification screen on his phone"
      >
        <h2 className="font-black uppercase leading-[0.92] tracking-tight">
          <span className="block text-5xl text-brand-charcoal sm:text-6xl">Not sure</span>
          <span className="block text-5xl text-brand-charcoal sm:text-6xl">
            it&rsquo;s <span className="text-brand-greenDark">real?</span>
            <Icon name="search" className="ml-3 inline h-12 w-12 align-top text-brand-greenDark" />
          </span>
          <span className="mt-3 block text-4xl text-brand-charcoal sm:text-5xl">Check it with</span>
          <span className="block text-4xl text-brand-greenDark sm:text-5xl">My Autograph.</span>
        </h2>
        <p className="mt-5 max-w-md text-lg text-gray-700">
          Found or received a claimed autograph from a <G>Star</G>?
        </p>

        <ul className="mt-4 max-w-lg divide-y divide-dashed divide-gray-300">
          {points.map((p) => (
            <li key={p.icon} className="flex items-center gap-4 py-3.5">
              <IconDisc name={p.icon} />
              <p className="text-[0.95rem] leading-snug text-gray-700">{p.body}</p>
            </li>
          ))}
        </ul>

        <CtaLinks primary={{ label: "Verify an autograph", to: "/verify" }} />
      </SlideHero>

      <Row>
        <ul className="mx-auto grid max-w-6xl grid-cols-1 gap-4 rounded-3xl bg-brand-ink px-6 py-5 text-white shadow-xl sm:grid-cols-3 sm:gap-0">
          {trust.map((t, i) => (
            <li key={t.title} className={`flex items-center gap-3 sm:px-5 ${i ? "sm:border-l sm:border-white/20" : ""}`}>
              <Icon name={t.icon} className="h-9 w-9 shrink-0 text-[#7BD34A]" />
              <span className="text-sm font-extrabold uppercase leading-tight">
                {t.title}
                <span className="block text-xs font-medium normal-case text-white/70">{t.sub}</span>
              </span>
            </li>
          ))}
        </ul>
      </Row>

      <Row className="pt-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 overflow-hidden rounded-3xl bg-gradient-to-r from-brand-ink via-[#123018] to-[#1B5E20] px-8 py-8 text-white shadow-lg">
          <p className="text-2xl font-black uppercase leading-tight sm:text-4xl">
            Don&rsquo;t just trust the signature.
            <span className="block text-[#7BD34A]">Verify the story behind it.</span>
            <span className="mt-2 block h-1 w-48 rounded-full bg-[#7BD34A]" />
          </p>
          <span className="hidden h-28 w-28 shrink-0 items-center justify-center rounded-3xl border-2 border-[#7BD34A] text-[#7BD34A] shadow-[0_0_30px_rgba(123,211,74,0.45)] md:flex">
            <Icon name="shield" className="h-16 w-16" />
          </span>
        </div>
      </Row>

      <FeatureStrip items={footer} variant="dark" />
    </>
  );
}
