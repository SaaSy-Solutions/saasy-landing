import { CurrentYear } from "../components/CurrentYear";
import type { Metadata } from "next";
import Link from "next/link";
import { socialMeta } from "../components/socialMeta";

export const metadata: Metadata = {
  ...socialMeta(
    "Terms of Service | Hello SaaSy",
    "Terms of Service for SaaSy, an intelligent business operating system by SaaSy Solutions LLC.",
    "/terms",
  ),
  title: "Terms of Service | Hello SaaSy",
  description:
    "Terms of Service for SaaSy, an intelligent business operating system by SaaSy Solutions LLC.",
  alternates: {
    canonical: "https://hellosaasy.ai/terms",
  },
};

export default function TermsOfServicePage() {
  return (
    <div className="bg-saasy-dark min-h-screen">
      {/* Nav */}
      <nav className="border-b border-saasy-border/50 bg-saasy-dark/80 backdrop-blur-lg">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className=" text-xl font-bold"
          >
            <span className="accent-word">SaaSy</span>
          </Link>
          <Link
            href="/"
            className=" text-sm text-saasy-pink-soft hover:text-saasy-rose underline"
          >
            &larr; Back to home
          </Link>
        </div>
      </nav>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-6 py-16">
        <header className="mb-14">
          <h1 className="text-white  text-3xl font-bold">
            Terms of Service
          </h1>
          <p className="mt-3  text-saasy-muted text-sm">
            Last updated: December 24, 2026
          </p>
        </header>

        <div className="space-y-10">
          {/* 1. Agreement */}
          <section>
            <h2 className="text-white  text-xl font-semibold mt-10 mb-4">
              1. Agreement to Terms
            </h2>
            <p className="text-saasy-muted  leading-relaxed">
              By accessing or using SaaSy (&quot;the Service&quot;), you agree
              to be bound by these Terms of Service (&quot;Terms&quot;). If you
              do not agree to these Terms, you may not access or use the
              Service. These Terms constitute a legally binding agreement
              between you and SaaSy Solutions LLC (&quot;we,&quot;
              &quot;us,&quot; or &quot;our&quot;).
            </p>
            <p className="mt-3 text-saasy-muted  leading-relaxed">
              We reserve the right to update these Terms at any time. We will
              notify you of material changes by email at least 30 days in
              advance. Your continued use of the Service after such changes
              constitutes acceptance of the updated Terms.
            </p>
          </section>

          {/* 2. Service Description */}
          <section>
            <h2 className="text-white  text-xl font-semibold mt-10 mb-4">
              2. Service Description
            </h2>
            <p className="text-saasy-muted  leading-relaxed">
              SaaSy is an intelligent business operating system operated by
              SaaSy Solutions LLC that helps entrepreneurs manage formation,
              compliance, CRM, finances, and operations with intelligent
              guidance. The Service provides tools for compliance tracking,
              CRM and contact management, AI-driven business guidance,
              proactive alerts, multi-business support, and document
              management.
            </p>
            <p className="mt-3 text-saasy-muted  leading-relaxed">
              The Service is provided as a cloud-based software-as-a-service
              (SaaS) application accessible via web browser at{" "}
              <a
                href="https://app.hellosaasy.ai"
                className="text-saasy-pink-soft hover:text-saasy-rose underline"
              >
                app.hellosaasy.ai
              </a>
              .
            </p>
          </section>

          {/* 3. Free Trial */}
          <section>
            <h2 className="text-white  text-xl font-semibold mt-10 mb-4">
              3. Free Trial
            </h2>
            <p className="text-saasy-muted  leading-relaxed">
              SaaSy offers a 14-day free trial of the Service. No credit card
              is required to start a trial. During the trial period, you will
              have access to the features of the Growth plan, whichever plan
              you intend to buy. Paid add-ons are not included.
            </p>
            <p className="mt-3 text-saasy-muted  leading-relaxed">
              A trial does not turn into a paid subscription by itself, and
              you do not need to cancel it. To keep using paid features,
              choose a plan and check out in your account settings. If you
              check out before the trial ends, your first charge is made when
              the trial ends. If you do not choose a plan, paid features are
              turned off when the trial ends. We keep your data for at least
              30 days after that, so you can pick up where you left off. After
              that, we may delete it. You can ask us to delete it sooner.
            </p>
          </section>

          {/* 4. Subscription Plans & Pricing */}
          <section>
            <h2 className="text-white  text-xl font-semibold mt-10 mb-4">
              4. Subscription Plans &amp; Pricing
            </h2>
            <p className="text-saasy-muted  leading-relaxed mb-5">
              SaaSy offers three subscription plans, billed monthly or
              annually:
            </p>
            {/*
              These limits are contractual, so they must match what the product
              actually grants. Source of truth is TIER_FEATURE_CLAIMS in
              packages/utils/pricing-constants/src/claims.ts in the
              saas-platform repo, where every label is pinned to a live
              entitlement code or a plan quota.

              Corrected 2026-08-10 (SaaSy-Solutions/saas-platform#1471):
                - Starter said "CRM (50 contacts)"; the product grants 1,000.
                - Growth said "all modules", which is the claim saas-platform
                  #5906 removed everywhere else — union and field service are
                  paid add-ons that no plan includes.
                - Scale said "dedicated onboarding", which maps to no
                  entitlement the platform grants.
            */}
            <div className="rounded-xl border border-saasy-border bg-saasy-card/50 divide-y divide-saasy-border">
              <div className="p-5">
                <p className=" font-semibold text-white">
                  Starter: $49/month, or $468/year ($39/month)
                </p>
                <p className="mt-1  text-sm text-saasy-muted">
                  1 business, compliance tracker, CRM (1,000 contacts), daily
                  briefing, email alerts, all 11 bundled apps (union &amp; field
                  service sold separately)
                </p>
              </div>
              <div className="p-5">
                <p className=" font-semibold text-white">
                  Growth: $199/month, or $1,908/year ($159/month)
                </p>
                <p className="mt-1  text-sm text-saasy-muted">
                  Up to 5 businesses, CRM (10,000 contacts), AI guidance, Slack
                  alerts, API access, all 11 bundled apps (union &amp; field
                  service sold separately)
                </p>
              </div>
              <div className="p-5">
                <p className=" font-semibold text-white">
                  Scale: $399/month, or $3,828/year ($319/month)
                </p>
                <p className="mt-1  text-sm text-saasy-muted">
                  Unlimited businesses, unlimited CRM contacts, advanced
                  analytics, priority support, custom automations, all 11
                  bundled apps (union &amp; field service sold separately)
                </p>
              </div>
            </div>
            <p className="mt-4 text-saasy-muted  leading-relaxed">
              Plan features and limits are subject to change. We will provide
              at least 30 days advance notice of any pricing changes.
            </p>
          </section>

          {/* 5. Billing & Payment */}
          <section>
            <h2 className="text-white  text-xl font-semibold mt-10 mb-4">
              5. Billing &amp; Payment
            </h2>
            <p className="text-saasy-muted  leading-relaxed">
              All payments are processed securely through Stripe. Subscriptions
              are billed monthly or annually, as you choose at checkout.
              Billing starts on the date you subscribe, or when your free
              trial ends if you subscribe during the trial. You authorize us
              to charge your payment method on file for all applicable fees.
            </p>
            <p className="mt-3 text-saasy-muted  leading-relaxed">
              If a payment fails, we will attempt to process it again over the
              following 7 days. If payment remains unsuccessful, your account
              may be suspended until the outstanding balance is resolved.
            </p>
            <p className="mt-3 text-saasy-muted  leading-relaxed">
              Prices are quoted in US Dollars (USD) and may be subject to
              applicable taxes depending on your jurisdiction.
            </p>
          </section>

          {/* 6. Cancellation & Refunds */}
          <section>
            <h2 className="text-white  text-xl font-semibold mt-10 mb-4">
              6. Cancellation &amp; Refunds
            </h2>
            <p className="text-saasy-muted  leading-relaxed">
              You may cancel your subscription at any time from your account
              settings. Upon cancellation, your service will remain active
              until the end of the current billing period. You will not be
              charged for subsequent billing periods.
            </p>
            <p className="mt-3 text-saasy-muted  leading-relaxed">
              We do not offer partial refunds for unused time within a billing
              period. If you believe you are entitled to a refund due to
              service issues, please contact our support team. The standalone
              copy is at{" "}
              <Link
                href="/refund-policy"
                className="text-saasy-pink-soft underline"
              >
                /refund-policy
              </Link>
              .
            </p>
          </section>

          {/* 7. Data Ownership */}
          <section>
            <h2 className="text-white  text-xl font-semibold mt-10 mb-4">
              7. Data Ownership &amp; Portability
            </h2>
            <p className="text-saasy-muted  leading-relaxed">
              You retain full ownership of all data you submit to the Service
              (&quot;Customer Data&quot;). We do not claim any intellectual
              property rights over your Customer Data.
            </p>
            <p className="mt-3 text-saasy-muted  leading-relaxed">
              You may export your Customer Data at any time using the built-in
              export functionality available in your account settings. Exported
              data will be provided in standard, machine-readable formats (CSV,
              JSON).
            </p>
            <p className="mt-3 text-saasy-muted  leading-relaxed">
              Upon account deletion, we will retain your Customer Data for 30
              days to allow for recovery if needed. After 30 days, all Customer
              Data will be permanently and irreversibly deleted from our
              systems, including backups within 90 days.
            </p>
          </section>

          {/* 8. Acceptable Use */}
          <section>
            <h2 className="text-white  text-xl font-semibold mt-10 mb-4">
              8. Acceptable Use
            </h2>
            <p className="text-saasy-muted  leading-relaxed mb-3">
              You agree not to use the Service to:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-saasy-muted  leading-relaxed">
              <li>
                Engage in any activity that violates applicable laws or
                regulations
              </li>
              <li>Abuse, harass, or harm other users or third parties</li>
              <li>
                Reverse engineer, decompile, or disassemble any part of the
                Service
              </li>
              <li>
                Use automated tools, bots, or scrapers to access the Service
                outside of our published APIs
              </li>
              <li>
                Attempt to gain unauthorized access to other accounts, systems,
                or networks connected to the Service
              </li>
              <li>Transmit viruses, malware, or other harmful code</li>
              <li>
                Interfere with or disrupt the integrity or performance of the
                Service
              </li>
            </ul>
            <p className="mt-3 text-saasy-muted  leading-relaxed">
              Violation of these terms may result in immediate suspension or
              termination of your account. The standalone copy is at{" "}
              <Link
                href="/acceptable-use"
                className="text-saasy-pink-soft underline"
              >
                /acceptable-use
              </Link>
              . We do not process PHI.
            </p>
          </section>

          {/* 9. Intellectual Property */}
          <section>
            <h2 className="text-white  text-xl font-semibold mt-10 mb-4">
              9. Intellectual Property
            </h2>
            <p className="text-saasy-muted  leading-relaxed">
              The SaaSy platform, including all software, algorithms, user
              interfaces, documentation, branding, and related intellectual
              property, is and remains the exclusive property of SaaSy
              Solutions LLC. These Terms do not grant you any rights to our
              intellectual property except for the limited right to use the
              Service as described herein.
            </p>
            <p className="mt-3 text-saasy-muted  leading-relaxed">
              You may not copy, modify, distribute, or create derivative works
              based on the Service without our prior written consent.
            </p>
          </section>

          {/* 10. Limitation of Liability */}
          <section>
            <h2 className="text-white  text-xl font-semibold mt-10 mb-4">
              10. Limitation of Liability
            </h2>
            <p className="text-saasy-muted  leading-relaxed">
              To the maximum extent permitted by applicable law, SaaSy
              Solutions LLC shall not be liable for any indirect, incidental,
              special, consequential, or punitive damages, including but not
              limited to loss of profits, data, or business opportunities,
              arising out of or in connection with your use of the Service.
            </p>
            <p className="mt-3 text-saasy-muted  leading-relaxed">
              Our total aggregate liability for any claims arising from or
              related to these Terms or the Service shall not exceed the total
              amount you paid to us during the twelve (12) months immediately
              preceding the event giving rise to the claim.
            </p>
            <p className="mt-3 text-saasy-muted  leading-relaxed">
              The Service is provided &quot;as is&quot; and &quot;as
              available&quot; without warranties of any kind, whether express
              or implied, including but not limited to implied warranties of
              merchantability, fitness for a particular purpose, and
              non-infringement.
            </p>
          </section>

          {/* 11. Termination */}
          <section>
            <h2 className="text-white  text-xl font-semibold mt-10 mb-4">
              11. Termination
            </h2>
            <p className="text-saasy-muted  leading-relaxed">
              We may terminate or suspend your account and access to the
              Service immediately, without prior notice or liability, for any
              reason, including if you breach these Terms.
            </p>
            <p className="mt-3 text-saasy-muted  leading-relaxed">
              Upon termination, your right to use the Service will immediately
              cease. All provisions of these Terms that by their nature should
              survive termination shall survive, including ownership provisions,
              warranty disclaimers, indemnity, and limitations of liability.
            </p>
          </section>

          {/* 12. Governing Law */}
          <section>
            <h2 className="text-white  text-xl font-semibold mt-10 mb-4">
              12. Governing Law
            </h2>
            <p className="text-saasy-muted  leading-relaxed">
              These Terms shall be governed by and construed in accordance with
              the laws of the State of Delaware, United States, without regard
              to its conflict of law provisions. Any disputes arising from
              these Terms or the Service shall be resolved in the state or
              federal courts located in Delaware.
            </p>
          </section>

          <section>
            <h2 className="text-white  text-xl font-semibold mt-10 mb-4">
              AI outputs and training
            </h2>
            <p className="text-saasy-muted  leading-relaxed">
              Advisory text, scores, and drafts the Service generates are
              suggestions, not legal, tax, or financial advice. You remain
              responsible for filings and decisions. We do not use Customer
              Data to train foundation models. Email{" "}
              <a
                href="mailto:privacy@hellosaasy.ai"
                className="text-saasy-pink-soft underline"
              >
                privacy@hellosaasy.ai
              </a>{" "}
              to opt out of any future optional training program. The{" "}
              <Link href="/dpa" className="text-saasy-pink-soft underline">
                DPA
              </Link>{" "}
              and{" "}
              <Link
                href="/subprocessors"
                className="text-saasy-pink-soft underline"
              >
                subprocessor list
              </Link>{" "}
              are part of these Terms.
            </p>
          </section>

          {/* 13. Contact */}
          <section>
            <h2 className="text-white  text-xl font-semibold mt-10 mb-4">
              13. Contact
            </h2>
            <p className="text-saasy-muted  leading-relaxed">
              If you have any questions about these Terms of Service, please
              contact us at:
            </p>
            <p className="mt-3 ">
              <a
                href="mailto:support@hellosaasy.ai"
                className="text-saasy-pink-soft hover:text-saasy-rose underline"
              >
                support@hellosaasy.ai
              </a>
            </p>
          </section>
        </div>

        {/* Footer */}
        <footer className="mt-16 border-t border-saasy-border pt-8">
          <p className=" text-sm text-saasy-muted">
            &copy; 2023–<CurrentYear /> SaaSy Solutions LLC. All rights reserved.
          </p>
          <div className="mt-3 flex flex-wrap gap-6">
            <Link
              href="/privacy"
              className=" text-sm text-saasy-pink-soft hover:text-saasy-rose underline"
            >
              Privacy Policy
            </Link>
            <Link
              href="/dpa"
              className=" text-sm text-saasy-pink-soft hover:text-saasy-rose underline"
            >
              DPA
            </Link>
            <Link
              href="/subprocessors"
              className=" text-sm text-saasy-pink-soft hover:text-saasy-rose underline"
            >
              Subprocessors
            </Link>
          </div>
        </footer>
      </div>
    </div>
  );
}
