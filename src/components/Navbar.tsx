import { useState, useEffect, useCallback } from 'react';
import { Menu, X, Phone, Search, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import LiveSearch from './LiveSearch';

import { Link } from 'react-router-dom';

const navLinks = [
  { label: 'Departments', href: '/departments' },
  { label: 'Doctors',     href: '/doctors' },
  { label: 'About',       href: '/about' },
  { label: 'Awards',      href: '/awards' },
  { label: 'Reviews',     href: '/reviews' },
  { label: 'News',        href: '/news' },
  { label: 'Contact',     href: '/contact' },
];

interface NavbarProps {
  onOpenBooking?: () => void;
}

const Navbar = ({ onOpenBooking }: NavbarProps) => {
  const { t, i18n } = useTranslation();
  const [scrolled, setScrolled]       = useState(false);
  const [mobileOpen, setMobileOpen]   = useState(false);
  const [showSearch, setShowSearch]   = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Scroll detection + reading-progress bar
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  // Keyboard shortcut: Cmd/Ctrl+K for search
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setShowSearch(s => !s);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>

      <header role="banner">
        <nav
          aria-label="Main navigation"
          className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
            scrolled
              ? 'bg-black/75 backdrop-blur-2xl border-b border-white/[0.05] shadow-lg shadow-black/20'
              : 'bg-transparent'
          }`}
        >
          {/* Reading progress bar */}
          <div
            className="absolute bottom-0 left-0 h-[1.5px] bg-brand-teal transition-all duration-100 ease-linear"
            style={{ width: `${scrollProgress}%`, opacity: scrolled ? 1 : 0 }}
            role="progressbar"
            aria-label="Reading progress"
            aria-valuenow={Math.round(scrollProgress)}
            aria-valuemin={0}
            aria-valuemax={100}
          />

          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
            <div className="flex items-center justify-between h-20">

              {/* Logo */}
              <Link
                to="/"
                aria-label="Maidan Health — go to homepage"
                className="flex items-center gap-3 group flex-shrink-0"
              >
                <div
                  className="w-10 h-10 rounded-xl bg-brand-teal/15 border border-brand-teal/25 flex items-center justify-center
                             group-hover:bg-brand-teal/25 group-hover:border-brand-teal/40 group-hover:scale-105
                             transition-all duration-300"
                >
                  <span className="text-brand-teal font-heading italic text-xl select-none">M</span>
                </div>
                <span className="font-heading italic text-2xl text-white tracking-tight select-none">
                  Maidan<span className="text-brand-teal">Health</span>
                </span>
              </Link>

              {/* Desktop Links */}
              <div className="hidden lg:flex items-center gap-7" role="list">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    to={link.href}
                    className="text-white/60 hover:text-white text-[13px] font-body font-medium uppercase tracking-[0.08em]
                               transition-all duration-300 relative group"
                  >
                    {t(`nav.${link.label.toLowerCase()}`, link.label)}
                    <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-brand-teal transition-all duration-300 group-hover:w-full" />
                  </Link>
                ))}
              </div>

              {/* Desktop Actions */}
              <div className="hidden lg:flex items-center gap-3">
                {/* Language Switcher */}
                <button
                  onClick={() => i18n.changeLanguage(i18n.language === 'ar' ? 'en' : 'ar')}
                  aria-label="Toggle Language"
                  className="flex items-center gap-2 px-3 py-2 rounded-xl text-white/35 hover:text-white/70
                             border border-transparent hover:border-white/[0.08] hover:bg-white/[0.04]
                             transition-all duration-300 text-sm font-body font-medium uppercase tracking-widest"
                >
                  <Globe className="w-4 h-4" />
                  <span>{i18n.language === 'ar' ? 'EN' : 'عربي'}</span>
                </button>

                {/* Search */}
                <button
                  onClick={() => setShowSearch(true)}
                  aria-label="Open search (Ctrl+K)"
                  title="Search (Ctrl+K)"
                  className="flex items-center gap-2 px-3 py-2 rounded-xl text-white/35 hover:text-white/70
                             border border-transparent hover:border-white/[0.08] hover:bg-white/[0.04]
                             transition-all duration-300 text-sm font-body font-light"
                >
                  <Search className="w-4 h-4" />
                  <span className="hidden xl:block">Search</span>
                  <kbd className="hidden xl:flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-white/[0.04]
                                  border border-white/[0.06] font-mono text-[9px] text-white/20">
                    ⌘K
                  </kbd>
                </button>

                {/* Phone */}
                <a
                  href="tel:+1800000000"
                  aria-label="Call us: 1800-000-000"
                  className="flex items-center gap-2 text-white/40 hover:text-white/70 text-sm font-body font-light
                             transition-colors duration-300 px-3 py-2"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>1800-000-000</span>
                </a>

                {/* Book CTA */}
                <button
                  onClick={onOpenBooking}
                  aria-label="Book an appointment"
                  className="bg-brand-teal hover:bg-brand-teal-dark text-white rounded-full px-6 py-2.5
                             text-sm font-body font-medium transition-all duration-300
                             hover:shadow-lg hover:shadow-brand-teal/25 hover:-translate-y-0.5
                             active:translate-y-0 active:shadow-none focus-visible:ring-2
                             focus-visible:ring-brand-teal focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  Book Appointment
                </button>
              </div>

              {/* Mobile: Search + Toggle */}
              <div className="flex items-center gap-2 lg:hidden">
                <button
                  onClick={() => setShowSearch(true)}
                  aria-label="Search"
                  className="text-white/50 hover:text-white p-2 transition-colors"
                >
                  <Search className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setMobileOpen(o => !o)}
                  aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                  aria-expanded={mobileOpen}
                  aria-controls="mobile-menu"
                  className="text-white/60 hover:text-white p-2 transition-colors"
                >
                  {mobileOpen
                    ? <X className="w-6 h-6" aria-hidden />
                    : <Menu className="w-6 h-6" aria-hidden />
                  }
                </button>
              </div>
            </div>
          </div>
        </nav>
      </header>

      {/* ── Mobile Drawer ── */}
      <div
        id="mobile-menu"
        aria-label="Mobile navigation"
        className={`fixed inset-0 z-40 transition-all duration-500 lg:hidden ${
          mobileOpen ? 'visible' : 'invisible'
        }`}
      >
        {/* Backdrop */}
        <div
          role="presentation"
          className={`absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-500 ${
            mobileOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={closeMobile}
        />

        {/* Drawer panel */}
        <nav
          aria-label="Mobile navigation links"
          className={`absolute right-0 top-0 h-full w-80 max-w-[85vw] bg-black/95 backdrop-blur-2xl
                      border-l border-white/[0.05] transform transition-transform duration-500 ease-out ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex flex-col gap-1 pt-24 px-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                onClick={closeMobile}
                className="text-white/70 hover:text-white text-3xl font-heading italic tracking-tight py-3
                           border-b border-white/[0.04] flex items-center justify-between group transition-colors"
              >
                {t(`nav.${link.label.toLowerCase()}`, link.label)}
              </Link>
            ))}

            <button
              onClick={() => { closeMobile(); onOpenBooking?.(); }}
              className="mt-6 bg-brand-teal hover:bg-brand-teal-dark text-white rounded-full px-6 py-3.5
                         text-sm font-body font-medium text-center transition-all duration-300 w-full"
            >
              Book Appointment
            </button>

            <a
              href="tel:+1800000000"
              className="flex items-center justify-center gap-2 text-white/35 text-sm font-body font-light mt-3"
            >
              <Phone className="w-4 h-4" aria-hidden />
              1800-000-000
            </a>
          </div>
        </nav>
      </div>

      {/* ── Live Search Overlay ── */}
      {showSearch && <LiveSearch onClose={() => setShowSearch(false)} />}
    </>
  );
};

export default Navbar;
