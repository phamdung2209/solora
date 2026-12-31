import type { Metadata } from 'next'
import Link from 'next/link'

import { LegalShell } from '@/components/legal-shell'
import { getPost } from '@/lib/posts'
import { siteConfig } from '@/lib/site'

const post = getPost('volume-discount-not-working')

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
      Short answer: most of the time nothing is broken. Either the cart has not reached the quantity you set, or another discount took
      its place. Work down this list from the top. Each check takes about a minute.
    </p>

    <h2>First, test it the right way</h2>
    <p>
      Open your store in a private window, add the product at the quantity that should get the discount, and go to checkout. Look at the
      order summary there, not at the product page. Automatic discounts usually do not change the price on the product page, so a full
      price there does not mean the discount failed.
    </p>

    <h2>1. The quantity is counted differently than you think</h2>
    <p>
      This is the most common surprise. Say your offer is “buy 3, save 10%”, and the cart holds one small, one medium and one large
      shirt. That is three shirts, but many volume discounts count each variant on its own. Each line has a quantity of one, so nothing
      is discounted.
    </p>
    <p>
      To check, put three of the same size and color in the cart. If the discount appears now, it works, and the counting rule is the
      reason. Tell shoppers on the product page, for example “3 or more of the same size”.
    </p>

    <h2>2. The first step is too high</h2>
    <p>
      If the discount works in your test but real orders never get it, look at how people buy. An offer that starts at 5 does nothing
      when most orders contain 1 or 2. Open your last 20 orders and note the usual quantity. Then start the offer just above it.
    </p>

    <h2>3. Another discount is applied instead</h2>
    <p>
      Every Shopify discount has settings for the kinds of discounts it can combine with. When two discounts cannot combine, Shopify
      gives the shopper the better one. A sitewide sale or a discount code can therefore replace your volume discount.
    </p>
    <p>
      To check, open Discounts in your Shopify admin and look for other active discounts on the same product. Pause them for a minute and
      test again. If you want both to apply, change the combination settings on both sides, and check your margin first.
    </p>

    <h2>4. The product is not included</h2>
    <p>
      Check which products the discount covers. With a collection, open that collection and make sure the product is still in it.
      Automated collections change by themselves when a tag or price changes. Some apps also have a list of excluded products.
    </p>

    <h2>5. It is paused, or the dates are wrong</h2>
    <p>
      Look at the status, the start date and the end date. A discount that starts tomorrow looks finished in the admin, but does nothing
      yet.
    </p>

    <h2>6. Shoppers cannot see it</h2>
    <p>
      A discount can work at checkout and still get no use, because nobody knows about it. Shopify’s own discounts do not add a price
      table to your product page. If you use an app, its table often has to be switched on in the theme editor under{' '}
      <strong>App embeds</strong>. The switch belongs to one theme, so check it again after you change themes.
    </p>

    <h2>7. The shopper pays in another currency</h2>
    <p>
      If you sell in several currencies, test with one of them. Some apps skip offers such as “$5 off each”, because 5 dollars is not 5
      of another currency. Percentage discounts avoid this problem.
    </p>

    <h2>If you use Tierly</h2>
    <p>Tierly is the volume discount app we build. These are the places to look:</p>
    <ul>
      <li>
        <strong>Store health</strong> on the Home page names what is wrong. If the checkout discount is missing, go to Settings, then
        Troubleshooting, and click <strong>Reconnect storefront</strong>.
      </li>
      <li>Quantities count per variant, as in check 1.</li>
      <li>
        <strong>Combine with other product discounts</strong> is off until you turn it on in Settings, so a product is not discounted
        twice by accident.
      </li>
      <li>
        If at least three recent orders stop at the same quantity below your first tier, Home can suggest a lower one. You decide whether
        to add it.
      </li>
    </ul>
    <p>
      The <Link href="/tierly/docs#troubleshooting">Tierly docs</Link> have the full list. If you are still choosing how to set up your
      discount, start with our <Link href="/blog/how-to-set-up-volume-discounts-shopify">guide to volume discounts</Link>.
    </p>

    <h2>Try it with Tierly</h2>
    <p>
      Tierly shows your price steps on the product page and applies the discount at checkout. The Free plan includes three active
      offers. Install it from the{' '}
      <a href="https://apps.shopify.com/solora-tierly" target="_blank" rel="noopener noreferrer">
        Tierly page on the Shopify App Store
      </a>
      .
    </p>
  </LegalShell>
)

export default PostPage
