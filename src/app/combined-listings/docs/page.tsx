import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'

import { Callout, Section } from '@/components/docs-shell'
import { Figure } from '@/components/figure'
import { ArrowRightIcon, BoltIcon, LayersIcon, LifeBuoyIcon, MailIcon } from '@/components/icons'
import { buttonVariants } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { siteConfig } from '@/lib/site'
import { cn } from '@/lib/utils'

import { Code, DocTable } from '../doc-table'
import { Bold, FaqList } from '../faq-list'

export const metadata: Metadata = {
  title: 'Combined Listings — Help & Documentation',
  description:
    'How Combined Listings links products into one listing, how to turn it on in your theme, and what to check when swatches do not appear.',
  alternates: { canonical: '/combined-listings/docs' },
  openGraph: {
    title: 'Combined Listings — Help & Documentation | Solora',
    description:
      'How Combined Listings links products into one listing, how to turn it on in your theme, and what to check when swatches do not appear.',
    url: '/combined-listings/docs',
    images: [siteConfig.ogImage],
  },
}

const chapters = [
  { id: 'how-it-works', label: 'How it works' },
  { id: 'setup', label: 'Turn it on in your theme' },
  { id: 'first-group', label: 'Create your first group' },
  { id: 'examples', label: 'Worked examples' },
  { id: 'auto-group', label: 'Group a catalog by rule' },
  { id: 'csv', label: 'Import and export' },
  { id: 'variant-images', label: 'Variant images' },
  { id: 'appearance', label: 'Swatch appearance' },
  { id: 'card-per-variant', label: 'One card per variant' },
  { id: 'health', label: 'Health check' },
  { id: 'themes', label: 'Supported themes' },
  { id: 'cart-pos', label: 'Cart, checkout and POS' },
  { id: 'markets', label: 'Markets and currencies' },
  { id: 'languages', label: 'Languages' },
  { id: 'plans', label: 'Plans' },
  { id: 'limits', label: 'Limits at a glance' },
  { id: 'remove', label: 'Removing the app' },
  { id: 'troubleshooting', label: 'Swatches not showing?' },
  { id: 'help', label: 'Get help' },
]

const highlights = [
  {
    icon: BoltIcon,
    href: '#how-it-works',
    title: 'How it works',
    text: 'The one idea behind combined listings.',
  },
  {
    icon: LayersIcon,
    href: '#setup',
    title: 'Setup',
    text: 'Turn on the app embed in your theme.',
  },
  {
    icon: LifeBuoyIcon,
    href: '#troubleshooting',
    title: 'Troubleshooting',
    text: 'No swatches on your storefront? Start here.',
  },
]

const setupSteps: ReactNode[] = [
  'In the app, open Home and follow the setup checklist.',
  <>
    On Turn on the app embed, click{' '}
    <strong className="font-semibold text-foreground">Open theme editor</strong>. In{' '}
    <strong className="font-semibold text-foreground">App embeds</strong>, switch on Combined
    Listings and save.
  </>,
  'Optional: add the Combined Listings app block to your product template if you want to choose exactly where the row sits. The block only shows while the app embed is on.',
]

const firstGroupSteps: ReactNode[] = [
  <>
    Open Product groups and click <strong className="font-semibold text-foreground">Create group</strong>.
  </>,
  <>
    Enter a <strong className="font-semibold text-foreground">Title</strong>. The{' '}
    <strong className="font-semibold text-foreground">Handle</strong> fills itself and{' '}
    <strong className="font-semibold text-foreground">Option name</strong> starts as Color.
  </>,
  <>
    In the <strong className="font-semibold text-foreground">Products</strong> step, click{' '}
    <strong className="font-semibold text-foreground">Add products</strong> and pick the products
    that belong together.
  </>,
  <>
    For each member, enter its{' '}
    <strong className="font-semibold text-foreground">Option value</strong> (for example Red),
    choose a <strong className="font-semibold text-foreground">Swatch type</strong> — a color, an
    image, or text — and set the swatch.
  </>,
  <>
    Click <strong className="font-semibold text-foreground">Save</strong>. The swatch data is
    written to each member product within seconds. If that fails, the group shows Sync failed and is retried within about an hour.
  </>,
]

