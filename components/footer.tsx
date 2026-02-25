export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="text-3xl">🥭</div>
              <span className="text-2xl font-bold text-amber-400 font-serif">Mango Paradise</span>
            </div>
            <p className="text-gray-400">
              Bringing you the finest tropical mangoes from around the world.
            </p>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4">Shop</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#varieties" className="hover:text-amber-400 transition-colors">All Varieties</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Best Sellers</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Gift Boxes</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Subscriptions</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4">About</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-amber-400 transition-colors">Our Story</a></li>
              <li><a href="#benefits" className="hover:text-amber-400 transition-colors">Health Benefits</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Sourcing</a></li>
              <li><a href="#testimonials" className="hover:text-amber-400 transition-colors">Reviews</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4">Contact</h3>
            <ul className="space-y-2 text-gray-400">
              <li>Email: hello@mangoparadise.com</li>
              <li>Phone: (555) 123-4567</li>
              <li className="pt-4 flex space-x-4">
                <a href="#" className="hover:text-amber-400 transition-colors">Facebook</a>
                <a href="#" className="hover:text-amber-400 transition-colors">Instagram</a>
                <a href="#" className="hover:text-amber-400 transition-colors">Twitter</a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Mango Paradise. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
