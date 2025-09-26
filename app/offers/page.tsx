'use client';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, Tag, TrendingUp } from 'lucide-react';

const offers = [
  {
    id: 1,
    title: "Flash Sale - Electronics",
    description: "Up to 70% off on smartphones, laptops, and accessories",
    discount: "70% OFF",
    validUntil: "2 days left",
    image: "https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=400",
    gradient: "from-blue-500 to-purple-600"
  },
  {
    id: 2,
    title: "Fashion Week Special",
    description: "Trendy clothing and accessories at unbeatable prices",
    discount: "60% OFF",
    validUntil: "5 days left",
    image: "https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=400",
    gradient: "from-pink-500 to-red-500"
  },
  {
    id: 3,
    title: "Gaming Bonanza",
    description: "Gaming consoles, controllers, and games on sale",
    discount: "50% OFF",
    validUntil: "1 week left",
    image: "https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=400",
    gradient: "from-purple-500 to-indigo-600"
  },
  {
    id: 4,
    title: "Home Essentials",
    description: "Kitchen appliances and home decor items",
    discount: "45% OFF",
    validUntil: "3 days left",
    image: "https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=400",
    gradient: "from-green-500 to-teal-600"
  }
];

export default function OffersPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <div className="bg-gradient-to-r from-orange-400 to-pink-500 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Latest Offers & Deals</h1>
          <p className="text-xl">Don't miss out on these amazing limited-time offers</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {offers.map((offer) => (
            <Card key={offer.id} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
              <div className={`h-48 bg-gradient-to-br ${offer.gradient} relative overflow-hidden`}>
                <img 
                  src={offer.image} 
                  alt={offer.title}
                  className="w-full h-full object-cover mix-blend-overlay opacity-70"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-red-500 text-white text-lg px-3 py-1">
                    {offer.discount}
                  </Badge>
                </div>
                <div className="absolute bottom-4 right-4 flex items-center text-white bg-black/30 px-3 py-1 rounded">
                  <Clock className="h-4 w-4 mr-1" />
                  <span className="text-sm">{offer.validUntil}</span>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2 flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2 text-purple-600" />
                  {offer.title}
                </h3>
                <p className="text-gray-600 mb-4">{offer.description}</p>
                <Button className="w-full bg-purple-600 hover:bg-purple-700">
                  <Tag className="h-4 w-4 mr-2" />
                  Shop Now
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