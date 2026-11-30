'use client'

import { Check } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

type Duration = 'weekend' | 'week'

const tiers = [
  {
    name: 'Day Hiker',
    description: 'Light and fast for big day hikes.',
    price: { weekend: 39, week: 79 },
    features: ['35L daypack', 'Trekking poles', 'Water filter', 'Headlamp + first-aid kit'],
  },
  {
    name: 'Weekend Camper',
    description: 'Our most popular overnight kit for two.',
    price: { weekend: 89, week: 179 },
    featured: true,
    features: [
      '2-person backpacking tent',
      '2 sleeping bags + pads',
      '2 × 55L backpacks',
      'Stove, fuel & cook set',
      'Free Friday delivery',
    ],
  },
  {
    name: 'Basecamp Crew',
    description: 'Car camping for families and friend groups.',
    price: { weekend: 189, week: 379 },
    features: [
      '6-person cabin tent',
      'Up to 6 sleeping bags + pads',
      'Two-burner camp kitchen',
      'Chairs, table & lanterns',
      'Free delivery & pickup',
    ],
  },
]

export function Pricing() {
  const [duration, setDuration] = useState<Duration>('weekend')

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="scroll-mt-16 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading
          id="pricing-title"
          eyebrow="Pricing"
          title="Simple kits. Honest prices."
          description="Every kit includes cleaning, damage coverage for normal wear, and a 24/7 trail hotline."
          align="center"
        />

        <Reveal className="mt-10 flex justify-center">
          <Tabs value={duration} onValueChange={(v) => setDuration(v as Duration)}>
            <TabsList className="h-11! rounded-full border border-border bg-muted p-1">
              <TabsTrigger
                value="weekend"
                className="rounded-full px-5 data-active:bg-primary! data-active:text-primary-foreground!"
              >
                Weekend
              </TabsTrigger>
              <TabsTrigger
                value="week"
                className="rounded-full px-5 data-active:bg-primary! data-active:text-primary-foreground!"
              >
                Week-long
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </Reveal>

        <ul className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
          {tiers.map((tier, i) => (
            <li key={tier.name}>
              <Reveal delay={i * 100} className="h-full">
                <div
                  className={cn(
                    'relative flex h-full flex-col rounded-3xl border p-8',
                    tier.featured
                      ? 'border-primary bg-forest text-forest-foreground shadow-2xl shadow-primary/20 lg:-my-4 lg:py-12'
                      : 'border-border bg-card',
                  )}
                >
                  {tier.featured && (
                    <span className="absolute -top-3.5 left-8 rounded-full bg-primary px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary-foreground">
                      Most popular
                    </span>
                  )}
                  <h3 className="font-serif text-2xl font-semibold">{tier.name}</h3>
                  <p
                    className={cn(
                      'mt-2',
                      tier.featured ? 'text-forest-foreground/80' : 'text-muted-foreground',
                    )}
                  >
                    {tier.description}
                  </p>
                  <p className="mt-8 flex items-baseline gap-2" aria-live="polite">
                    <span className="font-serif text-6xl font-semibold tracking-tight">
                      ${tier.price[duration]}
                    </span>
                    <span
                      className={cn(
                        'text-sm',
                        tier.featured ? 'text-forest-foreground/75' : 'text-muted-foreground',
                      )}
                    >
                      / {duration === 'weekend' ? 'Fri–Mon' : '7 days'}
                    </span>
                  </p>
                  <ul className="mt-8 flex flex-1 flex-col gap-3">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <Check className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    size="lg"
                    variant={tier.featured ? 'default' : 'outline'}
                    className="mt-10 h-12 rounded-full text-base font-semibold"
                  >
                    Reserve {tier.name}
                  </Button>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
