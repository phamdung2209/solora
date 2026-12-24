import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { Callout, Section } from '@/components/docs-shell'
import { Figure } from '@/components/figure'
import {
    ArrowRightIcon,
    BoltIcon,
    CartIcon,
    ChartIcon,
    CheckIcon,
    LayersIcon,
    LifeBuoyIcon,
    ShieldIcon,
} from '@/components/icons'
import { buttonVariants } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { siteConfig } from '@/lib/site'
import { cn } from '@/lib/utils'

import { Faq, faqSchema, type FaqItem } from './faq'
import { PlanTable } from './plan-table'

export const metadata: Metadata = {
    title: 'Tierly',
    description:
        'Quantity breaks that show shoppers what they save and apply at checkout, with no discount codes.',
    alternates: { canonical: '/tierly' },
    openGraph: {
        title: 'Tierly | Solora',
        description:
            'Quantity breaks that show shoppers what they save and apply at checkout, with no discount codes.',
        url: '/tierly',
        images: [siteConfig.ogImage],
    },
}

const pages = [
    {
        icon: LifeBuoyIcon,
        href: '/tierly/docs',
        title: 'Documentation',
        text: 'Setup, storefront behavior, and troubleshooting.',
    },
    {
        icon: ChartIcon,
        href: '/tierly/pricing',
        title: 'Pricing',
        text: 'What Free includes, and what Pro adds.',
    },
    {
        icon: ShieldIcon,
        href: '/tierly/privacy',
        title: 'Privacy policy',
        text: 'What Tierly stores and how it is handled.',
    },
    {
        icon: CheckIcon,
        href: '/tierly/terms',
        title: 'Terms of service',
        text: 'The terms that apply when you use Tierly.',
    },
]

const steps = [
    {
        title: 'Set your tiers',
        text: 'Choose the products, then decide how many units unlock each saving. Start from the Gentle, Bold or Bundle preset, or build your own ladder.',
    },
    {
        title: 'Shoppers see what they save',
        text: 'A price table on the product page shows each quantity and its per-unit price, and the cart points to the next tier.',
    },
    {
        title: 'Shopify applies it at checkout',
        text: 'The discount is applied automatically when a cart line reaches a tier. There is no code to enter and nothing to approve.',
    },
]

const features = [
    {
        title: 'Three kinds of tier',
        text: 'Percentage off, fixed amount off per unit, or a fixed price per item. Mark one tier as Best value.',
        image: {
            src: '/guides/tierly/create-offer.webp',
            alt: 'The Create offer page in the Tierly admin: naming an offer, choosing what it applies to, picking the Gentle preset and saving.',
        },
    },
    {
        title: 'A price table shoppers can see',
        text: 'Show tiers as a table, as cards in your accent color, or as a list that matches your theme. Clicking a tier sets the quantity.',
        image: {
            src: '/guides/tierly/tier-ladder.webp',
            alt: 'Quantity cards on a tee product page: 2+, 3+ marked Best value, and 6+, each lighting up as the quantity rises.',
        },
    },
    {
        title: 'A cart nudge',
        text: 'The cart shows what shoppers already save and how many more units reach the next tier.',
        image: {
            src: '/guides/tierly/cart-upsell.webp',
            alt: 'A cart with two tees showing total savings and a prompt to add one more to reach the next tier.',
        },
    },
    {
        title: 'Targeting that stays in your control',
        text: 'Apply an offer to all products, chosen products, collections or variants (Pro), with exclusions and a priority for overlaps. A dashboard check shows which offer applies to any product.',
        image: {
            src: '/guides/tierly/activate-offer.webp',
            alt: 'The Tierly offers list where an offer is activated, then the home screen with Store health showing the discount connected.',
        },
    },
    {
        title: 'One switch, every theme',
        text: 'Turn on the Tierly app embed and the table and cart nudge appear. On an Online Store 2.0 theme you can also place a block exactly where you want it.',
        image: {
            src: '/guides/tierly/theme-embed.webp',
            alt: 'The setup guide opening the theme editor on App embeds, where Tierly is switched on and saved.',
        },
    },
    {
        title: 'Schedules and analytics on Pro',
        text: 'Give an offer start and end dates, with an ends-in countdown on the table, and follow orders, units, discount given and revenue, with a per-offer breakdown for labeled offers.',
    },
]

