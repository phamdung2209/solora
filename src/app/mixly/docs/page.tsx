import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'

import { FaqList } from '@/app/mixly/faq'
import { plans } from '@/app/mixly/plans'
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
  MailIcon,
  PackageIcon,
  SlidersIcon,
} from '@/components/icons'
import { buttonVariants } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { siteConfig } from '@/lib/site'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Mixly — Help & Documentation',
  description:
    'How Mixly bundles work, how to turn it on in your theme, and what to check when a bundle discount is not applying at checkout.',
  alternates: { canonical: '/mixly/docs' },
  openGraph: {
    title: 'Mixly — Help & Documentation | Solora',
    description:
      'How Mixly bundles work, how to turn it on in your theme, and what to check when a bundle discount is not applying at checkout.',
    url: '/mixly/docs',
    images: [siteConfig.ogImage],
  },
}

const chapters = [
  { id: 'how-it-works', label: 'How Mixly works' },
  { id: 'bundle-types', label: 'The three bundle types' },
  { id: 'discounts', label: 'Discount modes' },
  { id: 'setup', label: 'Turn it on in your theme' },
  { id: 'first-bundle', label: 'Create your first bundle' },
  { id: 'examples', label: 'Worked examples' },
  { id: 'scheduling', label: 'Schedule a bundle' },
  { id: 'storefront', label: 'Where shoppers see it' },
  { id: 'priority', label: 'When bundles overlap' },
  { id: 'stacking', label: 'Other discounts' },
  { id: 'compatibility', label: 'Themes, currencies, languages' },
  { id: 'plans', label: 'Plans & billing' },
  { id: 'limits', label: 'Limits at a glance' },
  { id: 'analytics', label: 'Reading your analytics' },
  { id: 'health', label: 'Store health' },
  { id: 'troubleshooting', label: 'Discount not applying?' },
  { id: 'uninstall', label: 'Uninstall and reinstall' },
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
    text: 'Turn Mixly on in your theme.',
  },
  {
    icon: LifeBuoyIcon,
    href: '#troubleshooting',
    title: 'Troubleshooting',
    text: 'Bundle discount not showing at checkout? Start here.',
  },
]

const steps = [
  {
    title: 'You define a bundle rule',
    text: 'In the Mixly admin you pick the products that belong together, choose the kind of bundle, and set the discount shoppers get for taking it. That rule is the whole bundle — there is nothing else to build.',
  },
  {
    title: 'Shoppers see the offer on your storefront',
    text: 'Mixly shows the bundle on your product page with real prices, the total, and what the shopper saves — and on Frequently Bought Together and BOGO one button adds every product in it to the cart.',
  },
  {
    title: 'Shopify applies the discount at checkout',
    text: 'Mixly runs as a Shopify Function. Once the cart holds the qualifying products the discount is applied automatically — no code for the shopper to enter, nothing for you to approve.',
  },
]

const bundleTypes = [
  {
    admin: 'Frequently Bought Together',
    description: 'Bundle complementary products together with one discount.',
    example: 'e.g. buy a phone case + screen protector, save 10%.',
    requirement: 'Needs at least one product. Available on every plan, including Free.',
  },
  {
    admin: 'Build Your Own',
    description: 'Let customers pick their own combination from an eligible set.',
    example: 'e.g. pick any 3 shirts from this collection, get 15% off.',
    requirement: 'Needs a list of eligible products and a Minimum items of 2 or more.',
  },
  {
    admin: 'BOGO',
    description: 'Discount or free item when customers buy the required items.',
    example: 'e.g. buy a jacket, get a hat free.',
    requirement:
      'Splits its products into Customer buys and Customer gets, and needs at least one of each.',
  },
]

const typeNames = [
  { admin: 'Frequently Bought Together', editor: 'Frequently bought together' },
  { admin: 'Build Your Own', editor: 'Mix & match' },
  { admin: 'BOGO', editor: 'Buy X get Y' },
]

const discountModes = [
  {
    title: 'Percentage off',
    text: 'A share taken off the qualifying products. Capped at 100 — Mixly will not let you save a value above it.',
  },
  {
    title: 'Fixed amount off',
    text: "A flat amount taken off the qualifying items' total. Useful when your margin is a flat figure rather than a ratio.",
  },
  {
    title: 'Fixed bundle price',
    text: "The bundle's total price — not a per-item price. Set 49 on a three-product bundle and the shopper pays 49 for all three.",
  },
]

const setupPaths = [
  {
    icon: SlidersIcon,
    badge: 'Recommended',
    title: 'Turn on the Mixly app embed',
    note: 'One switch, every theme — Dawn, Horizon, older themes and heavily customized builds alike.',
    steps: [
      'On your Mixly home screen, click Turn on in theme editor. The theme editor opens on App embeds with Mixly already switched on.',
      'Click Save. Bundles now show right after the Add to cart form on product pages, and after the cart form on the cart page (not in a header, cart drawer or cart notification pop-up).',
      'If it lands in the wrong place, open Settings → Placement in Mixly and click Pick on store for the product page or cart page. Your store opens: click the spot, choose Above, Below, Inside top or Inside bottom, save there, then press Save in Mixly. Or choose Ask us to set it to open chat.',
      'To hide Mixly from your store, switch the embed off and save. Pause a bundle in Mixly to stop its discount too.',
    ],
  },
  {
    icon: LayersIcon,
    badge: 'Optional',
    title: 'Place an app block yourself',
    note: 'For an exact spot on an Online Store 2.0 theme. Blocks only show while the Mixly embed is on, and the embed steps aside on any page that has one.',
    steps: [
      'In your Shopify admin go to Online Store → Themes → Customize.',
      'Switch the top template selector to Products → Default product.',
      'Click Add block in the product information area, open the Apps group, and pick Mixly bundle offer.',
      'Drag it where you want it, then Save.',
      'Optional: switch the template selector to Cart, add the Mixly cart bundle block, and set Maximum offers to show (1 to 3, two by default).',
    ],
  },
]

