import { Plus } from 'lucide-react'

/** Native details, so it works with find-in-page and without extra script. */
export function Accordion({ items }: { items: [string, string][] }) {
  return (
    <div className="border-t border-line">
      {items.map(([question, answer]) => (
        <details key={question} name="faq" className="group border-b border-line">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 font-display text-heading transition-colors duration-200 hover:text-accent [&::-webkit-details-marker]:hidden">
            {question}
            <Plus aria-hidden strokeWidth={1.25} className="shrink-0 transition-transform duration-300 ease-settle group-open:rotate-45" />
          </summary>
          <p className="max-w-[44rem] pb-7 text-fg-muted">{answer}</p>
        </details>
      ))}
    </div>
  )
}
