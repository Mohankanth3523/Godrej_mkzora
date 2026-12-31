import { floorPlans, residences } from '../content'
import { Aperture, Button, ButtonLink, Reveal, Section, SectionHeader, VideoButton } from '../ds'
import { useEnquiry } from '../enquiry/EnquiryProvider'
import { pricing } from './requests'

export function Residences({ onViewPlan }: { onViewPlan: (index: number) => void }) {
  const { open } = useEnquiry()
  return (
    <Section id="residences">
      <SectionHeader title="Residences">Three layouts from the RERA-filed brochure. In the October 2026 RERA filing, 44 of 2,008 homes were still unbooked, so ask what is available today.</SectionHeader>
      <ul className="border-t border-line">
        {residences.map((home, i) => {
          const plan = floorPlans[i]!
          const name = `${plan.label}, ${plan.detail}`
          return (
            <li key={plan.id} className="border-b border-line py-group">
              <div className="grid gap-x-16 gap-y-8 lg:grid-cols-12 lg:items-center">
                <Aperture className={`lg:col-span-6 ${i % 2 ? 'lg:order-2' : ''}`}>
                <a
                  href="#floor-plans"
                  onClick={() => onViewPlan(i)}
                  aria-label={`View the floor plan of the ${name}`}
                  className="group flex h-72 items-center justify-center bg-white p-6 sm:h-96"
                >
                  <img src={plan.image} alt="" loading="lazy" className="max-h-full max-w-full object-contain transition-transform duration-500 ease-settle group-hover:scale-[1.03]" />
                </a>
                </Aperture>
                <Reveal delay={0.15} className="lg:col-span-6">
                  <h3 className="font-display text-title">{plan.label}</h3>
                  <p className="text-fg-muted">{plan.detail}</p>
                  <p className="mt-6 text-lead">{plan.carpet} sq ft RERA carpet area</p>
                  <p className="text-small text-fg-muted">{plan.saleable} sq ft saleable area</p>
                  <p className="mt-5 max-w-[32rem] text-fg-muted">{home.summary}</p>
                  <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                    <Button onClick={() => open(pricing(name, home.interest), 'residences')}>Enquire for pricing</Button>
                    <ButtonLink variant="text" href="#floor-plans" onClick={() => onViewPlan(i)}>View floor plan</ButtonLink>
                    {home.video && <VideoButton videoId={home.video} title={home.videoTitle}>Watch sample home</VideoButton>}
                  </div>
                </Reveal>
              </div>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
