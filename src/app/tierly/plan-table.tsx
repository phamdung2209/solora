import { CheckIcon } from '@/components/icons'

type Cell = boolean | string
type Row = { label: string; free: Cell; pro: Cell; annual?: Cell; core?: boolean }

const groups: { title: string; rows: Row[] }[] = [
    {
        title: 'Plan',
        rows: [
            {
                label: 'Price',
                free: '$0',
                pro: '$9.99 every 30 days',
                annual: '$99 per year',
                core: true,
            },
            { label: 'Free trial', free: false, pro: '7 days, once per store' },
        ],
    },
    {
        title: 'Offers',
        rows: [
            { label: 'Active offers at a time', free: '3', pro: 'Unlimited', core: true },
            { label: 'Percentage, fixed and per-item tiers', free: true, pro: true, core: true },
            { label: 'Best value badge and Gentle, Bold, Bundle presets', free: true, pro: true },
            { label: 'Products, collections and exclusions', free: true, pro: true },
            { label: 'Priority for overlapping offers', free: true, pro: true },
            { label: 'Variant-level targeting', free: false, pro: true, core: true },
            { label: 'Start and end dates', free: false, pro: true, core: true },
            { label: 'CSV import and export', free: 'Yes, without dates or variant rows', pro: true },
        ],
    },
    {
        title: 'Storefront',
        rows: [
            { label: 'Price table as a table, cards or list', free: true, pro: true, core: true },
            { label: 'Accent color, corner radius and editable labels', free: true, pro: true },
            { label: 'Cart upsell toward the next tier', free: true, pro: true, core: true },
            { label: 'Ends-in countdown', free: false, pro: true },
            { label: 'Built-in storefront translations (8 languages)', free: true, pro: true },
        ],
    },
    {
        title: 'Checkout',
        rows: [
            { label: 'Automatic checkout discount, no codes', free: true, pro: true, core: true },
            { label: 'Combine-with controls', free: true, pro: true },
            { label: 'Custom checkout label', free: true, pro: true },
        ],
    },
    {
        title: 'Insight and support',
        rows: [
            { label: 'Store health and Which offer applies?', free: true, pro: true },
            { label: 'Analytics dashboard', free: false, pro: true, core: true },
            { label: 'Per-offer revenue attribution', free: false, pro: true },
            { label: 'Live chat support', free: true, pro: true, core: true },
        ],
    },
]

const Mark = ({ value }: { value: Cell }) =>
    typeof value === 'string' ? (
        <span className="text-foreground">{value}</span>
    ) : value ? (
        <>
            <CheckIcon className="mx-auto size-4 text-foreground" aria-hidden />
            <span className="sr-only">Included</span>
        </>
    ) : (
        <>
            <span aria-hidden className="text-muted-foreground">
                &mdash;
            </span>
            <span className="sr-only">Not included</span>
        </>
    )

export const PlanTable = ({ compact = false }: { compact?: boolean }) => {
    const heads = compact ? ['Free', 'Pro'] : ['Free', 'Pro', 'Pro Annual']
    const cols = heads.length + 1

    return (
        <div className="overflow-x-auto rounded-xl border bg-card">
            <table className="w-full min-w-xl border-collapse text-sm">
                <caption className="sr-only">Tierly plans compared feature by feature</caption>
                <thead>
                    <tr className="border-b bg-muted/50">
                        <th scope="col" className="px-4 py-3 text-left font-semibold">
                            Feature
                        </th>
                        {heads.map((head) => (
                            <th
                                key={head}
                                scope="col"
                                className="px-4 py-3 text-center font-semibold"
                            >
                                {head}
                            </th>
                        ))}
                    </tr>
                </thead>
                {groups.map(({ title, rows }) => {
                    const shown = compact ? rows.filter(({ core }) => core) : rows
                    return (
                        <tbody key={title} className="divide-y border-t">
                            <tr className="bg-muted/30">
                                <th
                                    scope="colgroup"
                                    colSpan={cols}
                                    className="px-4 py-2 text-left text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground"
                                >
                                    {title}
                                </th>
                            </tr>
                            {shown.map(({ label, free, pro, annual = pro }) => (
                                <tr key={label}>
                                    <th scope="row" className="px-4 py-3 text-left font-medium">
                                        {label}
                                    </th>
                                    <td className="px-4 py-3 text-center">
                                        <Mark value={free} />
                                    </td>
                                    <td className="px-4 py-3 text-center">
                                        <Mark value={pro} />
                                    </td>
                                    {!compact && (
                                        <td className="px-4 py-3 text-center">
                                            <Mark value={annual} />
                                        </td>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    )
                })}
            </table>
        </div>
    )
}
