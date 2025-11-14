@@ -0,0 +1,145 @@
import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="font-playfair text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            About LuxeScent
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your trusted destination for authentic pre-owned luxury perfumes
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="font-playfair text-3xl font-bold text-gray-900 mb-4">
              Our Story
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              LuxeScent was founded with a simple mission: to make luxury fragrances accessible to everyone 
              while promoting sustainability in the beauty industry.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              We believe that luxury perfumes shouldn't end up unused in someone's drawer. By creating a 
              trusted marketplace for pre-owned fragrances, we're giving these beautiful scents a second 
              life while helping you save significantly on your favorite brands.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Every perfume in our collection is carefully authenticated by our expert team, ensuring you 
              receive only genuine products in excellent condition.
            </p>
          </div>

          <div className="bg-gradient-to-br from-luxury-purple to-luxury-gold rounded-2xl shadow-lg p-8 text-white">
            <h2 className="font-playfair text-3xl font-bold mb-6">
              Why Choose Us?
            </h2>
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="text-3xl mr-4">✓</div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">100% Authentic</h3>
                  <p className="text-gray-100">
                    Every perfume is verified and authenticated by our expert team
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="text-3xl mr-4">💰</div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Save Up to 60%</h3>
                  <p className="text-gray-100">
                    Get luxury fragrances at a fraction of the retail price
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="text-3xl mr-4">🌍</div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Sustainable</h3>
                  <p className="text-gray-100">
                    Reduce waste by giving luxury perfumes a second life
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="text-3xl mr-4">🚚</div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Fast Shipping</h3>
                  <p className="text-gray-100">
                    Free shipping on orders over $100
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-12 mb-20">
          <h2 className="font-playfair text-3xl font-bold text-gray-900 text-center mb-12">
            Our Authentication Process
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-luxury-purple/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📦</span>
              </div>
              <h3 className="font-semibold mb-2">1. Inspection</h3>
              <p className="text-sm text-gray-600">
                Each perfume undergoes thorough visual inspection
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-luxury-purple/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔍</span>
              </div>
              <h3 className="font-semibold mb-2">2. Verification</h3>
              <p className="text-sm text-gray-600">
                We verify batch codes and packaging authenticity
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-luxury-purple/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✓</span>
              </div>
              <h3 className="font-semibold mb-2">3. Certification</h3>
              <p className="text-sm text-gray-600">
                Approved perfumes receive our authenticity certificate
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-luxury-purple/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎁</span>
              </div>
              <h3 className="font-semibold mb-2">4. Delivery</h3>
              <p className="text-sm text-gray-600">
                Carefully packaged and shipped to your door
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-luxury-darkPurple to-luxury-purple rounded-3xl p-12 text-center text-white">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-4">
            Ready to Discover Your Next Signature Scent?
          </h2>
          <p className="text-lg mb-8 text-gray-200">
            Browse our curated collection of authentic luxury perfumes
          </p>
          <Link
            to="/shop"
            className="inline-block bg-white text-luxury-purple px-8 py-4 rounded-full font-semibold hover:bg-luxury-lightGold hover:text-luxury-darkPurple transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Explore Collection
          </Link>
        </div>
      </div>
    </div>
  );
};

export default About;