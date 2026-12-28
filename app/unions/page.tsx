import type { Metadata } from "next";
import Link from "next/link";
import { ogImage } from "../components/ogAssets";
import { SiteNav } from "../components/SiteNav";
import { MarketingFooter } from "../components/MarketingFooter";
import { UnionPricing } from "./UnionPricing";

const DESCRIPTION =
  "Union dues rules, CBA wage scales, and Taft-Hartley fringe " +
  "reports. Built for " +
  "unionized employers and prevailing-wage contractors.";

export const metadata: Metadata = {
  title: "Union & Labor Compliance | Hello SaaSy",
  description: DESCRIPTION,
  alternates: {
    canonical: "https://hellosaasy.ai/unions",
  },
  openGraph: {
    title: "Union & Labor Compliance | Hello SaaSy",
    description: DESCRIPTION,
    url: "https://hellosaasy.ai/unions",
    siteName: "Hello SaaSy",
    type: "website",
    images: [ogImage("home")],
  },
  twitter: {
    card: "summary_large_image",
    title: "Union & Labor Compliance | Hello SaaSy",
    description: DESCRIPTION,
    images: [ogImage("home").url],
  },
};

/** One compliance job the add-on takes off the payroll desk. */
interface UnionCapability {
  title: string;
  body: string;
  detail: string;
}

const CAPABILITIES: UnionCapability[] = [
  {
    title: "Dues rules and checkoff authorizations",
    body:
      "Flat amount, percent of wages, or cents-per-hour rules for each local, with a signed authorization recorded for each member. Calculating dues from pay depends on payroll runs, which are coming to Scale.",
    detail: "Authorizations recorded and revocable per member",
  },
  {
    title: "CBA wage scales and retro pay",
    body:
      "Classification rates and apprentice steps for each local, and retroactive pay differences computed from the hours you enter when a new agreement lands mid-period.",
    detail: "Retro pay from your hours, in one pass",
  },
  {
    title: "Taft-Hartley fringe, remitted per fund",
    body:
      "Health & welfare, pension, and apprenticeship contributions calculated from the hours you enter and reported per trust fund. Each fund gets its own remittance report, not a lump you have to split by hand.",
    detail: "Per-fund remittance reports (CSV and PDF)",
  },
  {
    title: "NACHA files for fringe funds",
    body:
      "Fringe fund payments move as ACH payment files you upload to your own bank. SaaSy never touches the money. You keep control of every disbursement.",
    detail: "Your bank, your accounts, your sign-off",
  },
];

const FAQ_ITEMS = [
  {
    q: "Does SaaSy hold or move the money?",
    a: "No. SaaSy calculates fringe contributions from your hours and generates the NACHA files for the fund payments; you upload them to your own bank and approve every disbursement. The money never passes through us.",
  },
  {
    q: "We have multiple CBAs across trades. Does that work?",
    a: "Yes. Each local carries its own classifications, wage rates, fringe schedules, and dues rules, and members are assigned to their local and classification.",
  },
  {
    q: "We've run dues on the same desktop program for 20 years. How does our data get in?",
    a: "You don't retype anything. Send us whatever your current system exports (a spreadsheet, a report, anything that prints to CSV) and we load your member roster, classifications, dues rules, and authorization records for you during onboarding. You review the loaded roster against your own records before you rely on it.",
  },
];

