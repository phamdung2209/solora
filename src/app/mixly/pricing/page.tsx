import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { compareRows, plans, type Cell } from '@/app/mixly/plans'
import { Callout, Section } from '@/components/docs-shell'
import { FaqList } from '@/app/mixly/faq'
import { ArrowRightIcon, CheckIcon, MailIcon } from '@/components/icons'
import { buttonVariants } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { siteConfig } from '@/lib/site'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Mixly — Pricing',
  description:
    'Mixly pricing: a Free plan with 3 active bundles, and Pro at $12.99 a month or $129 a year with all three bundle types, scheduling and analytics.',
  alternates: { canonical: '/mixly/pricing' },
  openGraph: {
    title: 'Mixly — Pricing | Solora',
    description:
      'Mixly pricing: a Free plan with 3 active bundles, and Pro at $12.99 a month or $129 a year with all three bundle types, scheduling and analytics.',
    url: '/mixly/pricing',
    images: [siteConfig.ogImage],
  },
}

const faqs = [
  {
    q: 'Is there a free trial?',
    a: 'Yes. Pro and Pro Annual both start with a 7-day free trial, and nothing is charged until it ends. The trial is available once per store, the first time it subscribes. Subscribing again later, or switching between paid plans, does not start a new trial.',
  },
  {
    q: 'How do I cancel, and what happens to the money?',
    a: 'Open Plans & billing in the Mixly admin, click Cancel plan and confirm Downgrade to Free. Pro ends immediately and your store moves to Free the same day. Mixly cancels with proration, so Shopify credits the unused part of the current period. Cancel before a trial ends and nothing is charged.',
  },
  {
    q: 'What happens when I reach the Free limit?',
    a: 'Free runs 3 active bundles. With 3 active, a new bundle is saved as paused, and turning on another one shows: Free shops can run up to 3 active bundles. Upgrade to activate more. Pausing or deleting an active bundle frees a slot.',
  },
  {
    q: 'What happens to my bundles if I downgrade?',
    a: 'Nothing is deleted. Build Your Own and scheduled bundles pause, because Free cannot run them, and up to three of the rest stay on. When you cancel from Plans & billing you tick which ones stay on, with the most recently edited ones preselected. Paused bundles stay paused when you upgrade again, so you turn on the ones you want.',
  },
  {
    q: 'Does the Free plan expire?',
    a: 'No. Free has no time limit and no trial clock. Three active Frequently Bought Together or Buy X Get Y bundles keep running for as long as you like, with no usage fees.',
  },
  {
    q: 'How and in what currency am I billed?',
    a: 'Through Shopify only. You approve the charge once in your Shopify admin and it appears on your regular Shopify bill, so Mixly never sees your card. Plans are priced in US dollars: Pro is $12.99 every 30 days and Pro Annual is $129 once a year.',
  },
  {
    q: 'Can I switch between monthly and yearly?',
    a: 'Yes, from Plans & billing. During the free trial, a switch between Pro and Pro Annual applies right away and keeps your remaining free days. After the trial it takes effect on your next billing date, so you are never charged twice for the same period. Switching does not start a new trial.',
  },
  {
    q: 'Is support different on Pro?',
    a: 'No. Every plan, Free included, gets the same live chat with the Solora team from inside the Mixly admin.',
  },
]

const Mark = ({ value }: { value: Cell }) => {
  if (typeof value === 'string') return <span className="text-foreground">{value}</span>
  return value ? (
    <>
      <CheckIcon aria-hidden className="size-4 text-foreground" />
      <span className="sr-only">Included</span>
    </>
  ) : (
    <>
      <span aria-hidden className="text-muted-foreground">
        &mdash;
      </span>
      <span className="sr-only">Not included</span>
    </>
  )
}