const faqs: { q: string; a: ReactNode }[] = [
  {
    q: 'I created a group but see no swatches.',
    a: 'Check that the Combined Listings app embed is switched on in your live theme (the setup checklist on Home shows this unless you have hidden it), then reload the product page. A group also needs at least two products and must be Active, not Paused or Sync failed.',
  },
  {
    q: 'The row appears but in an odd spot.',
    a: 'Open Storefront design → Placement, click Pick on store, click the spot on your store, choose Above, Below, Inside top or Inside bottom and save there, then press Save in the app. Or add the app block to your product template and drag it where you want it; if the block is on the page, the block decides and Placement is ignored. Prefer us to do it? Choose Ask us to set it to open chat.',
  },
  {
    q: "Stock doesn't show on swatches.",
    a: (
      <>
        Stock and prices are read live from your store. They appear once you have saved a group, or
        your <Bold>Swatches</Bold> or <Bold>Card per variant</Bold> settings, for the first time.
      </>
    ),
  },
  {
    q: 'Swatches disappeared after I filtered or sorted a collection.',
    a: 'Swatches are redrawn automatically when a theme reloads the product grid, but only on card layouts Combined Listings recognizes. If they still disappear, reload the page and email us with your theme’s name so we can add support.',
  },
  {
    q: 'A group shows Sync failed.',
    a: 'The group was saved but its swatch data did not reach your products. The app retries within about an hour. To retry now, use Resync to storefront on the group’s row, or select several groups and choose Resync.',
  },
  {
    q: 'My swatches vanished after I downgraded or canceled.',
    a: 'Your new plan allows fewer live groups, so the groups beyond the limit were paused and their swatches hidden. Nothing was deleted. Home lists the paused groups. In Product groups, filter by Paused and choose Resume group on the ones you want, up to your limit. Upgrading does not resume them for you.',
  },
  {
    q: 'I cannot add a product to a group.',
    a: 'A product can be in one group at a time, so it is blocked when it already belongs to another. Remove it from that group first. If you see a plan limit message instead, you have reached your plan’s group limit.',
  },
  {
    q: 'Some CSV rows were rejected.',
    a: 'Download the error report on the import results. Each row names a line number and the problem. The usual causes are a row without exactly 8 columns, a swatch_type that is not color, image or text, a color value that is not valid, a repeated option_value in the same group, a product_handle that does not exist in your store, and a product that already sits in another group.',
  },
  {
    q: 'My rule did not group my products.',
    a: 'A rule needs at least two matching products for a name. Use Preview rule to see conflicts (a product already in another group) and duplicates (the same option value twice). For a Title prefix rule, the separator must match exactly, spaces included. A change to a metafield alone may need Run rule now.',
  },
  {
    q: 'A group has only one swatch, or its swatches disappeared.',
    a: 'A group needs at least two products for shoppers to have something to switch between. If a product in a group is deleted from Shopify, it leaves the group, and when fewer than two products would remain the group is deleted too. Open Health to see groups with a single product.',
  },
  {
    q: 'A swatch shows blank or looks broken.',
    a: 'The swatch has no valid color. Color swatches take a hex code such as #1a73e8 or a CSS color name. Open Health, look for Swatches with no valid color, and fix the value in the group editor.',
  },
  {
    q: 'I changed a product’s URL handle. Do the swatches still work?',
    a: 'Yes. When a product’s handle changes, the app updates the group member and resyncs the group, so swatch links follow the new address.',
  },
  {
    q: 'Variant images do not switch when I pick a variant.',
    a: 'Variants with no photo selected fall back to the theme’s normal gallery, and the product needs more than one variant to be mapped. Filtering also needs a gallery Combined Listings recognizes, such as Dawn’s. On any other gallery your theme keeps drawing it as before.',
  },
  {
    q: 'The swatches are in the wrong order.',
    a: 'In the group editor’s Products step, drag the members into the order you want. That order is the order shoppers see.',
  },
  {
    q: 'How do I get help?',
    a: (
      <>
        Use <Bold>Chat with us</Bold> in the app, or email{' '}
        <a href={`mailto:${siteConfig.email}`} className="font-medium text-foreground underline">
          {siteConfig.email}
        </a>
        .
      </>
    ),
  },
]

