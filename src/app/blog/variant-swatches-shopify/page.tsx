import type { Metadata } from 'next'
import Link from 'next/link'

import { LegalShell } from '@/components/legal-shell'
import { getPost } from '@/lib/posts'
import { siteConfig } from '@/lib/site'

const post = getPost('variant-swatches-shopify')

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
      Short answer: if your colors are variants of one product, Shopify can show them as swatches without an app. You link the Color
      option to Shopify’s color category metafield, and a theme that supports swatches draws them. If each color is its own product,
      variants cannot help, because swatches only switch between variants of the same product. Then you need something that links the
      products. This guide covers both cases and how to tell which one you are in.
    </p>

    <h2>Which case are you in?</h2>
    <ul>
      <li>
        <strong>One product, several colors as variants.</strong> The product page has a Color option with values like Red and Blue,
        shown as a dropdown or as buttons. Native swatches are for you.
      </li>
      <li>
        <strong>One product per color.</strong> Red Tee and Blue Tee are separate products with their own pages. Native swatches
        cannot connect them. Skip to the section on separate products.
      </li>
    </ul>

    <h2>How Shopify’s native swatches work</h2>
    <p>
      Native swatches are built on category metafields. These are attributes tied to the categories in Shopify’s Standard Product
      Taxonomy. A shirt category, for example, includes size, neckline and color. The color attribute comes with default color entries,
      and you can rename them. If you rename “black” to “graphite”, every variant that uses that entry is updated.
    </p>
    <p>
      Shopify’s Help Center says swatches work with a variant that is connected to a color category metafield and its color entries.
      Here is the setup:
    </p>
    <ol>
      <li>
        Open the product in <strong>Products</strong> and set its <strong>Category</strong> to one that includes a color attribute.
      </li>
      <li>
        In the <strong>Category metafields</strong> section, open the color attribute to edit an entry, or choose{' '}
        <strong>Add new entry</strong> if your color is missing. Edits apply everywhere that entry is used.
      </li>
      <li>
        In <strong>Variants</strong>, click <strong>Add options like size or color</strong> and select the color category metafield. Its
        entries fill in the option values automatically.
      </li>
      <li>
        On a product that already has a Color option, click the dynamic source icon next to the option and select the category
        metafield. Shopify warns that existing values are cleared when you connect an option this way, so check the values afterward.
      </li>
      <li>
        In <strong>Online Store</strong>, click <strong>Edit theme</strong>, open a product, and select the <strong>Variant picker</strong>{' '}
        block. Choose Circle, Square or None, then save.
      </li>
    </ol>
    <p>
      The setup guide is on Shopify’s{' '}
      <a
        href="https://help.shopify.com/en/manual/custom-data/metafields/category-metafields/using-category-metafields"
        target="_blank"
        rel="noopener noreferrer"
      >
        category metafields page
      </a>
      . Shopify also notes that Dawn needs its latest version to use the taxonomy for swatches, and that other themes depend on their
      own release notes.
    </p>

    <h2>Color swatches and image swatches</h2>
    <p>
      A swatch in Shopify holds a color, an image, or both. Theme developers read them as <code>swatch.color</code> and{' '}
      <code>swatch.image</code> in Liquid. A color swatch is a flat fill, such as a hex code. An image swatch is a small picture, which
      suits patterns and prints that one color cannot describe.
    </p>
    <p>
      What you see on the page depends on the theme. For filters, Shopify’s Help Center says themes often prioritize a swatch’s image
      over its color. For the product page, its picker setting lists Circle, Square and None as styles. If you want image swatches,
      check how your theme draws them before you rely on them.
    </p>

    <h2>Swatches on collection and search pages</h2>
    <p>
      Shopify’s Help Center covers swatches on the product page and as filters. With the Search &amp; Discovery app, you can add a
      Color filter, then select <strong>Include swatch</strong> to show the default color or <strong>Use images when available</strong>{' '}
      to show images. Your theme must support the filter value API for this to display.
    </p>
    <p>
      Swatches on the product cards in a collection grid are a separate theme feature. Some themes offer them and some do not, so open
      your theme’s product card settings in the editor, or read its documentation, before you count on them.
    </p>

    <h2>Swatches not showing?</h2>
    <ul>
      <li>
        Check that the option is connected to the color category metafield. A plain option typed by hand shows as a dropdown or
        buttons, not swatches.
      </li>
      <li>Check that each color entry has a color set, or an image if your theme draws image swatches.</li>
      <li>
        In the theme editor, open the product page, select the variant picker block and check that the swatch style is Circle or
        Square, not None.
      </li>
      <li>On Dawn, update to the latest version. On another theme, check its release notes for swatch support.</li>
    </ul>

    <h2>Do you need an app for variants?</h2>
    <p>
      Often, no. If your colors are variants, your theme supports swatches and you are happy with swatches on the product page, native
      is enough. Add an app only when you need something native does not cover, such as swatches on a theme that does not support them.
    </p>
    <p>
      Another case is swatches for choices that are not variants, such as an engraving color or a fabric the shopper picks for a custom
      order.{' '}
      <a href="https://apps.shopify.com/easify-product-options" target="_blank" rel="noopener noreferrer">
        Easify Custom Product Options
      </a>{' '}
      adds color and image swatches as custom product options, next to option types such as text fields, file uploads and add-on pricing.
      Easify says its options are also AI-readable, so AI shopping assistants can read and recommend your products. A free plan is
      available. Easify is a partner app, not one of ours.
    </p>
    <p>
      Know the limits. Native swatches come from the color attribute, so they are about color. And everything stays inside one product:
      one page address, one description and one set of reviews for all colors. If that is the problem, the answer is separate products,
      not a different swatch. Our article on{' '}
      <Link href="/blog/shopify-combined-listings-vs-variants">variants or separate products</Link> weighs the trade-offs.
    </p>

    <h2>When each color is its own product</h2>
    <p>
      Many stores give each color its own product, for its own photos, copy and URL. Then a shopper on the red tee has no way to see the
      blue one. Variant swatches cannot fix that, because there is only one product to switch within. You need a group that links the
      products and a swatch row that shows on each of them.
    </p>
    <p>You have two routes.</p>
    <h3>Shopify’s Combined Listings app</h3>
    <p>
      Shopify’s own Combined Listings app groups existing products under a parent listing by a shared option such as color. The Help
      Center is plain on availability: it is available only on Plus and enterprise commerce plans. It also needs the Online Store
      channel. Free Shopify themes work with it at version 15.0.0 or later, and other themes may need code changes.
    </p>
    <p>
      Its limits include up to 60 child products per listing, a product in one combined listing at a time, and no featured products,
      bundles or subscriptions. If you are on Plus, read{' '}
      <a href="https://help.shopify.com/en/manual/products/combined-listings" target="_blank" rel="noopener noreferrer">
        Shopify’s guide
      </a>{' '}
      first. It may be all you need.
    </p>
    <h3>Solora: Combined Listings</h3>
    <p>
      If you are not on Plus, or you want a swatch row rather than a parent product, our app does the grouping on any plan. Products stay
      separate, with their own inventory, reviews and URLs, and a click on a swatch is a normal link to that color’s page. That also
      means switching colors loads a new page instead of changing the page in place.
    </p>

    <h2>Step by step with Solora: Combined Listings</h2>
    <ol>
      <li>
        <strong>Turn on the app embed.</strong> On Home, follow the setup checklist. At <strong>Turn on the app embed</strong>, click{' '}
        <strong>Open theme editor</strong>, switch on Combined Listings under <strong>App embeds</strong> and save.
      </li>
      <li>
        <strong>Create a group.</strong> Open <strong>Product groups</strong>, click <strong>Create group</strong> and enter a title. Option name
        starts as Color.
      </li>
      <li>
        <strong>Add the products.</strong> Click <strong>Add products</strong> and pick the colors that belong together. Add at least
        two, so shoppers have a color to switch to.
      </li>
      <li>
        <strong>Set each swatch.</strong> Give each product an option value such as Red, and choose a swatch type: a color (hex code), an
        image, or text. Drag the members to set the order shoppers see.
      </li>
      <li>
        <strong>Set the look and connect stock.</strong> In <strong>Storefront design</strong>, under Swatches, pick the shape, size and
        out-of-stock style, then save. Saving once also connects live stock, which sold-out marking and cards that load later need.
      </li>
      <li>
        <strong>Save and check.</strong> Open one of the products and click each swatch. Then open a collection that includes them.
      </li>
    </ol>
    <p>
      For the full walk-through, see our guide to{' '}
      <Link href="/blog/how-to-add-color-swatches-for-separate-products-shopify">color swatches for separate products</Link>.
    </p>

    <h2>Real limits to know</h2>
    <ul>
      <li>A product can be in one group at a time, and a group has one option, such as Color.</li>
      <li>Swatches show on product, collection and search pages. The home page, cart and predictive search get none.</li>
      <li>
        A swatch counts as sold out when the whole linked product is unavailable, not when one variant is. You can leave it, dim it,
        strike it through or hide it.
      </li>
      <li>
        Swatches on cards that load later, such as after a filter or “load more”, show only on card layouts the app recognizes. If your
        theme is not recognized, email us with its name.
      </li>
      <li>
        Free includes 10 live groups, and every feature is on every plan. Paid plans raise the number of groups, not the features.
      </li>
      <li>
        The optional Card per variant setting shows one collection card per color. It changes how a collection counts products and sorts
        by price, so it stays off until you switch it on.
      </li>
    </ul>

    <h2>Try it with Solora: Combined Listings</h2>
    <p>
      Solora: Combined Listings is a Shopify app we build. It links separate products into one swatch row without editing your products,
      variants, prices, images, inventory or theme files. Install it from the{' '}
      <a href="https://apps.shopify.com/solora-combined-listings" target="_blank" rel="noopener noreferrer">
        Combined Listings page on the Shopify App Store
      </a>
      , and see the <Link href="/combined-listings/docs">docs</Link> for the full setup.
    </p>
  </LegalShell>
)

export default PostPage
