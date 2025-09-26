'use client';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/sections/HeroSection';
import CategoryCards from '@/components/sections/CategoryCards';
import DiscountSection from '@/components/sections/DiscountSection';
import ProductGrid from '@/components/sections/ProductGrid';
import GamingSection from '@/components/sections/GamingSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import { getFeaturedProducts } from '@/data/products';

export default function Home() {
  const featuredProducts = getFeaturedProducts();

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <CategoryCards />
      <DiscountSection />
      <ProductGrid title="Electronics" products={featuredProducts} />
      <GamingSection />
      <TestimonialsSection />
      <Footer />
    </div>
  );
}