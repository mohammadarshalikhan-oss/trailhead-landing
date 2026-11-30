import { Star } from 'lucide-react'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const testimonials = [
  {
    quote:
      'We decided on a Thursday night to try our first backpacking trip. By Friday afternoon we had everything — and the tent was nicer than anything we’d have bought.',
    name: 'Maya R.',
    trip: 'Weekend Camper · Shenandoah',
  },
  {
    quote:
      'Returned everything covered in mud and nobody blinked. That alone is worth it. The sleeping bags were actually warm, too.',
    name: 'Daniel K.',
    trip: 'Day Hiker · Mt. Tam',
  },
  {
    quote:
      'Took my kids and their friends car camping with the Basecamp kit. Delivery, setup tips, the lanterns — it just worked.',
    name: 'Priya S.',
    trip: 'Basecamp Crew · Big Sur',
  },
]

export function Testimonials() {
  return (
    <section
      aria-labelledby="testimonials-title"
      className="border-y border-border bg-muted/50 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading
          id="testimonials-title"
          eyebrow="From the trail"
          title="Weekends, well spent."
        />
        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <li key={t.name}>
              <Reveal delay={i * 100} className="h-full">
                <figure className="flex h-full flex-col rounded-2xl border border-border bg-card p-8">
                  <div className="flex gap-1 text-primary" aria-label="Rated 5 out of 5">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className="size-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <blockquote className="mt-6 flex-1 font-serif text-xl leading-relaxed">
                    {`“${t.quote}”`}
                  </blockquote>
                  <figcaption className="mt-8 flex items-center gap-3 border-t border-border pt-6">
                    <span
                      aria-hidden="true"
                      className="flex size-10 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground"
                    >
                      {t.name[0]}
                    </span>
                    <span className="flex flex-col">
                      <span className="font-semibold">{t.name}</span>
                      <span className="text-sm text-muted-foreground">{t.trip}</span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
