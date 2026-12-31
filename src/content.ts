/**
 * Publishable content only. Every value is "verified" in ../../project-data.json.
 * Never import that file here: it also holds unverified prices and internal notes,
 * and anything imported ends up in the public bundle.
 */
import type { FloorPlan } from './ds/FloorPlans'
import type { GalleryItem } from './ds/Gallery'

export const project = {
  name: 'Godrej Vanantara',
  tagline: 'Gateway to your getaway',
  location: 'off Bannerghatta Road, South Bengaluru',
  statement: 'Sixteen towers on 36 acres, with 11.8 acres of Mother Earth and more than 4,500 trees.',
  address: 'Sy. No. 64, 65/1, 65/2, 66/1, 66/2, 61/5, 61/6, 61/7, 61/8, 68/4, Hommadevanahalli Village, Begur Hobli, Bangalore South Taluk, Bengaluru 560083',
  coordinates: '12.837959,77.602197',
  startingPrice: '3 BHK from ₹2.10 Cr onwards*',
  priceNote: '*GST, AMC, IFMS, stamp duty, registration and other charges are additional.',
  rera: 'PRM/KA/RERA/1251/310/PR/130526/008653',
  reraPortal: 'https://rera.karnataka.gov.in/',
  completion: '31 May 2031',
}

export const gallery: GalleryItem[] = [
  { title: 'Pool and towers', src: '/images/pool-towers.webp', alt: 'Swimming pool with sun loungers, the clubhouse and residential towers behind', width: 1917, height: 898 },
  { title: 'The project from above', src: '/images/aerial.webp', alt: 'Aerial view of four residential towers beside a circular lawn, a pool and dense trees', width: 1900, height: 1508 },
  { title: 'Elevated walkway', src: '/images/walkway.webp', alt: 'Curved timber walkway around a lit tree at dusk, above a lawn', width: 1307, height: 748 },
  { title: 'Treehouse', src: '/images/treehouse.webp', alt: 'Timber treehouse with a tiled roof and rope bridge among mature trees', width: 1307, height: 748 },
  { title: 'Multipurpose court', src: '/images/court.webp', alt: 'Outdoor basketball court with residential towers beyond', width: 1307, height: 748 },
]

export const floorPlans: FloorPlan[] = [
  {
    id: '3bhk-2t', label: '3 BHK', detail: '2 toilets', image: '/images/plan-3bhk-2t.webp',
    carpet: '1,012.72', balcony: '90.50', utility: '35.16', saleable: '1,662.03', towers: 'G, H', floors: '3 to 30',
    rooms: [['Living and dining', `11'0" × 8'8" + 16'1" × 12'2"`], ['Master bedroom', `11'0" × 12'5"`], ['Bedroom 2', `11'6" × 12'6"`], ['Bedroom 3', `11'0" × 12'0"`], ['Kitchen', `8'8" × 7'7"`], ['Balcony 1', `11'0" × 5'1"`], ['Balcony 2', `11'0" × 3'2"`]],
  },
  {
    id: '3bhk-3t', label: '3 BHK', detail: '3 toilets', image: '/images/plan-3bhk-3t.webp',
    carpet: '1,194.61', balcony: '121.79', utility: '37.45', saleable: '1,976.63', towers: 'F, G, H', floors: '3 to 19, 21 to 29',
    rooms: [['Living and dining', `12'0" × 11'0" + 16'1" × 12'2"`], ['Master bedroom', `12'0" × 14'7"`], ['Bedroom 2', `11'0" × 14'1"`], ['Bedroom 3', `11'0" × 12'4"`], ['Kitchen', `10'7" × 8'0"`], ['Balconies (2)', `12'0" × 5'1" each`]],
  },
  {
    id: '4-5bhk', label: '4.5 BHK', detail: '4 toilets, servant room', image: '/images/plan-4-5bhk.webp',
    carpet: '1,743.57', balcony: '193.03', utility: '60.30', saleable: '2,915.43', towers: 'K, L', floors: '3 to 32',
    rooms: [['Living and dining', `18'6" × 14'11" + 14'6" × 7'2"`], ['Master bedroom', `14'7" × 12'0"`], ['Bedroom 2', `14'9" × 11'6"`], ['Bedroom 3', `14'10" × 11'0"`], ['Bedroom 4', `14'7" × 11'0"`], ['Main balcony', `5'1" × 29'6"`]],
  },
]

export const interests = ['3 BHK', '4.5 BHK', 'Not sure yet']

export const introduction = {
  facts: [
    ['Developer', 'Godrej Properties Limited'],
    ['Registered promoter', 'Godrej Irismark Private Limited'],
    ['Launched', 'June 2026'],
    ['RERA status', 'Approved, 13 May 2026'],
    ['RERA proposed completion', '31 May 2031'],
    ['Construction', '1% complete, October 2026 filing'],
  ],
} as const

export const highlights = [
  ['36 acres', 'Total land, with 11.8 acres of Mother Earth'],
  ['16 towers', '30 or 32 floors each, above three basements'],
  ['2,008 homes', '2, 3 and 4.5 BHK across the project'],
  ['1 lakh sq ft', 'Clubhouse, with more than 50 lifestyle amenities planned across the project'],
  ['4,500+ trees', 'Across the landscaped grounds'],
] as const

export const specifications = [
  ['Structure', 'Aluminium formwork'],
  ['Floors', 'Vitrified tiles in living areas and bedrooms'],
  ['Bathrooms', 'American Standard or equivalent fittings'],
  ['Windows', 'uPVC, with mosquito mesh provision'],
  ['Main door', 'Engineered wood, veneer finish'],
  ['Entry', 'Video door phone'],
  ['Safety', 'Sprinklers, with kitchen heat and gas leak detectors'],
  ['EV charging', '25% of statutory car parking'],
] as const

