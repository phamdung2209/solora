import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { Callout, Section } from '@/components/docs-shell'
import { Figure } from '@/components/figure'
import { ArrowRightIcon, CheckIcon, LayersIcon, LifeBuoyIcon, ShieldIcon } from '@/components/icons'
import { buttonVariants } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { siteConfig } from '@/lib/site'
import { cn } from '@/lib/utils'

import { FaqList, FaqSchema } from './faq-list'

const description =
  'Link separate products into one listing with color swatches on product, collection and search pages. Every feature is on the free plan.'

export const metadata: Metadata = {
  title: 'Combined Listings',
  description,
  alternates: { canonical: '/combined-listings' },
  openGraph: {
    title: 'Combined Listings | Solora',
    description,
    url: '/combined-listings',
    images: [siteConfig.ogImage],
  },
}

const pages = [
  {
    icon: LifeBuoyIcon,
    href: '/combined-listings/docs',
    title: 'Documentation',
    text: 'Setup, groups, themes and troubleshooting.',
  },
  {
    icon: LayersIcon,
    href: '/combined-listings/pricing',
    title: 'Pricing',
    text: 'Plans and how billing works.',
  },
  {
    icon: ShieldIcon,
    href: '/combined-listings/privacy',
    title: 'Privacy policy',
    text: 'What Combined Listings stores and how it is handled.',
  },
  {
    icon: CheckIcon,
    href: '/combined-listings/terms',
    title: 'Terms of service',
    text: 'The terms that apply when you use Combined Listings.',
  },
]

const steps = [
  {
    title: 'Create a group',
    text: 'Pick the products that are one item in different colors or styles. Add them by hand, let a rule group them by title, tag or metafield, or import a CSV file.',
  },
  {
    title: 'Give each product a swatch',
    text: 'Set an option value such as Red and a swatch for it: a color, an image or a text label.',
  },
  {
    title: 'Turn on the app embed',
    text: 'Switch Combined Listings on in your theme editor and save. Swatches appear on your product pages, collection cards and search results.',
  },
]

const features = [
  {
    title: 'Swatches where shoppers browse',
    text: 'A swatch row on the product page, on collection cards and in search results. Cards show up to 8 swatches, then “+N”.',
    src: '/guides/combined-listings/collection-swatches.webp',
    alt: 'A New in collection of a tee, a hoodie, a tote and a cap, each card with its own row of color swatches. The shopper clicks Navy under the hoodie and the Everyday Hoodie - Navy page opens.',
  },
  {
    title: 'Group your way',
    text: 'Create groups by hand, with auto-group rules or from a CSV file, and preview a rule before anything is created.',
    src: '/guides/combined-listings/create-group.webp',
    alt: 'The Groups page in the Combined Listings admin. The cursor clicks Create group, types Classic Tee, adds the red, blue and other Classic Tee products, enters a color hex for each swatch and clicks Save.',
  },
  {
    title: 'Variant images',
    text: 'Show only the photos that belong to the selected variant, matched by hand or by alt text or filename.',
    src: '/guides/combined-listings/variant-images.webp',
    alt: 'An All-Mountain Snowboard product page with a four-photo gallery. Picking the Midnight design swaps the gallery to the four Midnight photos, then picking Ember swaps it to the Ember photos.',
  },
  {
    title: 'Sold-out styles',
    text: 'A swatch whose product is sold out can be left as is, dimmed, struck through or hidden.',
    src: '/guides/combined-listings/swatch-appearance.webp',
    alt: 'A product page whose color swatches restyle in place: circle, square and rounded shapes, a larger size, then the sold-out Sand swatch struck through, hidden and dimmed. A label beside Color names each setting.',
  },
  {
    title: 'Swatches that match your brand',
    text: 'Choose the shape, size and corner radius, and check a live preview before you save.',
    src: '/guides/combined-listings/design-settings.webp',
    alt: 'The Design page in the Combined Listings admin. The cursor changes the swatch shape to Rounded, drags the size slider, sets the out-of-stock style to Strike through, and the live preview updates before the cursor clicks Save.',
  },
  {
    title: 'No theme files edited',
    text: 'You turn the app on in the theme editor. Optionally drag a block where the row should sit.',
    src: '/guides/combined-listings/theme-editor.webp',
    alt: 'The setup guide step Turn on the app embed, whose Open theme editor button opens the theme editor on App embeds. The cursor switches on Combined Listings, clicks Save, and a row of color swatches appears on the product page in the preview.',
  },
]

