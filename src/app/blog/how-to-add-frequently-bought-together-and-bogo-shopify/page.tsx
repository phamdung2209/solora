import type { Metadata } from 'next'
import Link from 'next/link'

import { LegalShell } from '@/components/legal-shell'
import { getPost } from '@/lib/posts'
import { siteConfig } from '@/lib/site'

const post = getPost('how-to-add-frequently-bought-together-and-bogo-shopify')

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
      Short answer: Shopify’s built-in automatic discounts can run a buy X get Y deal, but they do not show a “frequently bought
      together” offer on the product page. For that you need an app. Here is how to set up both kinds of offer, step by step, and where
      each one fits.
    </p>

    <h2>What Shopify does on its own</h2>
    <p>
      Under Discounts, you can create an automatic <strong>Buy X get Y</strong> discount: the customer buys a set of products or a
      quantity, and gets other items at a percentage off or free. It works at checkout without a code. For a simple BOGO on one or two
      products, it is a fine choice and costs nothing.
    </p>
    <p>
      What it does not do is tell shoppers about the deal while they browse. There is no product-page offer, no “add all to cart”
      button, and no total showing what they save. Shopify also has its own Bundles app, which creates a bundle as a separate product
      with its own stock. That suits fixed multipacks, but it is a different approach from a discount rule.
    </p>
    <p>
      If you are still deciding which kind of offer fits your catalog, our{' '}
      <Link href="/blog/shopify-bundle-types-compared">comparison of bundle types</Link> goes through the choices.
    </p>

    <h2>The two offers in plain terms</h2>
    <ul>
      <li>
        <strong>Frequently bought together:</strong> a fixed set of products offered with one discount. “Buy this phone case with the
        screen protector and save 10%.” Shoppers add the set with one click.
      </li>
      <li>
        <strong>BOGO (buy X get Y):</strong> the customer buys one set of items and gets another at a discount, or free. “Buy a jacket,
        get a hat free.” The buy side and the get side can be different products.
      </li>
    </ul>

    <h2>Step 1: Install Mixly and turn it on in your theme</h2>
    <p>
      Install Mixly from the App Store (link at the end). On the Mixly home screen, click <strong>Turn on in theme editor</strong>. The
      theme editor opens on App embeds with Mixly already switched on. Click <strong>Save</strong>.
    </p>
    <p>
      Bundles now show after the Add to cart form on product pages and after the cart form on the cart page. If you want an exact spot,
      you can instead add the <strong>Mixly bundle offer</strong> block to your product template in the theme editor. If the offer lands
      in the wrong place, open Settings → Placement in Mixly and click <strong>Pick on store</strong>: click the spot on your store, choose Above, Below, Inside top or Inside bottom, save there, then press Save in the app. If the block is on the page, the block decides and Placement is ignored.
    </p>

    <h2>Step 2: Create a Frequently Bought Together bundle</h2>
    <ol>
      <li>
        In Mixly, click <strong>Create bundle</strong>.
      </li>
      <li>
        <strong>Name it.</strong> The name doubles as the checkout label, so shoppers see it next to the discount on the order summary.
        “Summer skincare set” reads better than “test 2”.
      </li>
      <li>
        <strong>Pick the type:</strong> Frequently Bought Together.
      </li>
      <li>
        <strong>Add the products.</strong> Choose whole products or specific variants. Keep the set to two or three items.
      </li>
      <li>
        <strong>Set the discount.</strong> Choose a percentage off, a fixed amount off, or a fixed bundle price. A fixed bundle price is
        the total for all items, not a price per item.
      </li>
      <li>
        <strong>Check the live preview.</strong> It builds a checkout summary from your real prices, so you can see the line items, the
        saving and the total before you go live.
      </li>
      <li>
        Set the bundle to <strong>Active</strong>.
      </li>
    </ol>

    <h2>Step 3: Create a BOGO bundle</h2>
    <p>The steps are the same, with two differences. In Mixly this type is called BOGO in the admin and “Buy X get Y” in the theme editor.</p>
    <ul>
      <li>
        <strong>Split the products in two.</strong> Customer buys holds the required items. Customer gets holds the items that receive
        the discount. You need at least one product on each side.
      </li>
      <li>
        <strong>Choose the discount carefully.</strong> A free item is a 100% discount on that product. A percentage such as 50% off
        the second item is gentler and often enough to start the purchase. Check your margin first.
      </li>
    </ul>

    <h2>Step 4: Test in a real cart</h2>
    <ol>
      <li>Open the main product page. You should see the offer with the products, the total and what the shopper saves.</li>
      <li>Click the add button. For Frequently Bought Together and BOGO, one button adds every product in the bundle.</li>
      <li>Open the cart, then go to checkout. The discount shows as its own line on the order summary, carrying your bundle name.</li>
    </ol>
    <p>
      The price on the product page will not change. A Mixly bundle is a discount rule, not a product. Nothing is added to your catalog,
      no SKU is created, and Shopify applies the saving at checkout.
    </p>

    <h2>What the Free plan includes</h2>
    <p>
      Mixly’s Free plan runs up to three active bundles, each Frequently Bought Together or Buy X Get Y. That is enough to test offers on
      your best-selling products. The Build Your Own type, where shoppers pick their own combination, and unlimited bundles are on the
      Pro plan.
    </p>

    <h2>If the discount does not apply</h2>
    <ul>
      <li>Confirm the bundle is Active, not paused.</li>
      <li>Confirm the cart holds every required product at the required quantity. BOGO needs at least one buy item and one get item.</li>
      <li>Check that a product in the bundle has not been deleted or hidden from the Online Store.</li>
      <li>
        Check for another automatic discount. Mixly ships with combining switched on for product, order and shipping discounts, so
        stacking is usually fine. If you also run a volume discount app, check that app’s combine setting too.
      </li>
    </ul>
    <p>
      One limit worth knowing: the cart block is a cart-page block, so a slide-out cart drawer will not show it. The product-page offer
      and the checkout discount still work. The <Link href="/mixly/docs">Mixly docs</Link> cover the rest.
    </p>

    <h2>Tips</h2>
    <ul>
      <li>Pair items that belong together, and put the offer on the page of the main item.</li>
      <li>Give each offer a clear name. It appears at checkout and in your reports.</li>
      <li>Do not stack several offers on one product. Shoppers should be able to tell which deal applies.</li>
    </ul>

    <h2>Try it with Mixly</h2>
    <p>
      Mixly is a Shopify app we build. It shows Frequently Bought Together and Buy X Get Y offers on product and cart pages and applies
      them as an automatic discount, with no extra SKU to maintain. Install it from the{' '}
      <a href="https://apps.shopify.com/solora-mixly-bundles" target="_blank" rel="noopener noreferrer">Mixly page on the Shopify App Store</a>.
    </p>
  </LegalShell>
)

export default PostPage
