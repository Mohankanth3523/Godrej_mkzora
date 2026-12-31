import { AnimatePresence, useInView, useReducedMotion } from 'framer-motion'
import * as m from 'framer-motion/m'
import { ArrowLeft, ArrowRight, Maximize2 } from 'lucide-react'
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { Dialog } from './Dialog'
import { Aperture, ease, Swap } from './motion'
import { IconButton, IMPRESSION } from './primitives'

export type GalleryItem = { title: string; src: string; alt: string; width: number; height: number }

const slide = {
  enter: (direction: 1 | -1) => ({ clipPath: direction === 1 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)', zIndex: 1 }),
  rest: { clipPath: 'inset(0% 0% 0% 0%)', x: '0%', zIndex: 1 },
  leave: (direction: 1 | -1) => ({ x: `${direction * -7}%`, zIndex: 0 }),
  gone: { opacity: 0 },
}

/** One large stage and a typographic index. Drag, arrow keys, buttons or index. */
export function Gallery({ items, label = 'Project gallery' }: { items: GalleryItem[]; label?: string }) {
  const [[index, direction], setView] = useState<[number, 1 | -1]>([0, 1])
  const [full, setFull] = useState(false)
  const still = useReducedMotion()
  const root = useRef<HTMLDivElement>(null)
  const near = useInView(root, { once: true })
  const start = useRef<{ x: number; y: number } | null>(null)
  const item = items[index]

  // Fetch the neighbours early so a transition never opens onto a blank frame.
  useEffect(() => {
    if (!near) return
    for (const by of [1, -1]) {
      const neighbour = items[(index + by + items.length) % items.length]
      if (neighbour) new Image().src = neighbour.src
    }
  }, [near, index, items])

  if (!item) return null

  const step = (by: 1 | -1) => setView(([i]) => [(i + by + items.length) % items.length, by])
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    step(e.key === 'ArrowRight' ? 1 : -1)
  }
  const onPointerUp = (e: PointerEvent) => {
    if (!start.current) return
    const x = e.clientX - start.current.x
    const y = e.clientY - start.current.y
    start.current = null
    if (Math.abs(x) > 60 && Math.abs(x) > Math.abs(y)) step(x < 0 ? 1 : -1)
  }
  const controls = (
    <div className="flex gap-3">
      <IconButton label="Previous image" onClick={() => step(-1)}><ArrowLeft strokeWidth={1.25} /></IconButton>
      <IconButton label="Next image" onClick={() => step(1)}><ArrowRight strokeWidth={1.25} /></IconButton>
    </div>
  )

  return (
    <div ref={root} role="region" aria-roledescription="carousel" aria-label={label} onKeyDown={onKeyDown}>
      <Aperture>
      <div
        className="relative aspect-4/5 cursor-grab touch-pan-y overflow-hidden bg-line active:cursor-grabbing sm:aspect-16/9 lg:aspect-2/1"
        onPointerDown={(e) => {
          if (e.button !== 0) return
          start.current = { x: e.clientX, y: e.clientY }
          e.currentTarget.setPointerCapture(e.pointerId)
        }}
        onPointerUp={onPointerUp}
        onPointerCancel={() => { start.current = null }}
      >
        <AnimatePresence initial={false} custom={direction}>
          {/* The new view opens over the old one while the old one drifts away, like walking past a wall. */}
          <m.div
            key={item.src}
            custom={direction}
            className="absolute inset-0 overflow-hidden"
            variants={slide}
            initial={still ? false : 'enter'}
            animate="rest"
            exit={still ? 'gone' : 'leave'}
            transition={{ duration: still ? 0 : 0.9, ease: ease.gate }}
          >
            <m.img
              src={item.src}
              alt={item.alt}
              draggable={false}
              className="grade size-full object-cover select-none"
              initial={still ? false : { scale: 1.12 }}
              animate={{ scale: 1 }}
              transition={{ duration: still ? 0 : 1.3, ease: ease.settle }}
            />
          </m.div>
        </AnimatePresence>
      </div>
      </Aperture>

      <div className="mt-6 grid gap-x-12 gap-y-6 lg:grid-cols-12">
        <ul className="lg:col-span-7">
          {items.map((it, i) => (
            <li key={it.src} className="border-b border-line">
              <button
                type="button"
                aria-current={i === index}
                onClick={() => setView([i, i > index ? 1 : -1])}
                className="flex min-h-14 w-full items-center font-display text-heading text-fg-muted transition duration-200 hover:text-fg aria-[current=true]:text-fg"
              >
                <span aria-hidden className={`h-px bg-accent transition-[width,margin] duration-500 ease-settle ${i === index ? 'mr-5 w-12' : 'mr-0 w-0'}`} />
                {it.title}
              </button>
            </li>
          ))}
        </ul>
        <div className="flex flex-col justify-between gap-6 lg:col-span-5 lg:items-end">
          <div className="flex gap-3">
            {controls}
            <IconButton label="View full screen" onClick={() => setFull(true)}><Maximize2 strokeWidth={1.25} size={20} /></IconButton>
          </div>
          <p className="text-small text-fg-muted">{IMPRESSION}</p>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">{`${item.title}, image ${index + 1} of ${items.length}`}</p>

      <Dialog open={full} onClose={() => setFull(false)} label={item.title}>
        <div className="flex min-h-0 grow flex-col px-gutter pb-8">
          <Swap id={item.src} className="flex min-h-0 grow">
            <img src={item.src} alt={item.alt} width={item.width} height={item.height} className="grade min-h-0 w-full object-contain" />
          </Swap>
          <div className="mt-5 flex items-center justify-between gap-6">
            {controls}
            <p className="text-right text-small text-fg-muted">{IMPRESSION}</p>
          </div>
        </div>
      </Dialog>
    </div>
  )
}
