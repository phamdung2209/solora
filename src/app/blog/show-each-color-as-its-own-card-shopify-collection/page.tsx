import type { Metadata } from 'next'
import Link from 'next/link'

import { LegalShell } from '@/components/legal-shell'
import { getPost } from '@/lib/posts'
import { siteConfig } from '@/lib/site'

const post = getPost('show-each-color-as-its-own-card-shopify-collection')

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
      Short answer: a Shopify collection lists products, not variants. A shirt in five colors gets one card. To give each color its
      own card, either make each color a separate product, or keep the variants and let your theme or an app draw one card per color.
    </p>

    <h2>Why only one color shows</h2>
    <p>
      A collection page draws one card for each product in the collection. The colors live inside the product as variants, so the card
      shows one photo, usually the main one. A shopper who would love the green version may scroll past without knowing it exists.
    </p>
    <p>
      Some themes have a setting for this. Open the theme editor, go to a collection page, click the product grid and look through its
      options. If there is nothing about variants or colors, use one of the two ways below.
    </p>

    <h2>Way 1: Keep the variants and split the cards</h2>
    <p>
      Your products stay as they are. Only the collection page changes: the shirt in five colors is drawn as five cards, each with the
      photo and price of its color. Clicking a card opens the product with that color already selected.
    </p>
    <p>This suits you when:</p>
    <ul>
      <li>your colors share one description, one page and one set of reviews;</li>
      <li>every color has its own photo assigned to its variant;</li>
      <li>you do not want to rebuild your catalog.</li>
    </ul>
    <p>With our Combined Listings app, it works like this:</p>
    <ol>
      <li>
        Turn on the Combined Listings app embed in your theme. The setup checklist on the app’s Home screen takes you there.
      </li>
      <li>
        Open <strong>Storefront design</strong>, then <strong>Card per variant</strong>.
      </li>
      <li>
        Switch on <strong>Show one card per variant</strong>.
      </li>
      <li>
        In <strong>Option to explode</strong>, choose the option that holds your colors, for example Color.
      </li>
      <li>
        Set <strong>Max cards per product</strong>, from 2 to 20, so one product with many colors does not fill the page. Then save.
      </li>
      <li>Open a collection on your store and check the photos, prices and links.</li>
    </ol>
    <p>You do not need to create a product group for this.</p>

    <h2>What changes on the page</h2>
    <p>Know these three things before you switch it on:</p>
    <ul>
      <li>
        <strong>The product count no longer matches.</strong> Your theme still counts products, so “24 products” can sit above 40 cards.
      </li>
      <li>
        <strong>Sorting by price is less exact.</strong> The colors of one product stay next to each other, even if their prices differ.
      </li>
      <li>
        <strong>It covers collection pages only.</strong> Search results still show one card per product.
      </li>
    </ul>

    <h2>Way 2: Make each color its own product</h2>
    <p>
      Every color becomes a product with its own title, page address, photos and stock. Each one is a card in the collection without
      any app, and the product count and price sorting stay correct.
    </p>
    <p>This suits you when:</p>
    <ul>
      <li>each color needs its own photos, description or page address;</li>
      <li>you want to place colors in different collections, such as “Summer” or “Black dresses”.</li>
    </ul>
    <p>
      The cost is more products to look after. Shoppers also lose the link between the colors, because someone on the red page cannot
      see that a blue one exists. A swatch row that joins the products solves that. Our{' '}
      <Link href="/blog/how-to-add-color-swatches-for-separate-products-shopify">
        guide to color swatches for separate products
      </Link>{' '}
      shows the steps.
    </p>
    <p>
      Do not split a product that already sells well without a plan. Its reviews and links from other sites belong to the page you have
      now, so keep that page for the main color and add the others as new products.
    </p>

    <h2>Which one to choose</h2>
    <ul>
      <li>
        Colors that share everything except the photo: <strong>keep the variants and split the cards</strong>.
      </li>
      <li>
        Colors with their own story, photos or collections: <strong>separate products with swatches</strong>.
      </li>
      <li>
        Not sure: start with the first. It is a switch you can turn off again, and your products are not touched.
      </li>
    </ul>
    <p>
      Our article on <Link href="/blog/shopify-combined-listings-vs-variants">variants or separate products</Link> goes deeper into the
      second choice.
    </p>

    <h2>Try it with Combined Listings</h2>
    <p>
      Combined Listings is a Shopify app we build. It does both: one card per color for variants, and swatches that join separate
      products. It does not edit your products or theme files, and Shopify Plus is not needed. The Free plan includes both. Install it
      from the{' '}
      <a href="https://apps.shopify.com/solora-combined-listings" target="_blank" rel="noopener noreferrer">
        Combined Listings page on the Shopify App Store
      </a>
      , and see the <Link href="/combined-listings/docs#card-per-variant">docs</Link> for details.
    </p>
  </LegalShell>
)

export default PostPage
