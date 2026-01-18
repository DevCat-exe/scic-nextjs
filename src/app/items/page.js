'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { isAuthenticated } from '@/lib/auth';
import LoadingSkeleton from '@/components/LoadingSkeleton';

export default function Items() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const API_BASE_URL = process.env.NODE_ENV === 'production' 
        ? 'https://scic-nextjs-server.vercel.app' 
        : 'http://localhost:3001';
      const response = await fetch(`${API_BASE_URL}/api/items`);
      if (!response.ok) {
        throw new Error('Failed to fetch items');
      }
      const data = await response.json();
      setItems(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-2 border-zinc-300 border-t-zinc-900 rounded-full animate-spin mb-4"></div>
          <div className="text-zinc-600">Loading products...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-zinc-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-zinc-400 text-4xl mb-4">!</div>
          <div className="text-zinc-600 text-lg mb-4">Error: {error}</div>
          <button 
            onClick={fetchItems}
            className="bg-zinc-900 text-white px-6 py-2 rounded-lg hover:bg-zinc-800 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-light text-zinc-900 mb-2">Products</h1>
            <p className="text-zinc-600">Our collection of premium items</p>
          </div>
          {isAuthenticated() && (
            <Link
              href="/items/add"
              className="bg-zinc-900 text-white px-6 py-3 rounded-lg hover:bg-zinc-800 transition-colors"
            >
              Add Item
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div key={item.id} className="bg-white border border-zinc-200 rounded-lg overflow-hidden hover:shadow-sm transition-shadow">
              <div className="relative">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-48 object-cover"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400';
                  }}
                />
                {item.inStock && (
                  <div className="absolute top-3 right-3 bg-white text-zinc-700 px-2 py-1 rounded text-xs font-medium">
                    In Stock
                  </div>
                )}
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-medium text-zinc-900 flex-1">
                    {item.name}
                  </h3>
                  {item.rating && (
                    <div className="flex items-center ml-2">
                      <span className="text-zinc-400 text-sm">★</span>
                      <span className="text-zinc-600 text-sm ml-1">{item.rating}</span>
                    </div>
                  )}
                </div>
                <p className="text-zinc-600 mb-4 line-clamp-2 text-sm">
                  {item.description}
                </p>
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-xl font-light text-zinc-900">
                      ${item.price}
                    </span>
                  </div>
                  <Link
                    href={`/items/${item.id}`}
                    className="border border-zinc-300 text-zinc-700 px-4 py-2 rounded-lg hover:bg-zinc-50 transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {!loading && items.length === 0 && (
          <div className="text-center py-20">
            <div className="text-zinc-400 text-5xl mb-4">□</div>
            <h3 className="text-xl font-medium text-zinc-900 mb-2">No items available</h3>
            <p className="text-zinc-600 mb-6">Check back later for products</p>
            {isAuthenticated() && (
              <Link
                href="/items/add"
                className="bg-zinc-900 text-white px-6 py-3 rounded-lg hover:bg-zinc-800 transition-colors"
              >
                Add First Item
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}