@@ -0,0 +1,92 @@
import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import { perfumes } from '../components/data/perfumes';

const Home = () => {
  const featuredPerfumes = perfumes.slice(0, 3);

  return (
    <div>
      <Hero />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Why Choose LuxeScent?
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Experience luxury fragrances without the luxury price tag
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="text-center p-8 bg-gradient-to-br from-luxury-purple/5 to-luxury-gold/5 rounded-2xl">
            <div className="text-5xl mb-4">✓</div>
            <h3 className="font-playfair text-xl font-semibold mb-3">100% Authentic</h3>
            <p className="text-gray-600">
              Every perfume is verified and authenticated by our expert team. We guarantee authenticity or your money back.
            </p>
          </div>

          <div className="text-center p-8 bg-gradient-to-br from-luxury-purple/5 to-luxury-gold/5 rounded-2xl">
            <div className="text-5xl mb-4">💰</div>
            <h3 className="font-playfair text-xl font-semibold mb-3">Up to 60% Off</h3>
            <p className="text-gray-600">
              Save significantly on luxury fragrances. Pre-owned doesn't mean pre-loved less.
            </p>
          </div>

          <div className="text-center p-8 bg-gradient-to-br from-luxury-purple/5 to-luxury-gold/5 rounded-2xl">
            <div className="text-5xl mb-4">🌍</div>
            <h3 className="font-playfair text-xl font-semibold mb-3">Sustainable Choice</h3>
            <p className="text-gray-600">
              Reduce waste and environmental impact by giving luxury perfumes a second life.
            </p>
          </div>
        </div>

        <div className="mb-12">
          <div className="flex justify-between items-center mb-8">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-gray-900">
              Featured Collection
            </h2>
            <Link
              to="/shop"
              className="text-luxury-purple hover:text-luxury-darkPurple font-semibold flex items-center group"
            >
              View All
              <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPerfumes.map((perfume) => (
              <ProductCard key={perfume.id} product={perfume} />
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-luxury-darkPurple to-luxury-purple rounded-3xl p-12 text-center text-white mt-20">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-4">
            Ready to Find Your Signature Scent?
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
      </section>
    </div>
  );
};

export default Home;