import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { FaqList } from '@/app/mixly/faq'
import { Section } from '@/components/docs-shell'
import { Figure } from '@/components/figure'
import {
    ArrowRightIcon,
    BoltIcon,
    CartIcon,
    ChartIcon,
    CheckIcon,
    LayersIcon,
    LifeBuoyIcon,
    PackageIcon,
    ShieldIcon,
    SlidersIcon,
} from '@/components/icons'
import { buttonVariants } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { siteConfig } from '@/lib/site'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
    title: 'Mixly',
    description:
        'Mixly adds Frequently Bought Together, Mix and Match and Buy X Get Y bundles to your Shopify store. Discounts apply at checkout with no bundle SKU to sync.',
    alternates: { canonical: '/mixly' },
    openGraph: {
        title: 'Mixly | Solora',
        description:
            'Mixly adds Frequently Bought Together, Mix and Match and Buy X Get Y bundles to your Shopify store. Discounts apply at checkout with no bundle SKU to sync.',
        url: '/mixly',
        images: [siteConfig.ogImage],
    },
}

const pages = [
    {
        icon: LifeBuoyIcon,
        href: '/mixly/docs',
        title: 'Documentation',
        text: 'Setup, storefront behavior, and troubleshooting.',
    },
    {
        icon: LayersIcon,
        href: '/mixly/pricing',
        title: 'Pricing',
        text: 'Plans and how billing works.',
    },
    {
        icon: ShieldIcon,
        href: '/mixly/privacy',
        title: 'Privacy policy',
        text: 'What Mixly stores and how it is handled.',
    },
    {
        icon: CheckIcon,
        href: '/mixly/terms',
        title: 'Terms of service',
        text: 'The terms that apply when you use Mixly.',
    },
]

const steps = [
    {
        title: 'Create a bundle',
        text: 'Pick a type, add the products, set the discount and name it. The live preview builds a real checkout summary from your actual prices before you go live.',
        src: '/guides/mixly/create-bundle.webp',
        alt: 'The Create bundle page in the Mixly admin. The cursor picks Frequently bought together, adds a Classic Tee, a Canvas Tote and a Sticker Pack, sets a 15 percent discount, names the bundle Weekend set and clicks Save.',
    },
    {
        title: 'Turn Mixly on in your theme',
        text: 'One switch under App embeds shows the offer on product and cart pages. You can also place the block yourself in the theme editor.',
        src: '/guides/mixly/theme-embed.webp',
        alt: 'The theme editor opens on App embeds, the cursor switches on Mixly, and the bundle offer appears on the product page in the preview. Then it clicks Save.',
    },
    {
        title: 'Activate it',
        text: 'Switch the bundle on from the list. Shopify applies the discount at checkout when the cart qualifies, and shoppers never type a code.',
        src: '/guides/mixly/activate-bundle.webp',
        alt: 'The Mixly bundles list with the Weekend set bundle. The cursor opens the row menu and switches the bundle on, and its status changes to Active.',
    },
]

const features = [
    {
        icon: PackageIcon,
        title: 'Three bundle types',
        text: 'Frequently Bought Together, Buy X Get Y and Mix and Match, so a fixed set, a free item or a pick-your-own combination each have a shape.',
    },
    {
        icon: SlidersIcon,
        title: 'Three discount modes',
        text: 'Percent off, a fixed amount off, or a fixed price for the whole bundle.',
    },
    {
        icon: LayersIcon,
        title: 'Live preview',
        text: 'A checkout summary built from your real prices shows the line items, the savings and the total as you edit.',
    },
    {
        icon: BoltIcon,
        title: 'No bundle SKU',
        text: 'A bundle is a rule, not a product. Nothing is added to your catalog and there is no bundle inventory to sync.',
    },
    {
        icon: CartIcon,
        title: 'Start and end dates',
        text: 'Schedule a bundle to run between two dates in your store timezone. Scheduling is on Pro.',
    },
    {
        icon: ChartIcon,
        title: 'Check a product',
        text: 'Look up any product to see every live bundle it is in and which one is tried first.',
    },
]

