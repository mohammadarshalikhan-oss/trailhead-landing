import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Reveal } from './reveal'

export function CtaBanner() {
  return (
    <section aria-labelledby="cta-title" className="px-4 pb-24 md:px-8 md:pb-32">
      <Reveal className="mx-auto max-w-7xl">
        <div className="relative isolate overflow-hidden rounded-3xl bg-forest px-6 py-20 text-center text-forest-foreground md:px-16 md:py-28">
          <Image
            src="/images/campfire.png"
            alt=""
            fill
            sizes="(min-width: 1280px) 1280px, 100vw"
            className="-z-10 object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-forest/70" />
          <h2
            id="cta-title"
            className="mx-auto max-w-3xl text-balance font-serif text-4xl leading-tight font-semibold tracking-tight md:text-6xl"
          >
            This weekend is <span className="italic text-primary">calling.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-lg text-forest-foreground/85">
            Reserve by Thursday at noon and your kit will be packed and waiting Friday afternoon.
          </p>
          <Button
            render={<a href="#top" />}
            nativeButton={false}
            size="lg"
            className="mt-9 h-12 rounded-full px-8 text-base font-semibold"
          >
            Reserve Gear
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
        </div>
      </Reveal>
    </section>
  )
}
