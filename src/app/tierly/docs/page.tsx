import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'

import { Callout, Section } from '@/components/docs-shell'
import { Figure } from '@/components/figure'
import {
    ArrowRightIcon,
    BoltIcon,
    CartIcon,
    ChartIcon,
    CheckIcon,
    ChevronDownIcon,
    LayersIcon,
    LifeBuoyIcon,
    MailIcon,
    SlidersIcon,
} from '@/components/icons'
import { buttonVariants } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { siteConfig } from '@/lib/site'
import { cn } from '@/lib/utils'

import { DataTable } from '../data-table'

export const metadata: Metadata = {
    title: 'Solora Tierly — Help & Documentation',
    description:
        'How Solora Tierly applies quantity breaks at checkout, how to set it up on your theme, and what to check when a volume discount is not applying.',
    alternates: { canonical: '/tierly/docs' },
    openGraph: {
        title: 'Solora Tierly: Quantity Breaks — Help & Documentation | Solora',
        description:
            'How Solora Tierly applies quantity breaks at checkout, how to set it up on your theme, and what to check when a volume discount is not applying.',
        url: '/tierly/docs',
        images: [siteConfig.ogImage],
    },
}

const chapters = [
    { id: 'how-it-works', label: 'How Tierly works' },
    { id: 'setup', label: 'Add it to your theme' },
    { id: 'first-offer', label: 'Create your first offer' },
    { id: 'examples', label: 'Worked examples' },
    { id: 'storefront', label: 'Where shoppers see it' },
    { id: 'appearance', label: 'Make it match your theme' },
    { id: 'compatibility', label: 'Compatibility' },
    { id: 'stacking', label: 'Other discounts' },
    { id: 'plans', label: 'Free vs Pro' },
    { id: 'changing-plans', label: 'Upgrade, downgrade, cancel' },
    { id: 'analytics', label: 'Reading your analytics' },
    { id: 'health', label: 'Store health' },
    { id: 'limits', label: 'Limits at a glance' },
    { id: 'troubleshooting', label: 'Discount not applying?' },
    { id: 'uninstall', label: 'Uninstall and your data' },
    { id: 'help', label: 'Get help' },
]

const highlights = [
    {
        icon: BoltIcon,
        href: '#how-it-works',
        title: 'How it works',
        text: 'The one thing to understand before you start.',
    },
    {
        icon: LayersIcon,
        href: '#setup',
        title: 'Setup',
        text: 'Add the price table to your product page.',
    },
    {
        icon: LifeBuoyIcon,
        href: '#troubleshooting',
        title: 'Troubleshooting',
        text: 'Discount not showing at checkout? Start here.',
    },
]

const steps = [
    {
        title: 'You build a tier ladder',
        text: 'In the Tierly admin you set the quantity breaks — buy 3 save 10%, buy 6 save 18%, and so on — and choose which products they apply to.',
    },
    {
        title: 'Shoppers see the ladder on the product page',
        text: 'Tierly shows the tiers with real per-unit prices, so the incentive to add more is visible before the cart.',
    },
    {
        title: 'Shopify applies the discount at checkout',
        text: 'Tierly runs as a Shopify Function. When the quantity of a single item (one variant) in the cart reaches a tier, the discount is applied automatically — no codes for the shopper to enter, nothing for you to approve.',
    },
]

const setupPaths = [
    {
        icon: SlidersIcon,
        badge: 'Recommended',
        title: 'Turn on the Tierly app embed',
        note: 'One switch, every theme — Dawn, Horizon, older themes and heavily customized builds alike.',
        steps: [
            'On your Tierly dashboard, click Turn on Tierly. The theme editor opens on a product page, on App embeds, with Tierly already switched on.',
            'Click Save. The price table shows above the Add to cart button on product pages, and the cart upsell below your items on the cart page.',
            'If it lands in the wrong place, open Settings → Placement in Tierly and click Pick on store for the product page or cart page. Your store opens: click the spot, choose Above, Below, Inside top or Inside bottom, save there, then press Save in Tierly. Or choose Ask us to set it to open chat.',
            'To hide Tierly from your store, switch the embed off and save. Pause an offer in Tierly to stop its discount too.',
        ],
    },
    {
        icon: LayersIcon,
        badge: 'Optional',
        title: 'Place an app block yourself',
        note: 'For an exact spot on an Online Store 2.0 theme. Blocks only show while the Tierly embed is on, and the embed steps aside on any page that has one.',
        steps: [
            'In your Shopify admin go to Online Store → Themes → Customize.',
            'Switch the top template selector to Products → Default product.',
            'Click Add block in the product information area, open the Apps group, and pick Tierly price table.',
            'Drag it where you want it — just under the quantity selector works well — then Save.',
            'Optional: on the Cart template, add the Tierly cart upsell block to nudge shoppers toward the next tier.',
        ],
    },
]

const tierTypes = [
    {
        title: 'Percentage off',
        text: 'Buy 6 or more, save 15%. The most common ladder and the easiest for shoppers to parse.',
    },
    {
        title: 'Fixed amount off',
        text: 'Buy 6 or more, take $5 off each unit. Useful when your margin is a flat figure rather than a ratio.',
    },
    {
        title: 'Fixed price per item',
        text: 'Buy 12 or more, pay $19 each. Best for wholesale-style pricing where the target price matters more than the saving.',
    },
]

const blockSettings: { title: string; text: ReactNode }[] = [
    {
        title: 'Layout',
        text: (
            <>
                Render the tiers as a{' '}
                <strong className="font-semibold text-foreground">Table</strong>, as{' '}
                <strong className="font-semibold text-foreground">Cards (bundle picker)</strong> or as a{' '}
                <strong className="font-semibold text-foreground">List (matches your theme)</strong>. A
                table reads like a price list; cards read like a choice between packs; the list uses your
                theme&rsquo;s font and has its own background and text colors, a small line above the
                heading and a footnote. Same data every way, so try them and keep whichever suits the
                product.
            </>
        ),
    },
    {
        title: 'Accent color & corner radius',
        text: 'One color drives the highlighted row, the Best value badge and the countdown, so the block picks up your brand without any CSS. Corner radius runs from 0 to 24px — square it off or round it to match your buttons. Set them on each block in the theme editor; with only the app embed on, choose Table or List under Price table look in the embed settings.',
    },
    {
        title: 'Clickable tiers',
        text: 'On by default: clicking a tier sets the quantity field to that tier minimum, so a shopper reaches the saving in one tap. Turn it off if your theme uses an unusual quantity input. Set it on the price table block in the theme editor; the cart upsell has no equivalent.',
    },
    {
        title: '“Ends in” countdown',
        text: 'Appears on its own whenever the offer has an end date, so there is nothing to switch on. The prefix and the d / h / m unit letters are text settings, so it reads correctly in any language.',
    },
    {
        title: 'Every label is a text field',
        text: (
            <>
                Buy, Save, /ea, /item, Best value, the heading and all the cart-upsell wording are
                text settings —{' '}
                <strong className="font-semibold text-foreground">
                    this is also how you translate the storefront
                </strong>
                . Leave a field blank and Tierly translates it automatically into your
                storefront&rsquo;s language: English, German, Spanish, French, Japanese, Portuguese
                (Brazil), Portuguese (Portugal) and Vietnamese ship built in, and any other language
                shows English. With only the app embed on, the automatic translation is used.
                Anything you type is shown as is, in every language, and the theme editor text you
                enter can be translated with Shopify&rsquo;s Translate &amp; Adapt app, like other
                theme content. Tierly&rsquo;s admin language (English, 日本語, Français, Deutsch,
                Español and Português (Brasil)) is a separate setting and does{' '}
                <strong className="font-semibold text-foreground">not</strong> change the
                storefront.
            </>
        ),
    },
    {
        title: 'Cart upsell',
        text: 'The cart block carries its own heading, accent color and corner radius, plus a Show total savings toggle that adds a row with the whole cart discount total, including any discounts that do not come from Tierly.',
    },
]

