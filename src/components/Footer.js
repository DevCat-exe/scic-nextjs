import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-zinc-900 text-zinc-400">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-8 h-8 bg-zinc-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-medium">S</span>
              </div>
              <span className="text-lg font-medium text-white">SCIC Store</span>
            </div>
            <p className="text-sm text-zinc-500 leading-relaxed">
              Your destination for quality products and exceptional service.
            </p>
          </div>
          
          <div>
            <h3 className="text-sm font-medium text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/items" className="text-sm hover:text-white transition-colors">
                  Items
                </Link>
              </li>
              <li>
                <Link href="/login" className="text-sm hover:text-white transition-colors">
                  Login
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-medium text-white mb-4">Categories</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm hover:text-white transition-colors">
                  Electronics
                </a>
              </li>
              <li>
                <a href="#" className="text-sm hover:text-white transition-colors">
                  Accessories
                </a>
              </li>
              <li>
                <a href="#" className="text-sm hover:text-white transition-colors">
                  Gadgets
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-medium text-white mb-4">Contact</h3>
            <div className="space-y-2">
              <p className="text-sm">info@scicstore.com</p>
              <p className="text-sm">(555) 123-4567</p>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-zinc-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-zinc-500 mb-4 md:mb-0">
              © 2026 SCIC Store. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}