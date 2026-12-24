import Image from 'next/image'
import Link from 'next/link'

import { buttonVariants } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  ArrowRightIcon,
  BoltIcon,
  ChartIcon,
  CheckIcon,
  CodeOffIcon,
  FeatherIcon,
  LayersIcon,
  MailIcon,
  ShieldIcon,
} from '@/components/icons'
import { siteConfig } from '@/lib/site'
import { cn } from '@/lib/utils'

const features = [
  {
    icon: BoltIcon,
    title: 'Applied automatically at checkout',
    description:
      'Quantity breaks and bundle discounts are calculated and applied for you at checkout — no coupon codes, no manual work.',
  },
  {
    icon: CodeOffIcon,
    title: 'No theme code required',
    description:
      'Configure offers and bundles from a clean admin. Turn the app embed on once and offers, bundles and swatches appear on every theme — nothing to edit in Liquid.',
  },
  {
    icon: LayersIcon,
    title: 'Built to work together',
    description:
      'Run Tierly and Mixly side by side — Mixly detects Tierly and names the one stacking setting to switch on, after which volume breaks and bundle discounts combine at checkout.',
  },
  {
    icon: ShieldIcon,
    title: 'Privacy-first by design',
    description:
      'We store your configuration and aggregated stats — never your customers’ personal data. Tokens are encrypted at rest.',
  },
  {
    icon: ChartIcon,
    title: 'Clear analytics',
    description:
      'See what your offers and bundles actually earned, from aggregated daily order figures — never individual customer records.',
  },
  {
    icon: FeatherIcon,
    title: 'Fast & lightweight',
    description:
      'Engineered to stay out of the way — quick to set up, quick to load, and gentle on your storefront performance.',
  },
]

const apps = [
  {
    name: 'Tierly',
    tagline: 'Quantity breaks that show shoppers what they save and apply at checkout, with no discount codes.',
    mark: '◆',
    icon: '/solora-tierly.webp',
    page: '/tierly/',
    status: 'live',
    pricing: 'Free: 3 active offers · Pro: $9.99/mo or $99/yr',
    description:
      'Automatic quantity breaks and tiered pricing — applied at checkout, no code.',
    links: [
      { href: 'https://apps.shopify.com/solora-tierly', label: 'Install on Shopify' },
      { href: '/tierly/docs', label: 'Documentation' },
      { href: '/tierly/privacy', label: 'Privacy' },
      { href: '/tierly/terms', label: 'Terms' },
    ],
  },
  {
    name: 'Mixly',
    tagline: 'Product bundles that discount what is already in the cart.',
    mark: '◈',
    icon: '/solora-mixly.png',
    page: '/mixly/',
    status: 'live',
    pricing: 'Free: 3 active bundles · Pro: $12.99/mo or $129/yr',
    description:
      'Frequently Bought Together, Build Your Own, and BOGO bundles — discounted at checkout without creating a single new product, variant, or SKU.',
    links: [
      { href: 'https://apps.shopify.com/solora-mixly-bundles', label: 'Install on Shopify' },
      { href: '/mixly/docs', label: 'Documentation' },
      { href: '/mixly/privacy', label: 'Privacy' },
      { href: '/mixly/terms', label: 'Terms' },
    ],
  },
  {
    name: 'Combined Listings',
    tagline: 'Color swatches that link separate products into one listing.',
    mark: '◇',
    icon: '/solora-combined-listings.png',
    page: '/combined-listings/',
    status: 'live',
    pricing: 'Free: 10 groups · paid plans from $9.99/mo',
    description:
      "Link separate products into one combined listing with color and image swatches on product, collection and search pages — without changing your products' titles, variants, images or prices.",
    links: [
      { href: 'https://apps.shopify.com/solora-combined-listings', label: 'Install on Shopify' },
      { href: '/combined-listings/docs', label: 'Documentation' },
      { href: '/combined-listings/privacy', label: 'Privacy' },
      { href: '/combined-listings/terms', label: 'Terms' },
    ],
  },
]

const publisher = { '@id': `${siteConfig.url}/#organization` }

const schema = JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      ...publisher,
      name: siteConfig.name,
      legalName: siteConfig.legalEntity,
      url: `${siteConfig.url}/`,
      logo: `${siteConfig.url}/favicon.png`,
      email: siteConfig.email,
    },
    {
      '@type': 'WebSite',
      '@id': `${siteConfig.url}/#website`,
      name: siteConfig.name,
      url: `${siteConfig.url}/`,
      description: siteConfig.description,
      publisher,
    },
    ...apps.map(({ name, description, icon, page, links }) => ({
      '@type': 'SoftwareApplication',
      '@id': `${siteConfig.url}${page}#app`,
      name,
      description,
      url: siteConfig.url + page,
      image: siteConfig.url + icon,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Shopify',
      sameAs: links[0].href,
      offers: { '@type': 'Offer', name: 'Free plan', price: 0, priceCurrency: 'USD' },
      publisher,
    })),
  ],
})

