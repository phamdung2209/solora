import type { Metadata } from 'next'
import Link from 'next/link'

import { LegalShell } from '@/components/legal-shell'
import { getPost } from '@/lib/posts'
import { siteConfig } from '@/lib/site'

const post = getPost('shopify-buy-x-get-y-discount')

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
      Short answer: Shopify has a built-in Buy X Get Y discount, and for a simple offer it is enough. You pick what the customer buys,
      what they get and how much it costs, and Shopify applies it at checkout. The catch is that shoppers must add every item to the
      cart themselves, and Shopify’s documentation describes no message on the product page. This guide walks through the setup, three
      common offers, and when an app helps.
    </p>

    <h2>What the native discount does</h2>
    <p>
      Buy X Get Y lives under <strong>Discounts</strong> in your Shopify admin. You can create it as a discount code or as an automatic
      discount. With a code, shoppers add the qualifying products and type the code at checkout. With an automatic discount, they add
      the products and the discount applies on its own.
    </p>
    <p>
      One point trips people up. Shopify states that customers must add all items themselves: the free or discounted “get” item is
      never added to the cart for them. If a shopper does not know about the deal, they will not add the item.
    </p>

    <h2>Set it up step by step</h2>
    <ol>
      <li>
        Go to <strong>Discounts</strong>, click <strong>Create discount</strong> and choose <strong>Buy X get Y</strong>.
      </li>
      <li>
        Under <strong>Method</strong>, choose <strong>Automatic discount</strong> (and enter a title) or <strong>Discount code</strong>{' '}
        (and enter or generate a code).
      </li>
      <li>
        Under <strong>Customer buys</strong>, choose <strong>Minimum quantity of items</strong> or{' '}
        <strong>Minimum purchase amount</strong> and set the value. Then pick <strong>Specific products</strong> or{' '}
        <strong>Specific collections</strong> and add them.
      </li>
      <li>
        Under <strong>Customer gets</strong>, set the quantity, then pick the products or collections that receive the discount.
      </li>
      <li>
        Under <strong>At a discounted value</strong>, choose <strong>Percentage</strong>, <strong>Amount off each</strong> or{' '}
        <strong>Free</strong>.
      </li>
      <li>
        Optional: tick <strong>Set the maximum number of uses per order</strong> and enter a number.
      </li>
      <li>
        Choose who is eligible (all customers, specific customers, customer segments or markets), set the combinations, set the active
        dates and click <strong>Save</strong>.
      </li>
    </ol>
    <p>
      Good to know before you build it:
    </p>
    <ul>
      <li>
        A minimum purchase amount counts product prices only, not shipping or taxes, and only the “Customer buys” products count.
      </li>
      <li>
        Each of the buys and gets sections takes up to 100 products or up to 100 collections. A collection can hold more than 100
        products.
      </li>
      <li>
        Free items need stock. If the free item runs out, it shows as sold out and the discount cannot be used.
      </li>
      <li>
        Start and end times follow the time zone set in your admin.
      </li>
    </ul>

    <h2>Three common offers and the settings for each</h2>
    <h3>Buy 2 get 1 free</h3>
    <p>
      Customer buys: minimum quantity 2, the product. Customer gets: quantity 1, the same product, <strong>Free</strong>. The shopper
      adds all three to the cart.
    </p>
    <h3>Buy 1 get 1 at 50% off</h3>
    <p>
      Customer buys: minimum quantity 1, the product or collection. Customer gets: quantity 1, the same product or collection,
      <strong>Percentage</strong>, 50. With a collection on both sides, an automatic discount takes the 50% off the lower-priced item.
      Tick the maximum uses per order if you want the offer to apply a set number of times in one cart.
    </p>
    <h3>Buy a product, get an accessory free</h3>
    <p>
      Customer buys: minimum quantity 1, the main product. Customer gets: quantity 1, the accessory product or a small accessory
      collection, <strong>Free</strong>. Check the accessory’s stock, since a free item still needs inventory.
    </p>

    <h2>Combining with other discounts</h2>
    <p>
      Discounts do not combine by default. In the <strong>Combinations</strong> section you choose which classes this discount may
      combine with: product, order or shipping. Both discounts must allow the other’s class before they stack. Product discounts apply
      first, then order discounts, then shipping.
    </p>
    <p>
      Buy X Get Y has a specific limit. On plans other than Shopify Plus, products in a Buy X Get Y discount cannot receive additional
      product discounts. If a shopper enters a discount code that applies to those products, Shopify applies whichever discount gives the better value overall. Also, these
      discounts do not apply to post-purchase offers at checkout.
    </p>

    <h2>Where the native discount falls short</h2>
    <ul>
      <li>
        <strong>Shoppers add every item.</strong> The “get” item is never added automatically, so the offer only works if shoppers
        know about it.
      </li>
      <li>
        <strong>No product-page offer.</strong> Shopify’s help page for this discount covers setup, codes and checkout. It describes no
        deal message or add-all button on the product page. Telling shoppers means editing your theme or announcing the deal elsewhere.
      </li>
      <li>
        <strong>Point of sale.</strong> It works at POS only with POS Pro, not POS Lite.
      </li>
    </ul>
    <p>
      If shoppers already know the deal, for example from an email with a code, the native discount is all you need. Use it and stop
      here. If you want the offer to be visible while people browse, read on.
    </p>

    <h2>How Mixly shows and applies a Buy X Get Y offer</h2>
    <p>
      Mixly is a Shopify app we build. Its BOGO bundle type is called <strong>BOGO</strong> in the Mixly admin and{' '}
      <strong>Buy X get Y</strong> in the theme editor. It does not replace Shopify’s discount engine: Mixly creates one automatic
      discount in your store, and Shopify applies the bundle’s saving at checkout.
    </p>
    <p>On the product page, shoppers see:</p>
    <ul>
      <li>A line such as “Buy N → Get M” with a chip that reads “free” at 100% off, or “X% off” otherwise.</li>
      <li>A Buy group and a Get group of products.</li>
      <li>One button that adds everything to the cart and takes the shopper to the cart page.</li>
    </ul>
    <p>
      On the cart page, if the shopper has the Buy items but not the Get item, a nudge reads “You qualify — add your free item”. The
      cart nudge shows on the cart page only, so a slide-out cart drawer will not show it.
    </p>
    <p>
      To set one up, click <strong>Create bundle</strong>, choose BOGO, and add products under <strong>Customer buys</strong> and{' '}
      <strong>Customer gets</strong>, with at least one product on each side. Choose Percentage off (100 makes the Get item free),
      Fixed amount off, or Fixed bundle price, which on a BOGO is the total price of the Get items. The same product can sit on both
      sides, for example buy one shirt, get a second shirt free; the shopper then needs both in the cart. For the full walkthrough, see
      our guide to{' '}
      <Link href="/blog/how-to-add-frequently-bought-together-and-bogo-shopify">frequently bought together and BOGO offers</Link>.
    </p>
    <p>A few things to know:</p>
    <ul>
      <li>The product page price does not change. The discount appears at checkout as its own line, labeled with the bundle name.</li>
      <li>
        Percentage and fixed-price BOGO bundles repeat for each full group in the cart. A fixed amount off is taken once.
      </li>
      <li>
        Combining with product, order and shipping discounts is on by default. You can turn each off in Mixly’s Settings.
      </li>
      <li>Subscription items are ignored by the Mixly discount.</li>
    </ul>
    <p>
      <strong>Plans.</strong> BOGO is on the Free plan: up to three active bundles of the Frequently Bought Together or BOGO type,
      without a schedule. Scheduling and Build Your Own are on Pro. Not sure which bundle type fits? See our{' '}
      <Link href="/blog/shopify-bundle-types-compared">comparison of bundle types</Link>.
    </p>

    <h2>Which one should you use?</h2>
    <ul>
      <li>Use Shopify’s native discount if shoppers learn of the deal elsewhere, or you want a code for a campaign.</li>
      <li>Use an app if you want the offer on the product page and an add-everything button.</li>
      <li>Use Shopify’s native discount if you need it at POS, a minimum spend, a whole collection, or an offer for specific customers or markets. Mixly’s BOGO uses products you pick and works on the online store only.</li>
      <li>You can run both, on different products. On plans other than Plus, items in a native Buy X Get Y discount cannot take another product discount, including Mixly’s.</li>
    </ul>

    <h2>Try it with Mixly</h2>
    <p>
      Install Mixly from the{' '}
      <a href="https://apps.shopify.com/solora-mixly-bundles" target="_blank" rel="noopener noreferrer">
        Mixly page on the Shopify App Store
      </a>
      . The <Link href="/mixly/docs">Mixly docs</Link> cover setup, plans and troubleshooting. Shopify’s own reference for the native
      discount is on the{' '}
      <a href="https://help.shopify.com/en/manual/discounts/discount-types/buy-x-get-y" target="_blank" rel="noopener noreferrer">
        Shopify Help Center
      </a>
      .
    </p>
  </LegalShell>
)

export default PostPage
