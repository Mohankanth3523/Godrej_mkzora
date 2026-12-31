import { useEffect, useState } from 'react'
import { Button } from '../ds'
import { CallLink, WhatsAppLink } from '../enquiry/ContactLinks'
import { useEnquiry } from '../enquiry/EnquiryProvider'
import { site } from '../site'
import { brochure, callBack } from './requests'

/** True while the enquiry form or footer is on screen, where sticky buttons would only be in the way. */
function useFormInView() {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const visible = new Set<Element>()
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)
      setInView(visible.size > 0)
    })
    document.querySelectorAll('#enquire, footer').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
  return inView
}

export function FloatingEnquiry() {
  const { open } = useEnquiry()
  const hidden = useFormInView()
  const canCall = !!site.callHref
  const fade = `fixed z-30 transition duration-300 ${hidden ? 'opacity-0' : ''}`
  // `!` because the button's own padding would otherwise win.
  const edge = 'w-12 gap-0! border-line bg-surface px-0!'
  const tight = 'gap-1.5! px-1! text-small whitespace-nowrap'

  return (
    <>
      <aside
        aria-label="Quick contact"
        data-surface="charcoal"
        data-bar="mobile"
        inert={hidden}
        className={`${fade} inset-x-0 bottom-0 grid gap-2 border-t border-line px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] lg:hidden ${canCall ? 'grid-cols-[1fr_1.25fr_1.25fr]' : 'grid-cols-2'} ${hidden ? 'translate-y-full' : ''}`}
      >
        {canCall ? (
          <>
            <CallLink source="mobile bar" variant="outline" className={tight}>Call</CallLink>
            <WhatsAppLink source="mobile bar" message={callBack.message} variant="outline" className={tight}>WhatsApp</WhatsAppLink>
          </>
        ) : (
          <Button variant="outline" className={tight} onClick={() => open(brochure, 'mobile bar')}>Get brochure</Button>
        )}
        <Button className={tight} onClick={() => open(callBack, 'mobile bar')}>Enquire now</Button>
      </aside>

      <aside aria-label="Quick contact" data-surface="charcoal" data-bar="side" inert={hidden} className={`${fade} top-1/2 right-0 hidden -translate-y-1/2 flex-col bg-transparent lg:flex`}>
        <Button onClick={() => open(callBack, 'side tab')} className="min-h-40 w-12 px-0! [writing-mode:vertical-rl]">Enquire now</Button>
        <WhatsAppLink source="side tab" message={callBack.message} variant="outline" className={edge}><span className="sr-only">Ask on WhatsApp</span></WhatsAppLink>
        <CallLink source="side tab" variant="outline" className={edge}><span className="sr-only">Call {site.phone}</span></CallLink>
      </aside>
    </>
  )
}
