import { domAnimation, LazyMotion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import * as m from 'framer-motion/m'
import { Children, useRef, useState, type ReactNode } from 'react'

export const ease = {
  /** Slow start, slow finish. Apertures only. */
  gate: [0.76, 0, 0.18, 1],
  /** Quick start, soft landing. Everything else. */
  settle: [0.22, 0.8, 0.24, 1],
} as const

export const duration = { quick: 0.2, base: 0.6, gate: 1.1, hero: 1.5 } as const

export const gate = {
  closed: 'inset(0% 42% 0% 42%)',
  open: 'inset(0% 0% 0% 0%)',
} as const

/** Starts as soon as an element is clear of the screen edge, however tall it is. */
const onScreen = { once: true, margin: '0px 0px -12% 0px' } as const

/** Wrap the app once. Loads only the animation features this site uses. */
export function MotionRoot({ children }: { children: ReactNode }) {
  return <LazyMotion features={domAnimation} strict>{children}</LazyMotion>
}

/** Quiet 16px rise for text groups. Use once per group, never per paragraph. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const still = useReducedMotion()
  if (still) return <div className={className}>{children}</div>
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={onScreen}
      transition={{ duration: duration.base, ease: ease.settle, delay }}
    >
      {children}
    </m.div>
  )
}

const row = {
  hidden: { opacity: 0, y: 14 },
  shown: { opacity: 1, y: 0, transition: { duration: duration.base, ease: ease.settle } },
}

/** Rows of a list arrive one after another. Each direct child becomes one row. */
export function RevealRows({ as = 'ul', children, className, rowClassName }: { as?: 'ul' | 'dl'; children: ReactNode; className?: string; rowClassName: string }) {
  const still = useReducedMotion()
  const List = as === 'ul' ? m.ul : m.dl
  const Row = as === 'ul' ? m.li : m.div
  return (
    <List className={className} initial={still ? false : 'hidden'} whileInView="shown" viewport={onScreen} transition={{ staggerChildren: 0.08 }}>
      {Children.map(children, (child) => <Row className={rowClassName} variants={row}>{child}</Row>)}
    </List>
  )
}

/** Words rise out of a mask, in reading order. The text stays real text for search and screen readers. */
export function RisingText({ text, delay = 0, onLoad = false }: { text: string; delay?: number; onLoad?: boolean }) {
  const still = useReducedMotion()
  if (still) return text
  const play = onLoad ? { animate: 'shown' } : { whileInView: 'shown', viewport: onScreen }
  return (
    <m.span initial="hidden" {...play} transition={{ staggerChildren: 0.055, delayChildren: delay }}>
      {text.split(' ').map((word, i) => (
        <span key={i}>
          {i > 0 && ' '}
          {/* The padding keeps descenders inside the mask. */}
          <span className="-mb-[0.18em] inline-block overflow-x-visible overflow-y-clip pb-[0.18em] align-bottom">
            <m.span className="inline-block" variants={{ hidden: { y: '115%' }, shown: { y: 0, transition: { duration: 0.8, ease: ease.settle } } }}>{word}</m.span>
          </span>
        </span>
      ))}
    </m.span>
  )
}

/** Fades new content in when `id` changes. The old content leaves at once, so nobody waits. */
export function Swap({ id, children, className }: { id: string | number; children: ReactNode; className?: string }) {
  const still = useReducedMotion()
  const first = useRef(id)
  const [changed, setChanged] = useState(false)
  if (!changed && first.current !== id) setChanged(true)
  return (
    <m.div key={id} className={className} initial={still || !changed ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: ease.settle }}>
      {children}
    </m.div>
  )
}

/** Scroll-linked movement is for large screens with a mouse. Phones keep their full speed. */
export function useDepth() {
  const still = useReducedMotion()
  const [large] = useState(() => window.matchMedia('(min-width: 64rem) and (hover: hover)').matches)
  return large && !still
}

/** Moves an image slightly slower than the page. The parent must clip its overflow. */
export function Parallax({ children }: { children: ReactNode }) {
  return useDepth() ? <Drift>{children}</Drift> : children
}

function Drift({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])
  return (
    <div ref={ref} className="h-full">
      <m.div className="h-full" style={{ y, scale: 1.13 }}>{children}</m.div>
    </div>
  )
}

/** The signature: an image opens from a narrow vertical slot. */
export function Aperture({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  // Observe the unclipped wrapper; a clipped element can report no intersection.
  const seen = useInView(ref, onScreen)
  const still = useReducedMotion()
  return (
    <div ref={ref} className={className}>
      <m.div
        className="h-full"
        initial={false}
        animate={{ clipPath: seen || still ? gate.open : gate.closed }}
        transition={{ duration: still || !seen ? 0 : duration.gate, ease: ease.gate, delay: seen && !still ? delay : 0 }}
      >
        {children}
      </m.div>
    </div>
  )
}