const places = [
    {
        icon: LayersIcon,
        title: 'Product page',
        text: 'The price table lists every tier with its per-unit price and highlights the one the current quantity reaches.',
    },
    {
        icon: CartIcon,
        title: 'Cart',
        text: 'The cart upsell shows total savings and how many more units unlock the next tier.',
    },
    {
        icon: BoltIcon,
        title: 'Checkout',
        text: 'The saving appears as a discount line on the order summary, labeled the way you set it.',
    },
]

const builtIn = [
    'One minimum quantity per discount, so a ladder of 2+, 5+ and 10+ means several separate discounts.',
    'Nothing on the product page: shoppers find out about the saving in the cart.',
    'Each rule is managed on its own, with no view of which one wins for a product.',
]

const withTierly = [
    'One ladder per offer, and every cart line gets the highest tier it reaches.',
    'A price table on the product page and a nudge in the cart.',
    'A dashboard check that shows which offer applies to any product, and what it overrides.',
]

const faqs: FaqItem[] = [
    {
        q: 'How does Tierly apply the discount?',
        a: 'Tierly runs as a Shopify Function. When the quantity of a single item (one variant) in the cart reaches a tier, Shopify applies the discount automatically at checkout. Shoppers never enter a code.',
    },
    {
        q: 'Does it change the price on my product page?',
        a: 'No. Your product price stays exactly as you set it in Shopify. The price table shows what each quantity will cost, and the saving appears in the cart and at checkout once the quantity reaches a tier.',
    },
    {
        q: 'Which themes does it work with?',
        a: 'The Tierly app embed works with every theme. Placing the price table as a block yourself needs an Online Store 2.0 theme.',
    },
    {
        q: 'Does it work with my other discounts?',
        a: 'Order discounts and shipping discounts combine with Tierly by default. Combining with other automatic product discounts is off by default so a product is never discounted twice by accident, and you can turn it on in Settings.',
    },
    {
        q: 'Is there a free plan?',
        a: 'Yes. Free runs up to three active offers with no time limit. Pro adds unlimited offers, scheduling, variant-level targeting and analytics, and starts with a 7-day free trial, available once per store.',
    },
    {
        q: 'What happens if I uninstall Tierly?',
        a: 'Volume discounts stop applying immediately and your products return to their normal prices. Your store data is then scheduled for deletion, as described in the privacy policy.',
    },
]

