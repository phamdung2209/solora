import type { Metadata } from 'next'
import Link from 'next/link'

import { LegalShell } from '@/components/legal-shell'
import { getPost } from '@/lib/posts'
import { siteConfig } from '@/lib/site'

const post = getPost('bulk-discount-wholesale-pricing-shopify')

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
      Short answer: you do not need Shopify Plus to sell in bulk. For one lower price on a minimum quantity, Shopify’s automatic
      discount is enough. For wholesale buyers with their own accounts, prices and payment terms, use Shopify’s B2B features, which
      Shopify says are available on the Basic, Grow, Advanced and Plus plans. For a public bulk ladder that every shopper sees on the
      product page, such as 6, 12 and 24 units, use a quantity-break app. This guide helps you pick, then walks through the last option.
    </p>

    <h2>Bulk discount or wholesale pricing?</h2>
    <p>The two terms get mixed up, but they answer different questions.</p>
    <ul>
      <li>
        <strong>Bulk discount.</strong> Anyone who buys more pays less per unit. The offer is public, and it depends on the quantity
        in the cart, not on who the buyer is.
      </li>
      <li>
        <strong>Wholesale pricing.</strong> A business buyer gets their own price list, often with minimum orders and payment terms.
        It depends on who the buyer is.
      </li>
    </ul>
    <p>
      Many stores need only the first. If your customers are shoppers who want a case of 12 instead of one bottle, you are running a
      bulk discount, even if you call it wholesale.
    </p>

    <h2>What Shopify does natively</h2>
    <p>
      <strong>Automatic discounts.</strong> In Discounts, you can create an amount-off products discount with the Automatic discount
      method. Under minimum purchase requirements you can choose Minimum quantity of items, which requires customers to order a minimum
      number of products to qualify. You can limit it to specific products or collections, and shoppers do not need a code. Shopify’s
      page is{' '}
      <a href="https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount" target="_blank" rel="noopener noreferrer">
        Percentage and fixed amount discounts
      </a>
      .
    </p>
    <p>
      That gives you one minimum quantity per discount. “Buy 12, save 10%” works well. A ladder of 6, 12 and 24 means several
      discounts, and nothing shows on the product page, so shoppers learn about the saving in the cart.
    </p>
    <p>
      <strong>Shopify B2B.</strong> Shopify’s{' '}
      <a href="https://help.shopify.com/en/manual/b2b/getting-started/plan-features" target="_blank" rel="noopener noreferrer">
        B2B plan features page
      </a>{' '}
      says B2B is available on Basic, Grow, Advanced and Shopify Plus, and not on Starter or Retail. On those four plans it lists
      companies, company locations, quantity rules, quantity price breaks and net terms. Two limits matter. Basic, Grow and Advanced
      allow up to 3 active catalog assignments across B2B markets, and only Plus can assign a catalog directly to a company or company
      location.
    </p>
    <ul>
      <li>
        A <strong>catalog</strong> chooses which products and prices B2B customers get. You can include or exclude products, apply
        percentage adjustments or set fixed prices. You then assign it to a B2B market.
      </li>
      <li>
        <strong>Quantity rules</strong> set a minimum, maximum or increment for a variant, for example cases of 6 only.
      </li>
      <li>
        <strong>Volume pricing</strong> adds price breaks, up to 10 per product, applied to each variant. A customer must meet the
        quantity for each variant to qualify.      </li>
      <li>
        <strong>Company accounts and payment terms</strong> let you assign terms such as Net 30 to a company. Each company location can
        have its own tax settings and terms. Prices set for one location need a catalog assigned straight to that location, which is Plus only.
      </li>
    </ul>
    <p>
      Shopify’s own description is that B2B is for businesses that sell to other businesses. You set up buyers as companies in the
      admin. Volume pricing and quantity rules live in B2B catalogs, so they are a tool for those company buyers. They do not turn
      your public storefront into a bulk ladder. See Shopify’s{' '}
      <a href="https://help.shopify.com/en/manual/b2b/catalogs/quantity-pricing" target="_blank" rel="noopener noreferrer">
        quantity rules and volume pricing guide
      </a>
      .
    </p>

    <h2>Which tool fits which case</h2>
    <ul>
      <li>
        <strong>Use Shopify B2B</strong> when buyers are businesses that need an account, their own prices, a minimum order or net
        terms. Check the catalog limits above against how many price lists you plan to run.
      </li>
      <li>
        <strong>Use a native automatic discount</strong> when you have one threshold on a few products. Stop there. No app needed.
      </li>
      <li>
        <strong>Use a bulk ladder app</strong> when every shopper should see the deal before they add to cart, with several steps and
        one setup across many products or a collection.
      </li>
    </ul>
    <p>
      You can also run both. B2B handles your trade accounts while a public ladder serves everyone else. Shopify applies automatic discounts to B2B buyers too, by default on top of their catalog prices, so a public ladder also reaches trade buyers. Check that your trade prices still work with the deepest tier. For the general setup of a
      public ladder, see our{' '}
      <Link href="/blog/how-to-set-up-volume-discounts-shopify">volume discounts guide</Link>. For the terms, see{' '}
      <Link href="/blog/quantity-breaks-volume-discounts-tiered-pricing">quantity breaks, volume discounts and tiered pricing</Link>.
    </p>

    <h2>Design tiers around the pack, not the percentage</h2>
    <p>Bulk buyers think in units that match how you ship. Start from the pack, then pick the discount.</p>
    <ul>
      <li>
        <strong>Put tiers on real pack sizes.</strong> If you sell by the case, use 6, 12 and 24, not 7, 13 and 25. A shopper
        should be able to reach a tier with a normal order.
      </li>
      <li>
        <strong>Keep three or four tiers.</strong> A higher quantity should always save more per unit.
      </li>
      <li>
        <strong>Work out the margin at the deepest tier first.</strong> Take your price at the top tier, subtract cost, packing and
        shipping per unit, and check what is left. If the number is too thin, make the top tier shallower, not the whole ladder.
      </li>
      <li>
        <strong>Leave out thin-margin products.</strong> Exclude them from the offer instead of lowering the ladder for everyone.
      </li>
      <li>
        <strong>Decide the discount type.</strong> A percentage is easy to read. A fixed price per unit shows the exact case price,
        which suits wholesale-style selling.
      </li>
    </ul>

    <h2>Replace “email us for bulk pricing” and bulk codes</h2>
    <p>
      Quoting by email is slow for you and easy for a shopper to skip. A bulk code has a different problem: only people who have
      it get the price, and codes get shared. If the offer is the same for everyone, put it where shoppers can see it and apply
      it automatically. If the buyer needs a custom price, an account or terms, that is what B2B is for, so send them there.
    </p>

    <h2>Step by step with Tierly</h2>
    <p>
      Tierly is our app for this. It turns a quantity ladder into an automatic discount at checkout and shows the ladder on the product
      page. It never changes the price shown on the product page, and shoppers do not need a code.
    </p>
    <ol>
      <li>
        <strong>Install and switch it on.</strong> On the Tierly dashboard click Turn on Tierly, check that Tierly is on under App
        embeds in the theme editor, and click Save. With only the embed on, the price table appears on product pages and a cart upsell
        on the cart page.
      </li>
      <li>
        <strong>Create an offer.</strong> Click Create offer and name it. The name is for you only.
      </li>
      <li>
        <strong>Choose what it covers.</strong> All products, chosen products or collections. Collections pick up new products
        automatically, and you can exclude items.
      </li>
      <li>
        <strong>Build the ladder.</strong> Each tier is a minimum quantity plus a discount: % off, an amount off per item, or a fixed
        price per item. The Bold preset gives 3+, 6+ and 12+ as a starting point, and you can edit every tier. Mark one as Best value.
      </li>
      <li>
        <strong>Add a checkout label.</strong> It shows next to the discount on the order summary, for example “Case pricing”.
      </li>
      <li>
        <strong>Save, then test.</strong> Add the tier quantity of one variant to the cart and check the discount in the cart and at
        checkout.
      </li>
    </ol>

    <h2>Tierly limits to know</h2>
    <ul>
      <li>
        <strong>Quantity is counted per variant.</strong> A tier is chosen from one cart line’s quantity only. Six of one size reach
        the 6+ tier. Three small and three medium do not. If you sell a product in several sizes or colors, a case buyer has to put
        the whole case in one variant. If case buyers mix sizes, a native automatic discount with a minimum quantity counts all
        eligible items in the cart, so it may suit that product better.
      </li>
      <li>The highest tier reached applies. Tiers do not stack.</li>
      <li>
        If you sell in other currencies through Shopify Markets, amount-off and fixed-price tiers are hidden for shoppers who see a
        different currency than your store’s own. Use percentage tiers if that applies to you.
      </li>
      <li>
        The Free plan runs up to three active offers. The price table and cart upsell work on the Online Store. Shopify POS is not
        supported.
      </li>
      <li>
        Tierly has no company accounts, net terms or per-customer prices. Offers are built from products, collections and quantities,
        plus start and end dates on Pro. Use Shopify B2B for those.
      </li>
      <li>
        If you already run another automatic product discount, the setting to combine with other product discounts is off by
        default, so check it if a discount does not show. The{' '}
        <Link href="/tierly/docs">Tierly docs</Link> cover it in full.
      </li>
    </ul>

    <h2>Try it with Tierly</h2>
    <p>
      Tierly has a free plan with up to three active offers, enough for a case-pack ladder on your best sellers. Install it from the{' '}
      <a href="https://apps.shopify.com/solora-tierly" target="_blank" rel="noopener noreferrer">Tierly page on the Shopify App Store</a>.
    </p>
  </LegalShell>
)

export default PostPage
