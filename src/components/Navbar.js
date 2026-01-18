'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="bg-white border-b border-zinc-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center">
                <span className="text-white font-medium">S</span>
              </div>
              <span className="text-lg font-medium text-zinc-900">
                SCIC Store
              </span>
            </Link>
          </div>
          
          <div className="flex items-center space-x-1">
            <Link
              href="/"
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                pathname === '/'
                  ? 'bg-zinc-100 text-zinc-900'
                  : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50'
              }`}
            >
              Home
            </Link>
            <Link
              href="/items"
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                pathname === '/items' || pathname.startsWith('/items/')
                  ? 'bg-zinc-100 text-zinc-900'
                  : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50'
              }`}
            >
              Items
            </Link>
            <Link
              href="/login"
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                pathname === '/login'
                  ? 'bg-zinc-100 text-zinc-900'
                  : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50'
              }`}
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}