const faqs: { q: string; a: ReactNode }[] = [
    {
        q: 'The price on my product page did not change',
        a: 'That is expected. Tierly never rewrites your product price — the tier ladder is shown by the price table block, and the actual discount is applied by Shopify at checkout. Add the product to the cart at a qualifying quantity and you will see the discount line appear.',
    },
    {
        q: 'The discount is not applied at checkout',
        a: (
            <>
                Work down this list.
                <ol className="mt-3 list-decimal space-y-2 pl-5">
                    <li>
                        The offer is set to{' '}
                        <strong className="font-semibold text-foreground">Active</strong>, and if
                        you gave it a schedule, today falls inside the start and end dates.
                    </li>
                    <li>
                        That item&rsquo;s own quantity in the cart has reached the first tier. Each
                        variant is counted separately, never added together.
                    </li>
                    <li>
                        The product is inside the offer target and not in its exclusions. A
                        collection target only covers products currently in that collection.
                    </li>
                    <li>
                        Another automatic product discount is winning.{' '}
                        <strong className="font-semibold text-foreground">
                            Combine with other product discounts
                        </strong>{' '}
                        is off by default — see the stacking section above.
                    </li>
                    <li>
                        Another offer is overriding this one. Open{' '}
                        <strong className="font-semibold text-foreground">
                            &ldquo;Which offer applies?&rdquo;
                        </strong>{' '}
                        on the dashboard to see which.
                    </li>
                    <li>
                        The checkout discount itself is missing.{' '}
                        <strong className="font-semibold text-foreground">Store health</strong> says
                        so, and{' '}
                        <strong className="font-semibold text-foreground">
                            Settings → Troubleshooting → Reconnect storefront
                        </strong>{' '}
                        rebuilds it.
                    </li>
                </ol>
            </>
        ),
    },
    {
        q: 'The block is on my product page but shows nothing',
        a: 'First check Tierly is switched on under App embeds — a block stays hidden while the embed is off, and in the theme editor it says so. Otherwise, in the theme editor — and only there, never for shoppers — Tierly prints the reason it rendered nothing, so you rarely have to guess. It will tell you that no pricing rules have been published to the store yet, that this product has no rule of its own and no store-wide rule covers it, that the product is excluded from your store-wide rule, that the end date has already passed, or that the tiers cannot be shown in the currency the storefront is currently displaying. The app embed also reports when it could not read the product on the page, when every tier works out at or above the current price, and when the page is neither a product nor a cart page.',
    },
    {
        q: 'I cannot find the Tierly price table block in the theme editor',
        a: 'The block needs an Online Store 2.0 theme and Tierly switched on under App embeds. Without the block, the embed alone covers every theme.',
    },
    {
        q: 'Some tiers vanish when a shopper switches currency',
        a: 'Percentage tiers convert cleanly, so they follow the shopper into any currency you sell in through Shopify Markets. Fixed amount off and fixed price per item cannot — $5 off must never quietly become ¥5 off. So whenever the storefront is showing a currency other than your own, Tierly hides those tiers, both on the price table and at checkout. An offer built entirely from amount or fixed-price tiers therefore shows those shoppers nothing at all. If you sell across currencies, build the ladder from percentage tiers.',
    },
    {
        q: 'The Tierly discount disappeared from my Shopify Discounts list',
        a: (
            <>
                Every offer you run is applied through a single automatic discount in your Shopify
                admin, called{' '}
                <strong className="font-semibold text-foreground">Tierly volume pricing</strong>.
                Deleting it stops every offer at once. Tierly notices and rebuilds it on its own,
                and{' '}
                <strong className="font-semibold text-foreground">
                    Settings → Troubleshooting → Reconnect storefront
                </strong>{' '}
                forces it immediately — recreating the discount and re-pushing your live offers. The
                badge beside that button tells you whether it is currently working, and a rebuild
                that fails shows you the actual error rather than a generic message.
            </>
        ),
    },
    {
        q: 'A collection I target changed — do I need to re-save the offer?',
        a: 'No. Tierly listens for collection updates and resyncs targeting on its own. Products added to the collection start qualifying without any action from you.',
    },
    {
        q: 'Does Tierly slow my storefront down?',
        a: 'It depends which path you use, and neither one blocks the page. The price table block is rendered server-side in Liquid, so it arrives with the rest of the page and causes no layout shift. The app embed loads a small deferred script that reads your product and cart JSON after the page has painted, so the table appears a moment after everything else. Either way there is no blocking third-party script on your product pages.',
    },
    {
        q: 'What happens to my discounts if I uninstall the app?',
        a: 'The Shopify Function is removed with the app, so volume discounts stop applying immediately and your products return to their normal prices. Your store data is scheduled for deletion — see the privacy policy.',
    },
    {
        q: 'Saving an offer says I have reached the active offer limit',
        a: 'Free runs three active offers at a time. Pause another offer from Quantity breaks, or upgrade to Pro to run as many as you like. Paused offers and offers you import as drafts do not count toward the limit.',
    },
    {
        q: 'An offer paused itself',
        a: 'Two things pause an offer on their own. A plan change does it, because Free keeps up to three offers and cannot run scheduled or variant-targeted ones. So does the removal of every product an offer targeted. Store health names the offers involved. Nothing is deleted, so open the offer, fix its targeting if needed, and activate it again.',
    },
    {
        q: 'Import CSV skipped some rows',
        a: 'A file can hold up to 200 offers and be up to 4 MB; split a bigger one. A row that cannot be imported is skipped with its row number and the reason, such as a missing name, a tier that is not valid, or targets that are not chosen. On Free, rows that target variants are skipped and start and end dates are left out, because those are Pro features. Every row that does import is paused so you can review it first.',
    },
    {
        q: 'The cart upsell does not show in my cart drawer',
        a: 'The cart upsell appears on the cart page and is not placed inside a cart drawer or cart notification. The discount itself is applied by Shopify in the cart and at checkout. If you want the nudge, send shoppers to the cart page or add the Tierly cart upsell block to your cart template.',
    },
    {
        q: 'The price table is in the wrong place',
        a: 'Open Settings → Placement and click Pick on store for the product page or cart page: click the spot on your store, choose Above, Below, Inside top or Inside bottom, save there, then press Save in Tierly. Or place the Tierly price table block yourself in the theme editor; if the block is on the page, the block decides and Placement is ignored.',
    },
    {
        q: 'What is the Offer idea card on my home page?',
        a: 'It appears when at least three recent orders stop at the same quantity below the first tier of a live offer, and more orders stop short than reach it. Add a tier opens the offer with a lower tier filled in at half your first saving. Nothing changes until you save, and Not now hides the card.',
    },
    {
        q: 'Analytics is locked or shows nothing for an offer',
        a: 'Analytics is a Pro feature. The numbers keep accruing on Free, so they appear when you upgrade. For per-offer figures give the offer its own checkout label before the orders come in, because an offer without a custom label is counted in your store totals only.',
    },
    {
        q: 'The storefront text is in the wrong language',
        a: 'Leave a text field blank and Tierly translates it into your storefront language when that language is English, German, Spanish, French, Japanese, Portuguese (Brazil), Portuguese (Portugal) or Vietnamese. Any other language shows English. Text you type is shown as is, in every language. The Tierly admin language is a separate setting and does not change the storefront.',
    },
]

