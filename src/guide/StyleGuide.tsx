import { useState } from 'react'
import { floorPlans, gallery, project } from '../content'
import { Aperture, Button, ButtonLink, EnquiryForm, FactList, FloorPlans, Gallery, Hero, LegalFooter, Picture, Reveal, Section, SectionHeader, SiteHeader, type Surface } from '../ds'

const links = [
  { label: 'Colour', href: '#colour' },
  { label: 'Typography', href: '#type' },
  { label: 'Motion', href: '#motion' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Floor plans', href: '#plans' },
]

const palette = [
  ['Charcoal', '#1D1D1B', 'Hero, gallery, footer, text', 'bg-charcoal'],
  ['Warm white', '#F8F6F1', 'Default surface', 'bg-paper'],
  ['Stone', '#ECE8DF', 'Quiet change of pace', 'bg-paper-deep'],
  ['Champagne', '#C8B48C', 'Accents on charcoal only', 'bg-champagne'],
  ['Champagne deep', '#75603B', 'Accents on light surfaces', 'bg-champagne-deep'],
] as const

const scale = [
  ['Display', 'font-display text-display', 'One per page, in the hero', 'Vanantara'],
  ['Title', 'font-display text-title', 'Section titles', 'A quieter side of the city'],
  ['Heading', 'font-display text-heading', 'Tabs, lists, sub-sections', 'Three bedrooms, two balconies'],
  ['Lead', 'text-lead', 'Opening copy, 34rem maximum', 'Off Bannerghatta Road, 1.5 km from the main road.'],
  ['Body', 'text-body', 'Reading text and controls', 'Prices and areas use tabular figures: ₹2.10 Cr, 1,012.72 sq ft.'],
  ['Small', 'text-small', 'Captions and legal, never below 14px', "Artist's impression. Not an actual site image."],
] as const

function Swatches() {
  return (
    <ul className="grid gap-px bg-line sm:grid-cols-6 lg:h-[30rem] lg:grid-cols-[4fr_3fr_2fr_1fr_1fr]">
      {palette.map(([name, hex, use, bg], i) => (
        <li key={name} className={`${bg} ${i === 0 || i > 2 ? '' : 'text-charcoal'} flex min-h-36 flex-col justify-end p-5 ${i < 3 ? 'sm:col-span-2' : 'sm:col-span-3'} lg:col-span-1 ${i === 0 || i === 4 ? 'text-paper' : 'text-charcoal'}`}>
          <span className="font-display text-[1.375rem] leading-tight">{name}</span>
          <span className="text-small tabular-nums">{hex}</span>
          <span className="mt-2 text-small">{use}</span>
        </li>
      ))}
    </ul>
  )
}

function SurfaceSample({ surface, name }: { surface: Surface; name: string }) {
  return (
    <div data-surface={surface} className="flex flex-col items-start gap-5 border border-line p-7">
      <h3 className="font-display text-heading">{name}</h3>
      <p className="text-fg-muted">The same markup adapts to whichever surface holds it.</p>
      <div className="flex flex-wrap items-center gap-4">
        <Button>Book a visit</Button>
        <Button variant="outline">View plans</Button>
        <Button variant="text">Read more</Button>
        <Button disabled>Unavailable</Button>
      </div>
    </div>
  )
}

export function StyleGuide() {
  const [plan, setPlan] = useState(0)
  return (
    <>
      <SiteHeader brand={project.name} links={links} cta={{ label: 'Enquire', onClick: () => { location.hash = 'enquire' } }} />
      <main>
        <Hero
          image={{ src: '/images/pool-towers.webp', srcSmall: '/images/pool-towers-800.webp', alt: gallery[0]!.alt }}
          title={project.tagline}
          name={project.name}
          location={project.location}
          statement={project.statement}
          offer={project.startingPrice}
          legal={`RERA: ${project.rera}`}
          actions={<><ButtonLink href="#enquire">Request a call back</ButtonLink><ButtonLink href="#plans" variant="outline">View floor plans</ButtonLink></>}
        />

        <Section id="colour">
          <SectionHeader title="Charcoal carries the drama. Champagne stays rare.">
            This is the design system, shown with verified project content. Colour comes from three surfaces, and components take their roles from whichever surface they sit on.
          </SectionHeader>
          <Swatches />
          <div className="mt-group grid gap-6 lg:grid-cols-3">
            <SurfaceSample surface="paper" name="Paper" />
            <SurfaceSample surface="stone" name="Stone" />
            <SurfaceSample surface="charcoal" name="Charcoal" />
          </div>
        </Section>

        <Section id="type" surface="stone">
          <SectionHeader title="Roman letterforms, plain-spoken text">
            Marcellus is drawn from Roman stone lettering, so it reads as architecture. Albert Sans handles everything that must be scanned, including prices and legal text.
          </SectionHeader>
          <ul className="border-t border-line">
            {scale.map(([name, cls, use, sample]) => (
              <li key={name} className="grid gap-x-12 gap-y-3 border-b border-line py-8 lg:grid-cols-12 lg:items-baseline">
                <div className="text-small lg:col-span-3"><p className="font-medium">{name}</p><p className="text-fg-muted">{use}</p></div>
                <p className={`${cls} min-w-0 lg:col-span-9`}>{sample}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="motion">
          <SectionHeader title="The gate opens once">
            Images open from a narrow vertical slot as they enter. Text rises 16 pixels. Nothing loops, bounces or repeats, and both effects switch off when a visitor prefers reduced motion.
          </SectionHeader>
          <Aperture><Picture src="/images/walkway.webp" alt={gallery[1]!.alt} ratio="2 / 1" caption="Elevated walkway" /></Aperture>
          <Reveal className="mt-group grid gap-x-16 gap-y-10 lg:grid-cols-12">
            <h3 className="font-display text-heading lg:col-span-5">Timing</h3>
            <FactList className="lg:col-span-7" items={[
              ['Hover and focus', '200 ms'],
              ['Text reveal', '600 ms, settle'],
              ['Gallery change', '800 ms, gate'],
              ['Image aperture', '1,100 ms, gate'],
              ['Hero opening', '1,500 ms, gate, once per load'],
            ]} />
          </Reveal>
        </Section>

        <Section id="gallery" surface="charcoal">
          <SectionHeader title="Gallery">Drag the image, use the arrow keys, or choose a name from the list.</SectionHeader>
          <Gallery items={gallery} />
        </Section>

        <Section id="plans">
          <SectionHeader title="Floor plans">The drawing gets the space and RERA carpet area leads. Balcony, utility and saleable areas follow, each clearly labelled.</SectionHeader>
          <FloorPlans plans={floorPlans} index={plan} onIndexChange={setPlan} />
        </Section>

        <Section id="enquire" surface="stone">
          <div className="grid gap-x-16 gap-y-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-title">Request a call back</h2>
              <p className="mt-6 max-w-[30rem] text-lead text-fg-muted">This form is a working preview. It checks your entries but does not send or store them.</p>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <EnquiryForm
                interests={['3 BHK', '4.5 BHK']}
                consent="Sample consent text. Replace with the operator's approved wording and privacy policy link."
                success="Preview complete. Nothing was sent."
                onSubmit={() => new Promise((resolve) => setTimeout(resolve, 600))}
              />
            </div>
          </div>
        </Section>
      </main>
      <LegalFooter
        brand={project.name}
        rera={project.rera}
        reraPortal={project.reraPortal}
        operator="Site operator, contact number and agent RERA registration: awaiting details."
      >
        <p>{project.priceNote} RERA proposed completion date: {project.completion}. Final disclaimer text needs approval from Godrej Properties.</p>
      </LegalFooter>
    </>
  )
}
