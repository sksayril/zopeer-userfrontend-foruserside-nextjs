import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function GamingSection() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="bg-gradient-to-r from-pink-400 via-yellow-400 to-orange-400 text-white relative overflow-hidden">
            <CardContent className="p-12">
              <div className="max-w-md">
                <p className="text-sm mb-2">Excited for Gaming</p>
                <h3 className="text-3xl font-bold mb-4">Up to 50% Off On Top Gaming Controllers</h3>
                <Button variant="link" className="text-white p-0 h-auto text-lg underline">
                  Shop now
                </Button>
              </div>
              <div className="absolute bottom-4 right-4">
                <img 
                  src="https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=200" 
                  alt="Gaming" 
                  className="w-32 h-32 object-cover rounded"
                />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-600 to-blue-600 text-white relative overflow-hidden">
            <CardContent className="p-12">
              <div className="max-w-md">
                <p className="text-sm mb-2">Your favorite Picks</p>
                <h3 className="text-3xl font-bold mb-4">Max. Discounts On Gaming Consoles</h3>
                <Button variant="link" className="text-white p-0 h-auto text-lg underline">
                  Shop Now
                </Button>
              </div>
              <div className="absolute bottom-4 right-4">
                <img 
                  src="https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=200" 
                  alt="Gaming Console" 
                  className="w-32 h-32 object-cover rounded"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}