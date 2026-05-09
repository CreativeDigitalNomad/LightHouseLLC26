import Link from "next/link";
import PathCards from "@/components/PathCards";

export const metadata = {
  title: "The Two Paths: Cash Offer vs Full MLS | Lightkeeper",
  description:
    "Honest, side-by-side comparison of selling for cash vs listing on the MLS. No nudge, no favorite. Just the trade-offs that matter.",
};

export default function PathsPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-ink-grad pt-16 md:pt-24 pb-12 border-b border-sand-50/10">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="eyebrow">The Two Paths</div>
          <h1 className="mt-4 font-display text-5xl md:text-7xl text-sand-50 leading-[0.98] max-w-4xl">
            Cash, MLS, or a{" "}
            <span className="italic text-beam-300">hybrid of both.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-sand-100/80 text-lg leading-relaxed">
            There&apos;s no universally &ldquo;right&rdquo; answer, only the
            answer that fits your timeline, your equity position, and your
            tolerance for showings. Below: the real trade-offs, the real
            numbers, and the situations where each path actually wins.
          </p>
        </div>
      </section>

      {/* Cards */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <PathCards />
        </div>
      </section>

      {/* Pros / Cons real talk */}
      <section className="py-20 md:py-24 border-y border-sand-50/10 bg-ink-900/40">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <h2 className="font-display text-4xl md:text-5xl text-sand-50 leading-[1.05] max-w-3xl">
            The trade-offs, said plainly
          </h2>

          <div className="mt-14 grid gap-12 md:grid-cols-2">
            <ProConCard
              title="Quick Cash Sale"
              tone="cash"
              pros={[
                "Closes in 8–14 days, on a date you choose",
                "No repairs, no staging, no showings",
                "Zero financing-contingency risk, funded buyers only",
                "You can stay up to 3 days after close",
                "Best for inherited homes, distressed properties, fast relocations, divorce sales, behind-on-payments situations",
              ]}
              cons={[
                "Net price is typically 8–14% below an optimized MLS listing",
                "No competitive bidding, you get one number, you negotiate it",
                "Less appropriate for show-ready homes in hot zip codes",
                "Limited buyer pool means slightly less price discovery",
              ]}
            />

            <ProConCard
              title="Full MLS Listing"
              tone="mls"
              pros={[
                "Highest probable sale price, full market exposure",
                "Multiple offers possible in tight inventory markets",
                "Professional photography, staging guidance, full marketing",
                "Buyer pool includes everyone with financing",
                "Best for homes in good condition, 60+ day timelines, sellers who can manage showings",
              ]}
              cons={[
                "74-day average days-on-market (region-dependent)",
                "Showings, open houses, keep-it-clean fatigue",
                "5–6% in agent commissions (split buyer/seller side)",
                "Financing contingency risk, deals can fall apart at the appraisal",
                "Holding costs while listed (mortgage, utilities, insurance, taxes)",
              ]}
            />
          </div>
        </div>
      </section>

      {/* Net-numbers worked example */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="eyebrow">A Worked Example</div>
          <h2 className="mt-3 font-display text-4xl md:text-5xl text-sand-50 leading-[1.05] max-w-3xl">
            Same house. Two paths.{" "}
            <span className="italic text-beam-200">Different math.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-sand-100/75 leading-relaxed">
            Hypothetical 3-bed/2-bath in a mid-tier San Antonio zip, retail
            value around <span className="font-display italic text-beam-200">$320,000</span>,
            in fair-but-livable condition. This is illustrative, your actual
            numbers will differ.
          </p>

          <div className="mt-14 grid gap-px bg-sand-50/10 md:grid-cols-2 border border-sand-50/10 rounded-sm overflow-hidden">
            <ExampleCol
              title="Cash Path"
              rows={[
                ["Cash offer", "$278,000"],
                ["Service fee (5%)", "−$13,900"],
                ["Repairs", "−$0"],
                ["Holding costs", "−$0"],
                ["Free local move", "+included"],
              ]}
              total={["Net to seller, day 14", "$264,100"]}
            />
            <ExampleCol
              title="MLS Path"
              rows={[
                ["Listing price", "$329,000"],
                ["Sells at (avg)", "$316,000"],
                ["Agent commission (5.5%)", "−$17,380"],
                ["Pre-list repairs", "−$6,500"],
                ["Holding costs (74 DOM)", "−$5,800"],
                ["Closing costs", "−$3,200"],
              ]}
              total={["Net to seller, day ~95", "$283,120"]}
            />
          </div>

          <p className="mt-6 text-sand-100/70 text-sm max-w-3xl leading-relaxed">
            Difference: about <span className="font-display italic text-beam-200">$19,000</span> in
            favor of MLS, but at the cost of 80+ extra days, ~$6,500 out-of-pocket
            for repairs, and the risk of a deal falling through. Whether
            that&apos;s worth it depends on whether you have those days, that
            cash, and that risk tolerance.
          </p>
        </div>
      </section>

      {/* When each fits */}
      <section className="py-20 md:py-28 border-t border-sand-50/10">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <h2 className="font-display text-4xl md:text-5xl text-sand-50 leading-[1.05] max-w-3xl">
            Which path actually fits which situation
          </h2>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <FitCard
              label="Cash usually wins when…"
              items={[
                "You need to close in under 30 days (relocation, divorce, foreclosure timeline)",
                "The property has condition issues you don't want to fix or pay to fix",
                "You've inherited the property and live out of state",
                "You can't manage showings (medical, work, life)",
                "You've already bought the next house and are paying two mortgages",
                "You want a single, certain number, not a range",
              ]}
            />
            <FitCard
              label="Listing usually wins when…"
              items={[
                "Property is show-ready or close to it",
                "You have 60+ days and don't need the equity right now",
                "You're in a hot zip code with low inventory",
                "You can absorb 1–3 weekends of showings",
                "You have $3–10K to invest in pre-list prep",
                "Maximizing gross sale price is your top priority",
              ]}
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <h2 className="font-display text-4xl md:text-5xl text-sand-50">
            Still on the fence?
          </h2>
          <p className="mt-5 text-sand-100/75 leading-relaxed">
            That&apos;s normal. Take the 90-second questionnaire, we&apos;ll
            tell you which path the math points to, and why.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link href="/find-my-path" className="btn-primary">
              Find My Path →
            </Link>
            <Link href="/cash-offer" className="btn-ghost">
              Cash Offer Details
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function ProConCard({
  title,
  tone,
  pros,
  cons,
}: {
  title: string;
  tone: "cash" | "mls";
  pros: string[];
  cons: string[];
}) {
  return (
    <div className="bracket-frame border border-sand-50/15 bg-ink-800/30 p-7 md:p-9 rounded-sm">
      <div className="eyebrow">{tone === "cash" ? "Path 01" : "Path 02"}</div>
      <h3 className="mt-3 font-display text-3xl text-sand-50">{title}</h3>

      <div className="mt-7">
        <div className="font-mono text-[10px] tracking-widest2 uppercase text-beam-300/85 mb-3">
          What you get
        </div>
        <ul className="space-y-2.5">
          {pros.map((p) => (
            <li key={p} className="flex items-start gap-3 text-sand-100/90 leading-relaxed">
              <span className="mt-2 inline-block w-2.5 h-px bg-beam-300/70 shrink-0" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </div>

      <hr className="hr-dotted my-7" />

      <div>
        <div className="font-mono text-[10px] tracking-widest2 uppercase text-sand-300/70 mb-3">
          What you give up
        </div>
        <ul className="space-y-2.5">
          {cons.map((c) => (
            <li key={c} className="flex items-start gap-3 text-sand-100/75 leading-relaxed">
              <span className="mt-2 inline-block w-2.5 h-px bg-sand-300/40 shrink-0" />
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function ExampleCol({
  title,
  rows,
  total,
}: {
  title: string;
  rows: [string, string][];
  total: [string, string];
}) {
  return (
    <div className="bg-ink-900 p-8">
      <div className="font-display text-2xl text-sand-50">{title}</div>
      <ul className="mt-6 space-y-3">
        {rows.map(([k, v]) => (
          <li
            key={k}
            className="flex justify-between items-baseline text-sand-100/85"
          >
            <span>{k}</span>
            <span className="font-mono tabular-nums text-sand-50">{v}</span>
          </li>
        ))}
      </ul>
      <hr className="hr-dotted my-5" />
      <div className="flex justify-between items-baseline">
        <span className="font-mono text-[11px] tracking-widest2 uppercase text-beam-300/85">
          {total[0]}
        </span>
        <span className="font-display text-2xl text-beam-200">{total[1]}</span>
      </div>
    </div>
  );
}

function FitCard({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="border border-sand-50/15 rounded-sm p-7 md:p-9">
      <div className="font-display text-2xl text-sand-50">{label}</div>
      <ul className="mt-5 space-y-3">
        {items.map((it) => (
          <li
            key={it}
            className="flex items-start gap-3 text-sand-100/85 leading-relaxed"
          >
            <span className="mt-2 inline-block w-3 h-px bg-beam-300/70 shrink-0" />
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