const examples = [
    {
        title: 'Everyday consumables',
        note: 'Coffee, skincare, pet food. This is the Gentle preset.',
        fields: [
            ['Name', 'Coffee multi-buy'],
            ['Applies to', 'Collections: Whole bean coffee'],
            ['Tier 1', '2+ · Percentage off · 5%'],
            ['Tier 2', '5+ · Percentage off · 10% · Best value'],
            ['Tier 3', '10+ · Percentage off · 15%'],
            ['Checkout label', 'Multi-buy savings'],
        ],
        math: 'On a $20 bag: 2 bags cost $38 ($19 each), 5 cost $90 ($18 each), 10 cost $170 ($17 each).',
    },
    {
        title: 'Apparel multipacks',
        note: 'Small packs that reward a second and third piece. This is the Bundle preset.',
        fields: [
            ['Name', 'Tee multipacks'],
            ['Applies to', 'Products: Classic Tee'],
            ['Tier 1', '2+ · Percentage off · 10%'],
            ['Tier 2', '3+ · Percentage off · 15% · Best value'],
            ['Tier 3', '5+ · Percentage off · 20%'],
            ['Checkout label', 'Pack savings'],
        ],
        math: 'On a $24 tee: 2 cost $43.20 ($21.60 each), 3 cost $61.20 ($20.40 each), 5 cost $96 ($19.20 each). Each size and color is its own variant, so 2 small plus 1 medium does not reach 3+.',
    },
    {
        title: 'Case pricing',
        note: 'Wholesale-style, where the target price matters more than the percentage.',
        fields: [
            ['Name', 'Case pricing'],
            ['Applies to', 'Products: Hot sauce 150ml'],
            ['Tier 1', '12+ · Fixed price per item · $19.00'],
            ['Tier 2', '24+ · Fixed price per item · $17.00 · Best value'],
            ['Checkout label', 'Case price'],
        ],
        math: 'On a $24 bottle: 12 cost $228 ($60 off), 24 cost $408 ($168 off). Fixed prices are in your store currency, so shoppers checking out in another currency do not get these tiers.',
    },
    {
        title: 'One size only (Pro)',
        note: 'When only the 500ml size should carry a break.',
        fields: [
            ['Name', 'Large bottle break'],
            ['Applies to', 'Variants: Shampoo, 500ml'],
            ['Tier 1', '3+ · Fixed amount off · $2.00 per unit'],
            ['Checkout label', 'Large bottle deal'],
        ],
        math: 'On an $18 bottle: 3 cost $48 ($16 each). Other sizes of the same product are not discounted.',
    },
]

const csvSteps = [
    'On Quantity breaks, click Export CSV to download your offers in exactly the right shape, or build the sheet from the columns below.',
    'Fill one row per offer. List several product, variant or collection IDs in one cell separated by a pipe, like a|b|c.',
    'Put the tiers in the tiers column as JSON, for example [{"qty":3,"type":"percent","value":10,"highlight":false}]. The type is percent, amount or fixed.',
    'Click Import CSV and choose the file. Every row lands as a paused draft, whatever its status column says, so nothing goes live until you open it and activate it.',
]

const csvColumns = [
    'name',
    'status',
    'appliesTo',
    'targetIds',
    'excludeIds',
    'tiers',
    'label',
    'startsAt',
    'endsAt',
]

const compat = [
    [
        'Any Online Store theme',
        'Supported',
        'Turn on the Tierly app embed. The price table appears on product pages and the cart upsell on the cart page.',
    ],
    [
        'Online Store 2.0 themes',
        'Supported',
        'Add the Tierly price table or cart upsell block in the theme editor to place it exactly. The embed steps aside on any page that has a block.',
    ],
    [
        'Cart drawer or slide-out cart',
        'Partly',
        'The checkout discount applies in the cart and at checkout, but the Tierly cart upsell appears on the cart page and not inside a drawer or cart notification. Whether your drawer shows the discounted price is up to the theme, so test it.',
    ],
    [
        'Shopify Markets and other currencies',
        'Percentage tiers only',
        'Percentage tiers follow shoppers into any currency. Fixed amount off and fixed price per item are in your store currency, so they are hidden, on the table and at checkout, when the shopper sees another currency.',
    ],
    [
        'Storefront languages',
        '8 built in',
        'English, German, Spanish, French, Japanese, Portuguese (Brazil), Portuguese (Portugal) and Vietnamese. Any other language shows English until you type your own text.',
    ],
    [
        'Tierly admin languages',
        '6',
        'English, Japanese, French, German, Spanish and Portuguese (Brazil). This is a separate setting and does not change the storefront.',
    ],
    [
        'Shopify POS',
        'Not supported',
        'Tierly is built for the Online Store. Its price table and cart upsell are Online Store blocks.',
    ],
]

