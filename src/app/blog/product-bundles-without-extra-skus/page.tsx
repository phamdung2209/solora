import type { Metadata } from 'next'
import Link from 'next/link'

import { LegalShell } from '@/components/legal-shell'
import { getPost } from '@/lib/posts'
import { siteConfig } from '@/lib/site'

const post = getPost('product-bundles-without-extra-skus')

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
      Short answer: make the bundle a discount instead of a product. Shoppers add the real items to the cart, and the price drops when
      the right items are together. There is no bundle product to create and no second stock count to watch.
    </p>

    <h2>Two ways to build a bundle</h2>
    <h3>As its own product</h3>
    <p>
      You create a new product, such as “Winter set”, with its own page and price. Shopify’s free Bundles app works this way. It counts
      stock from the items inside, and orders list the SKU of each item.
    </p>
    <p>
      One thing to watch: when the price of an item changes, the bundle price does not follow. You update it by hand. A bundle product
      that you make without a bundles app needs more care, because its stock is not linked to the items at all.
    </p>
    <h3>As a discount</h3>
    <p>
      The bundle is a rule: “a hat and a scarf together, 15% off”. The hat and the scarf stay normal products. Each keeps its own price,
      SKU and stock, and an order takes one hat and one scarf from your inventory as usual.
    </p>

    <h2>Which one to choose</h2>
    <p>Make it a product when:</p>
    <ul>
      <li>you want a page for the set, with its own photos and link;</li>
      <li>you want the set to appear in collections and search;</li>
      <li>you sell the set at the counter with Shopify POS.</li>
    </ul>
    <p>Make it a discount when:</p>
    <ul>
      <li>the items already have good pages, and you want to sell them together;</li>
      <li>your prices change often;</li>
      <li>you want to try several combinations without adding products to your catalog.</li>
    </ul>

    <h2>Set one up as a discount, step by step</h2>
    <p>These steps use Mixly, the bundle app we build.</p>
    <ol>
      <li>
        <strong>Turn it on.</strong> On the Mixly home screen, click <strong>Turn on in theme editor</strong>, then{' '}
        <strong>Save</strong>. The offer shows on product pages, after the Add to cart form.
      </li>
      <li>
        <strong>Name the bundle.</strong> Shoppers see this name next to the discount at checkout, so “Winter set” is better than “test
        2”.
      </li>
      <li>
        <strong>Pick the type.</strong> Frequently Bought Together is a fixed set. BOGO gives a deal on one item when shoppers buy another. Build Your Own lets shoppers pick their own items, and needs the Pro plan.
      </li>
      <li>
        <strong>Add the products.</strong> Two or three that belong together are enough to start.
      </li>
      <li>
        <strong>Set the discount.</strong> Choose a percentage, an amount off or one price for the whole set. The preview shows the total
        a shopper will pay.
      </li>
      <li>
        <strong>Set it to Active and save.</strong>
      </li>
    </ol>

    <h2>Test it before you share it</h2>
    <p>
      Open one of the products on your store, add the set to the cart and go to checkout. Look for the discount with your bundle’s name.
      Then remove one item. The discount should go away, because the set is no longer complete.
    </p>

    <h2>Good to know</h2>
    <ul>
      <li>The price on the product page does not change. The saving is taken off in the cart and at checkout.</li>
      <li>
        If an item sells out, the set cannot be completed until it is back. Pick items that you keep in stock.
      </li>
      <li>
        If you sell in several currencies, use a percentage. In Mixly, an amount off or a set price only applies in the currency your
        bundles are priced in.
      </li>
      <li>
        Check how the bundle combines with your other discounts. In Mixly, combining is on by default, and you can switch it off in
        Settings.
      </li>
    </ul>
    <p>
      Not sure which type fits your store? Our{' '}
      <Link href="/blog/shopify-bundle-types-compared">comparison of bundle types</Link> helps you pick.
    </p>

    <h2>Try it with Mixly</h2>
    <p>
      The Free plan includes three active bundles, either Frequently Bought Together or BOGO. Install it from the{' '}
      <a href="https://apps.shopify.com/solora-mixly-bundles" target="_blank" rel="noopener noreferrer">
        Mixly page on the Shopify App Store
      </a>
      , and see the <Link href="/mixly/docs#first-bundle">docs</Link> for every option.
    </p>
  </LegalShell>
)

export default PostPage
