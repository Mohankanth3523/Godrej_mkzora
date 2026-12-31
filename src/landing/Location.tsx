import { useId, useState } from 'react'
import { places, project } from '../content'
import { Aperture, Button, ButtonLink, FactList, Reveal, Section, SectionHeader, Swap, Tabs } from '../ds'
import { WhatsAppLink } from '../enquiry/ContactLinks'
import { useEnquiry } from '../enquiry/EnquiryProvider'
import { siteVisit } from './requests'

const embed = `https://www.google.com/maps?q=${project.coordinates}&z=14&output=embed`
const directions = `https://www.google.com/maps/dir/?api=1&destination=${project.coordinates}`

export function Location() {
  const { open } = useEnquiry()
  const [index, setIndex] = useState(0)
  const [live, setLive] = useState(false)
  const id = useId()
  return (
    <Section id="location">
      <SectionHeader title="Just off Bannerghatta Road">NICE Road is 3 km away and the national park 8 km. Electronic City is about 25 minutes by road.</SectionHeader>
      <Aperture>
      <div className="relative h-[26rem] overflow-hidden border border-line bg-white lg:h-[40rem]">
        {live ? (
          <>
          <p className="absolute inset-0 grid place-items-center text-fg-muted">Loading the map</p>
          <iframe title="Interactive map of Godrej Vanantara" src={embed} referrerPolicy="no-referrer-when-downgrade" className="relative size-full" />
          </>
        ) : (
          <img src="/images/location-map.webp" loading="lazy" alt="Schematic map of South Bengaluru. Godrej Vanantara is south of NICE Road and east of Bannerghatta Road." className="size-full object-cover object-[52%_100%]" />
        )}
      </div>
      </Aperture>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-10 gap-y-4">
        <p className="text-small text-fg-muted">{live ? 'Map by Google.' : 'Schematic map by Godrej Properties. Not to scale.'}</p>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
          <Button variant="outline" onClick={() => setLive(!live)}>{live ? 'Show schematic map' : 'Open interactive map'}</Button>
          <ButtonLink variant="text" href={directions} target="_blank" rel="noreferrer">Get directions</ButtonLink>
        </div>
      </div>
      <Reveal className="mt-group">
        <Tabs id={id} label="Nearby places" items={places} index={index} onChange={setIndex} />
        <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${index}`} className="grid gap-x-16 gap-y-8 pt-8 lg:grid-cols-12">
          <Swap id={index} className="lg:col-span-7"><FactList items={places[index]!.items} className="border-t-0" /></Swap>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="mb-6 text-small text-fg-muted">Distances and times are approximate, as published by Godrej Properties. Traffic will change them.</p>
            <Button onClick={() => open(siteVisit, 'location')}>Plan a site visit</Button>
            <WhatsAppLink message={siteVisit.message} source="location" className="mt-3" />
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
