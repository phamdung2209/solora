import { ChevronDownIcon } from '@/components/icons'

export type FaqItem = { q: string; a: string }

export const faqSchema = (items: FaqItem[]) =>
    JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: items.map(({ q, a }) => ({
            '@type': 'Question',
            name: q,
            acceptedAnswer: { '@type': 'Answer', text: a },
        })),
    })

export const Faq = ({ items }: { items: FaqItem[] }) => (
    <div className="divide-y rounded-xl border bg-card">
        {items.map(({ q, a }) => (
            <details key={q} className="group px-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-semibold [&::-webkit-details-marker]:hidden">
                    {q}
                    <ChevronDownIcon className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
                </summary>
                <p className="pb-4 pr-8 text-sm leading-relaxed text-muted-foreground">{a}</p>
            </details>
        ))}
    </div>
)
