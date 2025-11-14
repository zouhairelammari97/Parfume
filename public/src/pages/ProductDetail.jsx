@@ -0,0 +1,187 @@
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { perfumes } from '../components/data/perfumes';
import PerfumeViewer3D from '../components/PerfumeViewer3D';

const ProductDetail = ({ addToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = perfumes.find((p) => p.id === parseInt(id));
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Product not found</h2>
          <button
            onClick={() => navigate('/shop')}
            className="bg-luxury-purple text-white px-6 py-3 rounded-full"
          >
            Back to Shop
          </button>
        </div>
      </div>
    );
  }

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  const handleAddToCart = () => {
    addToCart({ ...product, quantity });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate('/shop')}
          className="flex items-center text-gray-600 hover:text-luxury-purple mb-8 transition-colors"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Shop
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="h-[500px] bg-gradient-to-br from-luxury-purple/10 to-luxury-gold/10 rounded-xl overflow-hidden">
              <PerfumeViewer3D />
            </div>
          </div>

          <div>
            <div className="bg-luxury-gold text-white inline-block px-4 py-1 rounded-full text-sm font-bold mb-4">
              {discount}% OFF
            </div>

            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-gray-900 mb-2">
              {product.name}
            </h1>

            <p className="text-xl text-luxury-purple font-semibold mb-6">
              by {product.brand}
            </p>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center text-green-600 font-medium">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                {product.authenticity} Authentic
              </div>
              <span className="text-gray-400">|</span>
              <span className="text-gray-600">{product.size}</span>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 mb-6">
              <div className="flex items-baseline gap-4 mb-4">
                <span className="text-4xl font-bold text-luxury-purple">
                  ${product.price}
                </span>
                <span className="text-xl text-gray-400 line-through">
                  ${product.originalPrice}
                </span>
              </div>

              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">Condition</span>
                  <span className="text-sm font-semibold text-luxury-purple">{product.condition}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-luxury-gold h-3 rounded-full transition-all duration-500"
                    style={{ width: `${product.conditionRating}%` }}
                  ></div>
                </div>
                <p className="text-xs text-gray-500 mt-1">{product.conditionRating}% condition rating</p>
              </div>

              {product.inStock ? (
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-gray-300 rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-2 hover:bg-gray-100 transition-colors"
                    >
                      -
                    </button>
                    <span className="px-6 py-2 border-x border-gray-300">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-4 py-2 hover:bg-gray-100 transition-colors"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={handleAddToCart}
                    className="flex-1 bg-luxury-purple text-white py-3 rounded-lg font-semibold hover:bg-luxury-darkPurple transition-all duration-300 transform hover:scale-105 shadow-lg"
                  >
                    {addedToCart ? '✓ Added to Cart!' : 'Add to Cart'}
                  </button>
                </div>
              ) : (
                <div className="bg-red-50 text-red-600 py-3 px-4 rounded-lg text-center font-semibold">
                  Out of Stock
                </div>
              )}
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 mb-6">
              <h3 className="font-semibold text-lg mb-3">Description</h3>
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="font-semibold text-lg mb-4">Fragrance Notes</h3>
              
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-semibold text-luxury-purple mb-2">Top Notes</h4>
                  <div className="flex flex-wrap gap-2">
                    {product.notes.top.map((note, index) => (
                      <span key={index} className="bg-luxury-purple/10 text-luxury-purple px-3 py-1 rounded-full text-sm">
                        {note}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-luxury-purple mb-2">Middle Notes</h4>
                  <div className="flex flex-wrap gap-2">
                    {product.notes.middle.map((note, index) => (
                      <span key={index} className="bg-luxury-purple/10 text-luxury-purple px-3 py-1 rounded-full text-sm">
                        {note}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-luxury-purple mb-2">Base Notes</h4>
                  <div className="flex flex-wrap gap-2">
                    {product.notes.base.map((note, index) => (
                      <span key={index} className="bg-luxury-purple/10 text-luxury-purple px-3 py-1 rounded-full text-sm">
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;