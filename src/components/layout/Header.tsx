'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavigationItem {
  name: string;
  href: string;
  width: string;
}

const navigation: NavigationItem[] = [
  { name: 'Home', href: '#home', width: '80px' },
  { name: 'About', href: '#about', width: '90px' },
  { name: 'Projects', href: '#projects', width: '110px' },
  { name: 'Contact', href: '#contact', width: '100px' },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [positions, setPositions] = useState<number[]>([]);
  const [currentLanguage, setCurrentLanguage] = useState<'vi' | 'en'>('vi');
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);

  const buttonsRef = useRef<Map<string, HTMLButtonElement> | null>(null);
  const languageDropdownRef = useRef<HTMLDivElement>(null);

  // 🎯 SIMPLIFIED: Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      // Ignore observer updates while programmatic scroll is running
      if (isScrolling) return;

      // Prefer the section currently at the center of the viewport
      try {
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        const el = document.elementFromPoint(centerX, centerY) as HTMLElement | null;
        const section = el ? el.closest('section[id]') as HTMLElement | null : null;
        if (section && section.id) {
          setTimeout(() => setActiveSection(section.id), 80);
          return;
        }
      } catch {
        // ignore elementFromPoint errors in some environments
      }

      // Fallback: Choose the entry with the largest intersectionRatio (most visible)
      let best: IntersectionObserverEntry | null = null;
      entries.forEach(entry => {
        if (!best || entry.intersectionRatio > best.intersectionRatio) best = entry;
      });

      if (best) {
        // debounce small delay to avoid quick flips
        setTimeout(() => setActiveSection(best!.target.id), 80);
      }
    }, {
      // 🎯 GIỮ NGUYÊN - đã khớp với Hook
      // Use top offset in px for sticky header and expand bottom to 50% to detect earlier
      rootMargin: '-10% 0px 70% 0px',
      threshold: 0.1
    });

    // 🎯 THÊM timeout nhỏ đợi DOM ready
    const timer = setTimeout(() => {
      navigation.forEach(item => {
        const element = document.getElementById(item.href.substring(1));
        if (element) {
          observer.observe(element);
        }
      });
    }, 100);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [isScrolling]);

  // 🎯 SIMPLIFIED: Tính toán positions
  useEffect(() => {
    const calculatePositions = () => {
      const map = getButtonsMap();
      const newPositions: number[] = [0];

      navigation.forEach((item, index) => {
        const button = map.get(item.href);
        if (button && index < navigation.length - 1) {
          const gap = 8;
          const nextPosition = newPositions[index] + button.offsetWidth + gap;
          newPositions.push(nextPosition);
        }
      });

      return newPositions;
    };

    const timer = setTimeout(() => setPositions(calculatePositions()), 100);
    return () => clearTimeout(timer);
  }, [activeSection]);

  // 🎯 Click outside để đóng language dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (languageDropdownRef.current && !languageDropdownRef.current.contains(event.target as Node)) {
        setIsLanguageOpen(false);
      }
    };

    if (isLanguageOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isLanguageOpen]);

  const getActiveItem = () => navigation.find(item => item.href.substring(1) === activeSection);
  const getActiveIndex = () => navigation.findIndex(item => item.href.substring(1) === activeSection);

  const getButtonsMap = () => {
    if (!buttonsRef.current) buttonsRef.current = new Map();
    return buttonsRef.current;
  };

  // 🎯 ENHANCED: Smooth scroll với Framer Motion animation
  const handleScroll = async (href: string) => {
    if (isScrolling) return;

    const element = document.getElementById(href.substring(1));
    if (!element) return;

    setIsScrolling(true);
    // 🎯 SET ACTIVE SECTION NGAY LẬP TỨC
    setActiveSection(href.substring(1));

    const headerHeight = 80;
    const elementRect = element.getBoundingClientRect();
    const offsetPosition = elementRect.top + window.pageYOffset - headerHeight;

    const startPosition = window.pageYOffset;
    const distance = offsetPosition - startPosition;

    // 🎯 ĐIỀU CHỈNH DURATION CHO MƯỢT
    const duration = Math.min(1200, Math.max(600, Math.abs(distance) * 0.8));

    const startTime = performance.now();

    const animateScroll = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // 🎯 EASING MƯỢT HƠN
      const easeOutCubic = 1 - Math.pow(1 - progress, 3);

      window.scrollTo(0, startPosition + (distance * easeOutCubic));

      if (progress < 1) {
        requestAnimationFrame(animateScroll);
      } else {
        // 🎯 FINAL ADJUSTMENT để chính xác
        window.scrollTo(0, offsetPosition);
        setTimeout(() => {
          setIsScrolling(false);
        }, 50);
      }
    };

    requestAnimationFrame(animateScroll);
    setIsMenuOpen(false);
  };

  const handleEmailClick = () => {
    window.location.href = 'mailto:your-email@gmail.com';
  };

  const handleLanguageToggle = () => {
    setIsLanguageOpen(!isLanguageOpen);
  };

  const handleLanguageChange = (lang: 'vi' | 'en') => {
    setCurrentLanguage(lang);
    setIsLanguageOpen(false);
    // Thêm logic change language tại đây
  };

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-[80px]">

          {/* Logo với Framer Motion */}
          <motion.button
            onClick={() => handleScroll('#home')}
            className="flex items-center cursor-pointer space-x-2 text-xl font-bold hover:text-blue-600 transition-colors group min-w-[120px]"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={isScrolling}
          >
            <motion.span
              animate={{ rotate: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 5 }}
            >
              🚀
            </motion.span>
            <span className='select-none whitespace-nowrap'>QuocHoi</span>
          </motion.button>

          {/* Desktop Navigation với Framer Motion */}
          <div className="hidden md:flex space-x-2 relative min-w-0 flex-1 justify-center">
            <div className="relative flex space-x-2">
              {navigation.map((item) => {
                const isActive = activeSection === item.href.substring(1);

                return (
                  <motion.button
                    key={item.name}
                    ref={(el) => {
                      const map = getButtonsMap();
                      if (el) map.set(item.href, el);
                      else map.delete(item.href);
                    }}
                    onClick={() => handleScroll(item.href)}
                    disabled={isScrolling}
                    className={`relative cursor-pointer text-sm font-medium rounded-full transition-all duration-300 overflow-hidden group focus:outline-none focus:ring-0 z-10 flex-shrink-0 ${isActive
                      ? 'text-blue-600'
                      : 'text-gray-600 hover:text-blue-600'
                      } ${isScrolling ? 'opacity-70 cursor-not-allowed' : ''
                      }`}
                    style={{ width: item.width, height: '48px' }}
                    whileHover={!isScrolling ? {} : {}}
                    whileTap={!isScrolling ? { scale: 0.95 } : {}}
                  >
                    <span className="relative z-20 flex items-center justify-center font-semibold w-full h-full select-none">
                      {item.name}
                    </span>

                    {/* Hover effect */}
                    {!isActive && !isScrolling && (
                      <motion.div
                        className="absolute inset-0 bg-gray-100 rounded-full opacity-0"
                        whileHover={{ opacity: 1 }}
                        transition={{ duration: 0.2 }}
                      />
                    )}
                  </motion.button>
                );
              })}

              {/* Active slider với Framer Motion */}
              <AnimatePresence>
                {getActiveItem() && positions.length > 0 && (
                  <motion.div
                    className="absolute bottom-0 h-12 bg-blue-50/80 backdrop-blur-sm rounded-full border border-blue-200/50 z-0"
                    style={{ width: getActiveItem()?.width }}
                    initial={{ x: positions[getActiveIndex()] || 0, opacity: 0, scale: 0.8 }}
                    animate={{
                      x: positions[getActiveIndex()] || 0,
                      opacity: 1,
                      scale: 1
                    }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    // Trong Header - sửa slider transition
                    transition={{
                      type: "tween",
                      stiffness: 600,    // 🎯 Mềm mại hơn
                      damping: 50,       // 🎯 Ít ma sát hơn
                      duration: 0.6      // 🎯 Thời gian vừa phải
                    }}
                  />
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Action Buttons với Framer Motion */}
          <div className="flex items-center space-x-2">
            {/* Send Email Button */}
            <motion.button
              onClick={handleEmailClick}
              className="relative p-2 text-gray-500 hover:text-blue-500 transition-all duration-300 group cursor-pointer rounded-lg"
              title="Send Email"
              whileHover={{ scale: 1.1, rotate: 10 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg className="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
              </svg>
            </motion.button>

            {/* Language Selector */}
            <div className="relative" ref={languageDropdownRef}>
              <motion.button
                onClick={handleLanguageToggle}
                className="relative p-2 text-gray-500 hover:text-blue-500 transition-all duration-300 group cursor-pointer rounded-lg"
                title="Change Language"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                <svg
                  className="size-5 group-hover:scale-110 transition-transform duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="m10.5 21 5.25-11.25L21 21m-9-3h7.5M3 5.621a48.474 48.474 0 0 1 6-.371m0 0c1.12 0 2.233.038 3.334.114M9 5.25V3m3.334 2.364C11.176 10.658 7.69 15.08 3 17.502m9.334-12.138c.896.061 1.785.147 2.666.257m-4.589 8.495a18.023 18.023 0 0 1-3.827-5.802" />
                </svg>

                {/* Current language badge */}
                <div className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-blue-500 text-white text-[8px] rounded-full flex items-center justify-center transform group-hover:scale-125 transition-transform duration-300">
                  {currentLanguage === 'vi' ? 'VN' : 'EN'}
                </div>
              </motion.button>

              {/* Language Dropdown với Framer Motion */}
              <AnimatePresence>
                {isLanguageOpen && (
                  <motion.div
                    className="absolute right-0 top-full mt-2 w-28 bg-white backdrop-blur-md border border-gray-200 rounded-lg shadow-lg py-1 z-50 min-w-[112px] overflow-hidden"
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                  >
                    <motion.div className={`${currentLanguage === 'vi' ? 'bg-blue-50 text-blue-600' : 'text-gray-700'}`}>
                      <motion.button
                        onClick={() => handleLanguageChange('vi')}
                        className={`w-full px-3 py-1.5 text-left transition-all duration-200 flex items-center cursor-pointer space-x-2 text-sm `}
                        whileHover={{ x: 5 }}
                      >
                        <span className="w-4 text-center text-xs">🇻🇳</span>
                        <span className="text-xs">Việt</span>
                      </motion.button>
                    </motion.div>
                    <motion.div className={`${currentLanguage === 'en' ? 'bg-blue-50 text-blue-600' : 'text-gray-700'}`}>
                      <motion.button
                        onClick={() => handleLanguageChange('en')}
                        className={`w-full px-3 py-1.5 text-left transition-all duration-200 flex items-center space-x-2 cursor-pointer text-sm `}
                        whileHover={{ x: 5 }}
                      >
                        <span className="w-4 text-center text-xs">🇺🇸</span>
                        <span className="text-xs">Eng</span>
                      </motion.button>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile menu button */}
          <motion.button
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors focus:outline-none focus:ring-0"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            whileTap={{ scale: 0.9 }}
            disabled={isScrolling}
          >
            <div className="w-6 h-6 flex items-center justify-center">
              {isMenuOpen ? '✕' : '☰'}
            </div>
          </motion.button>
        </div>

        {/* Mobile Navigation với Framer Motion */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              className="md:hidden py-4 border-t border-gray-200 bg-white/95 backdrop-blur-sm"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex flex-col space-y-2">
                {navigation.map((item) => (
                  <motion.button
                    key={item.name}
                    onClick={() => handleScroll(item.href)}
                    disabled={isScrolling}
                    className={`px-4 py-3 rounded-lg text-left font-medium transition-all duration-300 overflow-hidden focus:outline-none focus:ring-0 flex items-center justify-between ${activeSection === item.href.substring(1)
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-600 hover:text-blue-600'
                      } ${isScrolling ? 'opacity-70 cursor-not-allowed' : ''
                      }`}
                    whileHover={!isScrolling ? { x: 10 } : {}}
                    whileTap={!isScrolling ? { scale: 0.95 } : {}}
                  >
                    <span className="select-none">{item.name}</span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}