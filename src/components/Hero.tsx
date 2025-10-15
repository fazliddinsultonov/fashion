import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, Zap, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
import { useLanguage } from '../hooks/useLanguage';

export const Hero: React.FC = () => {
  const { t } = useLanguage();
  const [floatingEmojis, setFloatingEmojis] = useState<Array<{ id: number; x: number; y: number; emoji: string; delay: number }>>([]);

  useEffect(() => {
    const emojis = ['✨', '💎', '👗', '👔', '👠', '🎨', '💫', '⭐'];
    const newEmojis = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      emoji: emojis[Math.floor(Math.random() * emojis.length)],
      delay: Math.random() * 5,
    }));
    setFloatingEmojis(newEmojis);
  }, []);

  const handleButtonClick = (e: React.MouseEvent) => {
    const emojis = ['🎉', '🎊', '✨', '💥', '🔥', '💫'];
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
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {floatingEmojis.map((item) => (
        <div
          key={item.id}
          className="absolute text-4xl opacity-20 animate-bounce pointer-events-none"
          style={{
            left: `${item.x}%`,
            top: `${item.y}%`,
            animationDelay: `${item.delay}s`,
            animationDuration: '3s',
          }}
        >
          {item.emoji}
        </div>
      ))}

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-in slide-in-from-left duration-1000">
            <div className="inline-flex items-center space-x-2 bg-rose-100 dark:bg-rose-900/30 px-4 py-2 rounded-full animate-pulse">
              <TrendingUp className="w-4 h-4 text-rose-500" />
              <span className="text-sm font-semibold text-rose-600 dark:text-rose-400">
                2025 Collection
              </span>
              <Sparkles className="w-4 h-4 text-yellow-500" />
            </div>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-rose-600 via-pink-600 to-orange-600 bg-clip-text text-transparent animate-pulse">
                {t('hero.title')}
              </span>
            </h1>

            <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
              {t('hero.subtitle')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={handleButtonClick}
                className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 group"
              >
                {t('hero.cta')}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                onClick={handleButtonClick}
                className="border-2 border-rose-500 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                {t('hero.explore')}
              </Button>
            </div>

            <div className="flex items-center space-x-8 pt-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-rose-600 dark:text-rose-400">500+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Products</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-pink-600 dark:text-pink-400">50K+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Customers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 dark:text-orange-400">4.9</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Rating</div>
              </div>
            </div>
          </div>

          <div className="relative animate-in slide-in-from-right duration-1000">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-rose-400 to-pink-400 rounded-3xl blur-3xl opacity-30 animate-pulse"></div>

              <div className="relative grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-xl hover:shadow-2xl transform hover:scale-105 hover:rotate-2 transition-all duration-300">
                    <img
                      src="https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=400"
                      alt="Fashion 1"
                      className="w-full h-48 object-cover rounded-xl"
                    />
                  </div>
                  <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-xl hover:shadow-2xl transform hover:scale-105 hover:-rotate-2 transition-all duration-300">
                    <img
                      src="https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?auto=compress&cs=tinysrgb&w=400"
                      alt="Fashion 2"
                      className="w-full h-64 object-cover rounded-xl"
                    />
                  </div>
                </div>
                <div className="space-y-4 mt-8">
                  <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-xl hover:shadow-2xl transform hover:scale-105 hover:-rotate-2 transition-all duration-300">
                    <img
                      src="https://images.pexels.com/photos/1381556/pexels-photo-1381556.jpeg?auto=compress&cs=tinysrgb&w=400"
                      alt="Fashion 3"
                      className="w-full h-64 object-cover rounded-xl"
                    />
                  </div>
                  <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-xl hover:shadow-2xl transform hover:scale-105 hover:rotate-2 transition-all duration-300">
                    <img
                      src="https://images.pexels.com/photos/2235071/pexels-photo-2235071.jpeg?auto=compress&cs=tinysrgb&w=400"
                      alt="Fashion 4"
                      className="w-full h-48 object-cover rounded-xl"
                    />
                  </div>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 bg-yellow-400 rounded-full p-4 shadow-xl animate-bounce">
                <Zap className="w-8 h-8 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white dark:from-gray-900 to-transparent"></div>
    </section>
  );
};
