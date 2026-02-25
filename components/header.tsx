'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Menu, X, ShoppingCart } from 'lucide-react'

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-amber-100">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="text-3xl">🥭</div>
            <span className="text-2xl font-bold text-amber-600 font-serif">Mango Paradise</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-700 hover:text-amber-600 transition-colors">Home</a>
            <a href="#varieties" className="text-gray-700 hover:text-amber-600 transition-colors">Varieties</a>
            <a href="#benefits" className="text-gray-700 hover:text-amber-600 transition-colors">Benefits</a>
            <a href="#testimonials" className="text-gray-700 hover:text-amber-600 transition-colors">Testimonials</a>
            <Button className="bg-amber-600 hover:bg-amber-700">
              <ShoppingCart className="mr-2 h-4 w-4" />
              Cart (0)
            </Button>
          </div>

          <button
            className="md:hidden text-gray-700"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3">
            <a href="#home" className="block text-gray-700 hover:text-amber-600 transition-colors">Home</a>
            <a href="#varieties" className="block text-gray-700 hover:text-amber-600 transition-colors">Varieties</a>
            <a href="#benefits" className="block text-gray-700 hover:text-amber-600 transition-colors">Benefits</a>
            <a href="#testimonials" className="block text-gray-700 hover:text-amber-600 transition-colors">Testimonials</a>
            <Button className="w-full bg-amber-600 hover:bg-amber-700">
              <ShoppingCart className="mr-2 h-4 w-4" />
              Cart (0)
            </Button>
          </div>
        )}
      </nav>
    </header>
  )
}
