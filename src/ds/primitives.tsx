import type { ComponentProps, ReactNode } from 'react'
import { Parallax, Reveal, RisingText } from './motion'

const cx = (...parts: (string | false | undefined)[]) => parts.filter(Boolean).join(' ')

export type Surface = 'paper' | 'stone' | 'charcoal'

export function Section({ surface = 'paper', className, children, ...rest }: ComponentProps<'section'> & { surface?: Surface }) {
  return (
    <section data-surface={surface} className={cx('px-gutter py-section', className)} {...rest}>
      <div className="mx-auto max-w-[90rem]">{children}</div>
    </section>
  )
}

/** Title left, supporting copy right on desktop. Stacks below 1024px. */
export function SectionHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="mb-group grid gap-x-12 gap-y-6 lg:grid-cols-12 lg:items-end">
      <h2 className="font-display text-title lg:col-span-7"><RisingText text={title} /></h2>
      {children && <Reveal delay={0.15} className="lg:col-span-5"><p className="max-w-[34rem] text-lead text-fg-muted">{children}</p></Reveal>}
    </header>
  )
}

type Variant = 'solid' | 'outline' | 'text'
const variants: Record<Variant, string> = {
  solid: 'bg-action text-on-action px-7 hover:opacity-85',
  outline: 'border border-control text-fg px-7 gate-fill hover:border-fg hover:text-surface',
  text: 'text-fg underline decoration-accent decoration-1 underline-offset-8 hover:underline-offset-[0.35rem]',
}
export const buttonClass = (variant: Variant = 'solid', className?: string) =>
  cx(
    'inline-flex min-h-12 items-center justify-center gap-3 text-body font-medium transition duration-200 active:translate-y-px',
    'disabled:pointer-events-none disabled:opacity-45',
    variants[variant],
    className,
  )

export function Button({ variant, className, type = 'button', ...rest }: ComponentProps<'button'> & { variant?: Variant }) {
  return <button type={type} className={buttonClass(variant, className)} {...rest} />
}

export function ButtonLink({ variant, className, ...rest }: ComponentProps<'a'> & { variant?: Variant }) {
  return <a className={buttonClass(variant, className)} {...rest} />
}

export function IconButton({ label, className, type = 'button', ...rest }: Omit<ComponentProps<'button'>, 'aria-label'> & { label: string }) {
  return (
    <button
      type={type}
      aria-label={label}
      className={cx('inline-flex size-12 shrink-0 items-center justify-center border border-control text-fg transition duration-200 gate-fill hover:text-surface', className)}
      {...rest}
    />
  )
}

/** Label and value pairs separated by hairlines. Replaces icon-and-text cards. */
export function FactList({ items, className }: { items: readonly (readonly [string, ReactNode])[]; className?: string }) {
  return (
    <dl className={cx('border-t border-line', className)}>
      {items.map(([label, value]) => (
        <div key={label} className="flex items-baseline justify-between gap-6 border-b border-line py-3.5">
          <dt className="text-small text-fg-muted">{label}</dt>
          <dd className="text-right tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

export const IMPRESSION = "Artist's impression. Not an actual site image."

type PictureProps = Omit<ComponentProps<'img'>, 'alt'> & { alt: string; ratio?: string; caption?: string; impression?: boolean }

/** Every render carries the impression notice unless it is explicitly a photograph. */
export function Picture({ ratio = '16 / 9', caption, impression = true, className, ...img }: PictureProps) {
  return (
    <figure className={className}>
      <div className="overflow-hidden bg-line" style={{ aspectRatio: ratio }}>
        <Parallax><img loading="lazy" decoding="async" className="grade size-full object-cover" {...img} /></Parallax>
      </div>
      {(caption || impression) && (
        <figcaption className="mt-3 flex flex-wrap justify-between gap-x-6 text-small text-fg-muted">
          <span className="text-fg">{caption}</span>
          {impression && <span>{IMPRESSION}</span>}
        </figcaption>
      )}
    </figure>
  )
}
