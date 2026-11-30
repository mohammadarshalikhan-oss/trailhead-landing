import { CalendarCheck, PackageOpen, Undo2 } from 'lucide-react'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const steps = [
  {
    icon: PackageOpen,
    title: 'Pick your gear',
    body: 'Choose a ready-made kit or build your own. We’ll size sleeping bags and packs to your trip and forecast.',
  },
  {
    icon: CalendarCheck,
    title: 'Pick it up Friday',
    body: 'Grab it from our trailhead shop after 3pm, or get it delivered to your door before the weekend starts.',
  },
  {
    icon: Undo2,
    title: 'Return it Monday',
    body: 'Drop it off muddy — no cleaning required. We handle the scrubbing, drying, and repairs.',
  },
]

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-title"
      className="scroll-mt-16 border-y border-border bg-muted/50 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading
          id="how-title"
          eyebrow="How it works"
          title="Three steps to the trail."
          align="center"
        />

        <ol className="mt-16 grid gap-6 md:grid-cols-3 md:gap-8">
          {steps.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 120} className="h-full">
                <div className="relative h-full rounded-2xl border border-border bg-card p-8">
                  <span
                    aria-hidden="true"
                    className="absolute top-6 right-8 font-serif text-7xl leading-none font-semibold text-primary/20"
                  >
                    {i + 1}
                  </span>
                  <span className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <step.icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 font-serif text-2xl font-semibold">
                    <span className="sr-only">Step {i + 1}: </span>
                    {step.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{step.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
