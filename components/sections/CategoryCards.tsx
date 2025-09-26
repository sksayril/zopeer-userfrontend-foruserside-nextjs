import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const categories = [
  {
    id: 1,
    title: "Top Laptops and Accessories",
    subtitle: "Shop Laptops",
    gradient: "from-purple-600 to-blue-500",
    image: "https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg?auto=compress&cs=tinysrgb&w=200",
    buttonText: "View Products"
  },
  {
    id: 2,
    title: "Up to 70% Off & Free Shipping",
    subtitle: "Shop Earphones",
    gradient: "from-blue-400 to-purple-500",
    image: "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=200",
    buttonText: "View Discounts"
  },
  {
    id: 3,
    title: "Upgrade to Latest Cameras and Accessories",
    subtitle: "Shop Cameras",
    gradient: "from-pink-400 to-red-500",
    image: "https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=200",
    buttonText: "View Products"
  },
  {
    id: 4,
    title: "Fitness Tracking and Much More",
    subtitle: "Shop Smart Watches",
    gradient: "from-blue-600 to-purple-600",
    image: "https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=200",
    buttonText: "Watches On Offer"
  }
];

export default function CategoryCards() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Card key={category.id} className={`relative overflow-hidden bg-gradient-to-br ${category.gradient} text-white`}>
              <CardContent className="p-8">
                <div className="mb-4">
                  <span className="text-orange-300 text-sm">{category.subtitle}</span>
                  <h3 className="text-xl font-bold mb-2">{category.title}</h3>
                  <Button variant="link" className="text-white p-0 h-auto">
                    {category.buttonText} <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </div>
                <div className="absolute bottom-4 right-4">
                  <img 
                    src={category.image} 
                    alt={category.subtitle} 
                    className="w-24 h-24 object-cover rounded"
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}