import { useState } from 'react'
import { faqs, floorPlans, gallery, project } from './content'
import { Accordion, Button, ButtonLink, FloorPlans, Gallery, Hero, MotionRoot, Reveal, Section, SectionHeader, SiteHeader } from './ds'
import { WhatsAppLink } from './enquiry/ContactLinks'
import { EnquiryProvider, useEnquiry } from './enquiry/EnquiryProvider'
import { Amenities } from './landing/Amenities'
import { ContextCta } from './landing/ContextCta'
import { Enquire } from './landing/Enquire'
import { FloatingEnquiry } from './landing/FloatingEnquiry'
import { Footer } from './landing/Footer'
import { Highlights } from './landing/Highlights'
import { Introduction } from './landing/Introduction'
import { Location } from './landing/Location'
import { Pricing } from './landing/Pricing'
import { brochure, callBack, floorPlan, question } from './landing/requests'
import { Residences } from './landing/Residences'
import { ConsentBar } from './tracking/ConsentBar'

const links = [
  { label: 'Project', href: '#project' },
  { label: 'Residences', href: '#residences' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Location', href: '#location' },
  { label: 'Pricing', href: '#pricing' },
]

function LandingPage() {
  const { open } = useEnquiry()
  const [plan, setPlan] = useState(0)
  return (
    <>
      <a href="#project" className="sr-only z-50 bg-charcoal p-4 text-paper focus:not-sr-only focus:fixed">Skip to content</a>
      <SiteHeader brand={project.name} links={links} cta={{ label: 'Enquire', onClick: () => open(callBack, 'header') }} />
      <main>
        <Hero
          image={{ src: '/images/pool-towers.webp', srcSmall: '/images/pool-towers-800.webp', portrait: '/images/pool-towers-portrait.webp', alt: gallery[0]!.alt }}
          title={project.tagline}
          name={project.name}
          location={project.location}
          statement={project.statement}
          offer={project.startingPrice}
          legal={`RERA: ${project.rera}`}
          actions={
            <>
              <ButtonLink href="#project">Explore project</ButtonLink>
              <Button variant="outline" onClick={() => open(brochure, 'hero')}>Request brochure</Button>
            </>
          }
        />
        <Introduction />
        <Highlights />
        <Residences onViewPlan={setPlan} />
        <Section id="gallery" surface="charcoal">
          <SectionHeader title="Gallery">Drag, use the arrow keys, or choose a view from the list.</SectionHeader>
          <Gallery items={gallery} />
        </Section>
        <Amenities />
        <Section id="floor-plans" surface="stone">
          <SectionHeader title="Floor plans">Choose a home to see its layout, areas and room sizes. Enlarge the drawing to read every dimension.</SectionHeader>
          <FloorPlans plans={floorPlans} index={plan} onIndexChange={setPlan} action={(p) => (
            <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
              <Button onClick={() => open(floorPlan(p), 'floor plans')}>Request floor plan</Button>
              <WhatsAppLink message={floorPlan(p).message} source="floor plans" />
            </div>
          )} />
        </Section>
        <Location />
        <Pricing />
        <Section id="faq">
          <SectionHeader title="Questions buyers ask" />
          <Reveal><Accordion items={faqs} /></Reveal>
          <ContextCta title="Is your question not here?" label="Ask a question" request={question} source="faq" />
        </Section>
        <Enquire />
      </main>
      <Footer />
      <FloatingEnquiry />
      <ConsentBar />
    </>
  )
}

export function App() {
  return (
    <MotionRoot>
      <EnquiryProvider>
        <LandingPage />
      </EnquiryProvider>
    </MotionRoot>
  )
}
