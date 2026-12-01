import type { ReactNode } from 'react'

import { ChevronDownIcon } from '@/components/icons'

export type Faq = { q: string; a: ReactNode }

export const Bold = ({ children }: { children: ReactNode }) => (
  <strong className="font-semibold text-foreground">{children}</strong>
)

export const FaqList = ({ items }: { items: Faq[] }) => (
  <div className="divide-y rounded-xl border bg-card">
    {items.map(({ q, a }) => (
      <details key={q} className="group px-5">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-semibold [&::-webkit-details-marker]:hidden">
          {q}
          <ChevronDownIcon className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
        </summary>
        <div className="space-y-3 pb-4 pr-8 text-sm leading-relaxed text-muted-foreground">{a}</div>
      </details>
    ))}
  </div>
)

export const FaqSchema = ({ items }: { items: { q: string; a: string }[] }) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: items.map(({ q, a }) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      }),
    }}
  />
)
