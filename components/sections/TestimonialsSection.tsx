import { Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const testimonials = [
  {
    name: "Ravi Kishore",
    location: "Bangalore",
    comment: "This website shows instant offers from many websites in real time. This helped me save thousands of rupees.",
    rating: 4
  },
  {
    name: "Kishan",
    location: "Chennai",
    comment: "The Clicker Shop is the best place for finding online offers. The amazon sale, flipkart sale, myntra offers everything we can find under one roof.",
    rating: 5
  },
  {
    name: "Richard Smith",
    location: "Kerala",
    comment: "I found this site very helpful for finding the best online deals from many ecommerce sites. Great place to checkout the best and live offers especially from Flipkart and Amazon.",
    rating: 4
  }
];

export default function TestimonialsSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Website Visitors Say</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-pink-500 to-purple-500 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-white">
              <CardContent className="p-8 text-center">
                <h4 className="font-bold text-xl mb-1">{testimonial.name}</h4>
                <p className="text-gray-600 mb-4">{testimonial.location}</p>
                <p className="text-gray-700 mb-4 leading-relaxed">{testimonial.comment}</p>
                <div className="flex justify-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`h-5 w-5 ${i < testimonial.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}