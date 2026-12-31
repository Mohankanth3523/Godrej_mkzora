import { project } from '../content'
import { FactList, LegalFooter } from '../ds'
import { CallLink } from '../enquiry/ContactLinks'
import { useEnquiry } from '../enquiry/EnquiryProvider'
import { site } from '../site'

export function Footer() {
  const { openPrivacy } = useEnquiry()
  return (
    <LegalFooter
      brand={project.name}
      rera={project.rera}
      reraPortal={project.reraPortal}
      operator={
        <FactList className="border-t-0" items={[
          ['Contact', site.callHref ? <CallLink source="footer" /> : site.phone],
          ['Site run by', site.operator || 'To be confirmed before launch'],
          ...(site.agentReraNumber ? [['Agent RERA number', site.agentReraNumber] as const] : []),
          ['Address', project.address],
        ]} />
      }
    >
      <p>
        This is not the official website of Godrej Properties, which is{' '}
        <a href="https://www.godrejproperties.com/bengaluru/residential/godrej-vanantara" target="_blank" rel="noreferrer" className="underline underline-offset-4">godrejproperties.com</a>.
        Images are artist's impressions, not photographs of the site. Areas, specifications and dates come from Karnataka RERA filings and may change; the agreement for sale prevails. {project.priceNote} Check all details with RERA before you buy.
      </p>
      <button type="button" onClick={openPrivacy} className="mt-3 min-h-11 text-fg underline decoration-accent underline-offset-8">Privacy policy</button>
    </LegalFooter>
  )
}
