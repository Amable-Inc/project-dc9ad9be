import { Card, CardContent } from '@/components/ui/card'
import { Heart, Shield, Leaf, Truck, Award, Sparkles } from 'lucide-react'

const benefits = [
  {
    icon: Heart,
    title: 'Rich in Nutrients',
    description: 'Packed with vitamins A, C, and essential antioxidants for your health'
  },
  {
    icon: Shield,
    title: 'Quality Guaranteed',
    description: 'Every mango is hand-inspected to ensure premium quality'
  },
  {
    icon: Leaf,
    title: '100% Organic',
    description: 'Grown without pesticides or harmful chemicals'
  },
  {
    icon: Truck,
    title: 'Fast Delivery',
    description: 'Fresh mangoes delivered to your door within 48 hours'
  },
  {
    icon: Award,
    title: 'Award Winning',
    description: 'Recognized for excellence in tropical fruit sourcing'
  },
  {
    icon: Sparkles,
    title: 'Peak Ripeness',
    description: 'Harvested at the perfect moment for maximum flavor'
  }
]

export function Benefits() {
  return (
    <section id="benefits" className="container mx-auto px-4 py-20 bg-gradient-to-b from-amber-50 to-white">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 font-serif mb-4">
          Why Choose Our Mangoes?
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          We're committed to bringing you the finest mangoes with exceptional service
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {benefits.map((benefit) => {
          const Icon = benefit.icon
          return (
            <Card key={benefit.title} className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="pt-8">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="p-4 bg-amber-100 rounded-full">
                    <Icon className="h-8 w-8 text-amber-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </section>
  )
}
