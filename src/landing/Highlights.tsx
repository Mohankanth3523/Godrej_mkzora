import { Fragment } from 'react'
import { highlights, specifications } from '../content'
import { ContextCta } from './ContextCta'
import { brochure } from './requests'
import { FactList, Reveal, RevealRows, Section, SectionHeader } from '../ds'

export function Highlights() {
  return (
    <Section id="highlights" surface="stone">
      <SectionHeader title="The project at a glance" />
      <RevealRows as="dl" className="border-t border-line" rowClassName="grid gap-x-16 gap-y-1 border-b border-line py-6 lg:grid-cols-12 lg:items-baseline">
        {highlights.map(([figure, text]) => (
          <Fragment key={figure}>
            <dt className="font-display text-title lg:col-span-6">{figure}</dt>
            <dd className="text-lead text-fg-muted lg:col-span-6">{text}</dd>
          </Fragment>
        ))}
      </RevealRows>
      <Reveal className="mt-group grid gap-x-16 gap-y-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h3 className="font-display text-heading">Inside each home</h3>
          <p className="mt-3 text-fg-muted">From the specifications filed with Karnataka RERA.</p>
        </div>
        <FactList items={specifications} className="lg:col-span-8" />
      </Reveal>
      <ContextCta title="The brochure has the layout and area of every home type." label="Get the brochure" request={brochure} source="highlights" />
    </Section>
  )
}
