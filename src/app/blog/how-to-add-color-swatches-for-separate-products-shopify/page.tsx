import type { Metadata } from 'next'
import Link from 'next/link'

import { LegalShell } from '@/components/legal-shell'
import { getPost } from '@/lib/posts'
import { siteConfig } from '@/lib/site'

const post = getPost('how-to-add-color-swatches-for-separate-products-shopify')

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
      Short answer: if each color is its own product, the usual theme swatches cannot link them, because they only switch between
      variants of one product. You need an app that groups the products and draws a swatch row on each page. This guide shows the
      steps, and what to check first.
    </p>

    <h2>What Shopify does on its own</h2>
    <p>
      If you keep every color as a variant of one product, Shopify can show the color option as swatches once it is connected to the
      color category metafield and your theme supports swatches. That is the simplest route, and for many stores it is the right one.
      Our{' '}
      <Link href="/blog/variant-swatches-shopify">guide to variant swatches</Link> covers that setup.
    </p>
    <p>
      Some stores choose a separate product per color instead, so each color has its own page address, photos, description and
      reviews. Then the swatches have nothing to connect. Shopify’s own Combined Listings app is aimed at that case, but it is
      available only on the Plus and enterprise plans. On any other plan, an app is the way to go. Our article on{' '}
      <Link href="/blog/shopify-combined-listings-vs-variants">variants or separate products</Link> weighs the two models if you have
      not settled on one.
    </p>

    <h2>What you will end up with</h2>
    <p>
      A row of swatches on each product page, such as Red, Blue and Black, where clicking one opens that color’s own product page. The
      row can also show on collection and search result cards, with up to 8 swatches per card. Products stay separate: their own inventory, URLs and reviews. Prices
      and titles are not changed.
    </p>

    <h2>Before you start</h2>
    <ul>
      <li>List the products that belong together, for example Classic Tee Red, Classic Tee Blue and Classic Tee Black.</li>
      <li>Decide what each swatch looks like: a color code, an image, or text.</li>
      <li>Note that a product can belong to only one group at a time.</li>
    </ul>

    <h2>Step 1: Install and turn on the app embed</h2>
    <p>
      Install Combined Listings from the App Store (link at the end). On the Home screen, follow the setup checklist. At{' '}
      <strong>Turn on the app embed</strong>, click <strong>Open theme editor</strong>. Under <strong>App embeds</strong>, switch on
      Combined Listings and save.
    </p>
    <p>
      This works on every theme, including older ones that cannot hold app blocks. On a newer theme you can also add the Combined
      Listings app block to your product template and drag it exactly where you want the row. The block only shows while the embed is on.
    </p>

    <h2>Step 2: Create a group</h2>
    <ol>
      <li>
        Open <strong>Product groups</strong> and click <strong>Create group</strong>.
      </li>
      <li>
        Enter a <strong>Title</strong>. The handle fills in by itself, and <strong>Option name</strong> starts as Color. Change it if
        you are linking by something else, such as Style.
      </li>
      <li>
        Under <strong>Products</strong>, click <strong>Add products</strong> and pick the products that belong together.
      </li>
      <li>
        For each product, enter its <strong>Option value</strong>, such as Red. Choose a <strong>Swatch type</strong>, which can be a
        color, an image or text, and set the swatch.
      </li>
      <li>
        Click <strong>Save</strong>. The swatch data is written to each product within seconds. If that fails, the group shows Sync
        failed and the app retries within about an hour.
      </li>
    </ol>

    <h2>Step 3: Check it on your storefront</h2>
    <p>
      Open one of the products. The swatch row appears under the variant picker on some themes and after the add to cart form on
      others. Click each swatch and confirm it opens the right product. Then open a collection that includes these products and look
      for the same row on the cards.
    </p>
    <p>
      Swatches show on product pages, collection cards and search results. Other pages, including the home page, show none, so a
      featured collection on the home page will not have them.
    </p>

    <h2>Step 4: Adjust the look</h2>
    <p>
      In <strong>Design</strong>, pick the swatch shape (Circle, Square or Rounded), the size and the corner radius. You can also choose
      what happens to a swatch when every variant of that product is sold out: leave it, dim it, strike it through or hide it.
      The live preview shows the result before you save.
    </p>
    <p>
      If the row sits in the wrong place, open Storefront design → Placement and click <strong>Pick on store</strong>. Your store opens: click the
      spot, choose Above, Below, Inside top or Inside bottom, save there, then press Save in the app. Or add the app block to your product template; if the block is on the page, it decides and Placement is ignored.
    </p>

    <h2>Many products? Group by rule</h2>
    <p>
      Creating groups by hand gets slow with a large catalog. Auto-group builds them from a rule: a title prefix (everything before a
      separator), a tag prefix such as <code>color:</code>, or a metafield. Click <strong>Preview rule</strong> first to see the groups,
      conflicts and duplicates before anything is created. You can also export groups to CSV, edit them and import them back.
    </p>

    <h2>Limits to know about</h2>
    <ul>
      <li>
        Free allows 10 live groups, and every feature is included on every plan. Paid plans raise the number of groups, not the
        features. If you downgrade, nothing is deleted. The extra groups are paused and their swatches hidden.
      </li>
      <li>
        Swatches on cards that load later, such as after a filter or sort, appear on card layouts the app recognizes. If your theme is
        not recognized, email us with its name.
      </li>
      <li>
        The optional Card per variant setting shows one collection card per color. It changes how the collection page counts products and
        sorts by price, so it is off until you switch it on.
      </li>
    </ul>

    <h2>Try it with Combined Listings</h2>
    <p>
      Combined Listings is a Shopify app we build. It links separate products into one swatch row without editing your catalog or
      theme files. Install it from the{' '}
      <a href="https://apps.shopify.com/solora-combined-listings" target="_blank" rel="noopener noreferrer">Combined Listings page on the Shopify App Store</a>, and see the{' '}
      <Link href="/combined-listings/docs">docs</Link> for the full setup.
    </p>
  </LegalShell>
)

export default PostPage
