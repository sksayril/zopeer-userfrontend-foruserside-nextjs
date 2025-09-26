'use client';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ProductGrid from '@/components/sections/ProductGrid';
import { getProductsByCategory } from '@/data/products';

export default function ElectronicsPage() {
  const electronicsProducts = getProductsByCategory('electronics');

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Electronics</h1>
          <p className="text-xl">Discover the latest gadgets and tech accessories</p>
        </div>
      </div>

      <ProductGrid title="Featured Electronics" products={electronicsProducts} />
      
      <Footer />
    </div>
  );
}