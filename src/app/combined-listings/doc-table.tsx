import type { ReactNode } from 'react'

export const Code = ({ children }: { children: ReactNode }) => (
  <code className="rounded bg-muted px-1.5 py-0.5 text-xs text-foreground">{children}</code>
)

export const DocTable = ({ caption, head, rows }: { caption: string; head: string[]; rows: ReactNode[][] }) => (
  <div className="overflow-x-auto rounded-xl border">
    <table className="w-full text-left text-sm">
      <caption className="sr-only">{caption}</caption>
      <thead className="bg-muted/60">
        <tr>
          {head.map((label) => (
            <th key={label} scope="col" className="px-4 py-3 font-semibold">
              {label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y">
        {rows.map(([first, ...rest], rowIdx) => (
          <tr key={rowIdx}>
            <th scope="row" className="px-4 py-3 align-top font-medium text-foreground">
              {first}
            </th>
            {rest.map((cell, colIdx) => (
              <td key={colIdx} className="px-4 py-3 align-top text-muted-foreground">
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)
