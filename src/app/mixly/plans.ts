export type Cell = boolean | string

export const plans = [
    {
        name: 'Free',
        price: '$0',
        cadence: 'forever',
        features: [
            '3 active bundles',
            'Frequently Bought Together bundles',
            'Buy X Get Y (BOGO) bundles',
            'Percent off, amount off or a set total',
            'Widgets on product and cart pages',
            'Live preview of cart and checkout',
            'Check a product coverage tool',
            'Up to 40 items per bundle',
            'Live chat support',
        ],
        featured: false,
    },
    {
        name: 'Pro',
        price: '$12.99',
        cadence: 'per month',
        features: [
            'Unlimited active bundles',
            'Everything in Free',
            'Mix and Match (Build Your Own) bundles',
            'Start and end dates for bundles',
            'Revenue and units by bundle, 7, 30 or 90 days',
            '7-day free trial on your first subscription',
            'Live chat support',
        ],
        featured: true,
    },
    {
        name: 'Pro Annual',
        price: '$129',
        cadence: 'per year',
        features: [
            'Everything in Pro',
            'Billed once a year',
            'About two months cheaper than monthly',
            '7-day free trial on your first subscription',
        ],
        featured: false,
    },
]

export const compareRows: { label: string; free: Cell; pro: Cell; annual: Cell }[] = [
    { label: 'Price', free: '$0', pro: '$12.99 every 30 days', annual: '$129 per year' },
    { label: 'Active bundles', free: '3', pro: 'Unlimited', annual: 'Unlimited' },
    { label: 'Items per bundle', free: '40', pro: '40', annual: '40' },
    { label: 'Frequently Bought Together', free: true, pro: true, annual: true },
    { label: 'Buy X Get Y (BOGO)', free: true, pro: true, annual: true },
    { label: 'Mix and Match (Build Your Own)', free: false, pro: true, annual: true },
    { label: 'Percent off, amount off, set total', free: true, pro: true, annual: true },
    { label: 'Bundle scheduling', free: false, pro: true, annual: true },
    { label: 'Bundle analytics (7, 30, 90 days)', free: false, pro: true, annual: true },
    { label: 'Product and cart page widgets', free: true, pro: true, annual: true },
    { label: 'Automatic checkout discount', free: true, pro: true, annual: true },
    { label: 'Live preview of cart and checkout', free: true, pro: true, annual: true },
    { label: 'Check a product coverage tool', free: true, pro: true, annual: true },
    { label: 'Six languages', free: true, pro: true, annual: true },
    { label: 'Live chat support', free: true, pro: true, annual: true },
    {
        label: 'Free trial',
        free: false,
        pro: '7 days, first subscription',
        annual: '7 days, first subscription',
    },
]
