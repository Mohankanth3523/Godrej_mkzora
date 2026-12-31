import { Play } from 'lucide-react'
import { useState } from 'react'
import { Dialog } from './Dialog'
import { Button } from './primitives'

/** YouTube loads only after the visitor presses play. */
export function VideoButton({ videoId, title, children }: { videoId: string; title: string; children: string }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button variant="text" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        <Play aria-hidden strokeWidth={1.25} size={18} /> {children}
      </Button>
      <Dialog open={open} onClose={() => setOpen(false)} label={title}>
        <div className="flex min-h-0 grow items-center px-gutter pb-10">
          <div className="relative mx-auto aspect-video max-h-full w-full max-w-[80rem]">
          <p className="absolute inset-0 grid place-items-center text-fg-muted">Loading the video</p>
          <iframe
            title={title}
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
            allow="autoplay; encrypted-media; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            className="relative size-full"
          />
          </div>
        </div>
      </Dialog>
    </>
  )
}
