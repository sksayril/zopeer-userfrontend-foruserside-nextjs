import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="bg-gradient-to-br from-cyan-400 via-green-400 to-yellow-400 min-h-[600px] flex items-center">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="text-white">
            <div className="bg-red-500 text-white px-3 py-1 rounded mb-4 inline-block text-sm">
              🔥 New Collection
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold mb-6">
              The Great Fashion
              <br />
              Collection 2025
            </h1>
            <p className="text-lg mb-8 text-white/90">
              Enjoy up to 90% discounts on Men and Women
              <br />
              Fashion and Accessories
            </p>
            <Button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg text-lg">
              Show Collection <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
          <div className="flex justify-center">
            <img 
              src="https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=600" 
              alt="Fashion Collection" 
              className="max-w-md w-full rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}