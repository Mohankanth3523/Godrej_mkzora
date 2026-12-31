import { X } from 'lucide-react'
import { useEffect, useRef, type ReactNode } from 'react'
import { IconButton, type Surface } from './primitives'

/** Native dialog: the browser handles focus trapping, Escape and returning focus. */
export function Dialog({ open, onClose, label, surface = 'charcoal', children }: {
  open: boolean
  onClose: () => void
  label: string
  surface?: Surface
  children: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog || !open) return
    dialog.showModal()
    const overflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = overflow
      dialog.close()
    }
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-label={label}
      data-surface={surface}
      onCancel={(e) => { e.preventDefault(); onClose() }}
      className="m-0 h-dvh max-h-none w-screen max-w-none open:flex open:flex-col"
    >
      {open && (
        <>
          <div className="flex shrink-0 items-center justify-between gap-6 px-gutter py-4">
            <p className="font-display text-heading">{label}</p>
            <IconButton label="Close" onClick={onClose}><X strokeWidth={1.25} /></IconButton>
          </div>
          {children}
        </>
      )}
    </dialog>
  )
}