const surfaces = [
  {
    title: 'Product page',
    text: 'A row of swatches next to the variant picker, with the current color ringed. Each swatch opens that color’s own product page.',
  },
  {
    title: 'Collection and search',
    text: 'Each product card in a group gets its own swatch row, so shoppers can jump to a color from the grid. Optionally, a product that still has color variants can show one collection card per color.',
  },
  {
    title: 'Cart and checkout',
    text: 'Nothing is added here. The cart and checkout show the ordinary product the shopper chose, with its own title, price and stock. Pages such as the home page show no swatches either.',
  },
]

const tiers = [
  { name: 'Free', price: '$0', groups: '10 live groups' },
  { name: 'Starter', price: '$9.99/mo', groups: '200 live groups' },
  { name: 'Growth', price: '$19.99/mo', groups: '1,000 live groups' },
  { name: 'Pro', price: '$39.99/mo', groups: 'Unlimited live groups' },
]

const variantFacts = [
  'One product page, title, description and URL for every color.',
  'One shared gallery for all colors, so photos must be sorted and filtered.',
  'A collection grid lists the product once, so a shopper looking for blue may see another color on the card.',
  'Product-level settings such as tags, collections and template apply to all colors together.',
]

const separateFacts = [
  'Each color has its own page, title, description and URL.',
  'Each gallery holds only that color, and stock belongs to that color.',
  'Each color can be a card of its own in a collection.',
  'A swatch row links the products so shoppers still move between colors easily.',
]

const faqs = [
  {
    q: 'What is a combined listing?',
    a: 'A combined listing is a set of separate products, such as a Red tee, a Blue tee and a Black tee, that shoppers browse as one. Combined Listings links them with a group and shows a row of swatches on each product. Clicking a swatch opens that color’s own product page.',
  },
  {
    q: 'Does it change my products, variants or theme files?',
    a: 'No. Combined Listings never changes titles, variants, images, prices or inventory, and never edits theme files. It adds small metafields to your products and shop so your storefront can draw the swatch row, and you turn it on from the theme editor.',
  },
  {
    q: 'Where do the swatches appear?',
    a: 'On product pages, collection cards and search results for the products in a group. They do not appear on the home page, in the cart or at checkout.',
  },
  {
    q: 'Will it work with my theme?',
    a: 'Combined Listings finds the variant picker, gallery and product cards on its own. It has a profile for Dawn, places the row under the variant picker on Horizon, and falls back to the add-to-cart form on other themes. If the row lands in an odd spot, add the app block or use Pick on store under Storefront design → Placement in the app. It is built for the Online Store.',
  },
  {
    q: 'How much does it cost?',
    a: 'The Free plan covers 10 live groups and has every feature. Starter ($9.99), Growth ($19.99) and Pro ($39.99) raise the limit to 200, 1,000 and unlimited groups, billed every 30 days through Shopify. Paid plans start with a 7-day free trial, and support is the same live chat on every plan.',
  },
  {
    q: 'What happens to my swatches if I downgrade or uninstall?',
    a: 'On a downgrade, nothing is deleted: your most recently edited groups stay live up to the new limit and the rest are paused, with their swatches hidden. If you uninstall, the storefront code switches off straight away. Use Remove app data in Settings first if you also want the swatch data removed from your products.',
  },
]

