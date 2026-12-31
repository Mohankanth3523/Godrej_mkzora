import type { FloorPlan } from '../ds'
import type { EnquiryRequest } from '../enquiry/EnquiryProvider'

const interested = 'I am interested in the Godrej Vanantara project.'

export const callBack: EnquiryRequest = {
  title: 'Request a call back',
  request: 'Call back',
  action: 'Request a call back',
  message: `${interested} Please share the project details.`,
}

export const brochure: EnquiryRequest = {
  title: 'Request the brochure',
  request: 'Brochure',
  action: 'Get the brochure',
  message: `${interested} Please send me the brochure.`,
  intro: 'Share your details and the brochure will be ready to download straight away.',
  download: { href: '/downloads/godrej-vanantara-brochure.pdf', label: 'Download the brochure', filename: 'Godrej-Vanantara-brochure.pdf' },
}

export const siteVisit: EnquiryRequest = {
  title: 'Plan a site visit',
  request: 'Site visit',
  action: 'Plan my visit',
  message: `${interested} I would like to plan a site visit.`,
  intro: 'Tell us when to call and we will arrange a time to visit.',
}

export const question: EnquiryRequest = {
  title: 'Ask a question',
  request: 'Question',
  action: 'Request a call back',
  message: `${interested} I have a question about it.`,
  intro: 'Leave your number and we will call to answer your question.',
}

export const allPrices: EnquiryRequest = {
  title: 'Request exclusive pricing',
  request: 'Pricing: all homes',
  action: 'Request pricing',
  message: `${interested} Please share current prices and availability.`,
}

export const pricing = (home: string, interest: string): EnquiryRequest => ({
  title: 'Request exclusive pricing',
  request: `Pricing: ${home}`,
  action: 'Request pricing',
  message: `${interested} Please share the current price and availability of the ${home}.`,
  intro: `We will call you with current prices and availability for the ${home}.`,
  interest,
})

export const costSheet = (home: string, interest: string): EnquiryRequest => ({
  ...pricing(home, interest),
  title: 'Get the cost sheet',
  request: `Cost sheet: ${home}`,
  action: 'Request the cost sheet',
  intro: `We will call you about the cost sheet for the ${home}, including taxes and other charges.`,
})

export const floorPlan = (plan: FloorPlan): EnquiryRequest => ({
  title: 'Request this floor plan',
  request: `Floor plan: ${plan.label}, ${plan.detail}`,
  action: 'Get the floor plan',
  message: `${interested} Please send me the floor plan of the ${plan.label} with ${plan.detail}.`,
  intro: `Share your details to download the ${plan.label} plan with ${plan.detail}.`,
  interest: plan.label,
  download: { href: plan.image, label: 'Download the floor plan', filename: `Godrej-Vanantara-${plan.id}.webp` },
})
