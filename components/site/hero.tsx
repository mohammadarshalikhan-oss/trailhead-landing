import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AvailabilityPicker } from './availability-picker'

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[calc(100svh-4rem)] items-end overflow-hidden bg-forest text-forest-foreground"
    >
      <Image
        src="/images/hero.png"
        alt="A canvas tent pitched on a mossy ridge above a misty pine valley at dawn"
        fill
        priority
        sizes="100vw"
        className="-z-10 animate-in object-cover duration-[2000ms] fade-in zoom-in-105"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-forest via-forest/70 to-forest/20"
      />

      <div className="mx-auto w-full max-w-7xl px-4 pt-24 pb-16 md:px-8 md:pb-24">
        <div className="max-w-3xl animate-in duration-700 fade-in slide-in-from-bottom-6">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-forest-foreground/25 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-forest-foreground/90">
            <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
            Weekend gear rentals
          </p>
          <h1 className="text-balance font-serif text-5xl leading-[0.95] font-semibold tracking-tight sm:text-7xl lg:text-8xl">
            Leave the gear <span className="italic text-primary">to us.</span>
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-forest-foreground/85 md:text-xl">
            Trail-tested tents, packs, sleeping bags, and camp kitchens — cleaned, packed, and
            ready for your next weekend outside. No garage full of gear required.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              render={<a href="#gear" />}
              nativeButton={false}
              size="lg"
              className="h-12 rounded-full px-7 text-base font-semibold"
            >
              Browse Gear
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
            <Button
              render={<a href="#pricing" />}
              nativeButton={false}
              variant="outline"
              size="lg"
              className="h-12 rounded-full border-forest-foreground/40 bg-transparent px-7 text-base font-semibold text-forest-foreground hover:bg-forest-foreground/10 hover:text-forest-foreground dark:bg-transparent"
            >
              See Pricing
            </Button>
          </div>
        </div>

        <div className="mt-12 animate-in delay-200 duration-700 fill-mode-both fade-in slide-in-from-bottom-6">
          <AvailabilityPicker />
        </div>
      </div>
    </section>
  )
}
