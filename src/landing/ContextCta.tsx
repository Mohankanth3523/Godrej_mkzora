import { Button, Reveal } from '../ds'
import { WhatsAppLink } from '../enquiry/ContactLinks'
import { useEnquiry, type EnquiryRequest } from '../enquiry/EnquiryProvider'

/** Closing line of a section: the next step for someone interested in what they just read. */
export function ContextCta({ title, label, request, source }: { title: string; label: string; request: EnquiryRequest; source: string }) {
  const { open } = useEnquiry()
  return (
    <Reveal className="mt-group flex flex-wrap items-center justify-between gap-x-12 gap-y-6">
      <p className="max-w-[34rem] font-display text-heading">{title}</p>
      <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
        <Button onClick={() => open(request, source)}>{label}</Button>
        <WhatsAppLink message={request.message} source={source} />
      </div>
    </Reveal>
  )
}
