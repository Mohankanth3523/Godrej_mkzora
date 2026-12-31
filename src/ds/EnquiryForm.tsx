import { useId, useRef, useState, type ComponentProps, type FormEvent, type ReactNode } from 'react'
import { Button } from './primitives'

export type Enquiry = { name: string; phone: string; interest: string; callbackTime: string; consent: true; website: string }
type Field = 'name' | 'phone' | 'consent'
type Errors = Partial<Record<Field, string>>

const digits = (s: string) => s.replace(/\D/g, '').replace(/^(?:91|0)(?=\d{10}$)/, '')

const rules: Record<Field, (data: FormData) => string | undefined> = {
  name: (d) => (String(d.get('name')).trim().length < 2 ? 'Enter your full name' : undefined),
  phone: (d) => (/^[6-9]\d{9}$/.test(digits(String(d.get('phone')))) ? undefined : 'Enter a 10-digit Indian mobile number'),
  consent: (d) => (d.get('consent') ? undefined : 'Tick the box so we can contact you'),
}
const order: Field[] = ['name', 'phone', 'consent']
const times = ['Any time', 'Morning', 'Afternoon', 'Evening']

const control = 'block min-h-12 w-full border-b border-control bg-transparent py-2 text-lead text-fg transition-colors duration-200 hover:border-fg focus:border-accent aria-invalid:border-danger'

// Space is always reserved: if errors changed the layout on blur, the submit button
// would move between press and release and the click would be lost.
const errorLine = 'mt-1.5 min-h-[1.375rem] text-small text-danger'

function TextField({ label, hint, error, id, ...input }: ComponentProps<'input'> & { label: string; hint?: string; error?: string; id: string }) {
  return (
    <div>
      <label htmlFor={id} className="text-small font-medium">{label}{hint && <span className="font-normal text-fg-muted"> {hint}</span>}</label>
      <input id={id} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} className={control} {...input} />
      <p id={`${id}-error`} className={errorLine}>{error}</p>
    </div>
  )
}

function Choices({ legend, name, options, selected }: { legend: string; name: string; options: string[]; selected?: string | undefined }) {
  return (
    <fieldset className="mb-4">
      <legend className="mb-3 text-small font-medium">{legend}</legend>
      <div className="flex flex-wrap gap-2 sm:gap-3">
        {options.map((option) => (
          <label key={option} className="flex min-h-12 cursor-pointer items-center border border-control px-4 transition sm:px-5 duration-200 hover:border-fg has-checked:border-fg has-checked:bg-fg has-checked:text-surface has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-accent">
            <input type="radio" name={name} value={option} defaultChecked={option === (selected ?? options[0])} className="sr-only" />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

/** `onSubmit` must reject on failure, with an Error whose message is shown to the visitor. `consent` and `success` are supplied by the site operator. */
export function EnquiryForm({ interests, defaultInterest, submitLabel = 'Request a call back', consent, success, failureHelp, onSubmit }: {
  interests: string[]
  defaultInterest?: string | undefined
  consent: ReactNode
  success: ReactNode
  submitLabel?: string
  /** Other ways to get in touch, shown only when sending fails. */
  failureHelp?: ReactNode
  onSubmit: (enquiry: Enquiry) => Promise<void>
}) {
  const id = useId()
  const form = useRef<HTMLFormElement>(null)
  const [errors, setErrors] = useState<Errors>({})
  const [failure, setFailure] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')

  const check = (field: Field) => {
    if (!form.current) return
    const message = rules[field](new FormData(form.current))
    setErrors((e) => ({ ...e, [field]: message }))
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (!form.current || state === 'sending') return
    const data = new FormData(form.current)
    const found: Errors = Object.fromEntries(order.map((f) => [f, rules[f](data)]))
    setErrors(found)
    const first = order.find((f) => found[f])
    if (first) return document.getElementById(`${id}-${first}`)?.focus()
    setState('sending')
    try {
      await onSubmit({
        name: String(data.get('name')).trim(),
        phone: `+91${digits(String(data.get('phone')))}`,
        interest: String(data.get('interest')),
        callbackTime: String(data.get('callbackTime')),
        consent: true,
        website: String(data.get('website')),
      })
      setState('sent')
    } catch (error) {
      setFailure(error instanceof Error ? error.message : 'Your enquiry was not sent. Please try again.')
      setState('failed')
    }
  }

  if (state === 'sent') return <div role="status" className="border-t border-line pt-6">{success}</div>

  const field = (name: Field) => ({ id: `${id}-${name}`, name, error: errors[name], onBlur: () => check(name) })
  return (
    <form ref={form} noValidate onSubmit={submit} className="grid gap-4">
      <TextField label="Full name" autoComplete="name" enterKeyHint="next" {...field('name')} />
      <TextField label="Mobile number" hint="(+91)" type="tel" inputMode="tel" autoComplete="tel" enterKeyHint="done" {...field('phone')} />
      <Choices legend="Interested in" name="interest" options={interests} selected={defaultInterest} />
      <Choices legend="Preferred call-back time" name="callbackTime" options={times} />
      <div>
        <div className="flex items-start gap-4 text-small">
          <input
            id={`${id}-consent`} type="checkbox" name="consent" onChange={() => check('consent')}
            aria-invalid={!!errors.consent} aria-describedby={errors.consent ? `${id}-consent-error` : undefined}
            className="mt-0.5 size-5 shrink-0 accent-(--accent)"
          />
          <label htmlFor={`${id}-consent`}>{consent}</label>
        </div>
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[999rem]" />
        <p id={`${id}-consent-error`} className={errorLine}>{errors.consent}</p>
      </div>
      <div>
        <Button type="submit" className="w-full sm:w-auto" disabled={state === 'sending'}>{state === 'sending' ? 'Sending' : submitLabel}</Button>
        <p role="alert" className="mt-3 text-small text-danger">{state === 'failed' && failure}</p>
        {state === 'failed' && failureHelp}
      </div>
    </form>
  )
}
