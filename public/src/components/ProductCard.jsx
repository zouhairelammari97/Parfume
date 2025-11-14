@@ -0,0 +1,79 @@
import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <Link to={`/product/${product.id}`}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group">
        <div className="relative h-64 bg-gradient-to-br from-luxury-purple/10 to-luxury-gold/10 flex items-center justify-center overflow-hidden">
          <div className="absolute top-3 right-3 bg-luxury-gold text-white px-3 py-1 rounded-full text-xs font-bold">
            {discount}% OFF
          </div>
          
          <div className="text-6xl group-hover:scale-110 transition-transform duration-300">
            💎
          </div>
          
          {!product.inStock && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="text-white font-bold text-lg">Out of Stock</span>
            </div>
          )}
        </div>

        <div className="p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-luxury-purple uppercase tracking-wide">
              {product.brand}
            </span>
            <span className="text-xs text-gray-500">{product.size}</span>
          </div>

          <h3 className="font-playfair font-semibold text-lg text-gray-900 mb-2 line-clamp-1">
            {product.name}
          </h3>

          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
            {product.description}
          </p>

          <div className="flex items-center mb-3">
            <div className="flex-1">
              <span className="text-xs text-gray-500 block">Condition</span>
              <div className="flex items-center">
                <div className="w-full bg-gray-200 rounded-full h-2 mr-2">
                  <div
                    className="bg-luxury-gold h-2 rounded-full"
                    style={{ width: `${product.conditionRating}%` }}
                  ></div>
                </div>
                <span className="text-xs font-medium text-gray-700">{product.conditionRating}%</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <span className="text-2xl font-bold text-luxury-purple">
                ${product.price}
              </span>
              <span className="text-sm text-gray-400 line-through ml-2">
                ${product.originalPrice}
              </span>
            </div>
            <div className="flex items-center text-xs text-green-600 font-medium">
              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Verified
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;