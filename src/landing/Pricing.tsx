import { Fragment } from 'react'
import { floorPlans, project, residences } from '../content'
import { Button, Reveal, RevealRows, Section, SectionHeader } from '../ds'
import { WhatsAppLink } from '../enquiry/ContactLinks'
import { useEnquiry } from '../enquiry/EnquiryProvider'
import { allPrices, costSheet, pricing } from './requests'

export function Pricing() {
  const { open } = useEnquiry()
  return (
    <Section id="pricing" surface="charcoal">
      <SectionHeader title="Pricing">Only the price published by Godrej Properties is shown. For the rest, we will call you with current figures.</SectionHeader>
      <RevealRows className="border-t border-line" rowClassName="grid gap-x-12 gap-y-5 border-b border-line py-8 lg:grid-cols-12 lg:items-center">
          {residences.map((home, i) => {
            const plan = floorPlans[i]!
            const name = `${plan.label}, ${plan.detail}`
            return (
              <Fragment key={plan.id}>
                <div className="lg:col-span-4">
                  <h3 className="font-display text-heading">{plan.label}</h3>
                  <p className="text-small text-fg-muted">{plan.detail}</p>
                </div>
                <p className={`lg:col-span-4 ${home.price ? 'text-heading text-accent' : 'text-lead text-fg-muted'}`}>{home.price ?? 'Price on request'}</p>
                <div className="lg:col-span-4 lg:text-right">
                  <Button variant={home.price ? 'solid' : 'outline'} aria-label={`${home.price ? 'Get the cost sheet' : 'Request exclusive pricing'}, ${name}`} onClick={() => open((home.price ? costSheet : pricing)(name, home.interest), 'pricing')}>
                    {home.price ? 'Get the cost sheet' : 'Request exclusive pricing'}
                  </Button>
                </div>
              </Fragment>
            )
          })}
      </RevealRows>
      <Reveal>
        <p className="mt-5 max-w-[46rem] text-small text-fg-muted">{project.priceNote} The published price is for a 3 BHK and does not name the layout. It can change without notice.</p>
        <WhatsAppLink message={allPrices.message} source="pricing" className="mt-6">Ask for prices on WhatsApp</WhatsAppLink>
      </Reveal>
    </Section>
  )
}