const productRules = [
  'Every bundle needs at least one product, and every quantity is a whole number of 1 or more.',
  'Each product appears once. Add the same one twice and Mixly merges the entries; add both a single variant and the whole product and the whole product wins. All sizes of a product ticked count as one item; only some of them count as one item each. On a BOGO this applies to each side separately, so one product can be on both.',
  'A BOGO bundle needs at least one product on the Customer buys side and one on the Customer gets side.',
  'A Build Your Own bundle needs a Minimum items of 2 or more — one item is not a combination.',
]

const firstBundleCards: { title: string; body: ReactNode; rules?: string[]; footer?: string }[] = [
  {
    title: '1. Give it a name shoppers can read',
    body: (
      <>
        The name is not just for you. It doubles as the{' '}
        <strong className="font-semibold text-foreground">checkout label</strong> shoppers see next
        to their discount on the order summary, so{' '}
        <em>Summer skincare set</em> reads a lot better there than{' '}
        <em>fbt test 2</em>.
      </>
    ),
  },
  {
    title: '2. Pick the bundle type',
    body: (
      <>
        Frequently Bought Together for a fixed set of products, Build Your Own when shoppers choose
        their own combination from an eligible list, BOGO when buying one thing unlocks another. On
        the Free plan only Frequently Bought Together and BOGO are available, up to three active bundles in total.
      </>
    ),
  },
  {
    title: '3. Add the products',
    body: (
      <>
        Use Add products to pick whole products or specific variants. A few rules Mixly enforces as
        you go:
      </>
    ),
    rules: productRules,
    footer:
      'If one of these products is later deleted from your store, Mixly flags it on your home screen and names both the bundle and the missing product. A Build Your Own bundle keeps running with fewer products while at least one is left; Frequently Bought Together and BOGO bundles are paused rather than left to fail quietly at checkout.',
  },
  {
    title: '4. Set the discount, then watch the preview',
    body: (
      <>
        Choose a mode and a value. The{' '}
        <strong className="font-semibold text-foreground">Live preview</strong> beside the form is
        not a mockup — it builds a real checkout order summary from the actual prices of the
        products you added, showing the line items, the total savings and the total a shopper will
        pay. When the number looks right, set the bundle to{' '}
        <strong className="font-semibold text-foreground">Active</strong>.
      </>
    ),
  },
]

const storefrontSpots: { icon: typeof LayersIcon; title: string; text: ReactNode }[] = [
  {
    icon: LayersIcon,
    title: 'Product page',
    text: 'The bundle offer block lists the bundle’s products (up to 8 cards, or 8 on each side of a BOGO, with a note for the rest), badges the one being viewed as This item, and shows the total next to what the shopper saves. On Frequently Bought Together and BOGO bundles one button adds the whole bundle to the cart. A Build Your Own bundle has an Add button on each product card, counts how many more products are needed to unlock the offer, and shows a Go to cart button once it is unlocked.',
  },
  {
    icon: CartIcon,
    title: 'Cart page',
    text: 'The optional cart bundle block surfaces the offers this cart is closest to completing — up to three, two by default — so a shopper one product short can finish the bundle without going back to browsing.',
  },
  {
    icon: BoltIcon,
    title: 'Checkout',
    text: (
      <>
        The discount appears as its own line on the order summary, carrying the{' '}
        <strong className="font-semibold text-foreground">name you gave the bundle</strong>. There
        is nothing for the shopper to type and nothing for you to approve.
      </>
    ),
  },
]

const blockReasons = [
  'Mixly is turned off — switch it on under App embeds to show this block.',
  'Nothing published yet. Open Mixly and save a bundle.',
  'No bundle is live. Activate one in Mixly.',
  'This product is in no bundle. Add it in Mixly.',
  'Its bundle is another type. Set “Bundle type to show” to “Any”.',
  'Fixed-amount bundles cannot show in this currency. Switch the bundle to a percentage.',
  'A product in the bundle is unavailable — deleted, or not published to the Online Store sales channel.',
  'The discount saves nothing at this price. Raise it in Mixly.',
  'No live bundle applies to this product.',
  'Cart is empty. Add a product to preview this.',
  'No live bundle applies to this cart.',
  'This cart already qualifies for a live bundle, so there is nothing to suggest.',
  'Mixly could not load product data. Check the connection and reload.',
  'Shows on product and cart pages only.',
]

const healthChecks = [
  'The checkout discount was deleted in Shopify (broken), or is switched off or could not be verified (needs attention).',
  'Shopify rejected the last sync, or Mixly lost access to your store and needs a reinstall (broken).',
  'Your bundles are too large for checkout (broken): trim items from the largest bundle or pause one, then retry the sync.',
  'The sync is behind: a bundle was changed after the last sync.',
  'A product used by a bundle was deleted.',
  'You have more active bundles than the Free plan allows.',
  'Mixly is off under App embeds in your theme.',
]

const stackingSettings: { label: string; state: 'On' | 'Off'; text: string }[] = [
  {
    label: 'Combine with product discounts',
    state: 'On',
    text: 'Other product discounts, including volume pricing apps, can apply alongside a bundle discount.',
  },
  {
    label: 'Combine with order discounts',
    state: 'On',
    text: 'Cart-level discounts, such as $10 off the order, can apply alongside a bundle discount.',
  },
  {
    label: 'Combine with shipping discounts',
    state: 'On',
    text: 'Free or discounted shipping can apply alongside a bundle discount.',
  },
]

const examples = [
  {
    title: 'Weekend set, a fixed set at a percentage off',
    fields: [
      ['Name', 'Weekend set'],
      ['Type', 'Frequently Bought Together'],
      ['Products', 'Classic Tee, Canvas Tote and Sticker Pack, quantity 1 each'],
      ['Discount mode', 'Percentage off'],
      ['Value', '15'],
      ['Status', 'Active'],
    ],
    result: 'The three products come to $64.00, so a cart holding all three pays $54.40 and the checkout shows a Weekend set line.',
  },
  {
    title: 'Pick any 3, a pick-your-own combination (Pro)',
    fields: [
      ['Name', 'Pick any 3 shirts'],
      ['Type', 'Build Your Own'],
      ['Eligible products', 'Each shirt you want to include, quantity 1'],
      ['Minimum items', '3'],
      ['Discount mode', 'Percentage off'],
      ['Value', '20'],
    ],
    result: 'The product page block counts how many more products are needed and offers Go to cart once the offer is unlocked.',
  },
  {
    title: 'Buy a jacket, get a hat free',
    fields: [
      ['Name', 'Jacket and hat'],
      ['Type', 'BOGO'],
      ['Customer buys', 'Jacket, quantity 1'],
      ['Customer gets', 'Hat, quantity 1'],
      ['Discount mode', 'Percentage off'],
      ['Value', '100'],
    ],
    result: 'A percentage on a BOGO applies to the Customer gets side, so 100 makes the hat free. Use a lower value for a discounted hat.',
  },
  {
    title: 'Three products for one price',
    fields: [
      ['Name', 'Starter trio'],
      ['Type', 'Frequently Bought Together'],
      ['Products', 'Three products that normally come to $72, quantity 1 each'],
      ['Discount mode', 'Fixed bundle price'],
      ['Value', '59'],
    ],
    result: 'The shopper pays $59 for all three, a saving of $13. The value is the total, not a per-item price.',
  },
]