const MixlyPricingPage = () => (
  <>
    <section className="relative overflow-hidden border-b">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_0%,var(--muted)_0%,transparent_70%)]"
      />
      <div className="relative mx-auto max-w-6xl px-6 pb-16 pt-16 md:pt-20">
        <Link
          href="/#apps"
          className="group inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowRightIcon className="size-4 rotate-180 transition-transform group-hover:-translate-x-0.5" />
          All Solora apps
        </Link>

        <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center">
          <Image
            src="/solora-mixly.png"
            alt=""
            width={64}
            height={64}
            className="size-16 rounded-2xl border shadow-sm"
          />
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm">
              <span className="size-1.5 rounded-full bg-primary" />
              Pricing
            </span>
            <h1 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Simple pricing for Mixly
            </h1>
          </div>
        </div>

        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
          Three free bundles, forever, or unlimited bundles on Pro. No usage fees, no revenue
          share — just a flat monthly or yearly price billed through Shopify.
        </p>
      </div>
    </section>

    <div className="mx-auto max-w-3xl space-y-14 px-6 py-16">
      <Section
        id="plans"
        eyebrow="Plans"
        title="Free vs Pro"
        lead="The free plan is a real plan, not a trial — up to three active Frequently Bought Together or Buy X Get Y bundles run indefinitely, with the storefront widgets and the automatic checkout discount included."
      >
        <div className="grid gap-4 sm:grid-cols-3">
          {plans.map(({ name, price, cadence, features, featured }) => (
            <Card key={name} className={cn('p-6', featured && 'ring-1 ring-ring')}>
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-base font-semibold">{name}</h3>
                              </div>
              <p className="mt-3 flex items-baseline gap-1.5">
                <span className="text-2xl font-bold tracking-tight">{price}</span>
                <span className="text-sm text-muted-foreground">{cadence}</span>
              </p>
              <ul className="mt-5 space-y-2.5 border-t pt-5 text-sm">
                {features.map((feature) => (
                  <li key={feature} className="flex gap-2.5">
                    <CheckIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        id="compare"
        eyebrow="Compare"
        title="Compare plans"
        lead="Every plan side by side. Pro and Pro Annual have the same features; only the billing cadence differs."
      >
        <div className="overflow-x-auto rounded-xl border bg-card">
          <table className="w-full min-w-[34rem] text-left text-sm">
            <caption className="sr-only">Mixly plans compared feature by feature</caption>
            <thead className="border-b bg-muted/40">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Feature
                </th>
                {plans.map(({ name }) => (
                  <th key={name} scope="col" className="px-4 py-3 font-semibold">
                    {name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y">
              {compareRows.map(({ label, free, pro, annual }) => (
                <tr key={label}>
                  <th scope="row" className="px-4 py-3 font-medium text-foreground">
                    {label}
                  </th>
                  {[free, pro, annual].map((value, idx) => (
                    <td key={idx} className="px-4 py-3 text-muted-foreground">
                      <Mark value={value} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section
        id="billing"
        eyebrow="Billing"
        title="How billing works"
        lead="Billing runs entirely through Shopify — Mixly never touches your card."
      >
        <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
          <p>
            Upgrading to Pro creates a charge through{' '}
            <strong className="font-semibold text-foreground">Shopify&rsquo;s Billing API</strong>.
            You approve it once in your Shopify admin, and from then on it lands on your regular
            Shopify bill alongside your theme and other app charges — Mixly never sees your card
            details.
          </p>
          <p>
            The price is flat: <strong className="font-semibold text-foreground">$12.99/mo or
            $129/yr</strong>, with no usage fees and no revenue share, whichever cadence you pick.
            Both cadences start with a{' '}
            <strong className="font-semibold text-foreground">7-day free trial</strong> the first
            time a store subscribes, so you can try every Pro feature before the first charge. The
            trial is once per store; a store that has subscribed before is charged from the start.
          </p>
        </div>
      </Section>

      <Section
        id="downgrading"
        eyebrow="Switching plans"
        title="Downgrading never deletes anything"
        lead="Moving back to Free pauses bundles — it does not remove them."
      >
        <Callout title="What happens when you downgrade">
          Free runs up to three active Frequently Bought Together or Buy X Get Y bundles without a schedule. When you
          move back to it from Billing you tick which bundles stay on, with the most recently
          edited eligible ones preselected; a downgrade made in Shopify keeps the three most recently edited. Build Your Own and scheduled bundles pause, and your
          home screen names exactly which ones. Nothing is removed, and upgrading doesn&rsquo;t
          switch paused bundles back on: you turn on the ones you want.
        </Callout>
      </Section>

      <Section
        id="questions"
        eyebrow="Questions"
        title="Pricing questions"
        lead="Trials, canceling, limits and billing, answered."
      >
        <FaqList items={faqs} />
      </Section>

      <section className="border-t pt-14 text-center">
        <h2 className="mx-auto max-w-md text-balance text-2xl font-bold tracking-tight sm:text-3xl">
          Ready to try Mixly?
        </h2>
        <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-muted-foreground">
          Install from the Shopify App Store, or read the docs to see how bundles work before you
          pick a plan.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href="https://apps.shopify.com/solora-mixly-bundles"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: 'default', size: 'lg' }))}
          >
            Install on Shopify
          </a>
          <Link
            href="/mixly/docs"
            className={cn(buttonVariants({ variant: 'outline', size: 'lg' }))}
          >
            Documentation
          </Link>
          <a
            href={`mailto:${siteConfig.email}?subject=Mixly pricing question`}
            className={cn(buttonVariants({ variant: 'outline', size: 'lg' }))}
          >
            <MailIcon />
            Email us
          </a>
        </div>
      </section>
    </div>
  </>
)

export default MixlyPricingPage
