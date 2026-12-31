import config from '../site.config.json'

const complete = /^[6-9]\d{9}$/.test(config.phone)

export const site = {
  ...config,
  /** Null until the number has 10 digits, so no button ever dials a dead number. */
  callHref: complete ? `tel:+91${config.phone}` : null,
  whatsappHref: (message: string) => (complete ? `https://wa.me/91${config.phone}?text=${encodeURIComponent(message)}` : null),
  ga4: /^G-[A-Z0-9]+$/.test(config.ga4MeasurementId) ? config.ga4MeasurementId : null,
  metaPixel: /^\d{10,20}$/.test(config.metaPixelId) ? config.metaPixelId : null,
}
