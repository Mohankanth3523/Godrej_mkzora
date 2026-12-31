import { useReducedMotion, useScroll, useTransform } from 'framer-motion'
import * as m from 'framer-motion/m'
import type { ReactNode } from 'react'
import { duration, ease, gate, RisingText, useDepth } from './motion'
import { IMPRESSION } from './primitives'

type HeroProps = {
  image: { src: string; srcSmall: string; portrait?: string; alt: string }
  title: string
  name: string
  location: string
  statement: string
  offer: ReactNode
  legal: ReactNode
  actions: ReactNode
}

/** Full-screen opening. The gate opens once, then the copy settles. Nothing loops. */
export function Hero({ image, title, name, location, statement, offer, legal, actions }: HeroProps) {
  const still = useReducedMotion()
  const depth = useDepth()
  const { scrollY } = useScroll()
  // The page scrolls past the building a little faster than the building moves.
  const y = useTransform(scrollY, [0, 1000], [0, 140])
  return (
    <section id="top" data-surface="charcoal" className="relative flex min-h-svh flex-col justify-end overflow-hidden">
      <m.div
        className="absolute inset-0"
        initial={still ? false : { clipPath: gate.closed }}
        animate={{ clipPath: gate.open }}
        transition={{ duration: duration.hero, ease: ease.gate }}
      >
        <m.div
          className="size-full"
          style={depth ? { y } : undefined}
          initial={still ? false : { scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.2, ease: ease.settle }}
        >
        <picture>
          {/* Phones show a tall slice, so they need not download the full width. */}
          {image.portrait && <source media="(max-width: 40rem) and (orientation: portrait)" srcSet={image.portrait} />}
          <img
            src={image.src}
            srcSet={`${image.srcSmall} 800w, ${image.src} 1917w`}
            sizes="max(100vw, 214svh)"
            alt={image.alt}
            fetchPriority="high"
            className="grade size-full object-cover object-[58%_50%]"
          />
        </picture>
        </m.div>
        {/* The one permitted gradient: legibility for copy over photography. */}
        <div className="absolute inset-0 bg-linear-to-t from-charcoal from-8% via-charcoal/50 via-50% to-charcoal/70 max-sm:via-charcoal/80" />
      </m.div>

      <div className="relative px-gutter pt-32 pb-28 lg:pb-10">
        <div className="mx-auto max-w-[90rem]">
          <h1 className="max-w-[11ch] font-display text-display"><RisingText text={title} onLoad delay={0.35} /></h1>
          <m.div
            initial={still ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: ease.settle, delay: 0.6 }}
          >
          <div className="mt-8 grid gap-x-12 gap-y-7 lg:mt-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-lead">{name}, {location}</p>
              <p className="mt-2 max-w-[36rem] text-fg/85">{statement}</p>
              <p className="mt-2 text-lead text-accent">{offer}</p>
            </div>
            <div className="flex flex-wrap gap-4 lg:col-span-5 lg:justify-end">{actions}</div>
          </div>
          <div className="mt-8 flex flex-wrap justify-between gap-x-10 gap-y-1 border-t border-fg/30 pt-4 text-small text-fg-muted">
            <p className="wrap-anywhere">{legal}</p>
            <p>{IMPRESSION}</p>
          </div>
          </m.div>
        </div>
      </div>
    </section>
  )
}
