import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function DiscountSection() {
  return (
    <section className="py-8">
      <div className="container mx-auto px-4">
        <Card className="bg-gradient-to-r from-yellow-200 via-pink-200 to-purple-200">
          <CardContent className="p-12">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-purple-600 text-lg mb-2">Hurry Up and Get max. Discounts on</p>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Amazon, FlipKart,<br />
                Myntra and 200+ more
              </h2>
              <p className="text-gray-600 mb-8">Online Shopping Websites in India</p>
              <Button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3">
                Show Collection <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}