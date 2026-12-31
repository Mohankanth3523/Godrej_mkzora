import { useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion'
import * as m from 'framer-motion/m'
import { Menu } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { Dialog } from './Dialog'
import { ease } from './motion'
import { Button, IconButton } from './primitives'

export type NavLink = { label: string; href: string }

/** The link whose section crosses the upper part of the screen. */
function useCurrentSection(links: NavLink[]) {
  const [current, setCurrent] = useState<string | null>(null)
  const hrefs = links.map((l) => l.href).join()
  useEffect(() => {
    const listed = new Set(hrefs.split(','))
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const href = `#${e.target.id}`
          if (e.isIntersecting) setCurrent(listed.has(href) ? href : null)
        }
      },
      { rootMargin: '-30% 0px -69% 0px' },
    )
    document.querySelectorAll('main > section[id]').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [hrefs])
  return current
}

/** Transparent over the hero, solid paper once the page moves. No blur. */
export function SiteHeader({ brand, links, cta }: { brand: ReactNode; links: NavLink[]; cta: { label: string; onClick: () => void } }) {
  const { scrollY } = useScroll()
  const [stuck, setStuck] = useState(() => window.scrollY > 24)
  const [menu, setMenu] = useState(false)
  const current = useCurrentSection(links)
  const still = useReducedMotion()
  useMotionValueEvent(scrollY, 'change', (y) => setStuck(y > 24))

  return (
    <>
      <header
        data-surface={stuck ? 'paper' : 'charcoal'}
        style={stuck ? undefined : { backgroundColor: 'transparent' }}
        className={`fixed inset-x-0 top-0 z-40 border-b px-gutter transition-colors duration-300 ${stuck ? 'border-line' : 'border-transparent'}`}
      >
        <div className={`mx-auto flex max-w-[90rem] items-center justify-between gap-6 transition-[height] duration-300 ${stuck ? 'h-18' : 'h-18 lg:h-24'}`}>
          <a href="#top" className="font-display text-[1.375rem] leading-none whitespace-nowrap">{brand}</a>
          <div className="flex items-center gap-8">
            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex gap-8">
                {links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} aria-current={current === l.href ? 'location' : undefined} className="group relative inline-flex min-h-11 items-center">
                      {l.label}
                      <span aria-hidden className="absolute inset-x-0 bottom-2 h-px scale-x-0 bg-accent transition-transform duration-400 ease-settle group-hover:scale-x-100 group-aria-[current=location]:scale-x-100" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <Button onClick={cta.onClick} className="max-sm:hidden">{cta.label}</Button>
            <IconButton label="Open menu" aria-haspopup="dialog" className="lg:hidden" onClick={() => setMenu(true)}>
              <Menu strokeWidth={1.25} />
            </IconButton>
          </div>
        </div>
      </header>

      <Dialog open={menu} onClose={() => setMenu(false)} label="Menu">
        <nav aria-label="Mobile" className="flex grow flex-col justify-between overflow-y-auto px-gutter pt-6 pb-10">
          <ul>
            {links.map((l, i) => (
              <m.li
                key={l.href}
                className="border-b border-line"
                initial={still ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: ease.settle, delay: 0.08 + i * 0.045 }}
              >
                <a href={l.href} onClick={() => setMenu(false)} className="block py-5 font-display text-title">{l.label}</a>
              </m.li>
            ))}
          </ul>
          <Button onClick={() => { setMenu(false); cta.onClick() }} className="mt-10 w-full">{cta.label}</Button>
        </nav>
      </Dialog>
    </>
  )
}
