import React, { useState } from 'react';
import { Heart, ShoppingCart, Star, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { useLanguage } from '../hooks/useLanguage';

interface Product {
  id: number;
  name: string;
  price: number;
  oldPrice?: number;
  image: string;
  rating: number;
  isNew?: boolean;
}

export const Products: React.FC = () => {
  const { t } = useLanguage();
  const [likedProducts, setLikedProducts] = useState<Set<number>>(new Set());

  const products: Product[] = [
    {
      id: 1,
      name: 'Premium Jacket',
      price: 299,
      oldPrice: 399,
      image: 'https://images.pexels.com/photos/1124468/pexels-photo-1124468.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.8,
      isNew: true,
    },
    {
      id: 2,
      name: 'Elegant Dress',
      price: 199,
      image: 'https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.9,
    },
    {
      id: 3,
      name: 'Casual Shirt',
      price: 89,
      oldPrice: 120,
      image: 'https://images.pexels.com/photos/2584269/pexels-photo-2584269.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.7,
    },
    {
      id: 4,
      name: 'Sport Sneakers',
      price: 159,
      image: 'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.6,
      isNew: true,
    },
    {
      id: 5,
      name: 'Summer Hat',
      price: 49,
      image: 'https://images.pexels.com/photos/984619/pexels-photo-984619.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.5,
    },
    {
      id: 6,
      name: 'Designer Bag',
      price: 349,
      oldPrice: 449,
      image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.9,
    },
  ];

  const toggleLike = (id: number) => {
    setLikedProducts((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    const emojis = ['🛒', '✨', '🎉', '💫', '⭐'];
    const emoji = emojis[Math.floor(Math.random() * emojis.length)];

    const emojiElement = document.createElement('div');
    emojiElement.textContent = emoji;
    emojiElement.className = 'fixed pointer-events-none z-[100] text-4xl animate-ping';
    emojiElement.style.left = `${e.clientX}px`;
    emojiElement.style.top = `${e.clientY}px`;
    emojiElement.style.transform = 'translate(-50%, -50%)';
    document.body.appendChild(emojiElement);

    setTimeout(() => emojiElement.remove(), 1000);
  };

  return (
    <section id="trending" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-in fade-in duration-1000">
          <div className="inline-flex items-center space-x-2 mb-4">
            <Sparkles className="w-6 h-6 text-rose-500 animate-pulse" />
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-rose-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
              {t('products.title')}
            </h2>
            <Sparkles className="w-6 h-6 text-rose-500 animate-pulse" />
          </div>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            {t('products.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="group bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 animate-in fade-in-50 slide-in-from-bottom"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-500"
                />

                <div className="absolute top-4 left-4 flex gap-2">
                  {product.isNew && (
                    <Badge className="bg-green-500 hover:bg-green-600 text-white shadow-lg animate-bounce">
                      {t('products.new')}
                    </Badge>
                  )}
                  {product.oldPrice && (
                    <Badge className="bg-rose-500 hover:bg-rose-600 text-white shadow-lg">
                      -{Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}% {t('products.discount')}
                    </Badge>
                  )}
                </div>

                <button
                  onClick={() => toggleLike(product.id)}
                  className="absolute top-4 right-4 p-3 bg-white/90 dark:bg-gray-800/90 rounded-full shadow-lg hover:scale-110 transition-transform duration-300"
                >
                  <Heart
                    className={`w-5 h-5 transition-colors duration-300 ${
                      likedProducts.has(product.id)
                        ? 'fill-rose-500 text-rose-500'
                        : 'text-gray-600 dark:text-gray-400'
                    }`}
                  />
                </button>

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2 group-hover:text-rose-500 transition-colors">
                    {product.name}
                  </h3>

                  <div className="flex items-center space-x-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(product.rating)
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-gray-300 dark:text-gray-600'
                        }`}
                      />
                    ))}
                    <span className="text-sm text-gray-600 dark:text-gray-400 ml-2">
                      ({product.rating})
                    </span>
                  </div>

                  <div className="flex items-center space-x-3">
                    <span className="text-2xl font-bold text-rose-600 dark:text-rose-400">
                      ${product.price}
                    </span>
                    {product.oldPrice && (
                      <span className="text-lg text-gray-400 line-through">
                        ${product.oldPrice}
                      </span>
                    )}
                  </div>
                </div>

                <Button
                  onClick={handleAddToCart}
                  className="w-full bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 group"
                >
                  <ShoppingCart className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                  Add to Cart
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
