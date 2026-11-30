import { Mountain } from 'lucide-react'

export function Logo() {
  return (
    <a href="#top" className="flex items-center gap-2 rounded-md italic leading-loose">
      <span className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <Mountain className="size-5 rounded-md" aria-hidden="true" strokeWidth={2.25} />
      </span>
      <span className="font-montserrat text-4xl font-semibold tracking-tight">Trailhead</span>
    </a>
  )
}
