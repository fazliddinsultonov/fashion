import React from 'react';
import { Users, User, Baby, Watch } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

interface Category {
  id: number;
  icon: React.ReactNode;
  key: string;
  image: string;
  gradient: string;
}

export const Categories: React.FC = () => {
  const { t } = useLanguage();

  const categories: Category[] = [
    {
      id: 1,
      icon: <User className="w-12 h-12" />,
      key: 'men',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      id: 2,
      icon: <Users className="w-12 h-12" />,
      key: 'women',
      image: 'https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?auto=compress&cs=tinysrgb&w=400',
      gradient: 'from-rose-500 to-pink-500',
    },
    {
      id: 3,
      icon: <Baby className="w-12 h-12" />,
      key: 'kids',
      image: 'https://images.pexels.com/photos/5624292/pexels-photo-5624292.jpeg?auto=compress&cs=tinysrgb&w=400',
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      id: 4,
      icon: <Watch className="w-12 h-12" />,
      key: 'accessories',
      image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=400',
      gradient: 'from-orange-500 to-yellow-500',
    },
  ];

  const handleCategoryClick = (e: React.MouseEvent) => {
    const emojis = ['🎯', '✨', '🎨', '💫', '⚡'];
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
    <section id="collections" className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-in fade-in duration-1000">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-rose-600 via-pink-600 to-orange-600 bg-clip-text text-transparent mb-4">
            {t('categories.title')}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            {t('categories.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <div
              key={category.id}
              onClick={handleCategoryClick}
              className="group relative cursor-pointer animate-in fade-in-50 slide-in-from-bottom"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative h-80 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500">
                <img
                  src={category.image}
                  alt={t(`categories.${category.key}`)}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent group-hover:from-black/90 transition-all duration-300" />

                <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-30 transition-opacity duration-500`} />

                <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 space-y-4">
                  <div className="transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                    <div className={`p-6 bg-gradient-to-br ${category.gradient} rounded-2xl shadow-2xl`}>
                      {category.icon}
                    </div>
                  </div>

                  <h3 className="text-3xl font-bold transform group-hover:translate-y-2 transition-transform duration-300">
                    {t(`categories.${category.key}`)}
                  </h3>

                  <div className="w-16 h-1 bg-white rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

                  <p className="text-sm opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    Explore Collection
                  </p>
                </div>

                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 text-white text-sm font-semibold">
                    View
                  </div>
                </div>
              </div>

              <div className="absolute -inset-1 bg-gradient-to-r from-rose-500 via-pink-500 to-orange-500 rounded-3xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 -z-10" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
