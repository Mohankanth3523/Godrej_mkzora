import type { ReactNode } from 'react'

/** `operator` is required: visitors must be able to see who runs the page. */
export function LegalFooter({ brand, rera, reraPortal, operator, children }: {
  brand: string
  rera: string
  reraPortal: string
  operator: ReactNode
  children: ReactNode
}) {
  return (
    <footer data-surface="charcoal" className="px-gutter py-group">
      <div className="mx-auto grid max-w-[90rem] gap-x-12 gap-y-10 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-5">
          <p className="font-display text-title">{brand}</p>
          <p className="mt-6 text-small text-fg-muted">Karnataka RERA registration</p>
          <p className="wrap-anywhere">{rera}</p>
          <a href={reraPortal} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center underline decoration-accent decoration-1 underline-offset-8 hover:decoration-2">Verify on the RERA website</a>
        </div>
        <div className="grid min-w-0 content-start gap-6 text-small text-fg-muted lg:col-span-7">
          <div className="border-t border-line pt-4 text-fg">{operator}</div>
          <div>{children}</div>
        </div>
      </div>
    </footer>
  )
}
