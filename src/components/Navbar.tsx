"use client";

import React, { useState, useEffect } from "react";
import { Moon, Sun, Menu, X, ShoppingBag, Sparkles, Globe } from "lucide-react";
import { Button } from "./ui/button";
import { useTheme } from "../contexts/ThemeContext";
import { useLanguage, Language } from "../hooks/useLanguage";
import { useMobile } from "../hooks/useMobile";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [emoji, setEmoji] = useState<{
    x: number;
    y: number;
    emoji: string;
    id: number;
  } | null>(null);
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const isMobile = useMobile();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { key: "home", href: "#home" },
    { key: "collections", href: "#collections" },
    { key: "trending", href: "#trending" },
    { key: "about", href: "#about" },
    { key: "contact", href: "#contact" },
  ];

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: "uz", label: "Oʻzbekcha", flag: "🇺🇿" },
    { code: "ru", label: "Русский", flag: "🇷🇺" },
    { code: "en", label: "English", flag: "🇬🇧" },
  ];

  const emojis = ["✨", "🔥", "💫", "⭐", "🌟", "💥", "🎉", "🎊"];

  const handleButtonClick = (e: React.MouseEvent) => {
    const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
    const id = Date.now();
    setEmoji({ x: e.clientX, y: e.clientY, emoji: randomEmoji, id });
    setTimeout(() => setEmoji(null), 1000);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center space-x-2 group cursor-pointer">
              <ShoppingBag className="w-8 h-8 text-rose-500 group-hover:rotate-12 transition-transform duration-300" />
              <span className="text-2xl font-bold bg-gradient-to-r from-rose-500 via-pink-500 to-orange-500 bg-clip-text text-transparent animate-pulse">
                FASHION
              </span>
              <Sparkles
                className="w-5 h-5 text-yellow-500 animate-spin"
                style={{ animationDuration: "3s" }}
              />
            </div>

            {/* Desktop Nav Links */}
            {!isMobile && (
              <div className="hidden md:flex items-center space-x-8">
                {navLinks.map((link) => (
                  <a
                    key={link.key}
                    href={link.href}
                    className="relative text-gray-700 dark:text-gray-300 hover:text-rose-500 dark:hover:text-rose-400 transition-colors duration-300 group"
                  >
                    {t(`nav.${link.key}`)}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-rose-500 to-pink-500 group-hover:w-full transition-all duration-300" />
                  </a>
                ))}
              </div>
            )}

            {/* Controls (Lang, Theme, Menu) */}
            <div className="flex items-center space-x-3">
              {/* 🌐 Language Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="relative hover:scale-105 transition-transform"
                    onClick={handleButtonClick}
                  >
                    <Globe className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                    <span className="absolute -bottom-1 -right-1 text-[10px] font-bold text-rose-500">
                      {language.toUpperCase()}
                    </span>
                  </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent
                  align="end"
                  className="w-40 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md rounded-xl shadow-lg border border-gray-200 dark:border-gray-700"
                >
                  <DropdownMenuLabel className="text-xs text-gray-500 dark:text-gray-400">
                    Select language
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuRadioGroup
                    className="flex items-center"
                    value={language}
                    onValueChange={(value) => setLanguage(value as Language)}
                  >
                    {languages.map((lang) => (
                      <DropdownMenuRadioItem
                        key={lang.code}
                        value={lang.code}
                        className="flex items-center gap-2 text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md px-2 py-1.5"
                      >
                        <span className="ml-4">{lang.flag}</span>
                        {lang.label}
                      </DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* 🌙 / ☀️ Theme toggle */}
              <Button
                variant="ghost"
                size="icon"
                onClick={(e) => {
                  handleButtonClick(e);
                  toggleTheme();
                }}
                className="relative hover:rotate-180 transition-transform duration-500"
              >
                {theme === "light" ? (
                  <Moon className="w-5 h-5 text-gray-700" />
                ) : (
                  <Sun className="w-5 h-5 text-yellow-500" />
                )}
              </Button>

              {/* 📱 Mobile Menu Toggle */}
              {isMobile && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={(e) => {
                    handleButtonClick(e);
                    setMobileMenuOpen(!mobileMenuOpen);
                  }}
                  className="md:hidden"
                >
                  {mobileMenuOpen ? (
                    <X className="w-6 h-6" />
                  ) : (
                    <Menu className="w-6 h-6" />
                  )}
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobile && mobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-gray-900 shadow-lg animate-in slide-in-from-top duration-300">
            <div className="container mx-auto px-4 py-4 space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.key}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 text-gray-700 dark:text-gray-300 hover:text-rose-500 dark:hover:text-rose-400 transition-colors duration-300"
                >
                  {t(`nav.${link.key}`)}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Emoji animation */}
      {emoji && (
        <div
          key={emoji.id}
          className="fixed pointer-events-none z-[100] text-4xl animate-ping"
          style={{
            left: emoji.x,
            top: emoji.y,
            transform: "translate(-50%, -50%)",
          }}
        >
          {emoji.emoji}
        </div>
      )}
    </>
  );
};