const scheduleFacts = [
  'Open the bundle and go to step 5, Schedule. Set a start date, an end date, or both.',
  'Dates use your store timezone. A bundle runs from the start of its first day through the end of its last day.',
  'Leave Starts empty to start as soon as the bundle is active. Leave Ends empty to run until you pause it.',
  'The end date must be on or after the start date. A schedule that has already ended is flagged when you save.',
  'The bundles list shows Scheduled before the start date and Ended after the end date. The Active switch wins: a paused bundle inside its window reads Paused.',
  'Scheduling is a Pro feature. On Free the dates are kept, but the bundle cannot run until you upgrade or remove the schedule.',
]

const compatibility = [
  {
    icon: LayersIcon,
    title: 'Themes and the app embed',
    text: 'Switch on the Mixly app embed and bundles show on product and cart pages. On an Online Store 2.0 theme you can place the Mixly bundle offer block yourself, and Settings → Placement lets you pick the spot on your store with Pick on store. If the block is on the page, the block decides and Placement is ignored.',
  },
  {
    icon: CartIcon,
    title: 'Cart drawers',
    text: 'The cart bundle block shows on the cart page only, not in a slide-out drawer or cart notification. The product page offer and the checkout discount still work.',
  },
  {
    icon: ChartIcon,
    title: 'Currencies and Markets',
    text: 'Percentage bundles work in every currency. Fixed amount off and fixed bundle price are money values, so they show and apply only when the cart currency matches the currency your store prices bundles in.',
  },
  {
    icon: MailIcon,
    title: 'Languages',
    text: 'The Mixly admin is available in English, French, German, Japanese, Portuguese (Brazil) and Spanish. Choose the admin language under Settings, or match your Shopify Admin language. The storefront widget’s automatic text also covers Vietnamese and follows your storefront’s language; other languages show in English.',
  },
  {
    icon: BoltIcon,
    title: 'Shopify POS',
    text: 'Mixly has no Shopify POS extension and POS is not a supported sales channel. It is built for your online store.',
  },
  {
    icon: SlidersIcon,
    title: 'Other discounts and apps',
    text: 'Bundle discounts combine with product, order and shipping discounts by default; each can be switched off in Settings. See the stacking section above, including the note for Tierly.',
  },
]

const planSteps = [
  {
    title: 'Upgrade',
    text: 'Open Plans & billing in the Mixly admin and choose Start free trial, or Subscribe if your store has subscribed before. Shopify shows the charge for approval and Pro starts once you approve.',
  },
  {
    title: 'Switch monthly and yearly',
    text: 'Choose Switch to yearly or Switch to monthly on the same page. During the free trial the switch applies right away and keeps your remaining free days; after the trial it takes effect on your next billing date, so you are never charged twice for one period.',
  },
  {
    title: 'Downgrade to Free',
    text: 'Click Cancel plan and confirm Downgrade to Free. Pro ends immediately and Shopify credits the unused part of the period. You tick which bundles stay on, up to three; the rest pause and are never deleted.',
  },
]

const limits = [
  ['Active bundles', 'Free: 3. Pro: unlimited.'],
  ['Items per bundle', '40. A product with all its sizes counts as one.'],
  ['Items across all live bundles', 'About 450 in large bundles, or about 50 small bundles. Past that, Mixly keeps your previous setup live and tells you.'],
  ['Very large carts', 'At about 100 lines or more, big bundles can get a partial discount or none.'],
  ['Item quantity', 'A whole number of 1 or more'],
  ['Build Your Own minimum items', '2 or more'],
  ['Percentage discount', 'Up to 100'],
  ['Bundle types on Free', 'Frequently Bought Together and BOGO'],
  ['Scheduling and analytics', 'Pro only'],
  ['Analytics windows', '7, 30 or 90 days'],
  ['Offers in the cart block', '1 to 3, two by default'],
  ['Free trial', '7 days, once per store'],
  ['Languages', 'Six'],
  ['Cart drawers and Shopify POS', 'Not supported'],
]

const uninstallFacts = [
  'Bundle discounts stop applying immediately, because the Shopify Function is removed with the app, and the storefront widgets stop rendering.',
  'Mixly drops its saved store sessions as soon as Shopify reports the uninstall.',
  'Your bundles, settings and statistics are kept until Shopify sends its store-erasure request, then they are deleted. The privacy policy has the details.',
  'A store that comes back starts on the Free plan until it subscribes again. On Free, Build Your Own and scheduled bundles are paused, and at most three others stay on.',
  'The free trial is once per store, so reinstalling does not start a new one.',
  'Paused bundles from a downgrade stay paused after a reinstall. Turn on the ones you want.',
]

