import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { Callout, Section } from '@/components/docs-shell'
import { ArrowRightIcon, CheckIcon, MailIcon } from '@/components/icons'
import { buttonVariants } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { siteConfig } from '@/lib/site'
import { cn } from '@/lib/utils'

import { Bold, FaqList } from '../faq-list'

export const metadata: Metadata = {
  title: 'Combined Listings — Pricing',
  description:
    'Combined Listings pricing: every feature on every plan, from a free plan with 10 groups to Pro with unlimited groups at $39.99/mo.',
  alternates: { canonical: '/combined-listings/pricing' },
  openGraph: {
    title: 'Combined Listings — Pricing | Solora',
    description:
      'Combined Listings pricing: every feature on every plan, from a free plan with 10 groups to Pro with unlimited groups at $39.99/mo.',
    url: '/combined-listings/pricing',
    images: [siteConfig.ogImage],
  },
}

const plans = [
  {
    name: 'Free',
    price: '$0',
    cadence: 'forever',
    features: [
      '10 live groups',
      'Swatches on product, collection and search',
      'Variant images and sold-out styles',
      'Auto-group rules, CSV import and export',
    ],
  },
  { name: 'Starter', price: '$9.99', cadence: 'per month', features: ['200 live groups', 'Everything in Free', '7-day free trial'] },
  { name: 'Growth', price: '$19.99', cadence: 'per month', features: ['1,000 live groups', 'Everything in Starter', '7-day free trial'] },
  { name: 'Pro', price: '$39.99', cadence: 'per month', features: ['Unlimited live groups', 'Everything in Growth', '7-day free trial'] },
]

type Cell = boolean | string

const compareRows: { feature: string; cells: [Cell, Cell, Cell, Cell] }[] = [
  { feature: 'Price', cells: ['$0', '$9.99 / 30 days', '$19.99 / 30 days', '$39.99 / 30 days'] },
  { feature: 'Live groups', cells: ['10', '200', '1,000', 'Unlimited'] },
  { feature: 'Free trial', cells: ['Not needed', '7 days', '7 days', '7 days'] },
  { feature: 'Swatches on product, collection and search pages', cells: [true, true, true, true] },
  { feature: 'Color, image and text swatches', cells: [true, true, true, true] },
  { feature: 'Variant images with auto-match by alt text or filename', cells: [true, true, true, true] },
  { feature: 'Sold-out styles: dim, strike through or hide', cells: [true, true, true, true] },
  { feature: 'Inventory shown on swatches', cells: [true, true, true, true] },
  { feature: 'One card per variant on collection pages', cells: [true, true, true, true] },
  { feature: 'Auto-group rules by title, tag or metafield', cells: [true, true, true, true] },
  { feature: 'CSV import and export', cells: [true, true, true, true] },
  { feature: 'Health check', cells: [true, true, true, true] },
  { feature: 'Swatch shape, size and placement settings', cells: [true, true, true, true] },
  { feature: 'Admin in 6 languages', cells: [true, true, true, true] },
  { feature: 'Live chat support in the app', cells: [true, true, true, true] },
]

const faqs = [
  {
    q: 'Do I get a free trial?',
    a: (
      <p>
        Yes. Starter, Growth and Pro each start with a <Bold>7-day free trial</Bold>, and Shopify
        does not charge you until it ends. A store gets one trial: once it has subscribed to a paid
        plan, later subscriptions, plan switches and reinstalls start without another trial. The Free
        plan needs no trial.
      </p>
    ),
  },
  {
    q: 'Does the Free plan expire?',
    a: 'No. Free is a plan, not a trial. It has no end date and every feature, with up to 10 live groups.',
  },
  {
    q: 'What happens when I reach my plan limit?',
    a: 'You cannot create or resume another live group until you upgrade or free a slot by pausing or deleting a group. Groups that are already live keep working and keep showing their swatches.',
  },
  {
    q: 'What happens if I downgrade?',
    a: 'After the free trial, a move to a lower paid plan takes effect at your next billing cycle, so you keep what you already paid for. During the trial, any plan switch applies right away and keeps your remaining free days. When your group count is above the new limit, your most recently edited groups stay live up to the limit and the rest are paused, with their swatches hidden. Nothing is deleted, paused groups stay editable, and you can resume them later up to your limit.',
  },
  {
    q: 'Can I cancel at any time?',
    a: 'Yes. Cancel from Plans & billing in the app. You move to the Free plan straight away and Shopify credits the unused part of your billing period. Your groups, swatches, variant images and settings are kept, and the groups above the Free limit are paused.',
  },
  {
    q: 'How do upgrades work?',
    a: 'Upgrades apply immediately and keep your groups as they are. Switching from one paid plan to another never starts a second trial; a switch during the trial keeps your remaining free days. If you had groups paused after an earlier downgrade, resume the ones you want, up to your new limit.',
  },
  {
    q: 'How am I billed, and in which currency?',
    a: 'Charges go through Shopify’s Billing API and appear on your regular Shopify bill. Plan prices are set in US dollars and renew every 30 days. There are no usage fees and no revenue share, and Combined Listings never sees your card.',
  },
  {
    q: 'Is there a yearly plan, and is support different by plan?',
    a: 'There is no yearly plan: every paid plan is billed every 30 days. Support is the same live chat in the app for every plan, Free included, and you can also email us.',
  },
]

