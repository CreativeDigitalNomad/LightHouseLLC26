import Link from "next/link";
import Lighthouse from "@/components/Lighthouse";

export const metadata = {
  title: "About | The Lightkeeper Group",
  description:
    "Independent real estate consulting. We don't take a side, we read the map and help you pick the route.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-ink-grad pt-16 md:pt-24 pb-20 border-b border-sand-50/10 overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 md:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="eyebrow">About</div>
            <h1 className="mt-4 font-display text-5xl md:text-7xl text-sand-50 leading-[0.98]">
              We&apos;re consultants.{" "}
              <span className="italic text-beam-300">Not flippers.</span>{" "}
              Not agents.
            </h1>
            <p className="mt-7 max-w-xl text-sand-100/85 text-lg leading-relaxed">
              Most of the people advising you on a home sale also stand to make
              money from one specific outcome. The flipper&apos;s incentive is
              cash. The agent&apos;s incentive is listing. Both can be right
              for you. Neither is universally right.
            </p>
            <p className="mt-5 max-w-xl text-sand-100/85 text-lg leading-relaxed">
              We sit on the other side of that table. We don&apos;t buy your
              house and we don&apos;t list it ourselves. We get paid a flat
              consulting fee from the buyer or agent we connect you to,{" "}
              <span className="font-display italic text-beam-200">
                only if the path actually fits
              </span>
              . That&apos;s why our advice doesn&apos;t depend on which path
              you pick.
            </p>
          </div>
          <div className="lg:col-span-5 hidden md:block">
            <div className="relative max-w-sm mx-auto">
              <Lighthouse className="opacity-90" />
            </div>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <h2 className="font-display text-4xl md:text-5xl text-sand-50 leading-[1.05] max-w-3xl">
            How we work
          </h2>

          <div className="mt-14 grid md:grid-cols-3 gap-px bg-sand-50/10 border border-sand-50/10 rounded-sm overflow-hidden">
            {PRINCIPLES.map((p, i) => (
              <div key={p.title} className="bg-ink-900 p-7 md:p-9">
                <div className="font-mono text-[10px] tracking-widest2 uppercase text-beam-300/85">
                  Principle {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-3 font-display text-2xl text-sand-50">
                  {p.title}
                </h3>
                <p className="mt-3 text-sand-100/80 leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage */}
      <section className="py-20 md:py-24 border-y border-sand-50/10 bg-ink-900/40">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <h2 className="font-display text-4xl md:text-5xl text-sand-50 leading-[1.05] max-w-3xl">
            Where we work
          </h2>
          <p className="mt-5 max-w-2xl text-sand-100/75 leading-relaxed">
            We&apos;re anchored in San Antonio with active operations across
            the I-35 corridor. Our buyer network and agent network are local to
            each market, never &ldquo;national&rdquo; teams parachuted in.
          </p>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {MARKETS.map((m) => (
              <div
                key={m.city}
                className="border border-sand-50/15 rounded-sm p-7 bracket-frame"
              >
                <div className="font-mono text-[10px] tracking-widest2 uppercase text-beam-300/85">
                  {m.coords}
                </div>
                <div className="mt-3 font-display text-3xl text-sand-50">
                  {m.city}
                </div>
                <div className="mt-2 font-mono text-[11px] tracking-wider2 uppercase text-sand-300/70">
                  {m.note}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-24 text-center">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <div className="eyebrow">Talk to a Human</div>
          <h2 className="mt-3 font-display text-4xl md:text-5xl text-sand-50">
            Questions before you fill out anything?
          </h2>
          <p className="mt-5 text-sand-100/75 leading-relaxed">
            Call us. Real number, real human, real conversation.
          </p>
          <a
            href={`tel:${process.env.NEXT_PUBLIC_PHONE_E164 || "+12107180076"}`}
            className="mt-8 inline-block font-display text-5xl md:text-6xl text-beam-300 hover:text-beam-200 transition-colors"
          >
            {process.env.NEXT_PUBLIC_PHONE || "210-718-0076"}
          </a>
          <div className="mt-10">
            <Link href="/find-my-path" className="btn-primary">
              Or take the questionnaire →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

const PRINCIPLES = [
  {
    title: "We work for you, not the deal",
    body: "Our consulting fee is the same regardless of which path you take. If neither path is right for you right now, we'll tell you that, and we won't follow up six months later asking if you're ready.",
  },
  {
    title: "We show you the math",
    body: "Every recommendation comes with the underlying numbers and assumptions. If you don't agree with an assumption, we change it and re-run the model. No black boxes.",
  },
  {
    title: "We vet who we connect you to",
    body: "Cash buyers in our network are funded, not wholesalers passing the contract down the line. Agents in our network work the specific zip you're selling in, and we choose them based on close ratio and sale-to-list price for that area, not headshot quality.",
  },
];

const MARKETS = [
  {
    city: "San Antonio",
    coords: "29.4241° N · 98.4936° W",
    note: "Headquartered · 78201–78266",
  },
  {
    city: "Austin",
    coords: "30.2672° N · 97.7431° W",
    note: "Active · 78701–78759",
  },
  {
    city: "Houston",
    coords: "29.7604° N · 95.3698° W",
    note: "Active · Inner Loop & 'burbs",
  },
];