const spots = [
    {
        title: 'Product page',
        text: 'The bundle offer lists the products with real prices, the total and what the shopper saves. On Frequently Bought Together and Buy X Get Y one button adds the whole bundle.',
        src: '/guides/mixly/bundle-offer.webp',
        alt: 'A Classic Tee product page. The Mixly bundle offer lists the tee, a Canvas Tote and a Sticker Pack with a total of $54.40 instead of $64.00. The shopper clicks Add bundle to cart and the cart opens with all three.',
    },
    {
        title: 'Cart page',
        text: 'An optional cart block shows the offers the cart is closest to completing, so a shopper one product short can finish the bundle.',
        src: '/guides/mixly/cart-nudge.webp',
        alt: 'A cart holding one Classic Tee. The Mixly cart bundle block reads Complete your bundle, Add 2 more to unlock this offer, with a progress bar and an Add button for a Canvas Tote.',
    },
    {
        title: 'Checkout',
        text: 'The discount shows as its own line on the order summary, labeled with the bundle name. There is nothing for the shopper to type.',
        src: '/guides/mixly/bundle-checkout.webp',
        alt: 'A shopper adds the whole bundle to the cart and clicks Checkout. At checkout the bundle discount shows as its own line on the order summary.',
    },
]

const planSummary = [
    {
        name: 'Free',
        price: '$0, forever',
        text: '3 active Frequently Bought Together or Buy X Get Y bundles, with the product and cart widgets, the automatic checkout discount and live preview.',
    },
    {
        name: 'Pro',
        price: '$12.99 per month, or $129 per year',
        text: 'Unlimited active bundles, Mix and Match, start and end dates, and bundle analytics. Starts with a 7-day free trial on your first subscription.',
    },
]

const faqs = [
    {
        q: 'Does Mixly change my product prices?',
        a: 'No. Prices on your product pages stay as they are. The bundle block shows what the combination costs, and Shopify applies the discount at checkout once the cart qualifies.',
    },
    {
        q: 'Do I need to create a bundle product or SKU?',
        a: 'No. A Mixly bundle is a rule over products you already sell, so nothing new appears in your catalog and there is no bundle inventory to keep in sync.',
    },
    {
        q: 'Do shoppers need a discount code?',
        a: 'No. The discount is applied automatically at checkout when the cart holds the qualifying products.',
    },
    {
        q: 'Which themes does it work with?',
        a: 'Turn on the Mixly app embed in the theme editor and bundles show on product and cart pages. On an Online Store 2.0 theme you can also place the block yourself. The cart-page block does not show in slide-out cart drawers; the product page offer and the checkout discount are unaffected.',
    },
    {
        q: 'What does the Free plan include?',
        a: 'Up to 3 active Frequently Bought Together or Buy X Get Y bundles, with the product and cart widgets and the automatic checkout discount. Pro adds unlimited active bundles, Mix and Match, scheduling and analytics.',
    },
    {
        q: 'Can bundle discounts combine with other discounts?',
        a: 'Yes. Combining with product, order and shipping discounts is on by default, and you can switch each one off in Mixly Settings.',
    },
]

const faqSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
    })),
})

const compareNotes = [
    'Shopify automatic discounts apply in the cart and at checkout once the cart qualifies, but nothing on the product page tells shoppers the deal exists.',
    'Shopify’s Bundles app adds each bundle to your catalog as its own product. Mixly adds nothing: a bundle is a rule over products you already sell.',
    'Mixly shows the offer where shoppers browse, with real prices and the saving, and applies the discount to the products already in the cart.',
]

