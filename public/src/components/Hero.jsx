@@ -0,0 +1,63 @@
import React from 'react';
import { Link } from 'react-router-dom';
import PerfumeViewer3D from './PerfumeViewer3D';

const Hero = () => {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-luxury-darkPurple via-luxury-purple to-luxury-gold overflow-hidden">
      <div className="absolute inset-0 bg-black/20"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-white z-10">
            <h1 className="font-playfair text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Luxury Perfumes
              <span className="block text-luxury-lightGold">Redefined</span>
            </h1>
            
            <p className="text-lg md:text-xl mb-8 text-gray-200 leading-relaxed">
              Discover authentic pre-owned luxury fragrances at exceptional prices. 
              Every bottle is verified, authenticated, and ready to become your signature scent.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link
                to="/shop"
                className="bg-white text-luxury-purple px-8 py-4 rounded-full font-semibold hover:bg-luxury-lightGold hover:text-luxury-darkPurple transition-all duration-300 text-center shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Explore Collection
              </Link>
              <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-luxury-purple transition-all duration-300 shadow-lg">
                Learn More
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/30">
              <div>
                <div className="text-3xl font-bold text-luxury-lightGold mb-1">100%</div>
                <div className="text-sm text-gray-300">Authentic</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-luxury-lightGold mb-1">50+</div>
                <div className="text-sm text-gray-300">Brands</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-luxury-lightGold mb-1">40%</div>
                <div className="text-sm text-gray-300">Avg Savings</div>
              </div>
            </div>
          </div>

          <div className="relative h-[500px] lg:h-[600px]">
            <div className="absolute inset-0 bg-white/10 backdrop-blur-sm rounded-3xl"></div>
            <PerfumeViewer3D />
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
    </div>
  );
};

export default Hero;