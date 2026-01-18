import Link from 'next/link';

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-zinc-50 py-20 md:py-32">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-light tracking-tight text-zinc-900 mb-6">
            SCIC Store
          </h1>
          <p className="text-lg md:text-xl text-zinc-600 mb-8 max-w-2xl mx-auto">
            Premium products with exceptional quality. Discover our curated collection.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/items"
              className="bg-zinc-900 text-white px-8 py-3 rounded-lg hover:bg-zinc-800 transition-colors"
            >
              Browse Items
            </Link>
            <Link
              href="/login"
              className="border border-zinc-300 text-zinc-700 px-8 py-3 rounded-lg hover:bg-zinc-50 transition-colors"
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-light text-zinc-900 mb-4">Why Choose Us</h2>
            <p className="text-zinc-600">Experience quality and service you can trust</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-zinc-100 rounded-lg flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-zinc-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-zinc-900 mb-2">Free Shipping</h3>
              <p className="text-zinc-600 text-sm">On orders over $50</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-zinc-100 rounded-lg flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-zinc-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-zinc-900 mb-2">Quality Guaranteed</h3>
              <p className="text-zinc-600 text-sm">Premium curated products</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-zinc-100 rounded-lg flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-zinc-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-zinc-900 mb-2">Secure Shopping</h3>
              <p className="text-zinc-600 text-sm">Protected transactions</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-zinc-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-light text-zinc-900 mb-4">Shop by Category</h2>
            <p className="text-zinc-600">Find what you're looking for</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link href="/items" className="bg-white p-8 border border-zinc-200 hover:border-zinc-300 transition-colors">
              <div className="w-12 h-12 bg-zinc-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-zinc-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-zinc-900 mb-1">Electronics</h3>
              <p className="text-zinc-600 text-sm">Laptops and computers</p>
            </Link>
            <Link href="/items" className="bg-white p-8 border border-zinc-200 hover:border-zinc-300 transition-colors">
              <div className="w-12 h-12 bg-zinc-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-zinc-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-zinc-900 mb-1">Accessories</h3>
              <p className="text-zinc-600 text-sm">Essential tech gear</p>
            </Link>
            <Link href="/items" className="bg-white p-8 border border-zinc-200 hover:border-zinc-300 transition-colors">
              <div className="w-12 h-12 bg-zinc-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-zinc-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-zinc-900 mb-1">Gadgets</h3>
              <p className="text-zinc-600 text-sm">Latest tech innovations</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-light text-zinc-900 mb-4">Customer Reviews</h2>
            <p className="text-zinc-600">What our customers say</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-zinc-50 p-6">
              <div className="flex mb-3">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-zinc-400 text-sm">★</span>
                ))}
              </div>
              <p className="text-zinc-700 mb-4">"Great products and amazing customer service. Quality exceeded expectations."</p>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-zinc-200 rounded-full flex items-center justify-center text-zinc-600 text-sm font-medium mr-3">
                  SJ
                </div>
                <div>
                  <p className="font-medium text-zinc-900">Sarah Johnson</p>
                  <p className="text-zinc-600 text-sm">Verified Buyer</p>
                </div>
              </div>
            </div>
            <div className="bg-zinc-50 p-6">
              <div className="flex mb-3">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-zinc-400 text-sm">★</span>
                ))}
              </div>
              <p className="text-zinc-700 mb-4">"Fast shipping and quality items. Highly recommend. Will definitely shop again."</p>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-zinc-200 rounded-full flex items-center justify-center text-zinc-600 text-sm font-medium mr-3">
                  MR
                </div>
                <div>
                  <p className="font-medium text-zinc-900">Mike Rodriguez</p>
                  <p className="text-zinc-600 text-sm">Verified Buyer</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-zinc-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-light text-zinc-900 mb-12">Our Impact</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-light text-zinc-900 mb-2">1000+</div>
              <div className="text-zinc-600 text-sm">Products</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-light text-zinc-900 mb-2">5000+</div>
              <div className="text-zinc-600 text-sm">Customers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-light text-zinc-900 mb-2">4.8</div>
              <div className="text-zinc-600 text-sm">Rating</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-light text-zinc-900 mb-2">24/7</div>
              <div className="text-zinc-600 text-sm">Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-light text-zinc-900 mb-4">Stay Updated</h2>
          <p className="text-zinc-600 mb-8">Get the latest deals and updates</p>
          <div className="flex gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-500 transition-colors"
            />
            <button className="bg-zinc-900 text-white px-6 py-3 rounded-lg hover:bg-zinc-800 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-zinc-900 text-zinc-100">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-light mb-4">Ready to Start Shopping?</h2>
          <p className="text-zinc-400 mb-8">Join thousands of satisfied customers today</p>
          <Link
            href="/items"
            className="bg-white text-zinc-900 px-8 py-3 rounded-lg hover:bg-zinc-100 transition-colors inline-block"
          >
            Shop Now
          </Link>
        </div>
      </section>
    </div>
  );
}