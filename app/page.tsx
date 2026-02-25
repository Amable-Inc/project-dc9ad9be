import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { FeaturedMangoes } from '@/components/featured-mangoes'
import { Benefits } from '@/components/benefits'
import { Testimonials } from '@/components/testimonials'
import { Newsletter } from '@/components/newsletter'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
      <Header />
      <Hero />
      <FeaturedMangoes />
      <Benefits />
      <Testimonials />
      <Newsletter />
      <Footer />
    </main>
  )
}
