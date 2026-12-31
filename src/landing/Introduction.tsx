import { gallery, introduction, projectFilm } from '../content'
import { Aperture, FactList, Picture, Reveal, RisingText, Section, VideoButton } from '../ds'

export function Introduction() {
  return (
    <Section id="project">
      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
        <h2 className="font-display text-title lg:col-span-8"><RisingText text="Greenery and open ground, within reach of the city" /></h2>
        <Reveal delay={0.15} className="space-y-5 text-lead text-fg-muted lg:col-span-7 lg:col-start-6">
          <p>Godrej Vanantara sits at Hommadevanahalli, 1.5 km from Bannerghatta Main Road. Its 16 towers share 36 acres with walking trails, landscaped greens and a treehouse.</p>
        </Reveal>
      </div>
      <Aperture className="my-group"><Picture src={gallery[1]!.src} alt={gallery[1]!.alt} ratio="16 / 9" caption={gallery[1]!.title} /></Aperture>
      <Reveal className="grid gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h3 className="font-display text-heading">Developed by Godrej Properties</h3>
          <p className="mt-4 mb-6 text-fg-muted">Godrej Properties is part of the Godrej group. As of December 2025 it ranked first worldwide among real estate companies on the Dow Jones Best-in-Class and GRESB sustainability indices.</p>
          <VideoButton videoId={projectFilm.id} title={projectFilm.title}>Watch the project film</VideoButton>
        </div>
        <FactList items={introduction.facts} className="lg:col-span-6 lg:col-start-7" />
      </Reveal>
    </Section>
  )
}
