import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Star, ShoppingCart } from 'lucide-react'

const mangoes = [
  {
    name: 'Alphonso',
    description: 'The king of mangoes with unmatched sweetness and aroma',
    price: 24.99,
    image: 'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=600&h=400&fit=crop',
    rating: 5,
    origin: 'India',
    badge: 'Premium'
  },
  {
    name: 'Ataulfo',
    description: 'Creamy, sweet, and rich with a smooth texture',
    price: 18.99,
    image: 'https://images.unsplash.com/photo-1605256777349-43650cf25fa3?w=600&h=400&fit=crop',
    rating: 5,
    origin: 'Mexico',
    badge: 'Bestseller'
  },
  {
    name: 'Kent',
    description: 'Large, sweet, and juicy with minimal fiber',
    price: 21.99,
    image: 'https://images.unsplash.com/photo-1591073113125-e46713c829ed?w=600&h=400&fit=crop',
    rating: 4.5,
    origin: 'Ecuador',
    badge: null
  },
  {
    name: 'Tommy Atkins',
    description: 'Firm, mildly sweet with vibrant red skin',
    price: 15.99,
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=600&h=400&fit=crop',
    rating: 4,
    origin: 'Brazil',
    badge: null
  },
  {
    name: 'Keitt',
    description: 'Sweet and fruity with green skin even when ripe',
    price: 19.99,
    image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600&h=400&fit=crop',
    rating: 4.5,
    origin: 'Florida',
    badge: null
  },
  {
    name: 'Manila',
    description: 'Small, sweet, and intensely flavored',
    price: 16.99,
    image: 'https://images.unsplash.com/photo-1628249602817-0064e97eb706?w=600&h=400&fit=crop',
    rating: 5,
    origin: 'Philippines',
    badge: 'New'
  }
]

export function FeaturedMangoes() {
  return (
    <section id="varieties" className="container mx-auto px-4 py-20 bg-white">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 font-serif mb-4">
          Our Mango Collection
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Explore our carefully curated selection of the world's most delicious mango varieties
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {mangoes.map((mango) => (
          <Card key={mango.name} className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <div className="relative">
              <img
                src={mango.image}
                alt={mango.name}
                className="w-full h-64 object-cover"
              />
              {mango.badge && (
                <Badge className="absolute top-4 right-4 bg-amber-600 hover:bg-amber-700">
                  {mango.badge}
                </Badge>
              )}
            </div>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-2xl font-serif">{mango.name}</CardTitle>
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  <span className="text-sm font-semibold">{mango.rating}</span>
                </div>
              </div>
              <CardDescription className="text-sm text-gray-500">
                Origin: {mango.origin}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">{mango.description}</p>
              <div className="mt-4">
                <span className="text-3xl font-bold text-gray-900">${mango.price}</span>
                <span className="text-gray-500"> / lb</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-amber-600 hover:bg-amber-700">
                <ShoppingCart className="mr-2 h-4 w-4" />
                Add to Cart
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  )
}
