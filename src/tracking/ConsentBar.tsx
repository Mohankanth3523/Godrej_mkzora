import { useState } from 'react'
import { Button } from '../ds'
import { analyticsConfigured, saveChoice, savedChoice } from './analytics'

/** Appears only when GA4 or Meta Pixel is configured. Both answers are equally easy to give. */
export function ConsentBar() {
  const [asked, setAsked] = useState(() => !analyticsConfigured || savedChoice() !== null)
  if (asked) return null
  const answer = (choice: 'yes' | 'no') => { saveChoice(choice); setAsked(true) }
  return (
    <section aria-label="Cookie choice" data-surface="paper" className="fixed inset-x-0 bottom-0 z-40 border-t border-line px-gutter py-4 lg:right-auto lg:bottom-6 lg:left-6 lg:max-w-[26rem] lg:border lg:px-6 lg:py-5">
      <p className="text-small">May we use analytics cookies to learn which adverts and pages are useful? The site works the same either way.</p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <Button variant="outline" onClick={() => answer('no')}>No thanks</Button>
        <Button variant="outline" onClick={() => answer('yes')}>Allow</Button>
      </div>
    </section>
  )
}