const CombinedListingsDocsPage = () => (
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
            src="/solora-combined-listings.png"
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
              Getting the most out of Combined Listings
            </h1>
          </div>
        </div>

        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
          A combined listing is a set of separate products that shoppers browse as one, linked by
          a group and shown as swatches. Nothing in your catalog is edited — products, prices
          and inventory stay exactly as they are. Everything below follows from that.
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
          title="How it works"
        >
          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>
              A combined listing is a set of separate products — say a Red tee, a Blue tee and a
              Black tee — that shoppers browse as one. Combined Listings links them with a group:
              each member product gets a swatch, and every product page in the group shows the whole
              row. Collection and search cards show up to 8 swatches, then &ldquo;+N&rdquo; for the rest. Other pages, including the home page, show no swatches, so a featured collection on the home page has none. Clicking a swatch opens that
              color&rsquo;s own product page.
            </p>
            <p>
              Your products stay separate products with their own inventory, reviews and URLs;
              the app adds only a small metafield to each member so your storefront can draw the
              row.
            </p>
          </div>

          <div className="mt-8 grid items-start gap-6 sm:grid-cols-2">
            <Figure
              src="/guides/combined-listings/pdp-swatches.webp"
              width={1200}
              height={750}
              alt="A Classic Tee - Red product page with Red, Blue, Black and Sand swatches. The shopper clicks Blue and the Classic Tee - Blue page opens, then clicks Black."
              caption="On a product page, each swatch opens that color's own product. The ringed swatch is the one you are on."
            />
            <Figure
              src="/guides/combined-listings/collection-swatches.webp"
              width={1200}
              height={750}
              alt="A New in collection of a tee, a hoodie, a tote and a cap, each card with its own row of color swatches. The shopper clicks Navy under the hoodie and the Everyday Hoodie - Navy page opens."
              caption="Collection and search cards get their own row, so shoppers can jump to a color straight from the grid."
            />
          </div>

          <div className="mt-8">
            <Callout title="Nothing in your catalog is edited">
              Combined Listings never changes titles, variants, images, prices or inventory, and
              never edits theme files.
            </Callout>
          </div>
        </Section>

        <Section id="setup" eyebrow="Setup" title="Turn it on in your theme">
          <ol className="space-y-5">
            {setupSteps.map((step, idx) => (
              <li key={idx} className="flex gap-4">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                  {idx + 1}
                </span>
                <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{step}</p>
              </li>
            ))}
          </ol>

          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            Turn on the app embed on every theme; on older themes that cannot hold app
            blocks it is the only option.
          </p>

          <Figure
            className="mt-8"
            src="/guides/combined-listings/theme-editor.webp"
            width={1200}
            height={750}
            alt="The setup guide step Turn on the app embed, whose Open theme editor button opens the theme editor on App embeds. The cursor switches on Combined Listings, clicks Save, and a row of color swatches appears on the product page in the preview."
            caption="In App embeds, switch on Combined Listings and save. Once you save your first group, its swatch row shows up on those product pages."
          />

          <Figure
            className="mt-6"
            src="/guides/combined-listings/theme-block.webp"
            width={1200}
            height={750}
            alt="The setup guide step Place the swatch block, whose Open theme editor button opens the theme editor on the product template. The cursor drags the Combined Listings block into place and the swatch row moves to that spot in the preview."
            caption="Optional: drag the Combined Listings app block to exactly where the swatch row should sit."
          />

          <div className="mt-6">
            <Callout title="Swatch row in the wrong place?">
              In the app, open Storefront design → Placement and click{' '}
              <strong className="font-semibold text-foreground">Pick on store</strong>. Your store opens: click the spot, choose Above, Below, Inside top or Inside bottom, save there, then press Save in the app. If the app block is on the page, the block decides and Placement is ignored.
            </Callout>
          </div>
        </Section>

        <Section id="first-group" eyebrow="Groups" title="Create your first group">
          <ol className="space-y-5">
            {firstGroupSteps.map((step, idx) => (
              <li key={idx} className="flex gap-4">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                  {idx + 1}
                </span>
                <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{step}</p>
              </li>
            ))}
          </ol>

          <Figure
            className="mt-8"
            src="/guides/combined-listings/create-group.webp"
            width={1200}
            height={750}
            alt="The Groups page in the Combined Listings admin. The cursor clicks Create group, types Classic Tee, adds the red, blue and other Classic Tee products, enters a color hex for each swatch and clicks Save."
            caption="Create group: title it, add the products, give each its swatch color and save."
          />

          <div className="mt-8">
            <Callout title="A product can be in one group at a time">
              Adding a product that already belongs to another group is blocked, so a storefront
              never shows two rows for one product.
            </Callout>

            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              The Product groups list shows 25 groups a page, with search by title or handle, status
              tabs and sorting.
            </p>
          </div>
        </Section>

        <Section
          id="examples"
          eyebrow="Groups"
          title="Worked examples"
          lead="Exact values to type or import. Swap in your own product names and colors."
        >
          <div className="space-y-10">
            <div>
              <h3 className="text-base font-semibold">1. A group built by hand</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                In <Bold>Create group</Bold>, enter Title <Code>Classic Tee</Code>. The Handle fills in
                as <Code>classic-tee</Code> and Option name starts as <Code>Color</Code>. Add three
                products, then set each member like this:
              </p>
              <div className="mt-4">
                <DocTable
                  caption="Members of the Classic Tee group"
                  head={['Product', 'Option value', 'Swatch type', 'Swatch']}
                  rows={[
                    ['Classic Tee - Red', 'Red', 'Color', <Code key="r">#d72c0d</Code>],
                    ['Classic Tee - Blue', 'Blue', 'Color', <Code key="b">#2c6ecb</Code>],
                    ['Classic Tee - Sand', 'Sand', 'Image', 'Pick one of the product’s images, or paste an image URL'],
                  ]}
                />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Each product page in the group now shows the label Color with three swatches, the
                current one ringed. A Text swatch shows the option value itself as the label.
              </p>
            </div>

            <div>
              <h3 className="text-base font-semibold">2. A rule on product titles</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Rule type <Bold>Title prefix</Bold>, Separator <Code>{' - '}</Code> (space, hyphen,
                space), Option name <Code>Color</Code>. Everything before the last separator is the group
                and everything after it is the option value:
              </p>
              <div className="mt-4">
                <DocTable
                  caption="Title prefix rule result"
                  head={['Product title', 'Group', 'Option value']}
                  rows={[
                    ['Tee - Red', 'Tee', 'Red'],
                    ['Tee - Blue', 'Tee', 'Blue'],
                    ['Hoodie - Navy', 'Not grouped', 'A name needs at least two matching products'],
                  ]}
                />
              </div>
            </div>

            <div>
              <h3 className="text-base font-semibold">3. A rule on tags</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Rule type <Bold>Tag</Bold>, Tag prefix <Code>family:</Code>, Option name{' '}
                <Code>Color</Code>. A product tagged <Code>family:classic-tee</Code> joins the group{' '}
                <Code>classic-tee</Code>. Its option value is read from a tag written as the option
                name, a colon and the value, such as <Code>Color:Red</Code>. Without that tag, the
                product’s title is used, minus the words all the titles share at the start or end.
              </p>
            </div>

            <div>
              <h3 className="text-base font-semibold">4. A rule on a metafield</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Rule type <Bold>Metafield</Bold>, Metafield key <Code>custom.family</Code>, Option
                name <Code>Color</Code>. Products with the same value in that metafield, say{' '}
                <Code>Classic Tee</Code>, become one group named after that value. Option values default
                to each product’s title, minus the words all the titles share at the start or end.
              </p>
            </div>

            <div>
              <h3 className="text-base font-semibold">5. The same group as a CSV file</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                One row per product, with these exact columns in this order:
              </p>
              <pre className="mt-4 overflow-x-auto rounded-xl border bg-muted/60 p-4 text-xs leading-relaxed text-foreground">
                {'group_handle,group_title,option_name,product_handle,option_value,swatch_type,swatch_value,position\nclassic-tee,Classic tee,Color,classic-tee-red,Red,color,#d72c0d,0\nclassic-tee,Classic tee,Color,classic-tee-blue,Blue,color,#2c6ecb,1'}
              </pre>
            </div>
          </div>
        </Section>

        <Section id="auto-group" eyebrow="Groups" title="Group a catalog by rule">
          <p className="text-sm leading-relaxed text-muted-foreground">
            Auto-grouping builds groups from products that match a rule: a Title prefix (everything
            before the last separator becomes the group), a Tag prefix such as color:, or a Metafield key
            such as custom.family. Click{' '}
            <strong className="font-semibold text-foreground">Preview rule</strong> to see the
            groups, conflicts and duplicates before anything is created. All three rule types keep working after you save them: a new or edited product that matches joins its group on its own. A rule never creates a new group by itself, a group a rule makes or fills stops at 128 products, and a change to a metafield alone may need Run rule now.
          </p>

          <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
            <li>
              A group needs at least two matching products. A <Bold>conflict</Bold> is a product that
              already belongs to another group, and a <Bold>duplicate</Bold> is a repeated option
              value. Both are shown in the preview and left out.
            </li>
            <li>
              Untick any group you want to skip, then <Bold>Apply</Bold> and confirm. The preview and
              each run check up to 5,000 products and warn you if they stop early.
            </li>
            <li>
              Saved rules can be switched on and off, edited, run with <Bold>Run rule now</Bold>, or
              deleted. Deleting a rule stops it grouping new products; the groups it already made stay.
            </li>
          </ul>
        </Section>

        <Section id="csv" eyebrow="Groups" title="Import and export">
          <p className="text-sm leading-relaxed text-muted-foreground">
            Import &amp; export moves groups in and out as a CSV file.{' '}
            <strong className="font-semibold text-foreground">Export CSV</strong> gives every
            group&rsquo;s handle, title, option and members, ready to edit and re-import. Imports
            run in the background; when one finishes you see how many groups were imported and can
            download an error report for the rest.
          </p>

          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Use <Bold>Download template</Bold> for a ready-made file. Every row is one product in a
            group, and rows that share a <Code>group_handle</Code> become one group. A product can
            appear in one group only, a file can be up to 2,000,000 characters, and the header row must be followed by rows with exactly 8
            columns.
          </p>

          <div className="mt-6">
            <DocTable
              caption="CSV columns"
              head={['Column', 'What it means', 'Example', 'Required']}
              rows={[
                ['group_handle', 'A unique ID for the group: lowercase letters, numbers and dashes.', <Code key="gh">classic-tee</Code>, 'Required'],
                ['group_title', 'The name shown in your groups list.', <Code key="gt">Classic tee</Code>, 'Required'],
                ['option_name', 'The choice shoppers make, such as Color or Size.', <Code key="on">Color</Code>, 'Required'],
                ['product_handle', 'The product’s handle in your store, the last part of its URL.', <Code key="ph">classic-tee-red</Code>, 'Required'],
                ['option_value', 'This product’s value for the option.', <Code key="ov">Red</Code>, 'Required'],
                ['swatch_type', 'How the value is shown: color, image or text.', <Code key="st">color</Code>, 'Required'],
                ['swatch_value', 'A hex code or CSS color name for color, an image URL for image. Leave blank for text.', <Code key="sv">#d72c0d</Code>, 'Optional'],
                ['position', 'Order inside the group, starting at 0. Defaults to the row order.', <Code key="po">0</Code>, 'Optional'],
              ]}
            />
          </div>
        </Section>

        <Section id="variant-images" eyebrow="Gallery" title="Variant images">
          <p className="text-sm leading-relaxed text-muted-foreground">
            Variant images shows only the photos that belong to the selected variant. Choose a
            product, then pick photos per variant, or use{' '}
            <strong className="font-semibold text-foreground">Auto-match by alt text</strong> or{' '}
            <strong className="font-semibold text-foreground">Auto-match by filename</strong>.
            Variants with no image selected fall back to the theme&rsquo;s normal gallery.
          </p>

          <Figure
            className="mt-6"
            src="/guides/combined-listings/variant-images.webp"
            width={1200}
            height={750}
            alt="An All-Mountain Snowboard product page with a four-photo gallery. Picking the Midnight design swaps the gallery to the four Midnight photos, then picking Ember swaps it to the Ember photos."
            caption="Pick a design and the gallery keeps only that variant's photos: Aurora, then Midnight, then Ember."
          />

          <div className="mt-6">
            <Callout tone="warn" title="Theme support">
              Gallery filtering works on Dawn and themes built like it, wherever Combined Listings
              recognizes the gallery. On a gallery it does not recognize, the theme keeps drawing it
              as before.
            </Callout>
          </div>
        </Section>

        <Section id="appearance" eyebrow="Storefront design" title="Swatch appearance">
          <p className="text-sm leading-relaxed text-muted-foreground">
            Swatches sets the{' '}
            <strong className="font-semibold text-foreground">Swatch shape</strong> (Circle, Square
            or Rounded), the size, the corner radius, and what happens to a swatch once every
            variant it represents is sold out:{' '}
            <strong className="font-semibold text-foreground">No change</strong>,{' '}
            <strong className="font-semibold text-foreground">Dim</strong>,{' '}
            <strong className="font-semibold text-foreground">Strike through</strong>, or{' '}
            <strong className="font-semibold text-foreground">Hide</strong>. The live preview
            shows your swatches on a sample product page, drawn by the storefront code.
          </p>

          <Figure
            className="mt-6"
            src="/guides/combined-listings/swatch-appearance.webp"
            width={1200}
            height={750}
            alt="A product page whose color swatches restyle in place: circle, square and rounded shapes, a larger size, then the sold-out Sand swatch struck through, hidden and dimmed. A label beside Color names each setting."
            caption="Circle, Square and Rounded, then a sold-out color shown with Strike through and with Dim. Each step is labeled on the image."
          />

          <Figure
            className="mt-6"
            src="/guides/combined-listings/design-settings.webp"
            width={1200}
            height={750}
            alt="The Design page in the Combined Listings admin. The cursor changes the swatch shape to Rounded, drags the size slider, sets the out-of-stock style to Strike through, and the live preview updates before the cursor clicks Save."
            caption="Design in the app: shape, size and out-of-stock style, with a live preview before you save."
          />
        </Section>

        <Section id="card-per-variant" eyebrow="Collections" title="One card per variant">
          <p className="text-sm leading-relaxed text-muted-foreground">
            Card per variant shows one collection card per value of an option — one
            card per color, for example — instead of one card per product. It applies to collection pages only; search results are not split. Choose the{' '}
            <strong className="font-semibold text-foreground">Option to explode</strong> and the{' '}
            <strong className="font-semibold text-foreground">Max cards per product</strong>.
          </p>

          <div className="mt-6">
            <Callout tone="warn" title="This changes how the collection page behaves">
              The theme&rsquo;s product count and its &ldquo;Showing 1–24 of N&rdquo; text no
              longer match the number of cards, and a collection sorted by price is no longer
              strictly in price order. It is off until you switch it on.
            </Callout>
          </div>
        </Section>

        <Section
          id="health"
          eyebrow="Maintenance"
          title="Health check"
          lead="Health shows what is wrong with your setup and how to fix it. The score reads as the number of checks passed, such as 5 of 6."
        >
          <DocTable
            caption="What the Health check looks for"
            head={['Check', 'What it means', 'Fix']}
            rows={[
              ['Groups with only one product', 'A group needs at least two products so shoppers have a color to switch between.', 'Add products'],
              ['Duplicate colors in a group', 'Two products in one group share a color name, so shoppers see two identical swatches.', 'Rename colors'],
              ['Swatches with no valid color', 'A product has no swatch color set, or one that is not a valid color.', 'Fix swatch colors'],
              ['Groups that have never synced', 'The group has not been pushed to Shopify yet, so no swatch shows on the storefront.', 'Sync groups'],
              ['Groups edited since they last synced', 'The storefront is still showing the old colors.', 'Resync groups'],
              ["Products shoppers can't open", 'A product in the group is deleted, draft, archived or not published to your Online Store, so it has no working swatch.', 'Review groups'],
            ]}
          />
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Each finding lists the affected groups. Click <Bold>Check again</Bold> after a fix. If
            Shopify cannot be reached, that check is not counted and you are asked to try again.
          </p>
        </Section>

        <Section id="themes" eyebrow="Themes" title="Supported themes">
          <p className="text-sm leading-relaxed text-muted-foreground">
            Combined Listings finds the variant picker, gallery and product cards on its own; cards loaded later (filter, sort, load more) get swatches only on card layouts it recognizes. It
            has a profile for Dawn, places the row under the variant picker on Horizon, and falls
            back to the add-to-cart form on other themes. If the row lands somewhere odd, use{' '}
            <strong className="font-semibold text-foreground">Pick on store</strong> under Storefront design → Placement (see
            Setup) or add the app block, or email us with your theme&rsquo;s name.
          </p>
        </Section>

        <Section id="cart-pos" eyebrow="Compatibility" title="Cart, checkout and POS">
          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>
              <Bold>Cart and cart drawer.</Bold> Combined Listings does not add swatches to the cart, a
              cart drawer, a cart notification or predictive search, and it does not change what the
              cart shows. The cart holds the ordinary product the shopper added, with its own title,
              price and stock.
            </p>
            <p>
              <Bold>Checkout.</Bold> Nothing is added to checkout.
            </p>
            <p>
              <Bold>Shopify POS.</Bold> Combined Listings is built for the Online Store and does not
              add anything to POS. Swatches are drawn by your Online Store theme, so a storefront that
              does not render a Shopify theme does not show them.
            </p>
          </div>
        </Section>

        <Section id="markets" eyebrow="Compatibility" title="Markets and currencies">
          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>
              Groups belong to your products, so the same groups show in every market. Once you have saved a group, or your Swatches or Card per variant settings,
              each swatch looks up availability and price for the shopper’s country, and the
              price in its tooltip is shown in that market’s currency and the shopper’s number format.
              A sold-out swatch is flagged in the tooltip too.
            </p>
            <p>
              Swatch links keep the shopper’s language or market path, so a click stays inside the same
              storefront. Swatch labels and the option name are the text you entered in the group, so
              they read the same in every language. The product pages they open use each product’s own
              Shopify translations.
            </p>
          </div>
        </Section>

        <Section id="languages" eyebrow="Compatibility" title="Languages">
          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>
              <Bold>The app admin</Bold> is available in 6 languages: English, German, Spanish, French,
              Japanese and Portuguese (Brazil). Open Settings, then Language, and pick one, or keep{' '}
              <Bold>Match my Shopify Admin language</Bold>. Any other admin language shows English.
            </p>
            <p>
              <Bold>The storefront</Bold> adds almost no text of its own. The Sold out label in a
              swatch tooltip comes in the same 6 languages. The theme editor labels are in English. Everything else on a swatch is what you typed in the group.
            </p>
          </div>
        </Section>

        <Section id="plans" eyebrow="Billing" title="Plans">
          <p className="text-sm leading-relaxed text-muted-foreground">
            Every feature is on every plan, including Free. Plans differ only in how many groups
            can be live: Free 10, Starter 200, Growth 1,000, Pro unlimited.
          </p>

          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Full details live on the{' '}
            <Link href="/combined-listings/pricing" className="font-medium text-foreground underline">
              pricing page
            </Link>
            .
          </p>

          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
            <li>
              <Bold>Trial.</Bold> Paid plans start with a 7-day free trial and no charge until it ends. A
              store gets one trial, so switching plans or subscribing again later does not start another.
            </li>
            <li>
              <Bold>Upgrade.</Bold> Applies immediately. Groups paused earlier stay paused until you
              resume them, up to your new limit.
            </li>
            <li>
              <Bold>Downgrade.</Bold> After the free trial, a move to a lower paid plan takes effect at
              your next billing cycle. During the trial, any plan switch applies right away and keeps
              your remaining free days. Canceling moves you to Free straight away and Shopify credits the unused part of
              the period.
            </li>
            <li>
              <Bold>At your limit.</Bold> You cannot create or resume another live group until you
              upgrade or free a slot. Live groups keep working.
            </li>
          </ul>

          <div className="mt-6">
            <Callout title="Changing plans never deletes anything">
              A plan&rsquo;s limit caps how many groups are live. Move to a plan with a lower limit and your most recently edited groups stay live up to it (10 on Free); the rest are paused and their swatches are hidden. Upgrading doesn&rsquo;t switch paused groups back on: resume the ones you want from Product groups, up to your new limit. Paused groups stay editable.
            </Callout>
          </div>
        </Section>

        <Section id="limits" eyebrow="Reference" title="Limits at a glance">
          <DocTable
            caption="Combined Listings limits"
            head={['Item', 'Limit']}
            rows={[
              ['Live groups', 'Free 10, Starter 200, Growth 1,000, Pro unlimited'],
              ['Groups per product', 'A product can be in one group at a time'],
              ['Products per group', 'Up to 128, and at least 2 for swatches to have something to switch between'],
              ['Group title', 'Up to 255 characters'],
              ['Option name', 'Up to 100 characters'],
              ['Group handle', 'Lowercase letters, numbers and dashes'],
              ['CSV rows', 'Exactly 8 columns per row; one product per row'],
              ['CSV file size', 'Up to 2,000,000 characters'],
              ['Rule preview and run', 'Checks up to 5,000 products'],
              ['Ready to combine suggestions', 'Scans your first 2,500 active products'],
              ['Max cards per product (Card per variant)', 'A whole number from 2 to 20'],
              ['Plans billing', 'Every 30 days through Shopify, in US dollars'],
            ]}
          />
        </Section>

        <Section id="remove" eyebrow="Data" title="Removing the app">
          <p className="text-sm leading-relaxed text-muted-foreground">
            To delete everything Combined Listings saved for your store, open Settings, scroll to{' '}
            <strong className="font-semibold text-foreground">Remove app data</strong> and type
            REMOVE. This deletes your groups, the swatch data on your products, auto-grouping
            rules, variant image matches, saved design settings and import records. It keeps your
            products, images and variants, your theme (the app embed and blocks stay but show
            nothing), your plan and billing, and your feature requests. It cannot be undone.
            Cancel your plan separately from Plans & billing.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Uninstalling turns the storefront code off straight away. If you uninstall without
            removing the data first, the swatch data stays on your products as ordinary
            metafields, and a small amount of app data stays on your shop, because an uninstalled
            app can no longer reach your store. Your products, images and variants are not touched.
          </p>
        </Section>

        <Section id="troubleshooting" eyebrow="Troubleshooting" title="Common questions">
          <FaqList items={faqs} />
        </Section>

        <Section id="help" eyebrow="Support" title="Get help">
          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>
              Choose <Bold>Chat with us</Bold> in the app to talk to the team. It is the same live chat
              on every plan, Free included. You can also email{' '}
              <a href={`mailto:${siteConfig.email}`} className="font-medium text-foreground underline">
                {siteConfig.email}
              </a>{' '}
              with your store domain and what you expected to happen.
            </p>
            <p>
              Use <Bold>Feature requests</Bold> in the app to vote for ideas or suggest one, and{' '}
              <Bold>What’s new</Bold> to see recent changes.
            </p>
          </div>
        </Section>

        <section className="border-t pt-14">
          <Card className="p-8 text-center md:p-12">
            <span className="inline-grid size-11 place-items-center rounded-xl border bg-muted text-foreground">
              <LifeBuoyIcon className="size-5" />
            </span>
            <h2 className="mx-auto mt-5 max-w-md text-balance text-2xl font-bold tracking-tight sm:text-3xl">
              Still stuck? Talk to a human.
            </h2>
            <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-muted-foreground">
              Combined Listings is built by a small team at {siteConfig.legalEntity}. Send us your
              store domain and what you expected to happen, and we will look at the actual group.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/combined-listings/pricing"
                className={cn(buttonVariants({ variant: 'default', size: 'lg' }))}
              >
                See pricing
              </Link>{' '}
              <a
                href={`mailto:${siteConfig.email}?subject=Combined Listings question`}
                className={cn(buttonVariants({ variant: 'outline', size: 'lg' }))}
              >
                <MailIcon />
                Email support
              </a>
            </div>
          </Card>
        </section>
      </div>
    </div>
  </>
)

export default CombinedListingsDocsPage
