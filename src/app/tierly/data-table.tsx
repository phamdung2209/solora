import type { ReactNode } from 'react'

export const DataTable = ({
    caption,
    heads,
    rows,
}: {
    caption: string
    heads: string[]
    rows: ReactNode[][]
}) => (
    <div className="overflow-x-auto rounded-xl border bg-card">
        <table className="w-full min-w-xl border-collapse text-left text-sm">
            <caption className="sr-only">{caption}</caption>
            <thead>
                <tr className="border-b bg-muted/50">
                    {heads.map((head) => (
                        <th key={head} scope="col" className="px-4 py-3 font-semibold">
                            {head}
                        </th>
                    ))}
                </tr>
            </thead>
            <tbody className="divide-y">
                {rows.map(([label, ...cells]) => (
                    <tr key={String(label)} className="align-top">
                        <th scope="row" className="px-4 py-3 font-semibold">
                            {label}
                        </th>
                        {cells.map((cell, idx) => (
                            <td
                                key={idx}
                                className="px-4 py-3 leading-relaxed text-muted-foreground"
                            >
                                {cell}
                            </td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
)