/** Same order as floorPlans. */
export const residences = [
  { interest: '3 BHK', summary: 'Three bedrooms, a puja space and two balconies.', video: 'trcVaq-F7cc', videoTitle: '3 BHK sample home', price: '₹2.10 Cr onwards*' },
  { interest: '3 BHK', summary: 'Three bathrooms, a separate wardrobe and two balconies, each 12 feet wide.', video: null, videoTitle: null, price: null },
  { interest: '4.5 BHK', summary: 'Four bedrooms, a staff room and a balcony almost 30 feet long.', video: 'UeZ5kLZk44M', videoTitle: '4.5 BHK sample home', price: null },
] as const

export const projectFilm = { id: 'FIPeHHAJtA0', title: 'Project film' }

export const amenityTiles = [
  { title: 'Clubhouse', text: 'About 1 lakh sq ft, with a gym, indoor sports and a community hall.', src: '/images/clubhouse.webp', alt: 'Clubhouse with timber screens and a planted roof, behind palm trees' },
  { title: 'Swimming pool', text: 'Set beside the clubhouse, with a timber deck.', src: '/images/pool.webp', alt: 'Swimming pool with sun loungers on a timber deck' },
  { title: 'Treehouse', text: 'A tiled pavilion reached by a small bridge.', src: '/images/treehouse.webp', alt: 'Timber treehouse among mature trees' },
  { title: 'Elevated walkway', text: 'A raised timber path that curves around the trees.', src: '/images/walkway.webp', alt: 'Curved timber walkway around a lit tree at dusk' },
  { title: 'Multipurpose court', text: 'An outdoor court for basketball and other games.', src: '/images/court.webp', alt: 'Outdoor basketball court with towers beyond' },
] as const

export const amenityAreas = [
  ['Parks', '14,620 sq m'],
  ['Outdoor sports', '5,255 sq m'],
  ['Indoor sports', '697 sq m'],
  ['Gym', '438 sq m'],
  ['Swimming pool', '350 sq m'],
  ['Community hall', '244 sq m'],
] as const

/** Official figures. Entries that conflict with Godrej's own map are left out; see project-research.md. */
export const places: { label: string; items: [string, string][] }[] = [
  { label: 'Getting around', items: [['Bannerghatta Main Road', '1.5 km'], ['NICE Road junction', '3 km, 7 min'], ['Kalena Agrahara Metro, Pink Line', '5 km, 12 min'], ['JP Nagar', '6 km, 15 min'], ['Electronic City', '13 km, 25 min'], ['City Railway Station', '15 km, 35 min'], ['Kempegowda Airport', '51 km']] },
  { label: 'Learning', items: [['Ekya School', '2.5 km, 8 min'], ['Euro School', '2.5 km, 8 min'], ['NMIMS', '3 km, 8 min'], ['AMC Engineering College', '3 km, 8 min'], ['Candor International', '4 km, 12 min'], ['Delhi Public School', '5 km, 15 min'], ['Christ University', '5.7 km, 15 min']] },
  { label: 'Health', items: [['Anand Hospital', '3 km, 8 min'], ['Camry Hospital', '3 km, 8 min'], ['Trust Healthcare', '3 km, 8 min'], ['Jaideva Hospital', '10 km, 20 to 25 min'], ['Narayana Hrudayalaya', '15 km, 30 min']] },
  { label: 'Leisure', items: [['Bannerghatta National Park', '8 km, 20 min'], ['Prime Spectrum Mall', '8 km, 18 min'], ['Nexus Vega City Mall', '9 km, 20 min'], ['Forum South Bangalore', '9 km, 20 min'], ['Gopalan Innovation Mall', '11 km, 25 min']] },
]

export const faqs: [string, string][] = [
  ['What is Godrej Vanantara?', 'A residential project by Godrej Properties, on 36 acres at Hommadevanahalli, off Bannerghatta Road in South Bengaluru. It has 16 towers and 2,008 homes.'],
  ['Is it registered with RERA?', `Yes. The Karnataka RERA number is ${project.rera}. You can check it at rera.karnataka.gov.in.`],
  ['Which homes can I choose from?', 'The project has 2, 3 and 4.5 BHK homes. In the RERA update filed on 8 October 2026, 1,964 of 2,008 homes were booked, including 561 of the 562 two-bedroom homes. This page therefore covers 3 and 4.5 BHK. Send an enquiry to check what is available today.'],
  ['What does the price include?', 'The official starting price for a 3 BHK is ₹2.10 Cr. GST, maintenance, deposits, stamp duty, registration and other charges are extra. Ask for a written cost sheet for the exact home you like.'],
  ['What amenities are planned?', 'A clubhouse of about 1 lakh sq ft, a swimming pool, gym, indoor and outdoor sports, a community hall, a treehouse, an elevated walkway and landscaped parks.'],
  ['What is not included in the home?', 'The filed specifications do not include a modular kitchen, kitchen platform, kitchen sink, shower partitions, smart door lock or intercom. Air conditioners, geysers and kitchen appliances have power points only.'],
  ['Where exactly is it?', 'Hommadevanahalli Village, Begur Hobli, Bengaluru 560083, about 1.5 km from Bannerghatta Main Road.'],
  ['When will it be ready?', 'The completion date proposed to RERA is 31 May 2031. Your possession date is the one written in your agreement for sale. Construction was 1% complete in the October 2026 filing.'],
  ['How do I book?', 'Send an enquiry, confirm which homes are available, and ask for the cost sheet, application form and draft agreement for sale. Read them before you pay.'],
]
