'use client';

import { useState } from 'react';
import { Search, User, Heart, ShoppingCart, Menu, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Link from 'next/link';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      {/* Top Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-500 text-white py-2 px-4">
        <div className="container mx-auto flex flex-wrap justify-between items-center text-sm">
          <span>Welcome ZHOPPER APP - INDIA</span>
          <div className="flex gap-4">
            <span className="flex items-center gap-1">📱 Track Your Wishlist</span>
            <span className="flex items-center gap-1">✉️ info@zhopper.app</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-purple-600">
              zhopper
            </Link>
            
            <div className="flex-1 max-w-xl mx-8">
              <div className="relative">
                <Input 
                  type="text" 
                  placeholder="Keyword here..." 
                  className="w-full pr-12 h-12 rounded-l-lg"
                />
                <Button className="absolute right-0 top-0 h-12 px-6 rounded-l-none rounded-r-lg bg-purple-600 hover:bg-purple-700">
                  <Search className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <Link href="/login" className="flex flex-col items-center text-sm text-gray-600 hover:text-purple-600 cursor-pointer">
                <User className="h-5 w-5" />
                <span>Login</span>
              </Link>
              <Link href="/wishlist" className="flex flex-col items-center text-sm text-gray-600 hover:text-purple-600 cursor-pointer">
                <Heart className="h-5 w-5" />
                <span>Wish List</span>
              </Link>
              <Link href="/cart" className="flex flex-col items-center text-sm text-gray-600 hover:text-purple-600 cursor-pointer">
                <ShoppingCart className="h-5 w-5" />
                <span>My cart</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="border-t">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between">
              <div className="flex space-x-8 py-4">
                <Link href="/" className="text-gray-700 hover:text-purple-600 font-medium">Home</Link>
                <Link href="/offers" className="text-gray-700 hover:text-purple-600">Latest Offers</Link>
                <Link href="/trending" className="text-gray-700 hover:text-purple-600">Trending</Link>
                <div className="relative group">
                  <Link href="/categories" className="text-gray-700 hover:text-purple-600 flex items-center gap-1">
                    Categories <ChevronDown className="h-4 w-4" />
                  </Link>
                </div>
                <Link href="/upload" className="text-gray-700 hover:text-purple-600">Upload Products</Link>
                <div className="relative group">
                  <Link href="/about" className="text-gray-700 hover:text-purple-600 flex items-center gap-1">
                    About Us <ChevronDown className="h-4 w-4" />
                  </Link>
                </div>
              </div>
              <div className="flex items-center text-red-500 text-sm">
                🎯 Special up to 60% Off all item
              </div>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}