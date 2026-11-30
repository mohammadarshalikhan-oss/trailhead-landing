import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const categories = [
  {
    name: 'Tents',
    detail: '1–6 person shelters',
    from: '$24',
    image: '/images/tents.png',
    alt: 'Olive backpacking tent pitched in a pine forest clearing',
  },
  {
    name: 'Backpacks',
    detail: '35L daypacks to 70L haulers',
    from: '$14',
    image: '/images/backpacks.png',
    alt: 'Rust-orange hiking backpack resting against a granite boulder',
  },
  {
    name: 'Sleeping Bags',
    detail: 'Rated from 15°F to 40°F',
    from: '$16',
    image: '/images/sleeping-bags.png',
    alt: 'Two down sleeping bags laid out in an open tent doorway',
  },
  {
    name: 'Cooking Kits',
    detail: 'Stove, fuel, pots & mugs',
    from: '$12',
    image: '/images/cooking-kits.png',
    alt: 'Camp stove with a steaming pot and enamel mugs on a flat rock',
  },
]

export function GearCategories() {
  return (
    <section id="gear" aria-labelledby="gear-title" className="scroll-mt-16 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            id="gear-title"
            eyebrow="The gear"
            title="Everything you need, nothing you don't."
            description="Every item is inspected, cleaned, and repaired between trips by people who actually camp."
          />
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat, i) => (
            <li key={cat.name}>
              <Reveal delay={i * 100}>
                <a
                  href="#pricing"
                  className="group relative block aspect-[3/4] overflow-hidden rounded-2xl bg-forest text-forest-foreground outline-none focus-visible:ring-4 focus-visible:ring-ring/60"
                >
                  <Image
                    src={cat.image}
                    alt={cat.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:transition-none"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-forest/95 via-forest/30 to-transparent transition-opacity duration-500 group-hover:from-forest"
                  />
                  <span className="absolute top-4 right-4 flex size-10 items-center justify-center rounded-full bg-primary text-primary-foreground opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:rotate-0 -rotate-45 group-focus-visible:opacity-100">
                    <ArrowUpRight className="size-5" aria-hidden="true" />
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-6 transition-transform duration-500 group-hover:-translate-y-1">
                    <h3 className="font-serif text-3xl font-semibold">{cat.name}</h3>
                    <p className="mt-1 text-sm text-forest-foreground/80">{cat.detail}</p>
                    <p className="mt-4 text-sm">
                      From <span className="font-semibold text-primary">{cat.from}</span> / trip
                    </p>
                  </div>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