export default function UnionsPage(): React.ReactElement {
  return (
    <div className="min-h-screen bg-saasy-dark">
      <SiteNav />

      {/* ─────────────────── Hero ─────────────────── */}
      <header
        className="hero-gradient relative overflow-hidden
          pt-32 pb-16 sm:pt-40 sm:pb-20"
      >
        <div className="mx-auto max-w-4xl px-6 text-center">
          <div
            className="mb-8 inline-flex items-center gap-2
              rounded-full border border-saasy-pink/20
              bg-saasy-pink/5 px-4 py-1.5"
          >
            <span className="h-2 w-2 rounded-full bg-saasy-pink" />
            <span className="text-sm text-saasy-pink-soft">
              Union &amp; Labor Compliance add-on
            </span>
          </div>
          <h1
            className="text-4xl leading-[1.1] font-extrabold
              tracking-tight text-white sm:text-6xl"
          >
            Dues and fringe without the{" "}
            <span className="accent-word">Sunday spreadsheet</span>
          </h1>
          <p
            className="mx-auto mt-6 max-w-2xl text-lg
              leading-relaxed text-saasy-muted sm:text-xl"
          >
            Dues checkoff rules, CBA wage scales, and Taft-Hartley
            fringe from the hours you enter. For the employers and contractors who remit, and
            the locals who have to reconcile what arrives.
          </p>
          <div
            className="mt-10 flex flex-col items-center
              justify-center gap-4 sm:flex-row"
          >
            <a
              href="https://app.hellosaasy.ai/contact-sales?topic=union-add-on"
              className="inline-flex rounded-full bg-saasy-rose
                px-8 py-4 text-base font-semibold text-white
                transition-colors hover:bg-saasy-rose-bright"
            >
              Talk to sales
            </a>
            <Link
              href="#pricing"
              className="inline-flex items-center gap-2 rounded-full
                border border-saasy-border px-8 py-4 text-base
                font-semibold text-saasy-muted transition-colors
                hover:border-saasy-pink/30 hover:text-white"
            >
              See member pricing
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* ─────────── Who this is for ─────────── */}
        <section className="border-t border-saasy-border py-16 sm:py-20">
          <div className="mx-auto max-w-2xl px-6 text-center">
            <p className="text-lg leading-relaxed text-saasy-muted">
              If your payroll involves{" "}
              <span className="font-semibold text-white">
                signed dues authorizations
              </span>
              ,{" "}
              <span className="font-semibold text-white">
                trust-fund remittances
              </span>
              , or a{" "}
              <span className="font-semibold text-white">
                wage determination stapled to the bid
              </span>
              , this page is for you. Everyone else can head back to{" "}
              <Link
                href="/features"
                className="text-saasy-pink-soft underline
                  transition-colors hover:text-white"
              >
                the features tour
              </Link>
              .
            </p>
          </div>
        </section>

        {/* ─────────── The five jobs ─────────── */}
        <section className="border-t border-saasy-border py-24 sm:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                Four jobs off your payroll desk's plate
              </h2>
              <p className="mt-4 text-lg text-saasy-muted">
                Classifications and wage rates are set once, so
                fringe and retro pay work from the same
                figures.
              </p>
            </div>

            <div className="mt-14 space-y-12">
              {CAPABILITIES.map((cap, i) => (
                <div
                  key={cap.title}
                  className="grid gap-6 border-b border-saasy-border
                    pb-12 last:border-b-0 last:pb-0 lg:grid-cols-12"
                >
                  <div className="lg:col-span-5">
                    <h3 className="text-xl font-semibold text-white">
                      {cap.title}
                    </h3>
                  </div>
                  <div className="lg:col-span-5">
                    <p className="leading-relaxed text-saasy-muted">
                      {cap.body}
                    </p>
                  </div>
                  <div className="lg:col-span-2">
                    <p className="text-sm font-medium text-saasy-pink-soft">
                      {cap.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─────────── Pricing ─────────── */}
        <UnionPricing />

        {/* ─────────── Jargon, translated ─────────── */}
        <section className="border-t border-saasy-border py-24 sm:py-32">
          <div className="mx-auto max-w-3xl px-6">
            <h2 className="text-3xl font-bold text-white">
              New to this world? The jargon, translated
            </h2>
            <p className="mt-3 text-saasy-muted">
              If you just won your first public-works bid, here&rsquo;s
              what everyone on this page has been talking about.
            </p>
            <dl className="mt-10 space-y-6">
              {[
                {
                  term: "Prevailing wage / Davis-Bacon",
                  def: "On government-funded construction, you must pay at least the wage the government publishes for each trade in that county. Davis-Bacon is the federal law; most states have their own version. The published rates arrive as a \u201cwage determination\u201d attached to the bid.",
                },
                {
                  term: "Dues checkoff",
                  def: "Deducting union dues from a member's paycheck and sending them to the local, but only for members with a signed authorization card on file. Flat amounts, a percent of wages, or cents per hour, depending on the CBA.",
                },
                {
                  term: "Taft-Hartley fringe funds",
                  def: "Health & welfare, pension, and apprenticeship money that doesn't go to the worker directly. It goes to jointly-managed trust funds, per hour worked, each fund with its own remittance report and deadline.",
                },
                {
                  term: "NACHA file",
                  def: "The standard file format banks accept for batch ACH payments. It's how dues and fringe remittances actually move. You upload it to your own bank and approve the run.",
                },
              ].map((item) => (
                <div key={item.term}>
                  <dt className="text-base font-semibold text-white">
                    {item.term}
                  </dt>
                  <dd className="mt-1 max-w-[65ch] text-sm leading-relaxed text-saasy-muted">
                    {item.def}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ─────────── FAQ ─────────── */}
        <section className="border-t border-saasy-border py-24 sm:py-32">
          <div className="mx-auto max-w-3xl px-6">
            <h2 className="mb-10 text-center text-3xl font-bold text-white">
              The questions payroll admins ask first
            </h2>
            <dl className="space-y-8">
              {FAQ_ITEMS.map((item) => (
                <div key={item.q}>
                  <dt className="text-base font-semibold text-white">
                    {item.q}
                  </dt>
                  <dd className="mt-2 max-w-[65ch] text-sm leading-relaxed text-saasy-muted">
                    {item.a}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ─────────── Where this stands (honest) ─────────── */}
        <section className="border-t border-saasy-border py-16 sm:py-20">
          <div className="mx-auto max-w-2xl px-6 text-center">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              A straight answer on where this stands
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-saasy-muted">
              SaaSy is in open beta and we&rsquo;re onboarding union
              employers one at a time, founder-led. You won&rsquo;t
              find a logo wall here yet. You&rsquo;ll find the
              engineers who built the add-on on your onboarding
              calls. If that trade works for you,
              we&rsquo;ll earn the logo wall together.
            </p>
          </div>
        </section>

        {/* ─────────── Closing CTA ─────────── */}
        <section className="border-t border-saasy-border">
          <div
            className="hero-gradient mx-auto max-w-3xl px-6 py-24
              text-center sm:py-32"
          >
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Bring us your CBA
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-saasy-muted">
              Attach your agreement right on the form, add your
              headcount, and we&rsquo;ll return a same-day quote with
              your own dues and fringe mapped out.
            </p>
            <a
              href="https://app.hellosaasy.ai/contact-sales?topic=union-add-on"
              className="mt-8 inline-flex rounded-full bg-saasy-rose
                px-8 py-4 text-base font-semibold text-white
                transition-colors hover:bg-saasy-rose-bright"
            >
              Talk to sales
            </a>
          </div>
        </section>
      </main>

      <MarketingFooter />
    </div>
  );
}
