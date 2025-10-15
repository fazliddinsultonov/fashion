import React from 'react';
import { ShoppingBag, Sparkles, Mail, MapPin, Phone, Heart } from 'lucide-react';
import { FaFacebook, FaInstagram, FaTwitter, FaTelegram, FaYoutube, FaTiktok } from 'react-icons/fa';
import { useLanguage } from '../hooks/useLanguage';

export const Footer: React.FC = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const handleSocialClick = (e: React.MouseEvent, platform: string) => {
    const emojis: Record<string, string> = {
      facebook: '👍',
      instagram: '📸',
      twitter: '🐦',
      telegram: '✈️',
      youtube: '📺',
      tiktok: '🎵',
    };

    const emoji = emojis[platform] || '✨';
    const emojiElement = document.createElement('div');
    emojiElement.textContent = emoji;
    emojiElement.className = 'fixed pointer-events-none z-[100] text-4xl animate-ping';
    emojiElement.style.left = `${e.clientX}px`;
    emojiElement.style.top = `${e.clientY}px`;
    emojiElement.style.transform = 'translate(-50%, -50%)';
    document.body.appendChild(emojiElement);

    setTimeout(() => emojiElement.remove(), 1000);
  };

  const socialLinks = [
    { icon: <FaFacebook />, name: 'facebook', href: '#', color: 'hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20' },
    { icon: <FaInstagram />, name: 'instagram', href: '#', color: 'hover:text-pink-600 hover:bg-pink-50 dark:hover:bg-pink-900/20' },
    { icon: <FaTwitter />, name: 'twitter', href: '#', color: 'hover:text-sky-600 hover:bg-sky-50 dark:hover:bg-sky-900/20' },
    { icon: <FaTelegram />, name: 'telegram', href: '#', color: 'hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20' },
    { icon: <FaYoutube />, name: 'youtube', href: '#', color: 'hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20' },
    { icon: <FaTiktok />, name: 'tiktok', href: '#', color: 'hover:text-gray-900 hover:bg-gray-100 dark:hover:bg-gray-800' },
  ];

  const companyLinks = [
    { key: 'about', href: '#about' },
    { key: 'careers', href: '#careers' },
    { key: 'blog', href: '#blog' },
  ];

  const supportLinks = [
    { key: 'help', href: '#help' },
    { key: 'shipping', href: '#shipping' },
    { key: 'returns', href: '#returns' },
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white pt-20 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="space-y-6 animate-in fade-in slide-in-from-left duration-1000">
            <div className="flex items-center space-x-2 group">
              <ShoppingBag className="w-10 h-10 text-rose-500 group-hover:rotate-12 transition-transform duration-300" />
              <span className="text-3xl font-bold bg-gradient-to-r from-rose-500 via-pink-500 to-orange-500 bg-clip-text text-transparent">
                FASHION
              </span>
              <Sparkles className="w-6 h-6 text-yellow-500 animate-spin" style={{ animationDuration: '3s' }} />
            </div>

            <p className="text-gray-400 leading-relaxed">
              {t('footer.description')}
            </p>

            <div className="flex space-x-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSocialClick(e, social.name);
                  }}
                  className={`p-3 bg-gray-800 rounded-xl ${social.color} transition-all duration-300 transform hover:scale-110 hover:shadow-lg text-xl`}
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-4 animate-in fade-in slide-in-from-bottom duration-1000 delay-100">
            <h3 className="text-xl font-bold bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">
              {t('footer.company')}
            </h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white hover:translate-x-2 transition-all duration-300 inline-block group"
                  >
                    <span className="relative">
                      {t(`footer.${link.key}`)}
                      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-rose-500 to-pink-500 group-hover:w-full transition-all duration-300" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 animate-in fade-in slide-in-from-bottom duration-1000 delay-200">
            <h3 className="text-xl font-bold bg-gradient-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent">
              {t('footer.support')}
            </h3>
            <ul className="space-y-3">
              {supportLinks.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white hover:translate-x-2 transition-all duration-300 inline-block group"
                  >
                    <span className="relative">
                      {t(`footer.${link.key}`)}
                      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-pink-500 to-orange-500 group-hover:w-full transition-all duration-300" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 animate-in fade-in slide-in-from-right duration-1000 delay-300">
            <h3 className="text-xl font-bold bg-gradient-to-r from-orange-500 to-yellow-500 bg-clip-text text-transparent">
              {t('footer.social')}
            </h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-400">
                <Mail className="w-5 h-5 text-rose-500" />
                <span>info@fashion.com</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <Phone className="w-5 h-5 text-pink-500" />
                <span>+998 90 123 45 67</span>
              </div>
              <div className="flex items-start space-x-3 text-gray-400">
                <MapPin className="w-5 h-5 text-orange-500 mt-1 flex-shrink-0" />
                <span>Tashkent, Uzbekistan</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {currentYear} FASHION. {t('footer.rights')}
            </p>

            <div className="flex items-center space-x-2 text-gray-400 text-sm">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-rose-500 animate-pulse fill-rose-500" />
              <span>in Uzbekistan</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-rose-500 via-pink-500 to-orange-500" />
    </footer>
  );
};