const faqs: { q: string; a: ReactNode }[] = [
  {
    q: 'The price on my product page did not change',
    a: 'That is expected. Mixly never rewrites your product prices — the bundle block shows what the combination costs, and the actual discount is applied by Shopify at checkout. Add the bundle to the cart and you will see the discount line appear.',
  },
  {
    q: 'The Mixly block is on my theme but shows nothing',
    a: 'Check Mixly is on under App embeds first. Then open the theme editor and look at the spot where the block sits. Mixly prints a short note there — visible only in the editor — naming the exact reason: no bundle saved yet, no bundle live, this product is in no bundle, the block is filtered to a different bundle type, a product in the bundle is unavailable, the discount saves nothing at that price, or the cart currency does not match. Fix what the note names and the block appears.',
  },
  {
    q: 'The discount is not applying at checkout',
    a: 'Work down this list in order: (1) the bundle is Active, not paused; (2) the cart really does hold every required product at the required quantity — a Build Your Own bundle needs its Minimum items, a BOGO needs at least one Buy product and one Get product; (3) the home screen says the checkout discount is live, not pending, off or gone; (4) if the bundle uses a fixed amount or a fixed bundle price, the shopper is checking out in the same currency your bundles were priced in; (5) the fixed price you set is genuinely lower than the products already cost; (6) another automatic discount is winning — see the stacking section above.',
  },
  {
    q: 'My home screen says the checkout discount is pending, turned off, or gone',
    a: 'Mixly creates one automatic discount in Shopify the first time Mixly syncs your bundles to Shopify, which happens whenever you save, pause, delete or reorder a bundle, and every bundle you run flows through that single discount. If it is deleted or switched off in Shopify → Discounts, every bundle stops discounting at once. The Bundle status panel on the home screen flags it, and Reconnect discount recreates it in one click. While a bundle is active, Mixly also recreates a deleted discount on its own.',
  },
  {
    q: 'I do not see the Order column on my bundles list',
    a: 'It only appears when two or more live bundles (switched on and inside their schedule) cover the same product or variant. With no overlap, order could not change what a shopper gets, so Mixly leaves the column out rather than asking you to rank things that never compete. The list also has to be on Priority order, on the All tab, with an empty search.',
  },
  {
    q: 'I deleted a product that was in a bundle',
    a: 'Mixly notices and tells you on the home screen, naming the bundle and the missing product. A Build Your Own bundle keeps running with fewer products while at least one is left. A Frequently Bought Together or BOGO bundle that lost any product is paused by Mixly rather than left to fail silently. Edit the bundle, swap in another product, then reactivate.',
  },
  {
    q: 'My theme uses a cart drawer instead of a cart page',
    a: 'The cart bundle block is a theme app block enabled on the Cart page template only, so a slide-out drawer will not show it. Everything else is unaffected: the product-page block still renders and the discount still applies at checkout. Shoppers who navigate to /cart directly will see it.',
  },
  {
    q: 'I cannot turn on a bundle on the Free plan',
    a: 'Free runs up to 3 active bundles, and only Frequently Bought Together or BOGO without a schedule. Past that, Mixly shows: Free shops can run up to 3 active bundles. Upgrade to activate more. A new bundle created while you are at the limit is saved as paused. Pause or delete another bundle, or upgrade to Pro.',
  },
  {
    q: 'My bundle says Scheduled or Ended',
    a: 'Scheduled means its start date has not arrived yet; Ended means its end date has passed. Dates use your store timezone and a bundle runs through the end of its last day. Edit step 5, Schedule, to change the dates or remove them.',
  },
  {
    q: 'A fixed-amount bundle does not show for some shoppers',
    a: 'Fixed amount off and fixed bundle price only apply in the currency your bundles are priced in. A shopper checking out in another currency does not see them, and the checkout Function does not apply them. Switch the bundle to a percentage to work in every currency.',
  },
  {
    q: 'My bundles were paused after I canceled Pro',
    a: 'Moving to Free pauses Build Your Own and scheduled bundles and any beyond the three that stay on. Nothing is deleted. Your home screen names the paused bundles, and upgrading does not switch them back on, so turn on the ones you want from Product bundles.',
  },
  {
    q: 'Two bundles contain the same product. Which one applies?',
    a: 'Mixly tries live bundles in the order shown in the Order column, and when two would discount by the same amount the one higher up takes the units. Use Check a product on the bundles list to see every live bundle for a product and which is tried first.',
  },
  {
    q: 'The widget text is not in the language of my shoppers',
    a: 'The storefront widget is translated into English, French, German, Japanese, Portuguese (Brazil), Spanish and Vietnamese and follows the language your storefront is showing. In any other language it shows in English. Your own bundle names and headings are shown exactly as you wrote them.',
  },
  {
    q: 'I cannot see analytics',
    a: 'Analytics is a Pro feature. On Free the panel is locked, your data keeps accumulating, and it appears as soon as you upgrade.',
  },
  {
    q: 'What happens to my bundles if I uninstall Mixly?',
    a: (
      <>
        The Shopify Function is removed with the app, so bundle discounts stop applying immediately
        and the storefront widgets stop rendering. Your bundles, settings and stats are kept, and everything is deleted when Shopify sends its store-erasure request after the uninstall — see the{' '}
        <Link href="/mixly/privacy" className="font-medium text-foreground underline">
          privacy policy
        </Link>{' '}
        for exactly what is removed and when.
      </>
    ),
  },
]