const limits = [
    ['Active offers', '3', 'Unlimited'],
    ['Offer name', '60 characters', '60 characters'],
    ['Checkout label', '40 characters', '40 characters'],
    ['Priority', '0 to 1000', '0 to 1000'],
    ['Products in one offer', '400', '400'],
    [
        'Products across all live offers',
        'About 460 to 490 at 3 tiers',
        'About 460 to 490 at 3 tiers',
    ],
    ['Discounted lines in one cart', 'About 130', 'About 130'],
    ['Variants in one offer', 'Not available', '400'],
    ['Collections in one offer', '50', '50'],
    [
        'Tiers in one offer',
        'At least 1, quantities must differ',
        'At least 1, quantities must differ',
    ],
    ['Best value tiers per offer', '1', '1'],
    ['Percentage per tier', 'Above 0, up to 100', 'Above 0, up to 100'],
    ['Offers per CSV import', '200', '200'],
    ['CSV file size', '4 MB', '4 MB'],
    ['Start and end dates', 'Not available', 'Available'],
    ['Analytics windows', 'Not available', '7, 30 or 90 days'],
    ['Free trial', 'None', '7 days, once per store'],
]

const healthChecks = [
    'The checkout discount is missing, or its rules are too large to publish (broken).',
    'Offers paused automatically because every product they targeted was removed (broken).',
    'The checkout discount is switched off.',
    'Tierly is off under App embeds in your theme.',
    'Offers target products hidden from the Online Store.',
    'Offers paused after a plan change.',
    'The storefront sync is out of date.',
]

const combineDefaults: { label: string; state: 'On' | 'Off'; text: string }[] = [
    {
        label: 'Order discounts',
        state: 'On',
        text: 'Cart-total discounts, like $10 off the order, apply alongside volume pricing.',
    },
    {
        label: 'Other product discounts',
        state: 'Off',
        text: 'Off by default so a product is never discounted twice by accident. Turn it on if you run another product-level automatic discount — including a bundle app — and want both to apply.',
    },
    {
        label: 'Shipping discounts',
        state: 'On',
        text: 'Free or reduced shipping applies alongside volume pricing.',
    },
]

const plans = [
    {
        name: 'Free',
        price: '$0',
        cadence: 'forever',
        features: [
            '3 active offers',
            'All three tier types',
            'Product & collection targeting, with exclusions',
            'Automatic checkout discounts',
            'Storefront price table & cart upsell',
            'Live chat support',
        ],
        featured: false,
    },
    {
        name: 'Pro',
        price: '$9.99',
        cadence: 'per month, or $99/yr',
        features: [
            'Unlimited active offers',
            'Offer scheduling (start & end dates)',
            'Variant-level targeting',
            'Analytics, including per-offer revenue',
            '7-day free trial',
        ],
        featured: true,
    },
]