const HomePage = () => {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema }} />
      {/* Hero */}
      <section className="border-b">
        <div className="mx-auto max-w-6xl px-6 pb-20 pt-20 md:pt-28">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border bg-background px-3.5 py-1.5 text-xs font-medium text-muted-foreground shadow-sm">
              <span className="size-1.5 rounded-full bg-primary" />
              Shopify apps studio
            </span>
            <h1 className="mt-6 text-balance text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Smarter offers for your Shopify store
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              Solora builds focused, reliable apps for Shopify merchants. Tierly adds
              quantity breaks, Mixly adds product bundles, and Combined Listings links separate
              products with color swatches. Simple, fast, and privacy-first.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="#apps"
                className={cn(buttonVariants({ variant: 'default', size: 'lg' }))}
              >
                Explore our apps
                <ArrowRightIcon />
              </Link>
              <a
                href="https://apps.shopify.com/solora-tierly"
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: 'outline', size: 'lg' }))}
              >
                Install Tierly on Shopify
              </a>
            </div>
          </div>

          {/* Pricing-tier hero visual */}
          <div className="mx-auto mt-16 max-w-2xl">
            <Card className="overflow-hidden p-1.5">
              <div className="rounded-lg bg-muted/60 p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-foreground">Volume pricing · Tierly</p>
                  <span className="rounded-full border bg-background px-2.5 py-1 text-xs font-medium text-muted-foreground">
                    Applied at checkout
                  </span>
                </div>
                <ul className="mt-5 space-y-2.5">
                  {[
                    { qty: 'Buy 3+', save: 'Save 10%' },
                    { qty: 'Buy 6+', save: 'Save 18%' },
                    { qty: 'Buy 12+', save: 'Save 25%' },
                  ].map((tier, index) => (
                    <li
                      key={tier.qty}
                      className={cn(
                        'flex items-center justify-between rounded-lg border bg-background px-4 py-3 text-sm shadow-sm',
                        index === 2 && 'ring-1 ring-ring',
                      )}
                    >
                      <span className="flex items-center gap-2.5 font-medium text-foreground">
                        <CheckIcon className="size-4 text-muted-foreground" />
                        {tier.qty}
                      </span>
                      <span className="font-semibold text-foreground">{tier.save}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="scroll-mt-14 border-b">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Why merchants choose Solora
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Built for real merchant problems — thoughtful defaults, no bloat, and respect
              for your data.
            </p>
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title} className="p-6 transition-colors hover:bg-accent/40">
                <span className="inline-grid size-10 place-items-center rounded-lg border bg-muted text-foreground">
                  <feature.icon className="size-5" />
                </span>
                <h3 className="mt-4 text-base font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Apps */}
      <section id="apps" className="scroll-mt-14 border-b bg-muted/40">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Our apps</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Focused tools for growing Shopify stores. More on the way.
            </p>
          </div>
          <div className="mt-14 grid gap-4 lg:grid-cols-3">
            {apps.map((app) => (
              <Card key={app.name} className="flex flex-col p-7">
                <div className="flex items-center gap-4">
                  {app.icon ? (
                    <Image
                      src={app.icon}
                      alt=""
                      width={48}
                      height={48}
                      className="size-12 rounded-xl"
                    />
                  ) : (
                    <span
                      aria-hidden
                      className="grid size-12 place-items-center rounded-xl bg-primary text-xl text-primary-foreground"
                    >
                      {app.mark}
                    </span>
                  )}
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-semibold">{app.name}</h3>
                      {app.status === 'beta' && (
                        <span className="rounded-full border bg-background px-2 py-0.5 text-[0.7rem] font-semibold uppercase tracking-wide text-muted-foreground">
                          In beta
                        </span>
                      )}
                      {app.status === 'soon' && (
                        <span className="rounded-full border bg-background px-2 py-0.5 text-[0.7rem] font-semibold uppercase tracking-wide text-muted-foreground">
                          Coming soon
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{app.tagline}</p>
                  </div>
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {app.description}
                </p>
                {app.status !== 'soon' && (
                  <p className="mt-3 text-xs font-medium text-muted-foreground">
                    {app.pricing}
                  </p>
                )}
                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium">
                  {app.status !== 'soon' ? (
                    app.links.map((link) =>
                      /^(https?|mailto):/.test(link.href) ? (
                        <a
                          key={link.href}
                          href={link.href}
                          {...(link.href.startsWith('http')
                            ? { target: '_blank', rel: 'noopener noreferrer' }
                            : {})}
                          className="text-foreground underline-offset-4 transition-colors hover:underline"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="text-foreground underline-offset-4 transition-colors hover:underline"
                        >
                          {link.label}
                        </Link>
                      ),
                    )
                  ) : (
                    <span className="text-muted-foreground">Launching soon</span>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section>
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Card className="p-10 text-center md:p-14">
            <h2 className="mx-auto max-w-xl text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to set up your first offer?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-lg text-muted-foreground">
              Have a question or want early access to what we&rsquo;re building? We&rsquo;d
              love to hear from you.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className={cn(buttonVariants({ variant: 'default', size: 'lg' }))}
              >
                <MailIcon />
                Get in touch
              </a>
              <Link
                href="/privacy"
                className={cn(buttonVariants({ variant: 'outline', size: 'lg' }))}
              >
                Read our policies
              </Link>
            </div>
          </Card>
        </div>
      </section>
    </>
  )
}

export default HomePage
