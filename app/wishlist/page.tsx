'use client';

import { useState } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';

// Mock wishlist data
const initialWishlist = [
  {
    id: 1,
    name: "ADISA Laptop Backpack 31 Ltrs",
    price: 369,
    originalPrice: 1799,
    discount: 79,
    seller: "Amazon",
    image: "https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=300"
  },
  {
    id: 2,
    name: "realme NARZO 70 Turbo 5G",
    price: 14499,
    originalPrice: 19999,
    discount: 27,
    seller: "Amazon",
    image: "https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg?auto=compress&cs=tinysrgb&w=300"
  }
];

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState(initialWishlist);

  const removeFromWishlist = (id: number) => {
    setWishlist(wishlist.filter(item => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">My Wishlist</h1>
          <p className="text-xl">Keep track of your favorite products</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {wishlist.length === 0 ? (
          <div className="text-center py-16">
            <Heart className="h-24 w-24 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-600 mb-2">Your wishlist is empty</h2>
            <p className="text-gray-500">Start adding products you love to your wishlist</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {wishlist.map((item) => (
              <Card key={item.id} className="group hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <div className="relative mb-4">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-full h-48 object-cover rounded-lg"
                    />
                    <Badge className="absolute top-2 left-2 bg-blue-600">
                      {item.discount}% OFF
                    </Badge>
                    <Button
                      size="sm"
                      variant="outline"
                      className="absolute top-2 right-2 p-2 bg-white/90 hover:bg-red-50"
                      onClick={() => removeFromWishlist(item.id)}
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </div>
                  
                  <div className="mb-4">
                    <span className="text-sm text-gray-500">{item.seller}</span>
                    <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{item.name}</h3>
                    
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-lg font-bold text-gray-900">₹ {item.price}</span>
                      <span className="text-sm text-gray-500 line-through">₹ {item.originalPrice}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1 bg-purple-600 hover:bg-purple-700">
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Add to Cart
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}