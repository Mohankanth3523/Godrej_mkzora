import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { interests } from '../content'
import { buttonClass, Dialog, EnquiryForm } from '../ds'
import { track } from '../tracking/analytics'
import { CallLink, WhatsAppLink } from './ContactLinks'
import { PrivacyPolicy } from './PrivacyPolicy'
import { submitLead } from './submitLead'

export type EnquiryRequest = {
  title: string
  /** Stored with the lead so sales knows what was asked for. */
  request: string
  /** Label of the submit button. Says what the visitor gets. */
  action: string
  /** Text pre-filled in WhatsApp. Never add anything the visitor typed. */
  message: string
  intro?: string
  interest?: string
  download?: { href: string; label: string; filename: string }
}
/** `source` names the button that was used, such as "hero" or "mobile bar". */
type Open = (request: EnquiryRequest, source: string) => void

const Context = createContext<{ open: Open; openPrivacy: () => void } | null>(null)

export function useEnquiry() {
  const value = useContext(Context)
  if (!value) throw new Error('useEnquiry needs EnquiryProvider')
  return value
}

export function LeadForm({ request, source }: { request: EnquiryRequest; source: string }) {
  const { openPrivacy } = useEnquiry()
  const { download, message } = request
  return (
    <EnquiryForm
      interests={interests}
      defaultInterest={request.interest ?? 'Not sure yet'}
      submitLabel={request.action}
      consent={
        <>
          I agree to be contacted by phone, SMS or WhatsApp about Godrej Vanantara, and I accept the{' '}
          <button type="button" onClick={openPrivacy} className="underline decoration-accent underline-offset-4">privacy policy</button>.
        </>
      }
      success={
        <>
          <p className="font-display text-heading">Thank you. We have your enquiry.</p>
          <p className="mt-3 text-fg-muted">We will call you at the time you chose.</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
            {download && (
              <a href={download.href} download={download.filename} onClick={() => track('asset_download', { source, request: request.request })} className={buttonClass('solid')}>{download.label}</a>
            )}
            <WhatsAppLink message={message} source={`${source}, after enquiry`}>Continue on WhatsApp</WhatsAppLink>
          </div>
        </>
      }
      failureHelp={
        <div className="mt-2 flex flex-wrap gap-x-7">
          <WhatsAppLink message={message} source={`${source}, form failed`}>WhatsApp us instead</WhatsAppLink>
          <CallLink source={`${source}, form failed`} />
        </div>
      }
      onSubmit={async (enquiry) => {
        const details = { source, request: request.request, home: enquiry.interest }
        try {
          await submitLead(enquiry, request.request, source)
        } catch (error) {
          track('enquiry_error', details)
          throw error
        }
        track('generate_lead', details)
      }}
    />
  )
}

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [current, setCurrent] = useState<{ request: EnquiryRequest; source: string } | null>(null)
  const [privacy, setPrivacy] = useState(false)
  const openPrivacy = useCallback(() => setPrivacy(true), [])
  const open = useCallback<Open>((request, source) => {
    track('enquiry_open', { source, request: request.request })
    setCurrent({ request, source })
  }, [])
  const value = useMemo(() => ({ open, openPrivacy }), [open, openPrivacy])

  return (
    <Context value={value}>
      {children}
      <Dialog open={!!current} onClose={() => setCurrent(null)} label={current?.request.title ?? 'Enquiry'} surface="paper">
        {current && (
          <div className="grow overflow-y-auto px-gutter pt-2 pb-8 sm:pt-4 sm:pb-16">
            <div className="mx-auto max-w-[40rem]">
              {current.request.intro && <p className="mb-6 text-fg-muted sm:mb-10 sm:text-lead">{current.request.intro}</p>}
              <LeadForm {...current} />
            </div>
          </div>
        )}
      </Dialog>
      <Dialog open={privacy} onClose={() => setPrivacy(false)} label="Privacy policy" surface="paper"><PrivacyPolicy /></Dialog>
    </Context>
  )
}
