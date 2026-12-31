import { amenityAreas, amenityTiles } from '../content'
import { ContextCta } from './ContextCta'
import { question } from './requests'
import { Aperture, FactList, IMPRESSION, Reveal, Section, SectionHeader } from '../ds'

const spans = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-4', 'lg:col-span-4', 'lg:col-span-4']

export function Amenities() {
  return (
    <Section id="amenities">
      <SectionHeader title="Days spent outdoors">Most of what is planned here happens under trees, beside water or on a court.</SectionHeader>
      <div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {amenityTiles.map((tile, i) => (
            <li key={tile.title} className={`h-80 lg:h-[28rem] ${spans[i]} ${i === 0 ? 'sm:col-span-2' : ''}`}>
              <Aperture className="h-full" delay={i < 2 ? i * 0.12 : (i - 2) * 0.12}>
              <div data-surface="charcoal" className="group relative h-full overflow-hidden">
              <img src={tile.src} alt={tile.alt} loading="lazy" className="grade absolute inset-x-0 top-0 h-[calc(100%-4.5rem)] w-full object-cover transition-transform duration-700 ease-settle group-hover:scale-[1.04]" />
              {/* The solid caption lifts on hover. Touch screens always show the full text. */}
              <div className="absolute inset-x-0 bottom-0 bg-charcoal px-6 py-5">
                <h3 className="font-display text-heading">{tile.title}</h3>
                <div className="grid grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-settle hover-device:grid-rows-[0fr] hover-device:group-hover:grid-rows-[1fr]">
                  <p className="overflow-hidden text-fg-muted">{tile.text}</p>
                </div>
              </div>
              </div>
              </Aperture>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-small text-fg-muted">{IMPRESSION}</p>
      </div>
      <Reveal className="mt-group grid gap-x-16 gap-y-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h3 className="font-display text-heading">Space set aside</h3>
          <p className="mt-3 max-w-[26rem] text-fg-muted">Areas declared to Karnataka RERA.</p>
        </div>
        <FactList items={amenityAreas} className="lg:col-span-7" />
      </Reveal>
      <ContextCta title="The project is at an early stage. Ask what is planned and when." label="Ask about amenities" request={{ ...question, request: 'Question: amenities' }} source="amenities" />
    </Section>
  )
}