const TierlyDocsPage = () => (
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
                        src="/solora-tierly.webp"
                        alt=""
                        width={64}
                        height={64}
                        className="size-16 rounded-2xl border shadow-sm"
                    />
                    <div>
                        <span className="inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm">
                            <span className="size-1.5 rounded-full bg-primary" />
                            Documentation
                        </span>
                        <h1 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                            Getting the most out of Tierly
                        </h1>
                        <p className="mt-3 text-sm text-muted-foreground">
                            Listed on the Shopify App Store as{' '}
                            <strong className="font-semibold text-foreground">
                                Solora Tierly: Quantity Breaks
                            </strong>
                            .
                        </p>
                    </div>
                </div>

                <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
                    Everything you need to set up volume pricing, understand where the discount
                    shows up, and fix the handful of things that commonly trip merchants up.                 </p>

                <div className="mt-10 grid gap-3 sm:grid-cols-3">
                    {highlights.map(({ icon: Icon, href, title, text }) => (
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
        </section>

        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 lg:grid-cols-[13rem_1fr] lg:gap-16">
            <aside className="hidden lg:block">
                <nav className="sticky top-24">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                        On this page
                    </p>
                    <ul className="mt-4 space-y-1 border-l text-sm">
                        {chapters.map(({ id, label }) => (
                            <li key={id}>
                                <a
                                    href={`#${id}`}
                                    className="-ml-px block border-l border-transparent py-1.5 pl-4 text-muted-foreground transition-colors hover:border-l-foreground hover:text-foreground"
                                >
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </aside>

            <div className="min-w-0 space-y-14">
                <Section
                    id="how-it-works"
                    eyebrow="Start here"
                    title="How Tierly works"
                    lead="Tierly turns a quantity ladder into an automatic discount. Three moving parts, and only the first one needs your attention."
                >
                    <ol className="space-y-5">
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

                    <div className="mt-8">
                        <Callout title="The one thing merchants get wrong">
                            Tierly does{' '}
                            <strong className="font-semibold text-foreground">not</strong> rewrite
                            the price shown on your product page. That price stays exactly as you
                            set it in Shopify. The saving appears in the cart and at checkout, once
                            the quantity reaches a tier. This is how Shopify Functions work, and it
                            is why shoppers never need a discount code.
                        </Callout>
                    </div>
                </Section>

                <Section
                    id="setup"
                    eyebrow="Setup"
                    title="Turn it on in your theme"
                    lead="The checkout discount is set up the first time you save or activate an offer, so discounts apply at checkout from then on. Turning Tierly on in your theme is what makes the savings visible on the product page. The Setup guide on your dashboard has a “Turn on Tierly” button that opens the theme editor on a product page, on App embeds, and the Store health card afterwards tells you whether Tierly is on in your published theme."
                >
                    <div className="grid gap-4 md:grid-cols-2">
                        {setupPaths.map(({ icon: Icon, badge, title, note, steps }) => (
                            <Card key={title} className="flex flex-col p-6">
                                <div className="flex items-center justify-between gap-3">
                                    <span className="inline-grid size-9 place-items-center rounded-lg border bg-muted text-foreground">
                                        <Icon className="size-4.5" />
                                    </span>
                                    <span className="rounded-full border bg-background px-2.5 py-0.5 text-[0.7rem] font-semibold uppercase tracking-wide text-muted-foreground">
                                        {badge}
                                    </span>
                                </div>
                                <h3 className="mt-4 text-base font-semibold">{title}</h3>
                                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                                    {note}
                                </p>
                                <ol className="mt-5 space-y-3 border-t pt-5">
                                    {steps.map((step, idx) => (
                                        <li
                                            key={step}
                                            className="flex gap-3 text-sm leading-relaxed"
                                        >
                                            <span className="grid size-5 shrink-0 place-items-center rounded-md border bg-muted text-[0.7rem] font-semibold text-foreground">
                                                {idx + 1}
                                            </span>
                                            <span className="text-muted-foreground">{step}</span>
                                        </li>
                                    ))}
                                </ol>
                            </Card>
                        ))}
                    </div>

                    <Figure
                        className="mt-8"
                        src="/guides/tierly/theme-embed.webp"
                        width={1200}
                        height={750}
                        alt="The setup guide step Turn on Tierly in your theme. Its Turn on Tierly button opens the theme editor on App embeds, the cursor switches on Tierly, and the quantity breaks appear on the product page in the preview. Then it clicks Save."
                        caption="One switch under App embeds turns Tierly on for product and cart pages. The preview shows the price table as soon as it is on."
                    />

                    <Figure
                        className="mt-6"
                        src="/guides/tierly/theme-editor.webp"
                        width={1200}
                        height={750}
                        alt="The cursor drags the Tierly price table block under Price on the Default product template, the quantity breaks move under the price in the preview, then the cursor clicks Save."
                        caption="Optional, on an Online Store 2.0 theme: Add block, Apps, Tierly price table, then Save — for when you want the table in an exact spot."
                    />
                </Section>

                <Section
                    id="first-offer"
                    eyebrow="Offers"
                    title="Create your first offer"
                    lead="An offer is one tier ladder plus the products it applies to. Open Tierly from your Shopify admin and click Create offer."
                >
                    <div className="space-y-4">
                        <Card className="p-6">
                            <h3 className="text-base font-semibold">
                                1. Choose what it applies to
                            </h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                                Target all products, a hand-picked list, or entire collections.
                                Collection targeting stays live: products you add to that collection
                                later start qualifying on their own. On Pro you can go finer and
                                target{' '}
                                <strong className="font-semibold text-foreground">
                                    individual variants
                                </strong>
                                , for when only the 500ml size should carry a volume break.
                            </p>
                            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                                Targeting all products or collections also reveals an{' '}
                                <strong className="font-semibold text-foreground">
                                    Exclude products
                                </strong>{' '}
                                picker, so you can carve out the items that should never be
                                discounted without rebuilding the offer around them.
                            </p>
                        </Card>

                        <Card className="p-6">
                            <h3 className="text-base font-semibold">2. Build the ladder</h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                                Each tier is a minimum quantity plus a discount. Three to four tiers
                                work best — enough to create a ladder, few enough to read at a
                                glance. Mark one as{' '}
                                <strong className="font-semibold text-foreground">
                                    Best value
                                </strong>{' '}
                                to anchor the choice.
                            </p>
                            <div className="mt-5 grid gap-3 sm:grid-cols-3">
                                {tierTypes.map(({ title, text }) => (
                                    <div key={title} className="rounded-lg border bg-muted/40 p-4">
                                        <p className="text-sm font-semibold">{title}</p>
                                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                                            {text}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </Card>

                        <Card className="p-6">
                            <h3 className="text-base font-semibold">3. Activate it</h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                                A new offer is Active and goes live as soon as you save it. On Free,
                                saving fails with a limit message if you already have three active
                                offers. On Pro you can also give it a start and end date for a
                                seasonal or flash sale — outside that window the offer sits idle
                                without you having to remember to switch it off. Give it an end date
                                and the price table adds an{' '}
                                <strong className="font-semibold text-foreground">
                                    &ldquo;Ends in&rdquo;
                                </strong>{' '}
                                countdown on its own.
                            </p>
                            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                                Set a{' '}
                                <strong className="font-semibold text-foreground">
                                    Checkout label
                                </strong>{' '}
                                while you are here. It is both what shoppers read on the order
                                summary and what per-offer analytics attributes to.
                            </p>
                        </Card>

                        <Card className="p-6">
                            <h3 className="text-base font-semibold">
                                4. When two offers cover the same product
                            </h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                                Only one ladder applies to each cart line, and it is resolved the
                                same way every time:{' '}
                                <strong className="font-semibold text-foreground">
                                    most specific wins — variant, then product, then collection,
                                    then all products
                                </strong>
                                . Only when two offers are equally specific does{' '}
                                <strong className="font-semibold text-foreground">Priority</strong>{' '}
                                break the tie, higher winning (0&ndash;1000; leave it at 0 unless
                                offers actually overlap), and after that the most recently created
                                offer.
                            </p>
                            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                                You never have to guess:{' '}
                                <strong className="font-semibold text-foreground">
                                    &ldquo;Which offer applies?&rdquo;
                                </strong>{' '}
                                on the dashboard tells you the answer for any product, and shows
                                what it overrode.
                            </p>
                        </Card>
                    </div>

                    <div className="mt-8 grid gap-6 md:grid-cols-2">
                        <Figure
                            src="/guides/tierly/create-offer.webp"
                            width={1200}
                            height={750}
                            alt="The Create offer page in the Tierly admin. The cursor names the offer Bulk savings, applies it to all products, picks the Gentle preset, edits the second and third tiers and clicks Save."
                            caption="Create offer: name it, choose what it applies to, build the ladder from a preset and save."
                        />
                        <Figure
                            src="/guides/tierly/activate-offer.webp"
                            width={1200}
                            height={750}
                            alt="The Tierly offers list. The cursor activates the Bulk savings offer and a confirmation appears. Back on the home screen, Store health shows the discount connected."
                            caption="Activate the offer from the list. Store health on the home screen confirms the discount is connected."
                        />
                    </div>

                    <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                        Building a lot of these at once?{' '}
                        <strong className="font-semibold text-foreground">Import CSV</strong> on the
                        offers page brings ladders in as paused drafts for you to review before
                        anything goes live, and{' '}
                        <strong className="font-semibold text-foreground">Export CSV</strong> takes
                        them back out. The Quantity breaks page shows 25 offers at a time, with search by
                        offer name or checkout label, status tabs and sorting.
                    </p>
                </Section>

                <Section
                    id="examples"
                    eyebrow="Offers"
                    title="Worked examples"
                    lead="Four ladders with the exact values to enter, and what the shopper pays."
                >
                    <div className="grid gap-4 md:grid-cols-2">
                        {examples.map(({ title, note, fields, math }) => (
                            <Card key={title} className="flex flex-col p-6">
                                <h3 className="text-base font-semibold">{title}</h3>
                                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                                    {note}
                                </p>
                                <dl className="mt-5 space-y-2 border-t pt-5 text-sm">
                                    {fields.map(([label, value]) => (
                                        <div
                                            key={label}
                                            className="grid grid-cols-[7.5rem_1fr] gap-3"
                                        >
                                            <dt className="font-medium">{label}</dt>
                                            <dd className="text-muted-foreground">{value}</dd>
                                        </div>
                                    ))}
                                </dl>
                                <p className="mt-auto border-t pt-4 text-sm leading-relaxed text-muted-foreground">
                                    {math}
                                </p>
                            </Card>
                        ))}
                    </div>

                    <Card className="mt-4 p-6">
                        <h3 className="text-base font-semibold">Create many offers from a CSV</h3>
                        <ol className="mt-4 space-y-3">
                            {csvSteps.map((step, idx) => (
                                <li key={step} className="flex gap-3 text-sm leading-relaxed">
                                    <span className="grid size-5 shrink-0 place-items-center rounded-md border bg-muted text-[0.7rem] font-semibold text-foreground">
                                        {idx + 1}
                                    </span>
                                    <span className="text-muted-foreground">{step}</span>
                                </li>
                            ))}
                        </ol>
                        <p className="mt-5 border-t pt-4 text-sm leading-relaxed text-muted-foreground">
                            Columns:{' '}
                            {csvColumns.map((col) => (
                                <code
                                    key={col}
                                    className="mr-1.5 rounded bg-muted px-1.5 py-0.5 text-xs text-foreground"
                                >
                                    {col}
                                </code>
                            ))}
                        </p>
                    </Card>
                </Section>

                <Section
                    id="storefront"
                    eyebrow="Storefront"
                    title="Where shoppers see it"
                    lead="Three touchpoints, each doing a different job."
                >
                    <div className="grid gap-4 md:grid-cols-[1.1fr_1fr]">
                        <div className="space-y-6">
                            <Figure
                                src="/guides/tierly/tier-ladder.webp"
                                width={1200}
                                height={750}
                                alt="A Classic Tee - Black product page with the Tierly price table in cards: 2+ at $22.80, 3+ at $21.60 marked Best value, and 6+ at $19.68 each. The shopper raises the quantity to 2, then 3, and each tier it reaches is outlined; clicking the 6+ card sets the quantity to 6."
                                caption="The price table on a product page. The tier the current quantity reaches is outlined, and clicking a tier sets the quantity."
                            />
                            <Figure
                                src="/guides/tierly/cart-upsell.webp"
                                width={1200}
                                height={750}
                                alt="A cart with two Classic Tees. The Tierly cart upsell shows Total savings of $2.40 and Classic Tee: Add 1 more to save 10%. The shopper raises the quantity to 3 and the block updates to $7.20 saved and Add 3 more to save 18%."
                                caption="The cart upsell block shows what the cart already saves and how many more units reach the next tier."
                            />
                        </div>

                        <div className="space-y-4">
                            {[
                                {
                                    icon: LayersIcon,
                                    title: 'Product page',
                                    text: 'The price table shows every tier with its real per-unit price, and highlights the row the shopper currently qualifies for as they change the quantity.',
                                },
                                {
                                    icon: CartIcon,
                                    title: 'Cart',
                                    text: 'The optional cart upsell block tells a shopper how many more units unlock the next tier — the moment they are most likely to add one.',
                                },
                                {
                                    icon: BoltIcon,
                                    title: 'Checkout',
                                    text: (
                                        <>
                                            The discount appears as a line on the order summary,
                                            labeled{' '}
                                            <strong className="font-semibold text-foreground">
                                                &ldquo;Volume discount — 6+&rdquo;
                                            </strong>{' '}
                                            by default. Set a{' '}
                                            <strong className="font-semibold text-foreground">
                                                Checkout label
                                            </strong>{' '}
                                            on the offer to say something better — &ldquo;Bulk
                                            savings unlocked 🎉&rdquo; — and Shopify appends the
                                            amount itself. Your offer <em>name</em> is never shown
                                            to shoppers; it is for you.
                                        </>
                                    ),
                                },
                            ].map(({ icon: Icon, title, text }) => (
                                <Card key={title} className="p-5">
                                    <div className="flex gap-3.5">
                                        <span className="mt-0.5 inline-grid size-9 shrink-0 place-items-center rounded-lg border bg-muted text-foreground">
                                            <Icon className="size-4.5" />
                                        </span>
                                        <div className="min-w-0">
                                            <h3 className="text-sm font-semibold leading-9">
                                                {title}
                                            </h3>
                                            <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                                                {text}
                                            </p>
                                        </div>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </div>

                    <Figure
                        className="mt-8"
                        src="/guides/tierly/cart-checkout.webp"
                        width={1200}
                        height={750}
                        alt="A shopper raises the quantity on the Classic Tee - Black page and adds it to the cart. The Tierly cart block shows the savings, then the shopper clicks Checkout and the volume discount shows on the order summary."
                        caption="From product page to checkout: the tier the cart reaches is discounted automatically and labeled on the order summary."
                    />
                </Section>

                <Section
                    id="appearance"
                    eyebrow="Appearance"
                    title="Make it match your theme"
                    lead="The blocks ship deliberately neutral so they inherit your theme rather than fight it. Set the look and wording on each block in Online Store → Themes → Customize — no code, no support ticket. With only the app embed on, the embed&rsquo;s Price table look setting switches between Table and List, and labels are translated automatically into your store&rsquo;s language."
                >
                    <div className="grid gap-3 sm:grid-cols-2">
                        {blockSettings.map(({ title, text }) => (
                            <div key={title} className="rounded-lg border bg-muted/40 p-4">
                                <p className="text-sm font-semibold">{title}</p>
                                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                                    {text}
                                </p>
                            </div>
                        ))}
                    </div>
                </Section>

                <Section
                    id="compatibility"
                    eyebrow="Compatibility"
                    title="Where Tierly works"
                    lead="What is supported on the storefront, and where the limits are."
                >
                    <DataTable
                        caption="Tierly compatibility"
                        heads={['Area', 'Status', 'Details']}
                        rows={compat}
                    />
                </Section>

                <Section
                    id="stacking"
                    eyebrow="Discounts"
                    title="Working alongside your other discounts"
                    lead="Shopify decides which automatic discount wins when several could apply. Tierly gives you the controls that decision depends on."
                >
                    <div className="space-y-4">
                        <Callout
                            tone="warn"
                            title="&ldquo;Combine with other product discounts&rdquo; starts off"
                        >
                            Tierly ships with that one switch off so a product cannot be discounted
                            twice by accident. If you run another automatic product discount and
                            expect both to apply, turn it on in{' '}
                            <strong className="font-semibold text-foreground">
                                Settings → Discount stacking
                            </strong>
                            .                        </Callout>

                        <Card className="p-6">
                            <h3 className="text-base font-semibold">Combine-with settings</h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                                Settings gives you one switch per discount category. These are the
                                defaults:
                            </p>
                            <ul className="mt-5 space-y-3 border-t pt-5">
                                {combineDefaults.map(({ label, state, text }) => (
                                    <li key={label} className="flex gap-3">
                                        <span
                                            className={cn(
                                                'mt-0.5 h-fit shrink-0 rounded-full border px-2 py-0.5 text-[0.7rem] font-semibold uppercase tracking-wide',
                                                state === 'On'
                                                    ? 'bg-foreground text-background'
                                                    : 'bg-muted text-muted-foreground',
                                            )}
                                        >
                                            {state}
                                        </span>
                                        <p className="text-sm leading-relaxed text-muted-foreground">
                                            <strong className="font-semibold text-foreground">
                                                {label}.
                                            </strong>{' '}
                                            {text}
                                        </p>
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-5 border-t pt-5 text-sm leading-relaxed text-muted-foreground">
                                Discounts combine only when both allow it. If either side has the category off, Shopify applies just one of them, usually the one that saves the shopper more.
                            </p>
                        </Card>

                        <Card className="p-6">
                            <h3 className="text-base font-semibold">Also running Mixly?</h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                                Mixly, our bundle app, ships with{' '}
                                <strong className="font-semibold text-foreground">
                                    Combine with product discounts
                                </strong>{' '}
                                on. Tierly&rsquo;s equivalent switch is off. If you run both, turn
                                Tierly&rsquo;s on — otherwise a shopper who qualifies for a bundle{' '}
                                <em>and</em> a quantity break only gets one of them. Mixly&rsquo;s
                                Settings page links merchants straight to this section for exactly
                                this reason.
                            </p>
                            <p className="mt-3 text-sm leading-relaxed">
                                <Link
                                    href="/mixly/docs#stacking"
                                    className="font-medium text-foreground underline underline-offset-4"
                                >
                                    How stacking works in Mixly
                                </Link>
                            </p>
                        </Card>

                        <Callout title="Testing tip">
                            If a discount you expect is missing, temporarily pause your other
                            automatic discounts and retest. If Tierly then applies, the conflict is
                            a stacking rule rather than a problem with the offer itself.
                        </Callout>
                    </div>
                </Section>

                <Section
                    id="plans"
                    eyebrow="Billing"
                    title="Free vs Pro"
                    lead="The free plan is a real plan, not a trial — up to three active offers run indefinitely with automatic checkout discounts and the storefront price table included."
                >
                    <div className="grid gap-4 sm:grid-cols-2">
                        {plans.map(({ name, price, cadence, features, featured }) => (
                            <Card key={name} className={cn('p-6', featured && 'ring-1 ring-ring')}>
                                <div className="flex items-center justify-between gap-3">
                                    <h3 className="text-base font-semibold">{name}</h3>{' '}
                                    {featured && (
                                        <span className="rounded-full bg-primary px-2.5 py-0.5 text-[0.7rem] font-semibold uppercase tracking-wide text-primary-foreground">
                                            Most complete
                                        </span>
                                    )}
                                </div>
                                <p className="mt-3 flex items-baseline gap-1.5">
                                    <span className="text-2xl font-bold tracking-tight">
                                        {price}
                                    </span>{' '}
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

                    <div className="mt-4">
                        <Callout title="Downgrading pauses offers — it never deletes them">
                            Move back to Free and nothing is removed. Tierly keeps up to three
                            Free-eligible offers running, pauses the rest, and the dashboard tells
                            you which ones. An offer using a Pro-only trait — a schedule, or
                            variant-level targeting — is never one of those kept, and its dates are
                            preserved rather than stripped, so a Black Friday ladder does not come
                            back running all year round. If every active offer uses a Pro trait,
                            they all pause. Upgrading doesn&rsquo;t switch paused offers back on:
                            turn on the ones you want from Quantity breaks.
                        </Callout>
                    </div>
                </Section>

                <Section
                    id="changing-plans"
                    eyebrow="Billing"
                    title="Upgrade, downgrade and cancel"
                    lead="Everything is done from Plans & billing in the Tierly app, and every charge runs through Shopify."
                >
                    <div className="grid gap-4 md:grid-cols-2">
                        {[
                            {
                                title: 'Upgrade',
                                text: 'Choose Pro or Pro Annual and approve the charge in Shopify. The first time, you get a 7-day free trial with no charge until it ends. The trial is once per store, so subscribing again later charges from the start.',
                            },
                            {
                                title: 'Switch between monthly and yearly',
                                text: 'Pick the other Pro plan. During the free trial the change applies right away and you keep your remaining free days. After the trial it takes effect at your next billing cycle, so you keep what you already paid for. No new trial starts.',
                            },
                            {
                                title: 'Cancel',
                                text: 'Cancel from Plans & billing. Pro ends right away and Shopify prorates the unused time. Tierly keeps up to three offers Free can run; if more than three are active, you pick one that must stay on.',
                            },
                            {
                                title: 'After a downgrade',
                                text: 'Up to three Free-eligible offers keep running and the rest are paused, not deleted. Upgrading again does not switch them back on, so turn on the ones you want.',
                            },
                        ].map(({ title, text }) => (
                            <Card key={title} className="p-6">
                                <h3 className="text-base font-semibold">{title}</h3>
                                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                                    {text}
                                </p>
                            </Card>
                        ))}
                    </div>
                    <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                        Prices and the full plan comparison are on the{' '}
                        <Link
                            href="/tierly/pricing"
                            className="font-medium text-foreground underline underline-offset-4"
                        >
                            pricing page
                        </Link>
                        .
                    </p>
                </Section>

                <Section
                    id="analytics"
                    eyebrow="Analytics"
                    title="Reading your analytics"
                    lead="Available on Pro. The dashboard answers one question: is volume pricing actually lifting your order value?"
                >
                    <div className="space-y-4">
                        <Card className="p-6">
                            <div className="flex gap-3.5">
                                <span className="mt-0.5 inline-grid size-9 shrink-0 place-items-center rounded-lg border bg-muted text-foreground">
                                    <ChartIcon className="size-4.5" />
                                </span>
                                <div className="min-w-0 space-y-3 text-sm leading-relaxed text-muted-foreground">
                                    <p>
                                        Tierly counts orders, units sold, discount given and revenue
                                        over a window you choose —{' '}
                                        <strong className="font-semibold text-foreground">
                                            7, 30 or 90 days
                                        </strong>{' '}
                                        — attributed to orders where a volume discount applied. Each
                                        figure is shown against the previous window of the same
                                        length. Two derived numbers sit underneath:{' '}
                                        <strong className="font-semibold text-foreground">
                                            average order value
                                        </strong>
                                        , and{' '}
                                        <strong className="font-semibold text-foreground">
                                            return on discount
                                        </strong>{' '}
                                        (revenue earned per $1 given back).
                                    </p>
                                    <p>
                                        <strong className="font-semibold text-foreground">
                                            By offer.
                                        </strong>{' '}
                                        Tierly also keeps a daily rollup per offer. Attribution runs
                                        off the{' '}
                                        <strong className="font-semibold text-foreground">
                                            checkout label
                                        </strong>
                                        : give an offer a custom label and its orders are counted
                                        against it. An offer with no custom label still counts in
                                        your store totals but cannot be separated out — it shares
                                        the default{' '}
                                        <strong className="font-semibold text-foreground">
                                            &ldquo;Volume discount — N+&rdquo;
                                        </strong>{' '}
                                        line with every other unlabeled offer.
                                    </p>
                                    <p>
                                        Figures are stored as{' '}
                                        <strong className="font-semibold text-foreground">
                                            daily totals
                                        </strong>{' '}
                                        — per store, and per offer for labeled offers. No
                                        individual customer or order records are kept. They update
                                        as each order&rsquo;s webhook arrives, so give a fresh order
                                        a few moments.
                                    </p>
                                </div>
                            </div>
                        </Card>
                        <Callout title="Label an offer before you need the data">
                            Attribution is recorded when the order comes in and cannot be backfilled
                            — an offer you label today will not gain last month&rsquo;s orders.
                        </Callout>
                    </div>
                </Section>

                <Section
                    id="health"
                    eyebrow="Settings"
                    title="Store health"
                    lead="One page that lists what is wrong with your setup."
                >
                    <div className="space-y-4">
                        <Card className="p-6">
                            <h3 className="text-base font-semibold">The Health page</h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                                On your dashboard, click{' '}
                                <strong className="font-semibold text-foreground">
                                    View details
                                </strong>{' '}
                                on the Store health card. Health sorts what it finds into{' '}
                                <strong className="font-semibold text-foreground">Broken</strong>{' '}
                                (shoppers are affected now) and{' '}
                                <strong className="font-semibold text-foreground">
                                    Needs attention
                                </strong>
                                , and names the offers involved. When all is well it reads{' '}
                                <em>Nothing needs attention</em>.
                            </p>
                            <ul className="mt-5 space-y-2.5 border-t pt-5 text-sm">
                                {healthChecks.map((check) => (
                                    <li key={check} className="flex gap-2.5">
                                        <CheckIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                                        <span className="text-muted-foreground">{check}</span>
                                    </li>
                                ))}
                            </ul>
                        </Card>
                    </div>
                </Section>

                <Section
                    id="limits"
                    eyebrow="Reference"
                    title="Limits at a glance"
                    lead="The numbers Tierly enforces when you save an offer."
                >
                    <DataTable
                        caption="Tierly limits by plan"
                        heads={['Limit', 'Free', 'Pro']}
                        rows={limits}
                    />
                </Section>

                <Section
                    id="troubleshooting"
                    eyebrow="Troubleshooting"
                    title="Common questions"
                    lead="Answers to common setup questions."
                >
                    <div className="divide-y rounded-xl border bg-card">
                        {faqs.map(({ q, a }) => (
                            <details key={q} className="group px-5">
                                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-semibold [&::-webkit-details-marker]:hidden">
                                    {q}
                                    <ChevronDownIcon className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
                                </summary>
                                <div className="pb-4 pr-8 text-sm leading-relaxed text-muted-foreground">
                                    {a}
                                </div>
                            </details>
                        ))}
                    </div>
                </Section>

                <Section
                    id="uninstall"
                    eyebrow="Account"
                    title="Uninstall and your data"
                    lead="Removing Tierly is clean, and you can pause instead of deleting."
                >
                    <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
                        <p>
                            <strong className="font-semibold text-foreground">
                                To stop one offer
                            </strong>
                            , pause it in Quantity breaks. It keeps its tiers and targeting, and you
                            can turn it back on whenever you like. Delete it only if you do not need
                            it again.
                        </p>
                        <p>
                            <strong className="font-semibold text-foreground">
                                To remove Tierly
                            </strong>
                            , uninstall it from your Shopify admin. Volume discounts stop applying
                            immediately and prices go back to normal. Your Shopify session and
                            access tokens are deleted at once, and Shopify ends the app
                            subscription.
                        </p>
                        <p>
                            <strong className="font-semibold text-foreground">Your data.</strong>{' '}
                            Offers, settings and statistics are kept for a short period so that
                            reinstalling restores them, then erased when Shopify requests it, as the{' '}
                            <Link
                                href="/tierly/privacy"
                                className="font-medium text-foreground underline underline-offset-4"
                            >
                                privacy policy
                            </Link>{' '}
                            describes. Tierly stores no customer records. A free trial is not
                            repeated if you reinstall.
                            A store that comes back on Free has offers with a schedule or variant
                            targeting paused, and at most three offers stay active.
                        </p>
                    </div>
                </Section>

                <Section
                    id="help"
                    eyebrow="Support"
                    title="Get help"
                    lead="Live chat in the app and email reach the same small team, on every plan."
                >
                    <Card className="p-6">
                        <h3 className="text-base font-semibold">What to send us</h3>
                        <ul className="mt-4 space-y-2.5 border-t pt-5 text-sm">
                            {[
                                'Your store domain, like your-store.myshopify.com.',
                                'The product page address where the discount should apply.',
                                'The name of the offer, and what you expected to happen.',
                                'What the Store health card on your dashboard says.',
                            ].map((item) => (
                                <li key={item} className="flex gap-2.5">
                                    <CheckIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                                    <span className="text-muted-foreground">{item}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="mt-5 border-t pt-5 text-sm leading-relaxed text-muted-foreground">
                            Wish Tierly did something it does not? Open{' '}
                            <strong className="font-semibold text-foreground">
                                Feature requests
                            </strong>{' '}
                            in the app to suggest it and vote on what other merchants have asked
                            for.
                        </p>
                    </Card>
                </Section>

                <section className="border-t pt-14">
                    <Card className="p-8 text-center md:p-12">
                        <span className="inline-grid size-11 place-items-center rounded-xl border bg-muted text-foreground">
                            <LifeBuoyIcon className="size-5" />
                        </span>
                        <h2 className="mx-auto mt-5 max-w-md text-balance text-2xl font-bold tracking-tight sm:text-3xl">
                            Still stuck? Talk to a human.
                        </h2>
                        <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-muted-foreground">
                            Tierly is built by a small team at {siteConfig.legalEntity}. Send us
                            your store domain and what you expected to happen, and we will look at
                            the actual offer. If it is not a problem but something you wish Tierly
                            did, open{' '}
                            <strong className="font-semibold text-foreground">
                                Feature requests
                            </strong>{' '}
                            in the app — you can suggest it there and vote on what other merchants
                            have already asked for.
                        </p>
                        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                            <a
                                href={`mailto:${siteConfig.email}`}
                                className={cn(buttonVariants({ variant: 'default', size: 'lg' }))}
                            >
                                <MailIcon />
                                Email support
                            </a>
                            <Link
                                href="/tierly/privacy"
                                className={cn(buttonVariants({ variant: 'outline', size: 'lg' }))}
                            >
                                Privacy policy
                            </Link>
                        </div>
                    </Card>
                </section>
            </div>
        </div>
    </>
)

export default TierlyDocsPage
