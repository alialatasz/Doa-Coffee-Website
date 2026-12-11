'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCartStore } from '@/store/cartStore';
import { useLanguageStore } from '@/store/languageStore';
import { useThemeStore } from '@/store/themeStore';
import { useAuthStore } from '@/store/authStore';

export default function Navbar() {
  const [mounted, setMounted] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const { getTotalItems, openCart } = useCartStore();
  const { lang, setLang, t } = useLanguageStore();
  const { theme, toggleTheme } = useThemeStore();
  const { user, logout } = useAuthStore();

  useEffect(() => {
    setMounted(true);

    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalItems = mounted ? getTotalItems() : 0;
  const currentLang = mounted ? lang : 'id';
  const currentTheme = mounted ? theme : 'dark';
  const currentUser = mounted ? user : null;

  // Cek apakah navbar sedang berada di atas Hero Slider (Halaman Katalog, belum scroll)
  const isHeroPage = pathname === '/catalog' || pathname === '/';
  const isOverHero = isHeroPage && !isScrolled;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        isOverHero
          ? 'bg-gradient-to-b from-black/85 via-black/40 to-transparent py-5 text-white'
          : isScrolled || !isHeroPage
            ? currentTheme === 'light'
              ? 'bg-[#FAF8F5]/90 backdrop-blur-md border-b border-stone-200/80 shadow-sm py-3.5'
              : 'bg-black/85 backdrop-blur-md border-b border-white/5 shadow-lg py-3.5'
            : currentTheme === 'light'
              ? 'bg-[#FAF8F5]/90 backdrop-blur-md border-b border-stone-200/80 shadow-sm py-3.5'
              : 'bg-black/85 backdrop-blur-md border-b border-white/5 shadow-lg py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between">
        
        {/* Brand Wordmark (Kiri) */}
        <Link href="/catalog" className="flex items-center gap-2 group">
          <span className={`font-serif text-lg sm:text-2xl font-black tracking-wider transition-colors ${
            !isOverHero && currentTheme === 'light'
              ? 'text-stone-900 group-hover:text-amber-600'
              : 'text-white group-hover:text-amber-400'
          }`}>
            DOA<span className="text-amber-500">.</span>COFFEE
          </span>
        </Link>

        {/* Navigation Links Center (Converse Style - Clean & Text Only) */}
        <nav className="hidden md:flex items-center gap-8 text-xs font-mono tracking-widest uppercase">
          <Link
            href="/catalog"
            className={`transition-colors duration-200 hover:text-amber-500 ${
              pathname === '/catalog' 
                ? 'text-amber-500 font-bold' 
                : !isOverHero && currentTheme === 'light'
                  ? 'text-stone-700 hover:text-stone-950 font-medium'
                  : 'text-stone-300 hover:text-white'
            }`}
          >
            {t('nav_catalog')}
          </Link>

          <Link
            href="/about"
            className={`transition-colors duration-200 hover:text-amber-500 ${
              pathname === '/about' 
                ? 'text-amber-500 font-bold' 
                : !isOverHero && currentTheme === 'light'
                  ? 'text-stone-700 hover:text-stone-950 font-medium'
                  : 'text-stone-300 hover:text-white'
            }`}
          >
            {t('nav_about')}
          </Link>

          <Link
            href="/blog"
            className={`transition-colors duration-200 hover:text-amber-500 ${
              pathname === '/blog' 
                ? 'text-amber-500 font-bold' 
                : !isOverHero && currentTheme === 'light'
                  ? 'text-stone-700 hover:text-stone-950 font-medium'
                  : 'text-stone-300 hover:text-white'
            }`}
          >
            {t('nav_blog')}
          </Link>

          <Link
            href="/contact"
            className={`transition-colors duration-200 hover:text-amber-500 ${
              pathname === '/contact' 
                ? 'text-amber-500 font-bold' 
                : !isOverHero && currentTheme === 'light'
                  ? 'text-stone-700 hover:text-stone-950 font-medium'
                  : 'text-stone-300 hover:text-white'
            }`}
          >
            {t('nav_contact')}
          </Link>

          {currentUser?.role === 'admin' && (
            <Link
              href="/admin"
              className={`transition-colors duration-200 hover:text-amber-500 ${
                pathname === '/admin'
                  ? 'text-amber-500 font-bold'
                  : !isOverHero && currentTheme === 'light'
                    ? 'text-stone-700 hover:text-stone-950 font-medium'
                    : 'text-stone-300 hover:text-white'
              }`}
            >
              ADMIN
            </Link>
          )}
        </nav>

        {/* Right Side Controls: Account, Cart Icon, ID | EN & Theme Switcher */}
        <div className="flex items-center gap-3 sm:gap-5">
          
          {/* Account / Login Control */}
          {currentUser ? (
            <div className="hidden sm:flex items-center gap-2 text-[11px] font-mono">
              <Link
                href={currentUser.role === 'admin' ? '/admin' : '/catalog'}
                className={`max-w-[100px] truncate transition-colors ${
                  !isOverHero && currentTheme === 'light'
                    ? 'text-stone-800 hover:text-amber-600'
                    : 'text-stone-200 hover:text-amber-400'
                }`}
                title={currentUser.email}
              >
                {currentUser.name.split(' ')[0]}
              </Link>
              <button
                type="button"
                onClick={logout}
                className="text-[10px] uppercase text-stone-400 hover:text-red-400 transition-colors cursor-pointer"
              >
                {currentLang === 'id' ? 'Keluar' : 'Out'}
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className={`p-1.5 transition-colors focus:outline-none ${
                !isOverHero && currentTheme === 'light'
                  ? 'text-stone-800 hover:text-amber-600'
                  : 'text-stone-200 hover:text-amber-400'
              }`}
              aria-label={currentLang === 'id' ? 'Masuk Akun' : 'Sign In'}
              title={currentLang === 'id' ? 'Masuk / Daftar' : 'Sign In / Register'}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </Link>
          )}
          
          {/* Minimalist Cart Icon */}
          <button
            onClick={openCart}
            className={`relative p-1.5 transition-colors focus:outline-none ${
              !isOverHero && currentTheme === 'light'
                ? 'text-stone-800 hover:text-amber-600'
                : 'text-stone-200 hover:text-amber-400'
            }`}
            aria-label="Keranjang Belanja"
          >
            {/* Sleek Minimalist Shopping Bag SVG */}
            <svg
              className="w-5 h-5 sm:w-6 sm:h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>

            {/* Badge Counter */}
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-amber-500 text-stone-950 font-mono font-bold text-[10px] w-4 h-4 sm:w-4.5 sm:h-4.5 rounded-full flex items-center justify-center leading-none shadow-sm">
                {totalItems}
              </span>
            )}
          </button>

          {/* Language Switcher: ID | EN */}
          <div className={`flex items-center text-xs font-mono tracking-wider select-none border-l pl-3 sm:pl-4 ${
            !isOverHero && currentTheme === 'light' ? 'border-stone-300' : 'border-white/20'
          }`}>
            <button
              type="button"
              onClick={() => setLang('id')}
              className={`transition-colors duration-150 py-1 px-1 ${
                currentLang === 'id'
                  ? 'text-amber-500 font-bold'
                  : !isOverHero && currentTheme === 'light'
                    ? 'text-stone-500 hover:text-stone-900 font-medium'
                    : 'text-stone-400 hover:text-white'
              }`}
            >
              ID
            </button>
            <span className={`mx-1 ${!isOverHero && currentTheme === 'light' ? 'text-stone-400' : 'text-stone-600'}`}>|</span>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`transition-colors duration-150 py-1 px-1 ${
                currentLang === 'en'
                  ? 'text-amber-500 font-bold'
                  : !isOverHero && currentTheme === 'light'
                    ? 'text-stone-500 hover:text-stone-900 font-medium'
                    : 'text-stone-400 hover:text-white'
              }`}
            >
              EN
            </button>
          </div>

          {/* Theme Switcher: Letakkan di sebelah kanan ID | EN (Animasi Transisi Halus & Mewah) */}
          <button
            type="button"
            onClick={toggleTheme}
            className={`relative w-8 h-8 sm:w-9 sm:h-9 rounded-full transition-all duration-300 focus:outline-none flex items-center justify-center active:scale-90 overflow-hidden cursor-pointer ${
              !isOverHero && currentTheme === 'light'
                ? 'bg-amber-500/10 hover:bg-amber-500/20 text-amber-600 border border-amber-600/20 shadow-sm'
                : 'bg-white/10 hover:bg-white/20 text-amber-400 border border-white/15 shadow-sm'
            }`}
            aria-label={currentTheme === 'dark' ? 'Aktifkan Mode Terang (Light Mode)' : 'Aktifkan Mode Gelap (Dark Mode)'}
            title={currentTheme === 'dark' ? 'Mode Gelap (Klik untuk Light Mode)' : 'Mode Terang (Klik untuk Dark Mode)'}
          >
            {/* Ikon Matahari (Light Mode) - Spin & Scale Spring Animation */}
            <div
              className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                currentTheme === 'light'
                  ? 'rotate-0 scale-100 opacity-100'
                  : 'rotate-90 scale-0 opacity-0 pointer-events-none'
              }`}
            >
              <svg className="w-4 h-4 sm:w-4.5 sm:h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <circle cx="12" cy="12" r="4" strokeWidth="2" stroke="currentColor" fill="currentColor" fillOpacity="0.2" />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 2v2m0 16v2m10-10h-2M4 12H2m17.07 7.07l-1.41-1.41M6.34 6.34L4.93 4.93m14.14 0l-1.41 1.41M6.34 17.66l-1.41 1.41"
                />
              </svg>
            </div>

            {/* Ikon Bulan (Dark Mode) - Spin & Scale Spring Animation */}
            <div
              className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                currentTheme === 'dark'
                  ? 'rotate-0 scale-100 opacity-100'
                  : '-rotate-90 scale-0 opacity-0 pointer-events-none'
              }`}
            >
              <svg className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-amber-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M21.64 13a1 1 0 00-1.05-.14 8.05 8.05 0 01-3.37.73A8.15 8.15 0 019.08 5.49a8.59 8.59 0 01.25-2A1 1 0 008 2.36 10.14 10.14 0 1022 14.05a1 1 0 00-.36-1.05zm-9.5 7.1A8.14 8.14 0 014 12a8.1 8.1 0 014.28-7.1 10.16 10.16 0 001.44 9.17 10.16 10.16 0 008.38 5.67 8.18 8.18 0 01-5.96.36z" />
              </svg>
            </div>
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-1.5 focus:outline-none ${
              !isOverHero && currentTheme === 'light' ? 'text-stone-800' : 'text-stone-200'
            }`}
            aria-label="Toggle Mobile Menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

        </div>
      </div>

      {/* Mobile Dropdown Nav Menu */}
      {isMobileMenuOpen && (
        <div className={`md:hidden backdrop-blur-xl border-t px-6 py-6 mt-3 space-y-4 text-xs font-mono uppercase tracking-widest ${
          currentTheme === 'light'
            ? 'bg-[#FAF8F5]/98 border-stone-200 text-stone-800'
            : 'bg-black/95 border-white/10 text-stone-200'
        }`}>
          <Link
            href="/catalog"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block hover:text-amber-500 py-1"
          >
            {t('nav_catalog')}
          </Link>
          <Link
            href="/about"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block hover:text-amber-500 py-1"
          >
            {t('nav_about')}
          </Link>
          <Link
            href="/blog"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block hover:text-amber-500 py-1"
          >
            {t('nav_blog')}
          </Link>
          <Link
            href="/contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block hover:text-amber-500 py-1"
          >
            {t('nav_contact')}
          </Link>
          {currentUser?.role === 'admin' && (
            <Link
              href="/admin"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block text-amber-500 font-bold py-1"
            >
              ADMIN DASHBOARD
            </Link>
          )}
          <div className="pt-3 border-t border-white/10">
            {currentUser ? (
              <button
                type="button"
                onClick={() => {
                  logout();
                  setIsMobileMenuOpen(false);
                }}
                className="block text-red-400 hover:text-red-300 py-1 uppercase"
              >
                {currentLang === 'id' ? `Keluar (${currentUser.name})` : `Logout (${currentUser.name})`}
              </button>
            ) : (
              <Link
                href="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-amber-500 hover:text-amber-400 py-1"
              >
                {currentLang === 'id' ? 'Masuk / Daftar Akun' : 'Sign In / Register'}
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
