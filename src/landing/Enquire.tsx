import { RisingText, Section } from '../ds'
import { CallLink, WhatsAppLink } from '../enquiry/ContactLinks'
import { LeadForm } from '../enquiry/EnquiryProvider'
import { callBack } from './requests'

export function Enquire() {
  return (
    <Section id="enquire" surface="stone">
      <div className="grid gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="font-display text-title"><RisingText text="See what is still available" /></h2>
          <p className="mt-6 max-w-[28rem] text-lead text-fg-muted">Leave your number and choose a time. We will call with current homes, prices and visit dates.</p>
          <div className="mt-8 flex flex-wrap gap-4 empty:hidden">
            <CallLink source="enquiry section" variant="outline" />
            <WhatsAppLink source="enquiry section" message={callBack.message} variant="outline" />
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7"><LeadForm request={callBack} source="enquiry section" /></div>
      </div>
    </Section>
  )
}
