import { CtaBanner } from '@/components/site/cta-banner'
import { Faq } from '@/components/site/faq'
import { Footer } from '@/components/site/footer'
import { GearCategories } from '@/components/site/gear-categories'
import { Hero } from '@/components/site/hero'
import { HowItWorks } from '@/components/site/how-it-works'
import { Navbar } from '@/components/site/navbar'
import { Pricing } from '@/components/site/pricing'
import { Testimonials } from '@/components/site/testimonials'

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <GearCategories />
        <HowItWorks />
        <Pricing />
        <Testimonials />
        <Faq />
        <CtaBanner />
      </main>
      <Footer />
    </>
  )
}
