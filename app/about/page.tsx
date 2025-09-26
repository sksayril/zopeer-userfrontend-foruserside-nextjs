'use client';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Users, Target, Award, Heart } from 'lucide-react';

const features = [
  {
    icon: Target,
    title: "Our Mission",
    description: "To provide the best deals and discounts from top online retailers, helping customers save money on their favorite products."
  },
  {
    icon: Users,
    title: "Customer First",
    description: "We prioritize our customers' needs and satisfaction, ensuring they get the best shopping experience possible."
  },
  {
    icon: Award,
    title: "Quality Assurance",
    description: "We partner only with trusted retailers and brands to ensure product quality and authentic deals."
  },
  {
    icon: Heart,
    title: "Community",
    description: "Building a community of smart shoppers who share deals and help each other save money."
  }
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <div className="bg-gradient-to-r from-purple-600 to-blue-500 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">About ZHOPPER</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Your trusted partner in finding the best deals and discounts from India's top online retailers
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Who We Are</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              ZHOPPER is India's leading deal aggregation platform that brings you the best offers 
              from Amazon, Flipkart, Myntra, and 200+ other online retailers. We help millions of 
              customers save money by providing real-time deals and discounts across various categories.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {features.map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="h-8 w-8 text-purple-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="bg-gradient-to-r from-yellow-200 via-pink-200 to-purple-200 rounded-lg p-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Join Millions of Happy Customers</h3>
            <p className="text-gray-700 mb-6">
              Over 5 million customers trust ZHOPPER to find the best deals and save money on their purchases.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="text-3xl font-bold text-purple-600">5M+</div>
                <div className="text-gray-600">Happy Customers</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-600">200+</div>
                <div className="text-gray-600">Partner Retailers</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-600">₹500Cr+</div>
                <div className="text-gray-600">Money Saved</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}