const TierlyPage = () => (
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
                                src="/solora-tierly.webp"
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
                                    Tierly
                                </h1>
                            </div>
                        </div>

                        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
                            Quantity breaks that show shoppers what they save and apply at checkout,
                            with no discount codes.
                        </p>

                        <div className="mt-7 flex flex-wrap items-center gap-3">
                            <a
                                href="https://apps.shopify.com/solora-tierly"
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
                        src="/guides/tierly/tier-ladder.webp"
                        width={1200}
                        height={750}
                        alt="A tee product page with Tierly's quantity cards: 2+, 3+ marked Best value, and 6+. Raising the quantity from 1 to 3 lights up each tier it reaches, then clicking 6+ sets the quantity to 6."
                        priority
                    />
                </div>
            </div>
        </section>

        <div className="mx-auto max-w-6xl space-y-14 px-6 py-16">
            <Section
                id="how-it-works"
                eyebrow="How it works"
                title="From tier ladder to discounted checkout"
                lead="Set it up once. Shoppers see the saving before they add to cart, and Shopify applies it for you."
            >
                <ol className="grid gap-6 md:grid-cols-3">
                    {steps.map(({ title, text }, idx) => (
                        <li key={title} className="flex gap-4">
                            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                                {idx + 1}
                            </span>
                            <div className="min-w-0">
                                <h3 className="text-base font-semibold leading-7">{title}</h3>
                                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                                    {text}
                                </p>
                            </div>
                        </li>
                    ))}
                </ol>
            </Section>

            <Section
                id="features"
                eyebrow="Features"
                title="Everything a quantity break needs"
                lead="Tiers, a storefront table, a cart nudge and an automatic checkout discount, in one app."
            >
                <div className="grid gap-4 md:grid-cols-2">
                    {features.map(({ title, text, image }) => (
                        <Card key={title} className="flex flex-col p-6">
                            <h3 className="text-base font-semibold">{title}</h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                                {text}
                            </p>
                            {image && (
                                <Figure
                                    className="mt-5"
                                    src={image.src}
                                    width={1200}
                                    height={750}
                                    alt={image.alt}
                                />
                            )}
                        </Card>
                    ))}
                </div>
            </Section>

            <Section
                id="where"
                eyebrow="Storefront"
                title="Where shoppers see it"
                lead="Three touchpoints, each doing a different job."
            >
                <div className="grid gap-4 md:grid-cols-3">
                    {places.map(({ icon: Icon, title, text }) => (
                        <Card key={title} className="p-5">
                            <span className="inline-grid size-9 place-items-center rounded-lg border bg-muted text-foreground">
                                <Icon className="size-4.5" />
                            </span>
                            <h3 className="mt-3.5 text-sm font-semibold">{title}</h3>
                            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                                {text}
                            </p>
                        </Card>
                    ))}
                </div>
                <Figure
                    className="mt-8"
                    src="/guides/tierly/cart-checkout.webp"
                    width={1200}
                    height={750}
                    alt="A shopper raises the quantity on a product page, adds it to the cart where the Tierly block shows the savings, then checks out and sees the volume discount on the order summary."
                    caption="From product page to checkout: the tier the cart reaches is discounted automatically and labeled on the order summary."
                />
            </Section>

            <Section
                id="plans"
                eyebrow="Plans"
                title="Free to start, Pro when you need more"
                lead="Free is a real plan with no time limit. Pro costs $9.99 every 30 days or $99 per year, billed through Shopify, and starts with a 7-day free trial."
            >
                <PlanTable compact />
                <p className="mt-4 text-sm text-muted-foreground">
                    Pro and Pro Annual include the same features.{' '}
                    <Link
                        href="/tierly/pricing"
                        className="font-medium text-foreground underline underline-offset-4"
                    >
                        See the full comparison and pricing questions
                    </Link>
                    .
                </p>
            </Section>

            <Section
                id="built-in"
                eyebrow="Compared"
                title="Why not Shopify’s built-in way?"
                lead="A standard automatic discount can give a saving at a minimum quantity. Tierly is built for ladders and for showing them."
            >
                <div className="grid gap-4 md:grid-cols-2">
                    {[
                        { title: 'A Shopify automatic discount on its own', items: builtIn },
                        { title: 'With Tierly', items: withTierly },
                    ].map(({ title, items }) => (
                        <Card key={title} className="p-6">
                            <h3 className="text-base font-semibold">{title}</h3>
                            <ul className="mt-4 space-y-2.5 border-t pt-5 text-sm">
                                {items.map((item) => (
                                    <li key={item} className="flex gap-2.5">
                                        <CheckIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                                        <span className="text-muted-foreground">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </Card>
                    ))}
                </div>
                <div className="mt-6">
                    <Callout title="Built on Shopify’s own discount system">
                        Tierly adds one automatic discount to your store and Shopify applies it, so
                        it follows the same checkout rules as the rest of your discounts.
                    </Callout>
                </div>
            </Section>

            <Section id="faq" eyebrow="FAQ" title="Common questions">
                <Faq items={faqs} />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: faqSchema(faqs) }}
                />
            </Section>

            <Section id="more" eyebrow="More" title="Documentation, pricing and policies">
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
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
            </Section>

            <section className="border-t pt-14 text-center">
                <h2 className="mx-auto max-w-md text-balance text-2xl font-bold tracking-tight sm:text-3xl">
                    Ready to try Tierly?
                </h2>
                <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-muted-foreground">
                    Install it from the Shopify App Store, or read the documentation first.
                </p>
                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <a
                        href="https://apps.shopify.com/solora-tierly"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(buttonVariants({ variant: 'default', size: 'lg' }))}
                    >
                        Install on Shopify
                    </a>
                    <Link
                        href="/tierly/docs"
                        className={cn(buttonVariants({ variant: 'outline', size: 'lg' }))}
                    >
                        Documentation
                    </Link>
                </div>
            </section>
        </div>
    </>
)

export default TierlyPage
