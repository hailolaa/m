import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Globe, Menu, X, Sun, Moon, ChevronDown } from 'lucide-react';


export default function Navbar() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileLangOpen, setMobileLangOpen] = useState(false);

  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setLangDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  const languages = [
    { code: 'en', name: 'English', flag: 'https://flagcdn.com/w40/us.png', label: 'ENG' },
    { code: 'amh', name: 'Amharic (አማርኛ)', flag: 'https://flagcdn.com/w160/et.png', label: 'AMH' },
    { code: 'tir', name: 'Tigrinya (ትግርኛ)', flag: 'https://flagcdn.com/w40/et.png', label: 'TIR' },
    { code: 'orm', name: 'Oromo (Afaan Oromoo)', flag: 'https://flagcdn.com/w40/et.png', label: 'ORM' },
    { code: 'som', name: 'Somali (Soomaali)', flag: 'https://flagcdn.com/w40/so.png', label: 'SOM' },
    { code: 'es', name: 'Spanish', flag: 'https://flagcdn.com/w40/es.png', label: 'ESP' },
    { code: 'fr', name: 'French', flag: 'https://flagcdn.com/w40/fr.png', label: 'FRA' },
    { code: 'de', name: 'German', flag: 'https://flagcdn.com/w40/de.png', label: 'DEU' },
    { code: 'it', name: 'Italian', flag: 'https://flagcdn.com/w40/it.png', label: 'ITA' },
    { code: 'pt', name: 'Portuguese', flag: 'https://flagcdn.com/w40/pt.png', label: 'POR' },
    { code: 'ar', name: 'Arabic', flag: 'https://flagcdn.com/w40/sa.png', label: 'ARA' },
    { code: 'zh', name: 'Chinese (中文)', flag: 'https://flagcdn.com/w40/cn.png', label: 'ZHO' },
    { code: 'jp', name: 'Japanese (日本語)', flag: 'https://flagcdn.com/w40/jp.png', label: 'JPN' },
  ];

  const currentLang = languages.find(l => i18n.language.startsWith(l.code)) || languages[0];

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setLangDropdownOpen(false);
  };

  // Detect scroll for that premium glassmorphism effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.about'), path: '/about' },
    { name: t('nav.products'), path: '/products' },
    { name: t('nav.business_areas'), path: '/business-areas' },
    { name: t('nav.production'), path: '/production' },
    { name: t('nav.team'), path: '/team' },
    { name: t('nav.contact'), path: '/contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex justify-between items-center">
        {/* Brand Logo */}
        <Link to="/" className="text-2xl font-black text-green-900 tracking-tighter">
          MATINSUN<span className="text-amber-500">.</span>
        </Link>

        {/* Desktop Links (lg only) */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-semibold transition-colors hover:text-green-600 ${
                location.pathname === link.path ? 'text-green-700' : 'text-gray-500'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Right Side (lg only) */}
        <div className="hidden lg:flex items-center space-x-4">
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors shadow-sm focus:outline-none"
            aria-label="Toggle Dark Mode"
          >
            {isDarkMode ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="group flex items-center space-x-2 bg-slate-100 hover:bg-slate-200 px-3 py-2 rounded-full transition-all duration-300 border border-slate-200"
            >
              <div className="flex items-center justify-center w-6 h-4 rounded overflow-hidden shadow-sm">
                <img src={currentLang.flag} alt={currentLang.name} className="w-full h-full object-cover" />
              </div>
              <span className="text-xs font-black uppercase tracking-widest text-green-900 group-hover:text-green-700">
                {currentLang.label}
              </span>
            </button>
            <AnimatePresence>
              {langDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-2 w-56 bg-white rounded-xl py-2 shadow-2xl border border-gray-100 max-h-[70vh] overflow-y-auto scrollbar-thin scrollbar-thumb-slate-200"
                >
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => changeLanguage(lang.code)}
                      className={`w-full text-left px-4 py-2.5 text-sm font-semibold hover:bg-slate-50 transition flex items-center justify-between ${
                        i18n.language.startsWith(lang.code) ? 'text-amber-500 bg-amber-50/50' : 'text-gray-700'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-4 rounded overflow-hidden shrink-0 shadow-sm border border-gray-100">
                          <img src={lang.flag} alt={lang.name} className="w-full h-full object-cover" />
                        </div>
                        <span>{lang.name}</span>
                      </div>
                      {i18n.language.startsWith(lang.code) && (
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                      )}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            to="/contact"
            className="bg-green-800 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-green-900 transition shadow-lg shadow-green-900/30 hover:shadow-green-900/50 hover:-translate-y-0.5"
          >
            {t('nav.contact')}
          </Link>
        </div>

        {/* Mobile/Tablet menu toggle (lg:hidden) */}
        <div className="lg:hidden flex items-center space-x-4">
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 rounded-full bg-slate-100 text-slate-700 transition-colors"
          >
            {isDarkMode ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <button
            className="p-2 text-green-900 focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu with Backdrop */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
            />
            
            {/* Menu Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-[80%] max-w-sm bg-white shadow-2xl z-50 lg:hidden flex flex-col"
            >
              <div className="flex justify-between items-center p-6 border-b border-gray-100">
                <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-xl font-black text-green-900 tracking-tighter">
                  MATINSUN<span className="text-amber-500">.</span>
                </Link>
                <button
                  className="p-2 text-gray-500"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <X size={24} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {/* Navigation Links */}
                <nav className="flex flex-col space-y-4">
                  {navLinks.map((link, idx) => (
                    <motion.div
                      key={link.path}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <Link
                        to={link.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`text-lg font-bold block transition-colors ${
                          location.pathname === link.path ? 'text-green-700' : 'text-gray-800 hover:text-green-600'
                        }`}
                      >
                        {link.name}
                      </Link>
                    </motion.div>
                  ))}
                </nav>

                {/* Language Switcher Section */}
                <div className="pt-6 border-t border-gray-100">
                  <button
                    onClick={() => setMobileLangOpen(!mobileLangOpen)}
                    className="flex items-center justify-between w-full text-gray-800 font-bold text-lg mb-4"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-5 rounded overflow-hidden shadow-sm">
                        <img src={currentLang.flag} alt={currentLang.name} className="w-full h-full object-cover" />
                      </div>
                      <span>{currentLang.name}</span>
                    </div>
                    <ChevronDown size={20} className={`transition-transform duration-300 ${mobileLangOpen ? 'rotate-180' : ''}`} />
                  </button>
                  
                  <AnimatePresence>
                    {mobileLangOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="grid grid-cols-2 gap-2 overflow-hidden"
                      >
                        {languages.map((lang) => (
                          <button
                            key={lang.code}
                            onClick={() => { changeLanguage(lang.code); setMobileMenuOpen(false); }}
                            className={`flex items-center space-x-2 p-2.5 rounded-xl text-xs font-bold transition-all ${
                              i18n.language.startsWith(lang.code) ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-slate-50 text-gray-600 hover:bg-slate-100 border border-transparent'
                            }`}
                          >
                            <div className="w-5 h-3.5 rounded-sm overflow-hidden shrink-0 shadow-sm">
                              <img src={lang.flag} alt={lang.name} className="w-full h-full object-cover" />
                            </div>
                            <span className="truncate">{lang.name.split(' (')[0]}</span>
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <div className="p-6 border-t border-gray-100 bg-slate-50">
                <Link
                  to="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center w-full bg-green-800 text-white py-4 rounded-2xl font-bold shadow-xl shadow-green-900/20 active:scale-[0.98] transition-transform"
                >
                  {t('nav.contact')}
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