const Mark = ({ value }: { value: Cell }) =>
  typeof value === 'string' ? (
    value
  ) : value ? (
    <>
      <CheckIcon aria-hidden className="mx-auto size-4" />
      <span className="sr-only">Included</span>
    </>
  ) : (
    <>
      <span aria-hidden>&ndash;</span>
      <span className="sr-only">Not included</span>
    </>
  )

const CombinedListingsPricingPage = () => (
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
            src="/solora-combined-listings.png"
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
              Simple pricing for Combined Listings
            </h1>
          </div>
        </div>

        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
          Every swatch, gallery and collection feature is on every plan, including Free. Plans
          differ only in how many groups you can create, and are billed every 30 days through Shopify.
        </p>
      </div>
    </section>

    <div className="mx-auto max-w-3xl space-y-14 px-6 py-16">
      <Section
        id="plans"
        eyebrow="Plans"
        title="Four plans, one difference"
        lead="The free plan is a real plan, not a trial — up to 10 groups with every feature, indefinitely."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {plans.map(({ name, price, cadence, features }) => (
            <Card key={name} className="p-6">
              <h3 className="text-base font-semibold">{name}</h3>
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
        eyebrow="Compare plans"
        title="Every plan, side by side"
        lead="Only the number of live groups, the price and the trial change between plans."
      >
        <div className="overflow-x-auto rounded-xl border">
          <table className="w-full min-w-xl text-left text-sm">
            <caption className="sr-only">Combined Listings plans compared</caption>
            <thead className="bg-muted/60">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Feature
                </th>
                {plans.map(({ name }) => (
                  <th key={name} scope="col" className="px-4 py-3 text-center font-semibold">
                    {name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y">
              {compareRows.map(({ feature, cells }) => (
                <tr key={feature}>
                  <th scope="row" className="px-4 py-3 font-medium text-foreground">
                    {feature}
                  </th>
                  {cells.map((cell, idx) => (
                    <td key={plans[idx].name} className="px-4 py-3 text-center text-muted-foreground">
                      <Mark value={cell} />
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
        lead="Billing runs entirely through Shopify — Combined Listings never touches your card."
      >
        <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
          <p>
            Choosing a paid plan creates a charge through{' '}
            <strong className="font-semibold text-foreground">Shopify&rsquo;s Billing API</strong>.
            You approve it once in your Shopify admin, and from then on it lands on your regular
            Shopify bill alongside your theme and other app charges.
          </p>
          <p>
            Prices are flat: <strong className="font-semibold text-foreground">$9.99, $19.99 or
            $39.99 a month</strong>, with no usage fees and no revenue share. Your first paid plan
            starts with a <strong className="font-semibold text-foreground">7-day free trial</strong>.
            Switching between paid plans does not start another one; a switch during the trial applies right away and keeps your remaining free days.
          </p>
        </div>
      </Section>

      <Section
        id="downgrading"
        eyebrow="Switching plans"
        title="Changing plans never deletes anything"
        lead="Changing plans never deletes anything."
      >
        <Callout title="What happens when you downgrade or cancel">
          After the free trial, moving to a lower paid plan takes effect at your next billing cycle.
          During the trial, any plan switch applies right away and keeps your remaining free days.
          Canceling moves you to Free straight away and Shopify credits the unused part of the period. When the
          new limit is lower than your group count, your most recently edited groups stay live up
          to that limit (10 on Free) and the rest are paused, with their swatches hidden. Nothing
          is deleted and paused groups stay editable. Upgrading doesn&rsquo;t turn them back on:
          you resume the ones you want.
        </Callout>
      </Section>

      <Section id="questions" eyebrow="Pricing questions" title="Questions about plans and billing">
        <FaqList items={faqs} />
      </Section>

      <section className="border-t pt-14 text-center">
        <h2 className="mx-auto max-w-md text-balance text-2xl font-bold tracking-tight sm:text-3xl">
          Ready to try Combined Listings?
        </h2>
        <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-muted-foreground">
          Install from the Shopify App Store, or read the docs to see how groups and swatches work
          before you pick a plan.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href="https://apps.shopify.com/solora-combined-listings"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: 'default', size: 'lg' }))}
          >
            Install on Shopify
          </a>
          <Link
            href="/combined-listings/docs"
            className={cn(buttonVariants({ variant: 'outline', size: 'lg' }))}
          >
            Documentation
          </Link>
          <a
            href={`mailto:${siteConfig.email}?subject=Combined Listings pricing question`}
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

export default CombinedListingsPricingPage
