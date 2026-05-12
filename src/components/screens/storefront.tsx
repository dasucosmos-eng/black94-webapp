'use client';

import { useState } from 'react';
import { Search, ShoppingBag, Star, Heart } from 'lucide-react';
import { products, formatNumber, type Product } from '@/lib/mock-data';

const categories = ['All', 'Technology', 'Design', 'Education', 'Music', 'Health', 'Finance'];

function ProductCard({ product }: { product: Product }) {
  const [liked, setLiked] = useState(false);

  const categoryColors: Record<string, string> = {
    Technology: 'from-blue-600 to-purple-600',
    Design: 'from-pink-600 to-orange-500',
    Education: 'from-green-600 to-teal-500',
    Music: 'from-purple-600 to-pink-500',
    Health: 'from-orange-500 to-red-500',
    Finance: 'from-yellow-600 to-green-500',
  };

  return (
    <div className="rounded-2xl overflow-hidden bg-zinc-900 border border-white/[0.06] hover:border-white/[0.1] transition-all group cursor-pointer">
      <div className={`aspect-square bg-gradient-to-br ${categoryColors[product.category] || 'from-gray-600 to-gray-800'} flex items-center justify-center relative`}>
        <ShoppingBag className="w-12 h-12 text-white/30 group-hover:scale-110 transition-transform" />
        {product.originalPrice && (
          <span className="absolute top-2 left-2 bg-red-500 text-white text-[11px] font-bold px-2 py-0.5 rounded-full">
            -{Math.round((1 - product.price / product.originalPrice) * 100)}%
          </span>
        )}
        <button
          onClick={(e) => { e.stopPropagation(); setLiked(!liked); }}
          className="absolute top-2 right-2 p-1.5 rounded-full bg-black/30 hover:bg-black/50 transition-colors"
        >
          <Heart className={`w-4 h-4 ${liked ? 'text-red-500 fill-red-500' : 'text-white'}`} />
        </button>
      </div>
      <div className="p-3">
        <h3 className="font-bold text-[14px] text-gray-200 truncate">{product.name}</h3>
        <p className="text-gray-500 text-[12px] mt-0.5 truncate">{product.description}</p>
        <div className="flex items-center gap-1 mt-1">
          <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
          <span className="text-[13px] text-gray-400">{product.rating}</span>
          <span className="text-gray-600 text-[12px]">·</span>
          <span className="text-[12px] text-gray-500">{formatNumber(product.soldCount)} sold</span>
        </div>
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-[16px] text-gray-200">${product.price}</span>
            {product.originalPrice && (
              <span className="text-[13px] text-gray-500 line-through">${product.originalPrice}</span>
            )}
          </div>
          <button className="px-3 py-1 rounded-full bg-[#1d9bf0] text-white text-[12px] font-bold hover:bg-blue-500 transition-colors">
            Buy
          </button>
        </div>
      </div>
    </div>
  );
}

export function StorefrontScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts = products.filter((p) => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-full">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-black/80 backdrop-blur-md border-b border-white/[0.06] px-4 py-3">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#1d9bf0]" />
            <h1 className="text-xl font-bold text-gray-200">Store</h1>
          </div>
          <button className="relative p-2 rounded-full hover:bg-white/[0.06] transition-colors">
            <ShoppingBag className="w-5 h-5 text-gray-300" />
            <span className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 rounded-full bg-[#1d9bf0] text-white text-[10px] font-bold flex items-center justify-center">
              3
            </span>
          </button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products..."
            className="w-full bg-zinc-900 text-gray-200 placeholder-gray-500 rounded-full pl-10 pr-4 py-2 text-[14px] outline-none border border-white/[0.06] focus:border-[#1d9bf0] transition-all"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="flex gap-2 px-3 py-3 overflow-x-auto no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-[14px] font-semibold whitespace-nowrap transition-all shrink-0 ${
              activeCategory === cat
                ? 'bg-white text-black'
                : 'bg-zinc-900 text-gray-400 hover:bg-zinc-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="px-3 pb-4">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-gray-500">
            <ShoppingBag className="w-12 h-12 mb-3 opacity-50" />
            <p className="text-lg">No products found</p>
            <p className="text-sm text-gray-600 mt-1">Try a different search or category</p>
          </div>
        )}
      </div>
    </div>
  );
}
