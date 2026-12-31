export const posts = [
  {
    slug: 'quantity-breaks-volume-discounts-tiered-pricing',
    title: 'Quantity breaks, volume discounts and tiered pricing: what’s the difference?',
    description:
      'Three names for buying more and paying less per item. What each one means on Shopify, when to use it, and how the discount reaches checkout.',
    date: 'November 23, 2026',
  },
  {
    slug: 'shopify-bundle-types-compared',
    title: 'Frequently bought together, mix and match or BOGO: which bundle fits your store?',
    description:
      'Three common bundle types for Shopify stores, what each is good at, and why a bundle does not need its own SKU.',
    date: 'November 23, 2026',
  },
  {
    slug: 'shopify-combined-listings-vs-variants',
    title: 'Shopify combined listings: should each color be its own product?',
    description:
      'Variants or separate products for each color? The trade-offs, and how swatches link separate products into one listing.',
    date: 'November 23, 2026',
  },
  {
    slug: 'how-to-set-up-volume-discounts-shopify',
    title: 'How to set up volume discounts on Shopify',
    description:
      'Step-by-step: build a tiered volume discount on Shopify, show it on the product page, and test it at checkout. Includes what Shopify does natively.',
    date: 'November 30, 2026',
  },
  {
    slug: 'how-to-add-frequently-bought-together-and-bogo-shopify',
    title: 'How to add Frequently Bought Together and BOGO offers on Shopify',
    description:
      'Step-by-step setup for a Frequently Bought Together bundle and a Buy X Get Y (BOGO) offer on Shopify, and what the built-in discounts cover.',
    date: 'November 30, 2026',
  },
  {
    slug: 'how-to-add-color-swatches-for-separate-products-shopify',
    title: 'How to add color swatches for separate products on Shopify',
    description:
      'Link separate color products into one swatch row on Shopify: setup steps, what to check, and how Shopify handles it natively.',
    date: 'November 30, 2026',
  },
  {
    slug: 'bulk-discount-wholesale-pricing-shopify',
    title: 'How to offer bulk discounts and wholesale pricing on Shopify without Plus',
    description:
      'Give every shopper a lower price per unit for buying in bulk: what Shopify does natively, where B2B fits, and how to set up a bulk price ladder.',
    date: 'December 2, 2026',
  },
  {
    slug: 'shopify-buy-x-get-y-discount',
    title: 'Buy X Get Y on Shopify: the built-in discount and when you need more',
    description:
      'How Shopify’s native Buy X Get Y discount works, how to set it up, where it falls short, and how to show a BOGO offer on the product page.',
    date: 'December 2, 2026',
  },
  {
    slug: 'variant-swatches-shopify',
    title: 'Variant swatches on Shopify: color swatches for variants and separate products',
    description:
      'How color swatches work on Shopify for the variants of one product, how to show them across separate products, and what your theme needs.',
    date: 'December 2, 2026',
  },
  {
    slug: 'show-each-color-as-its-own-card-shopify-collection',
    title: 'How to show each color as its own card on a Shopify collection page',
    description:
      'Shopify collections show one card per product. Two ways to give every color its own card, what each one changes, and how to pick.',
    date: 'December 31, 2026',
  },
  {
    slug: 'volume-discount-not-working',
    title: 'Volume discount not working on Shopify? 7 things to check',
    description:
      'Shoppers buy more but pay full price? Seven checks, from the most common cause to the least, for Shopify discounts and discount apps.',
    date: 'December 31, 2026',
  },
  {
    slug: 'product-bundles-without-extra-skus',
    title: 'How to sell product bundles on Shopify without extra SKUs',
    description:
      'Two ways to sell a bundle on Shopify: as its own product or as a discount on real products. What each one means for stock, prices and orders.',
    date: 'December 31, 2026',
  },
] as const

export type PostSlug = (typeof posts)[number]['slug']

export const getPost = (slug: PostSlug) => posts.find((post) => post.slug === slug)!