const MixlyDocsPage = () => (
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
              Documentation
            </span>
            <h1 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Getting the most out of Mixly
            </h1>
          </div>
        </div>

        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
          A Mixly bundle is a rule, not a product. Nothing is created in your catalog, no SKU is
          added, and the price on your product page never changes — Shopify applies the saving at
          checkout the moment a cart qualifies. Everything below follows from that.
        </p>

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
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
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
          title="How Mixly works"
          lead="Mixly turns “these products go together” into an automatic checkout discount. Three moving parts, and only the first one needs your attention."
        >
          <ol className="space-y-5">
            {steps.map(({ title, text }, idx) => (
              <li key={title} className="flex gap-4">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                  {idx + 1}
                </span>
                <div className="min-w-0">
                  <h3 className="text-base font-semibold leading-7">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-8">
            <Callout title="The one thing merchants get wrong">
              Mixly does <strong className="font-semibold text-foreground">not</strong> create a
              bundle product. Nothing new appears in your product list, there is no bundle-level
              inventory to keep in sync, and the price shown on your product page never changes.
              Shoppers add your ordinary products to their cart; the saving appears in the cart and
              at checkout, once the cart matches the rule. This is how Shopify Functions work, and
              it is why shoppers never need a discount code.
            </Callout>
          </div>
        </Section>

        <Section
          id="bundle-types"
          eyebrow="Bundles"
          title="The three bundle types"
          lead="Every bundle is one of three shapes. Pick the one that matches how you want shoppers to combine things — the discount modes below work with all three."
        >
          <div className="grid gap-4 md:grid-cols-3">
            {bundleTypes.map(({ admin, description, example, requirement }) => (
              <Card key={admin} className="flex flex-col p-6">
                <span className="inline-grid size-9 place-items-center rounded-lg border bg-muted text-foreground">
                  <PackageIcon className="size-4.5" />
                </span>
                <h3 className="mt-4 text-base font-semibold">{admin}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
                <p className="mt-3 text-sm italic leading-relaxed text-muted-foreground">
                  {example}
                </p>
                <p className="mt-5 border-t pt-5 text-sm leading-relaxed text-muted-foreground">
                  {requirement}
                </p>
              </Card>
            ))}
          </div>

          <div className="mt-6 rounded-lg border bg-muted/40 p-6">
            <h3 className="text-base font-semibold">The same three types, two sets of names</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              The theme editor labels the types with storefront-facing names rather than the ones
              in the Mixly admin. Nothing behaves differently — only the wording changes.
            </p>
            <div className="mt-5 grid gap-1 border-b pb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground sm:grid-cols-2">
              <span>Mixly admin</span>{' '}
              <span>Theme editor</span>
            </div>
            <ul className="divide-y text-sm">
              {typeNames.map(({ admin, editor }) => (
                <li key={admin} className="grid gap-1 py-2.5 sm:grid-cols-2">
                  <span className="font-medium text-foreground">{admin}</span>{' '}
                  <span className="text-muted-foreground">{editor}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t pt-5 text-sm leading-relaxed text-muted-foreground">
              The block&rsquo;s{' '}
              <strong className="font-semibold text-foreground">Bundle type to show</strong>{' '}
              dropdown uses those storefront names. Leave it on{' '}
              <strong className="font-semibold text-foreground">Any (first match)</strong> and no
              filter is applied — the block shows the first bundle that can show for the product
              following the Order column on your bundles list (newest first when tied), whatever its type.
              Pick a specific type and the block will only ever render that one.
            </p>
          </div>
        </Section>

        <Section
          id="discounts"
          eyebrow="Discounts"
          title="Discount modes"
          lead="Three modes, and every bundle type can use any of them. The third one is the one merchants misread."
        >
          <div className="grid gap-3 sm:grid-cols-3">
            {discountModes.map(({ title, text }) => (
              <div key={title} className="rounded-lg border bg-muted/40 p-4">
                <p className="text-sm font-semibold">{title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 space-y-4">
            <Callout title="“Fixed bundle price” is the total, not the price per item">
              Mixly says so under the field —{' '}
              <em>the bundle&rsquo;s total price, not a per-item price</em> — and it is still the
              single most common misreading. If your three products normally come to $72 and you
              want the bundle at $59, enter{' '}
              <strong className="font-semibold text-foreground">59</strong>, not 19.67. On a BOGO only the Get items are priced, and on Build Your Own and BOGO the price applies once per full group in the cart.
            </Callout>

            <Callout title="On a BOGO, 100% off means the Get item is free">
              A percentage discount on a BOGO bundle applies to the Customer gets side. Set it to
              100 and the shopper pays nothing for that item — that is how you build a true buy one,
              get one free offer. Anything below 100 discounts the Get item rather than giving it
              away.
            </Callout>

            <Callout tone="warn" title="Selling in more than one currency?">
              A money amount only means something in the currency it was set in, so when a
              shopper&rsquo;s cart currency differs from the one your bundles are priced in, Mixly
              hides the money-based bundles — fixed amount off and fixed bundle price — and the
              checkout Function will not apply them either. Percentage bundles are unaffected and
              work in every currency. The theme editor tells you plainly when this is what is
              happening:{' '}
              <em>
                Fixed-amount bundles cannot show in this currency. Switch the bundle to a
                percentage.
              </em>
            </Callout>

            <Callout title="A fixed price that saves nothing is flagged when you save">
              If the price you enter is not actually lower than what the products already cost,
              Mixly warns you:{' '}
              <em>
                This fixed price isn&rsquo;t lower than the items&rsquo; price, so the discount
                won&rsquo;t apply at checkout.
              </em>{' '}
              The bundle still saves — the warning is not a wall — but nothing will be discounted
              until you lower the price.
            </Callout>
          </div>
        </Section>

        <Section
          id="setup"
          eyebrow="Setup"
          title="Turn it on in your theme"
          lead="Activating a bundle is enough for the discount to apply at checkout. Turning Mixly on in your theme is what makes the offer visible before the cart — and that is where the extra items come from."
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
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{note}</p>
                <ol className="mt-5 space-y-3 border-t pt-5">
                  {steps.map((step, idx) => (
                    <li key={step} className="flex gap-3 text-sm leading-relaxed">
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
            src="/guides/mixly/theme-embed.webp"
            width={1200}
            height={750}
            alt="The setup guide step Turn on Mixly in your theme. Its button opens the theme editor on App embeds, the cursor switches on Mixly, and the bundle offer appears on the product page in the preview. Then it clicks Save."
            caption="One switch under App embeds turns Mixly on for product and cart pages. The preview shows the offer as soon as it is on."
          />

          <Figure
            className="mt-6"
            src="/guides/mixly/theme-editor.webp"
            width={1200}
            height={750}
            alt="The cursor clicks Add block under Product information on the Default product template, picks Mixly bundle offer from the Apps list, and the bundle appears on the product page in the preview. Then it clicks Save."
            caption="Optional, on an Online Store 2.0 theme: Add block, Apps, Mixly bundle offer, then Save — for when you want the offer in an exact spot."
          />

          <div className="mt-6 space-y-4">
            <Callout tone="warn" title="Cart drawers are not supported">
              Mixly shows on the{' '}
              <strong className="font-semibold text-foreground">cart page only</strong>. If your
              theme opens a slide-out drawer instead of navigating to a cart page, shoppers will not
              see the cart nudge there. Your product-page offer and your checkout discount are
              unaffected — only the cart-side nudge goes missing.
            </Callout>
          </div>
        </Section>

        <Section
          id="first-bundle"
          eyebrow="Bundles"
          title="Create your first bundle"
          lead="Open Mixly from your Shopify admin and click Create bundle. Five steps — Type, Products, Discount, Details and Schedule — and the preview shows you the result of all of them before you go live."
        >
          <div className="space-y-4">
            {firstBundleCards.map(({ title, body, rules, footer }) => (
              <Card key={title} className="p-6">
                <h3 className="text-base font-semibold">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{body}</p>
                {rules && (
                  <ul className="mt-5 space-y-2.5 border-t pt-5 text-sm">
                    {rules.map((rule) => (
                      <li key={rule} className="flex gap-2.5">
                        <CheckIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                        <span className="text-muted-foreground">{rule}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {footer && (
                  <p className="mt-5 border-t pt-5 text-sm leading-relaxed text-muted-foreground">
                    {footer}
                  </p>
                )}
              </Card>
            ))}
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <Figure
              src="/guides/mixly/create-bundle.webp"
              width={1200}
              height={750}
              alt="The Create bundle page in the Mixly admin. The cursor picks the Frequently bought together type, adds a Classic Tee, a Canvas Tote and a Sticker Pack, sets a 15 percent discount, names the bundle Weekend set and clicks Save."
              caption="Create bundle: pick the type, add the products, set the discount, name it and save."
            />
            <Figure
              src="/guides/mixly/activate-bundle.webp"
              width={1200}
              height={750}
              alt="The Mixly bundles list with the Weekend set bundle. The cursor opens the row menu and switches the bundle on, and its status changes to Active."
              caption="Activate the bundle from the list. It starts discounting at checkout as soon as it is active."
            />
          </div>

          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            From the bundles list you can pause, duplicate or delete any bundle. Pausing takes it
            off your storefront and out of checkout without losing the setup, and duplicating is the
            quickest way to build a second bundle from one that already works. The list shows 25
            bundles a page, with search by name, status tabs and sorting.
          </p>
        </Section>

        <Section
          id="examples"
          eyebrow="Bundles"
          title="Worked examples"
          lead="Four bundles with the exact values to enter, so you can copy the shape and swap in your own products."
        >
          <div className="grid gap-4 md:grid-cols-2">
            {examples.map(({ title, fields, result }) => (
              <Card key={title} className="flex flex-col p-6">
                <h3 className="text-base font-semibold">{title}</h3>
                <dl className="mt-4 divide-y border-y text-sm">
                  {fields.map(([label, value]) => (
                    <div key={label} className="grid grid-cols-[8rem_1fr] gap-3 py-2">
                      <dt className="font-medium text-foreground">{label}</dt>
                      <dd className="text-muted-foreground">{value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{result}</p>
              </Card>
            ))}
          </div>
        </Section>

        <Section
          id="scheduling"
          eyebrow="Bundles"
          title="Schedule a bundle"
          lead="Run a bundle between two dates, for a sale or a season. Available on Pro."
        >
          <ul className="space-y-2.5 text-sm">
            {scheduleFacts.map((fact) => (
              <li key={fact} className="flex gap-2.5">
                <CheckIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                <span className="text-muted-foreground">{fact}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section
          id="storefront"
          eyebrow="Storefront"
          title="Where shoppers see it"
          lead="Three touchpoints, each doing a different job."
        >
          <div className="grid gap-4 md:grid-cols-[1.1fr_1fr]">
            <Figure
              src="/guides/mixly/bundle-offer.webp"
              width={1200}
              height={750}
              alt="A Classic Tee product page. Below it the Mixly bundle offer lists the tee, marked This item, a Canvas Tote and a Sticker Pack, with a total of $54.40 instead of $64.00. The shopper clicks Add bundle to cart, the button reads Adding, and the cart opens with all three products."
              caption="The bundle offer block on a product page: the bundle’s products, the total and what the shopper saves. Frequently Bought Together and BOGO have one button that adds the whole bundle."
            />

            <div className="space-y-4">
              {storefrontSpots.map(({ icon: Icon, title, text }) => (
                <Card key={title} className="p-5">
                  <div className="flex gap-3.5">
                    <span className="mt-0.5 inline-grid size-9 shrink-0 place-items-center rounded-lg border bg-muted text-foreground">
                      <Icon className="size-4.5" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold leading-9">{title}</h3>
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
            className="mt-8 max-w-md"
            src="/guides/mixly/cart-nudge.webp"
            width={1200}
            height={750}
            alt="A cart holding one Classic Tee. The Mixly cart bundle block reads Complete your bundle, Weekend set, 15% off, Add 2 more to unlock this offer, with a progress bar and an Add button for a Canvas Tote. The shopper adds the tote and the block moves on to Add 1 more and a Sticker Pack, then adds that too and the cart holds the whole bundle."
            caption="The cart bundle block on the cart page. One tap adds the missing product, and the progress line counts down to the offer."
          />

          <Figure
            className="mt-6 max-w-md"
            src="/guides/mixly/bundle-checkout.webp"
            width={1200}
            height={750}
            alt="A shopper opens the Classic Tee, adds the whole bundle to the cart and clicks Checkout. At checkout the bundle discount shows as its own line on the order summary."
            caption="The same bundle at checkout: the discount is applied automatically and shown as its own line on the order summary."
          />

          <Card className="mt-4 p-6">
            <h3 className="text-base font-semibold">Making the block match your theme</h3>
            <div className="mt-1.5 space-y-3 text-sm leading-relaxed text-muted-foreground">
              <p>
                Look and wording are set on the app blocks in the theme editor. With only the
                app embed on, the widget uses the default look and texts translated automatically
                into your store&rsquo;s language. Every Mixly block carries the same settings: an{' '}
                <strong className="font-semibold text-foreground">accent color</strong>, a{' '}
                <strong className="font-semibold text-foreground">corner radius</strong> from 0 to
                24px, and switches for product images and the cart-progress line. Mixly picks a
                readable text color against whichever accent you choose, so a dark brand color
                does not leave you with unreadable buttons.
              </p>
              <p>
                Headings are per type — one for Frequently bought together, one for Mix &amp; match,
                one for Buy X get Y — so the wording can suit the offer rather than being one
                compromise across all three. A heading typed on a bundle in Mixly replaces the theme heading for that bundle.
              </p>
              <p>
                Everything else the block says is a text field too, gathered under{' '}
                <strong className="font-semibold text-foreground">
                  Text (leave blank to translate automatically)
                </strong>{' '}
                — Total, You save, Add bundle to cart, This item, free, the add-to-cart error
                message, and the rest.
              </p>
              <p>
                Leave a text field blank and the block uses Mixly&rsquo;s automatic translation. The
                automatic translation follows your storefront&rsquo;s
                language and ships in English, German, Spanish, French, Japanese, Portuguese
                (Brazil) and Vietnamese; any other language shows English until you type your own
                wording, which is shown as is in every language. Theme editor text you enter can be
                translated with Shopify&rsquo;s Translate &amp; Adapt app, like other theme content.
              </p>
            </div>
          </Card>

          <div className="mt-4">
            <Callout title="Why is my block showing nothing?">
              <p>
                Open the theme editor and look at where the block sits. Mixly prints a short note
                there tagged{' '}
                <strong className="font-semibold text-foreground">
                  Mixly &middot; only you can see this
                </strong>{' '}
                — it is invisible to shoppers — naming the exact reason it is empty. These are the
                reasons it can give:
              </p>
              <ul className="mt-3 space-y-1.5">
                {blockReasons.map((reason) => (
                  <li key={reason} className="flex gap-2.5">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-muted-foreground" />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3">
                When a product in the bundle cannot be resolved, the note also names the handle that
                is blocking it, so you know which one to fix.
              </p>
            </Callout>
          </div>
        </Section>

        <Section
          id="priority"
          eyebrow="Overlap"
          title="When two bundles cover the same product"
          lead="Most stores never run into this. When you do, Mixly gives you an Order column — and it does much less than its name suggests."
        >
          <div className="space-y-4">
            <Card className="p-6">
              <h3 className="text-base font-semibold">The Order column appears on demand</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Your bundles list only grows an{' '}
                <strong className="font-semibold text-foreground">Order</strong> column once two or
                more <em>live</em> bundles (switched on and inside their schedule) cover the same product or variant. Until that happens,
                ordering could not change what any shopper gets, so the control stays hidden rather
                than inviting you to rank things that never compete. It shows with the list on Priority
                order, on the All tab, with an empty search. Once it appears, Move up and
                Move down set the order, and the list saves as you go.
              </p>
            </Card>

            <Callout tone="warn" title="Order is a tiebreaker, not a ranking">
              <p>Mixly says it plainly above the list:</p>
              <p className="mt-2 border-l-2 pl-3 italic">
                These bundles share products. Order only matters as a tiebreaker when two bundles
                would offer the exact same discount.
              </p>
              <p className="mt-3">
                A bundle sitting higher in the list does{' '}
                <strong className="font-semibold text-foreground">not</strong> automatically win.
                Shopify looks at what each bundle would actually take off the cart in front of it
                and applies the better deal for the shopper. Order only decides which one runs when
                the two would save exactly the same amount. So if a bundle keeps losing and you want
                it to win, make it the better offer — moving it up will not do it.
              </p>
            </Callout>
          </div>
        </Section>

        <Section
          id="stacking"
          eyebrow="Discounts"
          title="Working alongside your other discounts"
          lead="Shopify decides which automatic discounts can apply together. Mixly gives you the three switches that decision depends on, and ships with all of them on."
        >
          <div className="space-y-4">
            <Card className="p-6">
              <h3 className="text-base font-semibold">Discount stacking</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                In <strong className="font-semibold text-foreground">Settings → Discount stacking</strong>{' '}
                you choose which other Shopify discounts a Mixly bundle discount can combine with at
                checkout. All three start on, so out of the box a bundle stacks with everything:
              </p>
              <ul className="mt-5 space-y-3 border-t pt-5">
                {stackingSettings.map(({ label, state, text }) => (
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
                      <strong className="font-semibold text-foreground">{label}.</strong> {text}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t pt-5 text-sm leading-relaxed text-muted-foreground">
                Turn a category off and Shopify will pick only one of the two — which one depends on
                the other discount&rsquo;s own combine settings, so check both sides. Your home
                screen summarises where you stand in a line reading{' '}
                <em>Combines with all other discounts</em> or naming the ones you kept.
              </p>
            </Card>

            <Callout title="Also running Tierly?">
              Mixly combines with other product discounts out of the box, but{' '}
              <strong className="font-semibold text-foreground">
                Tierly&rsquo;s equivalent setting is off by default
              </strong>
              . If you run both apps, turn on Tierly&rsquo;s{' '}
              <em>Combine with other product discounts</em> — otherwise Shopify picks one of the
              two and a shopper who qualifies for a bundle and a quantity break gets only one of
              them. Mixly will tell you in Settings when it detects this.{' '}
              <Link href="/tierly/docs#stacking" className="font-medium text-foreground underline">
                How stacking works in Tierly
              </Link>
              .
            </Callout>

            <Callout title="Testing tip">
              If a discount you expect is missing, temporarily pause your other automatic discounts
              and retest. If the bundle then applies, the conflict is a stacking rule rather than a
              problem with the bundle itself.
            </Callout>
          </div>
        </Section>

        <Section
          id="compatibility"
          eyebrow="Compatibility"
          title="Themes, currencies, languages and POS"
          lead="What Mixly works with, and what it does not."
        >
          <div className="grid gap-4 md:grid-cols-2">
            {compatibility.map(({ icon: Icon, title, text }) => (
              <Card key={title} className="p-6">
                <span className="inline-grid size-9 place-items-center rounded-lg border bg-muted text-foreground">
                  <Icon className="size-4.5" />
                </span>
                <h3 className="mt-4 text-base font-semibold">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </Card>
            ))}
          </div>
        </Section>

        <Section
          id="plans"
          eyebrow="Billing"
          title="Plans &amp; billing"
          lead="The free plan is a real plan, not a trial — up to three active Frequently Bought Together or Buy X Get Y bundles run indefinitely, with the storefront widgets and the automatic checkout discount included."
        >
          <div className="grid gap-4 sm:grid-cols-3">
            {plans.map(({ name, price, cadence, features, featured }) => (
              <Card key={name} className={cn('p-6', featured && 'ring-1 ring-ring')}>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-base font-semibold">{name}</h3>{' '}
                </div>
                <p className="mt-3 flex items-baseline gap-1.5">
                  <span className="text-2xl font-bold tracking-tight">{price}</span>{' '}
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

          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            {planSteps.map(({ title, text }) => (
              <li key={title} className="rounded-lg border bg-muted/40 p-4">
                <h3 className="text-sm font-semibold">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-4">
            <Callout title="Downgrading never deletes anything">
              Free runs up to three active Frequently Bought Together or Buy X Get Y bundles without a schedule. Move back to Free and Mixly pauses every
              Build Your Own and scheduled bundle and keeps up to three of the rest running (cancel from Billing and you tick which ones, with the most
              recently edited eligible ones preselected; otherwise the three most recently edited stay on), and names on your home screen which ones it paused. Those bundles stay paused while the store is on Free, even after a reinstall. Nothing is removed.
              Returning to Pro doesn&rsquo;t switch them back on: turn on the ones you want from Product bundles. Shopify handles the billing throughout: you approve the charge
              in your admin and it lands on your regular Shopify bill, so Mixly never sees your card
              details. The price is flat, with no usage fees and no revenue share.
            </Callout>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Full details, including the trial length and how Shopify billing works, live on the{' '}
            <Link href="/mixly/pricing" className="font-medium text-foreground underline">
              pricing page
            </Link>
            .
          </p>
        </Section>

        <Section
          id="limits"
          eyebrow="Reference"
          title="Limits at a glance"
          lead="The numbers that decide what a bundle can do."
        >
          <div className="overflow-x-auto rounded-xl border bg-card">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Mixly limits</caption>
              <thead className="border-b bg-muted/40">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Limit
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Value
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {limits.map(([label, value]) => (
                  <tr key={label}>
                    <th scope="row" className="px-4 py-3 font-medium text-foreground">
                      {label}
                    </th>
                    <td className="px-4 py-3 text-muted-foreground">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section
          id="analytics"
          eyebrow="Analytics"
          title="Reading your analytics"
          lead="Available on Pro. The home screen answers one question: are your bundles actually bringing in more than they give away?"
        >
          <Card className="p-6">
            <div className="flex gap-3.5">
              <span className="mt-0.5 inline-grid size-9 shrink-0 place-items-center rounded-lg border bg-muted text-foreground">
                <ChartIcon className="size-4.5" />
              </span>
              <div className="min-w-0 space-y-3 text-sm leading-relaxed text-muted-foreground">
                <p>
                  Over a window you choose —{' '}
                  <strong className="font-semibold text-foreground">7, 30 or 90 days</strong> —
                  Mixly shows bundle revenue, discount given, orders and units sold, plus your{' '}
                  <strong className="font-semibold text-foreground">best-selling combos</strong>,
                  each broken down by orders, units, revenue and the discount it gave away.
                </p>
                <p>
                  Two derived numbers sit underneath. The{' '}
                  <strong className="font-semibold text-foreground">return ratio</strong> tells you
                  what every $1.00 you gave back drove in sales, and{' '}
                  <strong className="font-semibold text-foreground">average order value</strong>{' '}
                  tells you whether bundles are lifting basket size or just discounting the same
                  baskets.
                </p>
                <p>
                  Figures are stored as{' '}
                  <strong className="font-semibold text-foreground">daily totals per bundle</strong>{' '}
                  — no individual customer or order records are kept, so there is nothing personal
                  in there to leak. Attribution happens when Shopify reports the order, so give a
                  fresh order a moment before you go looking for it.
                </p>
                <p>
                  On the Free plan the panel is locked rather than empty. Your data keeps
                  accumulating, and drops back into view the moment you upgrade — a downgrade hides
                  the numbers, it does not erase them.
                </p>
              </div>
            </div>
          </Card>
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
                On your Mixly home screen, click{' '}
                <strong className="font-semibold text-foreground">View details</strong> on the
                Bundle status card. Health sorts what it finds into{' '}
                <strong className="font-semibold text-foreground">Broken</strong> (shoppers are
                affected now) and{' '}
                <strong className="font-semibold text-foreground">Needs attention</strong>, each
                with a button to fix it. When all is well it reads{' '}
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
          id="troubleshooting"
          eyebrow="Troubleshooting"
          title="Common questions"
          lead="Answers to common setup questions."
        >
          <FaqList items={faqs} />

          <Figure
            className="mt-8"
            src="/guides/mixly/reconnect-discount.webp"
            width={1200}
            height={750}
            alt="The Mixly home screen with an alert that the discount is disconnected. The cursor clicks Reconnect discount and the setup checklist moves on once the discount is back."
            caption="If the discount was deleted or switched off in Shopify, Reconnect discount on the home screen recreates it in one click."
          />
        </Section>

        <Section
          id="uninstall"
          eyebrow="Account"
          title="Uninstall and reinstall"
          lead="What happens when you remove Mixly, and when you come back."
        >
          <ul className="space-y-2.5 text-sm">
            {uninstallFacts.map((fact) => (
              <li key={fact} className="flex gap-2.5">
                <CheckIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                <span className="text-muted-foreground">{fact}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            See the{' '}
            <Link href="/mixly/privacy" className="font-medium text-foreground underline">
              privacy policy
            </Link>{' '}
            for exactly what is removed and when.
          </p>
        </Section>

        <section id="help" className="scroll-mt-24 border-t pt-14">
          <Card className="p-8 text-center md:p-12">
            <span className="inline-grid size-11 place-items-center rounded-xl border bg-muted text-foreground">
              <LifeBuoyIcon className="size-5" />
            </span>
            <h2 className="mx-auto mt-5 max-w-md text-balance text-2xl font-bold tracking-tight sm:text-3xl">
              Still stuck? Talk to a human.
            </h2>
            <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-muted-foreground">
              Mixly is built by a small team at {siteConfig.legalEntity}. Use Chat with us inside the
              Mixly admin, the same live chat on every plan, or email us your store domain and what
              you expected to happen, and we will look at the actual bundle.
            </p>
            <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-muted-foreground">
              If what you need is a feature rather than a fix, Mixly has a{' '}
              <strong className="font-semibold text-foreground">Feature requests</strong> board
              built into the app — post your idea or vote on someone else&rsquo;s, and the ones
              merchants want most are what we build next.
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
                href="/mixly/privacy"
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

export default MixlyDocsPage
