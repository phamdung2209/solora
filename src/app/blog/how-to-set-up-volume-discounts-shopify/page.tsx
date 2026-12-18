import type { Metadata } from 'next'
import Link from 'next/link'

import { LegalShell } from '@/components/legal-shell'
import { getPost } from '@/lib/posts'
import { siteConfig } from '@/lib/site'

const post = getPost('how-to-set-up-volume-discounts-shopify')

export const metadata: Metadata = {
  title: post.title,
  description: post.description,
  alternates: { canonical: `/blog/${post.slug}` },
  openGraph: {
    type: 'article',
    title: post.title,
    description: post.description,
    url: `/blog/${post.slug}`,
    images: [siteConfig.ogImage],
  },
}

const PostPage = () => (
  <LegalShell title={post.title} updated={post.date} back={{ href: '/blog', label: 'All articles' }}>
    <p>
      Short answer: a volume discount lowers the price per item as the quantity goes up, for example buy 2 save 5%, buy 3 save 10%.
      Shopify can do a single version of this on its own. If you want several tiers, a price table shoppers can see on the product
      page, and one setup that covers a whole collection, you need an app. This guide covers both, step by step.
    </p>

    <h2>What Shopify does on its own</h2>
    <p>
      In Discounts, you can create an automatic discount that takes a percentage or an amount off selected products, with a minimum
      purchase quantity. That gives you one threshold per discount: buy 3 or more, save 10%. Shopify applies it at checkout and the
      shopper does not need a code.
    </p>
    <p>
      The limits show up when you want more than that. A ladder with three or four levels means several separate discounts, and you
      have to manage how they interact. Nothing appears on the product page, so shoppers only find out about the deal in the cart. And
      Shopify’s built-in volume pricing and quantity rules belong to its B2B catalogs, available on the Basic plan and up, which are
      meant for wholesale customers rather than for every shopper on your storefront. Our{' '}
      <Link href="/blog/bulk-discount-wholesale-pricing-shopify">guide to bulk and wholesale pricing</Link> explains when B2B is the
      better fit.
    </p>
    <p>
      If one threshold on a few products is enough, use the native discount and stop here. If not, read on. Not sure whether you want
      quantity breaks, volume pricing or tiered pricing? Our{' '}
      <Link href="/blog/quantity-breaks-volume-discounts-tiered-pricing">guide to the three terms</Link> explains the difference.
    </p>

    <h2>Before you start: decide the ladder</h2>
    <p>Take five minutes on paper first. You need three things:</p>
    <ul>
      <li>
        <strong>Which products.</strong> All products, a hand-picked list, or whole collections. Decide whether anything should be
        left out, such as items with thin margins.
      </li>
      <li>
        <strong>How many tiers.</strong> Three or four is plenty. More than that reads like a spreadsheet.
      </li>
      <li>
        <strong>What each tier gives.</strong> A percentage off, an amount off each unit, or a fixed price per unit. Check your margin
        at the deepest tier before you commit.
      </li>
    </ul>

    <h2>Step 1: Install Tierly and turn it on in your theme</h2>
    <p>
      Install Tierly from the App Store (link at the end). On the Tierly dashboard, click <strong>Turn on Tierly</strong>. The theme
      editor opens on App embeds with Tierly already switched on. Click <strong>Save</strong>.
    </p>
    <p>
      That one switch works on any theme. The price table appears above the Add to cart button on product pages, and an optional upsell
      appears in the cart. If it lands in the wrong place, open Settings → Placement in Tierly and click <strong>Pick on store</strong>: click the spot on your store, choose Above, Below,
      Inside top or Inside bottom, save there, then press Save in the app. If the app block is on the page, the block decides and Placement is ignored.
    </p>

    <h2>Step 2: Create the offer</h2>
    <p>In Tierly, click <strong>Create offer</strong>, then work through the form.</p>
    <ol>
      <li>
        <strong>Name it.</strong> The offer name is for you. Shoppers never see it.
      </li>
      <li>
        <strong>Choose what it applies to.</strong> Pick all products, a list, or collections. With collections, products you add to
        the collection later qualify automatically. When you target all products or collections, an Exclude products picker lets you
        carve out items that should never be discounted.
      </li>
      <li>
        <strong>Build the ladder.</strong> Each tier is a minimum quantity plus a discount. A new offer starts with two tiers: buy 2
        save 5% and buy 3 save 10%. Edit those, or add tiers of your own. You can mark one tier as Best value.
      </li>
      <li>
        <strong>Set a checkout label.</strong> This is the text shoppers read next to the discount on the order summary. Without one,
        Tierly uses a default such as “Volume discount — 3+”.
      </li>
    </ol>
    <p>
      Percentage tiers are the simplest for shoppers to read. They are also the safest if you sell in several currencies through
      Shopify Markets. Amount-off and fixed-price tiers are hidden for shoppers who see a currency other than your store’s own, because
      $5 off must never quietly become 5 of another currency.
    </p>

    <h2>Step 3: Save and activate</h2>
    <p>
      A new offer is Active as soon as you save it. On the Free plan you can have up to three active offers. If you try to save a fourth active
      one, Tierly stops you with a limit message. Pro removes that limit and adds start and end dates, which suits a seasonal sale.
    </p>

    <h2>Step 4: Test it like a customer</h2>
    <p>This step catches most problems, so do not skip it.</p>
    <ol>
      <li>Open a product the offer covers. You should see the price table.</li>
      <li>Add one unit to the cart. No discount yet, which is correct.</li>
      <li>Raise the quantity to the first tier and open the cart. The savings should show.</li>
      <li>Go to checkout and look for the discount line on the order summary, with your checkout label.</li>
    </ol>
    <p>
      Two things surprise people. First, the price on the product page does not change. Tierly shows the ladder, and Shopify applies
      the discount at checkout. Second, quantities are counted per variant, not added across variants. Three units of one size qualify;
      one small, one medium and one large do not.
    </p>

    <h2>If the discount does not apply</h2>
    <ul>
      <li>Check the offer is Active, and that today falls inside its dates if you set any.</li>
      <li>Check that one variant’s quantity has reached the first tier.</li>
      <li>Check the product is targeted and not excluded.</li>
      <li>
        Check for another automatic product discount. Tierly’s setting to combine with other product discounts is off by default, so
        a product is never discounted twice by accident. If you want both to apply, turn it on in Settings.
      </li>
    </ul>
    <p>
      The Tierly docs also list how to read the Store health page, which names anything broken. See the{' '}
      <Link href="/tierly/docs">Tierly docs</Link> for the full checklist.
    </p>

    <h2>Tips for a ladder that works</h2>
    <ul>
      <li>Start gently. A small first step, such as 5% at 2 units, is easier to say yes to than a deep cut at 10 units.</li>
      <li>Make the tiers match how people buy. If most customers buy 2, a first tier at 12 will never be seen.</li>
      <li>Keep the label specific. “Bulk savings unlocked” tells shoppers more than “Discount”.</li>
      <li>Revisit after a few weeks and see which tier orders actually reach.</li>
    </ul>

    <h2>Try it with Tierly</h2>
    <p>
      Tierly is a Shopify app we build. It turns a quantity ladder into an automatic discount through Shopify Functions, shows the
      tiers on the product page, and has a free plan with up to three active offers. Install it from the{' '}
      <a href="https://apps.shopify.com/solora-tierly" target="_blank" rel="noopener noreferrer">Tierly page on the Shopify App Store</a>.
    </p>
  </LegalShell>
)

export default PostPage
