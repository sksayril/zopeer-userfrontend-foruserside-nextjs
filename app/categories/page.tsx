'use client';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const categories = [
  {
    id: 1,
    name: "Electronics",
    description: "Latest gadgets, smartphones, laptops, and tech accessories",
    image: "https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=400",
    gradient: "from-blue-500 to-purple-600",
    href: "/categories/electronics"
  },
  {
    id: 2,
    name: "Fashion",
    description: "Trendy clothing, shoes, and fashion accessories for all",
    image: "https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=400",
    gradient: "from-pink-500 to-red-500",
    href: "/categories/fashion"
  },
  {
    id: 3,
    name: "Gaming",
    description: "Gaming consoles, controllers, and gaming accessories",
    image: "https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=400",
    gradient: "from-purple-500 to-indigo-600",
    href: "/categories/gaming"
  },
  {
    id: 4,
    name: "Home & Kitchen",
    description: "Home appliances, kitchen essentials, and decor items",
    image: "https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=400",
    gradient: "from-green-500 to-teal-600",
    href: "/categories/home-kitchen"
  },
  {
    id: 5,
    name: "Sports & Fitness",
    description: "Sports equipment, fitness gear, and outdoor accessories",
    image: "https://images.pexels.com/photos/416778/pexels-photo-416778.jpeg?auto=compress&cs=tinysrgb&w=400",
    gradient: "from-orange-500 to-yellow-500",
    href: "/categories/sports-fitness"
  },
  {
    id: 6,
    name: "Books & Media",
    description: "Books, magazines, movies, and educational content",
    image: "https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=400",
    gradient: "from-indigo-500 to-blue-600",
    href: "/categories/books-media"
  }
];

export default function CategoriesPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Shop by Categories</h1>
          <p className="text-gray-600 text-lg">Discover amazing deals across all product categories</p>
          <div className="w-20 h-1 bg-gradient-to-r from-pink-500 to-purple-500 mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => (
            <Card key={category.id} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
              <div className={`h-48 bg-gradient-to-br ${category.gradient} relative overflow-hidden`}>
                <img 
                  src={category.image} 
                  alt={category.name}
                  className="w-full h-full object-cover mix-blend-overlay opacity-80"
                />
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-2xl font-bold">{category.name}</h3>
                </div>
              </div>
              <CardContent className="p-6">
                <p className="text-gray-600 mb-4">{category.description}</p>
                <Button className="w-full group-hover:bg-purple-600 transition-colors">
                  Explore {category.name} <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}