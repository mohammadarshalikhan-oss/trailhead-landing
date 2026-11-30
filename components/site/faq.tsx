import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const faqs = [
  {
    q: 'What’s your cancellation policy?',
    a: 'Cancel for free up to 72 hours before pick-up for a full refund. Inside 72 hours, we’ll convert your payment into a credit you can use any time in the next 12 months. Weather cancellations are always free.',
  },
  {
    q: 'What happens if I damage the gear?',
    a: 'Normal wear — dirt, small scuffs, a snapped tent stake — is covered and costs you nothing. For bigger damage like torn fabric or broken poles, we charge only the repair cost, capped at $75 per item. Just tell us what happened when you return it.',
  },
  {
    q: 'Do you deliver?',
    a: 'Yes. Weekend Camper and Basecamp Crew kits include free Friday delivery and Monday pickup within 25 miles of our shop. For Day Hiker kits or longer distances, delivery is a flat $15 each way.',
  },
  {
    q: 'Is the gear clean when I get it?',
    a: 'Always. Sleeping bags are professionally laundered, tents are aired and inspected, and cook sets are sanitized between every rental.',
  },
]

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-16 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 md:px-8 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeading
          id="faq-title"
          eyebrow="FAQ"
          title="Questions before the trail?"
          description="Still unsure about something? Our gear guides answer the phone seven days a week."
        />
        <Reveal delay={100}>
          <Accordion className="border-t border-border">
            {faqs.map((f) => (
              <AccordionItem key={f.q} value={f.q} className="border-b border-border">
                <AccordionTrigger className="py-6 font-serif text-xl font-semibold hover:no-underline md:text-2xl">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-base leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  )
}