const MixlyPage = () => (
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

                <div className="mt-6 grid items-center gap-10 lg:grid-cols-[1fr_30rem] lg:gap-14">
                    <div>
                        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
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
                                    Overview
                                </span>
                                <h1 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                                    Mixly
                                </h1>
                            </div>
                        </div>

                        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
                            Product bundles that discount what is already in the cart.
                        </p>

                        <div className="mt-7 flex flex-wrap items-center gap-3">
                            <a
                                href="https://apps.shopify.com/solora-mixly-bundles"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={cn(buttonVariants({ variant: 'default', size: 'lg' }))}
                            >
                                Install on Shopify
                            </a>
                            <span className="text-sm text-muted-foreground">
                                Featured on{' '}
                                <a
                                    href="https://keaz.ai"
                                    target="_blank"
                                    rel="noopener"
                                    className="font-medium text-foreground underline-offset-4 hover:underline"
                                >
                                    Keaz AI
                                </a>
                            </span>
                        </div>
                    </div>

                    <Figure
                        src="/guides/mixly/bundle-offer.webp"
                        width={1200}
                        height={750}
                        alt="A tee product page with a Mixly bundle of the tee, a tote and a sticker pack at 15% off. The shopper clicks Add bundle to cart and the cart opens with all three."
                        priority
                    />
                </div>
            </div>
        </section>
        <div className="mx-auto max-w-6xl space-y-16 px-6 py-16">
            <Section
                id="how-it-works"
                eyebrow="How it works"
                title="Three steps from idea to discount"
                lead="Create the bundle, turn Mixly on in your theme, then activate it."
            >
                <ol className="grid gap-6 md:grid-cols-3">
                    {steps.map(({ title, text, src, alt }, idx) => (
                        <li key={title} className="flex flex-col gap-4">
                            <Figure src={src} width={1200} height={750} alt={alt} />
                            <div className="flex gap-3">
                                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                                    {idx + 1}
                                </span>
                                <div className="min-w-0">
                                    <h3 className="text-base font-semibold leading-7">{title}</h3>
                                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                                        {text}
                                    </p>
                                </div>
                            </div>
                        </li>
                    ))}
                </ol>
            </Section>

            <Section
                id="features"
                eyebrow="Features"
                title="What you get"
                lead="Everything you need to build a bundle and see what it will do before shoppers do."
            >
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {features.map(({ icon: Icon, title, text }) => (
                        <Card key={title} className="p-6">
                            <span className="inline-grid size-9 place-items-center rounded-lg border bg-muted text-foreground">
                                <Icon className="size-4.5" />
                            </span>
                            <h3 className="mt-4 text-base font-semibold">{title}</h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                                {text}
                            </p>
                        </Card>
                    ))}
                </div>
            </Section>

            <Section
                id="storefront"
                eyebrow="Storefront"
                title="Where shoppers see it"
                lead="The offer follows the shopper from the product page to the order summary."
            >
                <div className="grid gap-6 md:grid-cols-3">
                    {spots.map(({ title, text, src, alt }) => (
                        <div key={title} className="flex flex-col gap-4">
                            <Figure src={src} width={1200} height={750} alt={alt} />
                            <div>
                                <h3 className="text-base font-semibold">{title}</h3>
                                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                                    {text}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </Section>

            <Section
                id="plans"
                eyebrow="Plans"
                title="Free and paid at a glance"
                lead="Billed through Shopify, with no usage fees and no revenue share."
            >
                <div className="grid gap-4 sm:grid-cols-2">
                    {planSummary.map(({ name, price, text }) => (
                        <Card key={name} className="p-6">
                            <h3 className="text-base font-semibold">{name}</h3>
                            <p className="mt-1 text-sm font-medium">{price}</p>
                            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                                {text}
                            </p>
                        </Card>
                    ))}
                </div>
                <Link
                    href="/mixly/pricing"
                    className="group mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline"
                >
                    Compare plans and read pricing questions
                    <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
            </Section>

            <Section
                id="why-mixly"
                eyebrow="Why Mixly"
                title="Why not Shopify's built-in way"
                lead="Shopify can already discount a combination at checkout. Here is what it leaves to you."
            >
                <ul className="space-y-3">
                    {compareNotes.map((note) => (
                        <li key={note} className="flex gap-2.5 text-sm">
                            <CheckIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                            <span className="text-muted-foreground">{note}</span>
                        </li>
                    ))}
                </ul>
            </Section>

            <Section id="faq" eyebrow="FAQ" title="Common questions">
                <FaqList items={faqs} />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: faqSchema }}
                />
            </Section>

            <section className="border-t pt-14 text-center">
                <h2 className="mx-auto max-w-md text-balance text-2xl font-bold tracking-tight sm:text-3xl">
                    Ready to build your first bundle?
                </h2>
                <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-muted-foreground">
                    Install Mixly from the Shopify App Store, or read the documentation first.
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
                </div>
            </section>

            <div className="grid gap-3 border-t pt-14 sm:grid-cols-2">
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
                            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                                {text}
                            </p>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    </>
)

export default MixlyPage