const CombinedListingsPage = () => (
  <>
    <section className="relative overflow-hidden border-b">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_0%,var(--muted)_0%,transparent_70%)]"
      />
      <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-16 md:pt-20">
        <Link
          href="/#apps"
          className="group inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowRightIcon className="size-4 rotate-180 transition-transform group-hover:-translate-x-0.5" />
          All Solora apps
        </Link>

        <div className="mt-6 grid items-center gap-10 lg:grid-cols-[1fr_30rem] lg:gap-14">
          <div>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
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
                  Overview
                </span>
                <h1 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                  Combined Listings
                </h1>
              </div>
            </div>

            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              Color swatches that link separate products into one listing.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="https://apps.shopify.com/solora-combined-listings"
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: 'default', size: 'lg' }))}
              >
                Install on Shopify
              </a>
            </div>
          </div>

          <Figure
            src="/guides/combined-listings/pdp-swatches.webp"
            width={1200}
            height={750}
            alt="A Classic Tee product page with a row of color swatches. The shopper clicks Blue and the page becomes the Blue tee, then clicks Black."
            priority
          />
        </div>
      </div>
    </section>

    <div className="mx-auto max-w-6xl space-y-20 px-6 py-16">
      <Section
        id="how-it-works"
        eyebrow="How it works"
        title="Three steps from separate products to one listing"
        lead="Your products stay separate, with their own pages, photos and stock. A group links them and a swatch row lets shoppers move between them."
      >
        <ol className="grid gap-4 md:grid-cols-3">
          {steps.map(({ title, text }, idx) => (
            <li key={title}>
              <Card className="h-full p-6">
                <span className="grid size-8 place-items-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                  {idx + 1}
                </span>
                <h3 className="mt-4 text-base font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </Card>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        id="features"
        eyebrow="Features"
        title="Everything you need to run a color catalog"
        lead="Every feature below is on every plan, including Free."
      >
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map(({ title, text, src, alt }) => (
            <Card key={title} className="flex flex-col gap-4 p-5">
              <Figure src={src} width={1200} height={750} alt={alt} className="max-w-none" />
              <div>
                <h3 className="text-base font-semibold">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="where-shoppers-see-it" eyebrow="On your storefront" title="Where shoppers see it">
        <div className="grid gap-4 md:grid-cols-3">
          {surfaces.map(({ title, text }) => (
            <Card key={title} className="p-6">
              <h3 className="text-base font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        id="plans"
        eyebrow="Plans"
        title="Free to start, one difference between plans"
        lead="Every swatch, gallery and collection feature is on every plan. Plans differ only in how many groups can be live."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tiers.map(({ name, price, groups }) => (
            <Card key={name} className="p-5">
              <h3 className="text-sm font-semibold">{name}</h3>
              <p className="mt-2 text-2xl font-bold tracking-tight">{price}</p>
              <p className="mt-1 text-sm text-muted-foreground">{groups}</p>
            </Card>
          ))}
        </div>
        <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
          Paid plans start with a 7-day free trial and are billed every 30 days through Shopify.{' '}
          <Link href="/combined-listings/pricing" className="font-medium text-foreground underline">
            Compare plans
          </Link>
        </p>
      </Section>

      <Section
        id="why-not-variants"
        eyebrow="Compared with variants"
        title="Why not just use variants?"
        lead="Putting every color on one product as a variant is the built-in approach, and it is the right one for options like size. For colors that need their own page, photos or stock, separate products linked by swatches work better."
      >
        <div className="grid gap-4 md:grid-cols-2">
          <Card className="p-6">
            <h3 className="text-base font-semibold">Colors as variants of one product</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {variantFacts.map((fact) => (
                <li key={fact} className="flex gap-2.5">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-muted-foreground" />
                  {fact}
                </li>
              ))}
            </ul>
          </Card>
          <Card className="p-6">
            <h3 className="text-base font-semibold">Colors as separate products with Combined Listings</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {separateFacts.map((fact) => (
                <li key={fact} className="flex gap-2.5">
                  <CheckIcon className="mt-0.5 size-4 shrink-0" />
                  {fact}
                </li>
              ))}
            </ul>
          </Card>
        </div>
        <div className="mt-6">
          <Callout title="The trade-off">
            Moving between colors is a normal page load, not an in-page change, and shared copy such as
            a size guide has to be kept in sync across products. Read the{' '}
            <Link href="/blog/shopify-combined-listings-vs-variants" className="font-medium text-foreground underline">
              full comparison
            </Link>{' '}
            to decide which fits your catalog. You can also mix both: one product per color, with size
            as a normal variant inside each.
          </Callout>
        </div>
      </Section>

      <Section id="faq" eyebrow="FAQ" title="Common questions">
        <FaqList items={faqs} />
        <FaqSchema items={faqs} />
      </Section>

      <Section id="explore" eyebrow="Explore" title="Learn more">
        <div className="grid gap-3 sm:grid-cols-2">
          {pages.map(({ icon: Icon, href, title, text }) => (
            <Link key={href} href={href} className="group">
              <Card className="h-full p-5 transition-colors group-hover:bg-accent/50">
                <span className="inline-grid size-9 place-items-center rounded-lg border bg-muted text-foreground">
                  <Icon className="size-4.5" />
                </span>
                <p className="mt-3.5 flex items-center gap-1.5 text-sm font-semibold">
                  {title}
                  <ArrowRightIcon className="size-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                </p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </Card>
            </Link>
          ))}
        </div>
      </Section>

      <section className="border-t pt-14 text-center">
        <h2 className="mx-auto max-w-md text-balance text-2xl font-bold tracking-tight sm:text-3xl">
          Ready to link your products?
        </h2>
        <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-muted-foreground">
          Install from the Shopify App Store and create your first group on the free plan, or read the
          docs first.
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
        </div>
      </section>
    </div>
  </>
)

export default CombinedListingsPage
