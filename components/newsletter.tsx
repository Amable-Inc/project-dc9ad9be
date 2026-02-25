import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export function Newsletter() {
  return (
    <section className="container mx-auto px-4 py-20">
      <div className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-3xl p-12 md:p-16 text-center">
        <div className="max-w-2xl mx-auto space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold text-white font-serif">
            Get 15% Off Your First Order
          </h2>
          <p className="text-xl text-amber-50">
            Subscribe to our newsletter for exclusive offers, mango recipes, and seasonal updates
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              className="bg-white border-none text-gray-900 placeholder:text-gray-500 h-12"
            />
            <Button size="lg" className="bg-gray-900 hover:bg-gray-800 text-white h-12">
              Subscribe
            </Button>
          </div>
          <p className="text-sm text-amber-100">
            No spam, unsubscribe anytime. We respect your privacy.
          </p>
        </div>
      </div>
    </section>
  )
}
