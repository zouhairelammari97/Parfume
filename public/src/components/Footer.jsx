@@ -0,0 +1,75 @@
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-playfair font-bold mb-4">
              Luxe<span className="text-luxury-gold">Scent</span>
            </h3>
            <p className="text-gray-400 text-sm">
              Your trusted marketplace for authentic pre-owned luxury perfumes at unbeatable prices.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-gray-400 hover:text-luxury-gold transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/shop" className="text-gray-400 hover:text-luxury-gold transition-colors">
                  Shop
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-luxury-gold transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Customer Service</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-gray-400">Authenticity Guarantee</li>
              <li className="text-gray-400">Shipping & Returns</li>
              <li className="text-gray-400">FAQ</li>
              <li className="text-gray-400">Contact Us</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-3">
              Subscribe for exclusive deals and new arrivals.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-3 py-2 bg-gray-800 text-white text-sm rounded-l-md focus:outline-none focus:ring-2 focus:ring-luxury-gold"
              />
              <button className="bg-luxury-gold text-white px-4 py-2 rounded-r-md hover:bg-luxury-darkPurple transition-colors text-sm font-medium">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2025 LuxeScent. All rights reserved. Every perfume is authenticated and verified.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;