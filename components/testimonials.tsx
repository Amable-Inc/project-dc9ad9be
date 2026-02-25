import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Food Blogger',
    content: 'These are hands down the best mangoes I\'ve ever tasted! The Alphonso variety is absolutely divine. Sweet, juicy, and perfectly ripe when delivered.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
  },
  {
    name: 'Michael Chen',
    role: 'Chef',
    content: 'As a professional chef, I demand the highest quality ingredients. Mango Paradise delivers consistently excellent fruit that my customers love.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
  },
  {
    name: 'Emily Rodriguez',
    role: 'Nutrition Coach',
    content: 'I recommend these mangoes to all my clients. They\'re organic, nutrient-rich, and taste incredible. Plus, the delivery service is impeccable!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop'
  }
]

export function Testimonials() {
  return (
    <section id="testimonials" className="container mx-auto px-4 py-20 bg-white">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 font-serif mb-4">
          What Our Customers Say
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Join hundreds of happy customers who trust us for their mango needs
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((testimonial) => (
          <Card key={testimonial.name} className="border-2 border-amber-100 hover:border-amber-300 transition-colors duration-300">
            <CardContent className="pt-8">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">"{testimonial.content}"</p>
              <div className="flex items-center gap-4">
                <Avatar>
                  <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                  <AvatarFallback>{testimonial.name[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
