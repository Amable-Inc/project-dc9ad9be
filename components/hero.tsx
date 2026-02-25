import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export function Hero() {
  return (
    <section id="home" className="container mx-auto px-4 py-20 md:py-32">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="inline-block px-4 py-2 bg-amber-100 rounded-full text-amber-800 text-sm font-semibold">
            🌟 Fresh from the tropics
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 font-serif leading-tight">
            The World's Finest
            <span className="text-amber-600"> Mangoes</span>
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Experience the sweet, succulent taste of premium mangoes sourced from the best tropical orchards. Hand-picked at peak ripeness and delivered fresh to your door.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-amber-600 hover:bg-amber-700 text-lg">
              Shop Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-amber-600 text-amber-600 hover:bg-amber-50 text-lg">
              Learn More
            </Button>
          </div>
          <div className="flex items-center gap-8 pt-4">
            <div>
              <div className="text-3xl font-bold text-gray-900">500+</div>
              <div className="text-sm text-gray-600">Happy Customers</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gray-900">12+</div>
              <div className="text-sm text-gray-600">Mango Varieties</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gray-900">100%</div>
              <div className="text-sm text-gray-600">Organic</div>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-orange-500 rounded-3xl transform rotate-6"></div>
          <img
            src="https://images.unsplash.com/photo-1553279768-865429fa0078?w=800&h=800&fit=crop"
            alt="Fresh ripe mangoes"
            className="relative rounded-3xl shadow-2xl w-full h-auto object-cover"
          />
        </div>
      </div>
    </section>
  )
}
