import { Maximize2 } from 'lucide-react'
import { useId, useState, type ReactNode } from 'react'
import { Dialog } from './Dialog'
import { Swap } from './motion'
import { Button, FactList } from './primitives'
import { Tabs } from './Tabs'

export type FloorPlan = {
  id: string
  label: string
  detail: string
  image: string
  carpet: string
  balcony: string
  utility: string
  saleable: string
  towers: string
  floors: string
  rooms: [string, string][]
}

/** RERA carpet area is always the largest number. Saleable area is never shown alone. */
export function FloorPlans({ plans, index, onIndexChange, action }: {
  plans: FloorPlan[]
  index: number
  onIndexChange: (index: number) => void
  action?: (plan: FloorPlan) => ReactNode
}) {
  const [zoom, setZoom] = useState(false)
  const id = useId()
  const plan = plans[index]
  if (!plan) return null
  const name = `${plan.label}, ${plan.detail}`

  return (
    <div>
      <Tabs id={id} label="Home types" items={plans} index={index} onChange={onIndexChange} />

      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${index}`}>
        <Swap id={plan.id} className="grid gap-x-16 gap-y-10 pt-10 lg:grid-cols-12">
        <figure className="lg:col-span-7">
          <div className="flex h-[24rem] items-center justify-center bg-white p-4 sm:h-[34rem] sm:p-8 lg:h-[42rem]">
            <img src={plan.image} alt={`Floor plan of the ${name}. Room sizes are listed alongside.`} className="max-h-full max-w-full object-contain" />
          </div>
          <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <span className="max-w-[26rem] text-small text-fg-muted">Dimensions are structure to structure and include ledges.</span>
            <Button variant="text" onClick={() => setZoom(true)}><Maximize2 strokeWidth={1.25} size={18} /> Enlarge plan</Button>
          </figcaption>
        </figure>
        <div className="lg:col-span-5">
          <p className="text-fg-muted">RERA carpet area</p>
          <p className="mb-8 font-display text-title">{plan.carpet} <span className="text-heading">sq ft</span></p>
          <FactList items={[
            ['Balcony', `${plan.balcony} sq ft`],
            ['Utility', `${plan.utility} sq ft`],
            ['Saleable area', `${plan.saleable} sq ft`],
            ['Towers', plan.towers],
            ['Floors', plan.floors],
          ]} />
          <h3 className="mt-10 mb-4 font-display text-heading">Room sizes</h3>
          <FactList items={plan.rooms} />
          {action && <div className="mt-8">{action(plan)}</div>}
        </div>
        </Swap>
      </div>

      <Dialog open={zoom} onClose={() => setZoom(false)} label={name} surface="paper">
        <div tabIndex={0} role="group" aria-label="Scrollable floor plan" className="grow overflow-auto bg-white p-6">
          <img src={plan.image} alt={`Enlarged floor plan of the ${name}`} className="mx-auto w-[72rem] max-w-none" />
        </div>
      </Dialog>
    </div>
  )
}
