'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

export default function ItemDetails() {
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const params = useParams();
  const router = useRouter();

  useEffect(() => {
    if (params.id) {
      fetchItem(params.id);
    }
  }, [params.id]);

  const fetchItem = async (id) => {
    try {
      const API_BASE_URL = process.env.NODE_ENV === 'production' 
        ? 'https://scic-nextjs-server.vercel.app' 
        : 'http://localhost:3001';
      const response = await fetch(`${API_BASE_URL}/api/items/${id}`);
      if (!response.ok) {
        throw new Error('Item not found');
      }
      const data = await response.json();
      setItem(data);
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
          <div className="text-zinc-600">Loading product details...</div>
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
          <Link
            href="/items"
            className="bg-zinc-900 text-white px-6 py-3 rounded-lg hover:bg-zinc-800 transition-colors inline-block"
          >
            Back to Items
          </Link>
        </div>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="min-h-screen bg-zinc-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-zinc-400 text-5xl mb-4">□</div>
          <div className="text-zinc-600 text-xl mb-4">Item not found</div>
          <Link
            href="/items"
            className="bg-zinc-900 text-white px-6 py-3 rounded-lg hover:bg-zinc-800 transition-colors inline-block"
          >
            Back to Items
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <nav className="mb-8">
          <Link
            href="/items"
            className="inline-flex items-center text-zinc-600 hover:text-zinc-900 transition-colors"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Items
          </Link>
        </nav>

        <div className="bg-white border border-zinc-200 rounded-lg overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/2 bg-zinc-50 p-8">
              <div className="relative">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-96 object-cover rounded-lg"
                />
                {item.inStock && (
                  <div className="absolute top-4 right-4 bg-white text-zinc-700 px-3 py-1 rounded text-sm font-medium border border-zinc-200">
                    In Stock
                  </div>
                )}
              </div>
            </div>
            <div className="md:w-1/2 p-8">
              <div className="mb-6">
                <span className="inline-block bg-zinc-100 text-zinc-600 text-xs font-medium px-3 py-1 rounded mb-4">
                  {item.category}
                </span>
                <h1 className="text-3xl font-light text-zinc-900 mb-4">
                  {item.name}
                </h1>
              </div>
              
              <div className="mb-8">
                <div className="flex items-baseline">
                  <span className="text-3xl font-light text-zinc-900">
                    ${item.price}
                  </span>
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-lg font-medium text-zinc-900 mb-3">Description</h2>
                <p className="text-zinc-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-lg font-medium text-zinc-900 mb-4">Product Details</h2>
                <dl className="space-y-3 bg-zinc-50 rounded-lg p-4">
                  <div className="flex justify-between">
                    <dt className="text-zinc-600">Product ID</dt>
                    <dd className="text-zinc-900 font-mono text-sm">#{item.id.toString().padStart(6, '0')}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-zinc-600">Price</dt>
                    <dd className="text-zinc-900">${item.price}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-zinc-600">Availability</dt>
                    <dd className="text-zinc-900">In Stock</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-zinc-600">Shipping</dt>
                    <dd className="text-zinc-900">Free delivery</dd>
                  </div>
                </dl>
              </div>

              <div className="flex space-x-3">
                <button className="flex-1 bg-zinc-900 text-white py-3 px-6 rounded-lg hover:bg-zinc-800 transition-colors">
                  Add to Cart
                </button>
                <button className="flex-1 border border-zinc-300 text-zinc-700 py-3 px-6 rounded-lg hover:bg-zinc-50 transition-colors">
                  Save for Later
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 bg-white border border-zinc-200 rounded-lg p-8">
          <h2 className="text-2xl font-light text-zinc-900 mb-6">Customer Reviews</h2>
          <div className="space-y-6">
            <div className="border-b border-zinc-200 pb-6">
              <div className="flex items-center mb-2">
                <div className="flex text-zinc-400 text-sm">
                  <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                </div>
                <span className="ml-2 text-sm text-zinc-600">Verified Purchase</span>
              </div>
              <p className="text-zinc-700 mb-2">Great product! Exactly as described and fast shipping.</p>
              <p className="text-sm text-zinc-500">- John D.</p>
            </div>
            <div className="border-b border-zinc-200 pb-6">
              <div className="flex items-center mb-2">
                <div className="flex text-zinc-400 text-sm">
                  <span>★</span><span>★</span><span>★</span><span>★</span><span>☆</span>
                </div>
                <span className="ml-2 text-sm text-zinc-600">Verified Purchase</span>
              </div>
              <p className="text-zinc-700 mb-2">Good quality overall. Minor issue with packaging but product is excellent.</p>
              <p className="text-sm text-zinc-500">- Sarah M.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}