import { Button } from '../ds'
import { site } from '../site'
import { analyticsConfigured, saveChoice, savedChoice } from '../tracking/analytics'

const analytics = [site.ga4 && 'Google Analytics', site.metaPixel && 'Meta Pixel'].filter(Boolean).join(' and ')

const sections: [string, string][] = [
  ['What we collect', 'When you send an enquiry we store your name, mobile number, the home type you chose, your preferred call-back time, what you asked for, your consent, and the time you sent it.'],
  ['How you found us', 'We also store which button you used, the website or advert that brought you here, and any campaign tags in the link. Your browser keeps this until you close the tab.'],
  ['Cookies', analyticsConfigured ? `If you agree, ${analytics} uses cookies to measure visits, enquiries and adverts. We do not send it your name, phone number or call-back time. If you say no, it does not load.` : 'This site sets no advertising or analytics cookies.'],
  ['Why we collect it', 'We use it only to reply to your enquiry about Godrej Vanantara and to arrange calls or visits you ask for. We use how you found us to learn which adverts are useful.'],
  ['Who sees it', 'The team that runs this site, and Godrej Properties where needed to answer your enquiry. We do not sell your details.'],
  ['Outside services', 'If you choose WhatsApp, your chat is handled by WhatsApp. The interactive map comes from Google and the videos from YouTube. They load only when you choose to open them, and their own privacy policies then apply.'],
  ['Your choices', 'You can ask to see, correct or delete your details, or withdraw your consent, at any time.'],
]

export function PrivacyPolicy() {
  return (
    <div tabIndex={0} role="group" aria-label="Privacy policy text" className="grow overflow-y-auto px-gutter pt-4 pb-16">
      <div className="mx-auto max-w-[40rem]">
        {sections.map(([title, body]) => (
          <section key={title} className="border-t border-line py-7">
            <h2 className="font-display text-heading">{title}</h2>
            <p className="mt-2 text-fg-muted">{body}</p>
          </section>
        ))}
        {savedChoice() && analyticsConfigured && <Button variant="outline" className="mb-7" onClick={() => { saveChoice(null); location.reload() }}>Change my cookie choice</Button>}
        <p className="border-t border-line pt-7">
          {site.operator && <>This site is run by {site.operator}. </>}
          {site.privacyEmail
            ? <>Write to <a className="underline underline-offset-4" href={`mailto:${site.privacyEmail}`}>{site.privacyEmail}</a>.</>
            : 'Contact details for privacy requests will be added before launch.'}
        </p>
      </div>
    </div>
  )
}
