import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsPopupOpen(document.body.classList.contains('popup-open'));

    const handlePopupState = (e: Event) => {
      const customEvent = e as CustomEvent<{ open: boolean }>;
      setIsPopupOpen(customEvent.detail?.open || false);
    };

    window.addEventListener('popup-state', handlePopupState);

    const observer = new MutationObserver(() => {
      setIsPopupOpen(document.body.classList.contains('popup-open'));
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });

    return () => {
      window.removeEventListener('popup-state', handlePopupState);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else if (!document.body.classList.contains('popup-open')) {
      document.body.style.overflow = 'auto';
    }
  }, [isMenuOpen]);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Works', href: '#works' },
    { name: 'Contact', href: '#contact' },
  ];

  const scrollToTarget = (targetId: string) => {
    const elem = document.getElementById(targetId);
    if (elem) {
      const offset = 80;
      const elementPosition = elem.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMenuOpen(false);

    if (href.startsWith('/')) {
      navigate(href);
      return;
    }

    const targetId = href.replace('#', '');
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => scrollToTarget(targetId), 150);
    } else {
      scrollToTarget(targetId);
    }
  };

  const openContactModal = () => {
    setIsMenuOpen(false);
    window.dispatchEvent(new CustomEvent('open-contact-modal'));
  };

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: isPopupOpen ? -80 : 0, opacity: isPopupOpen ? 0 : 1 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 w-full z-[1000] transition-[padding] duration-300 px-6 md:px-12 lg:px-16 pointer-events-none ${
          scrolled ? 'py-3' : 'py-5 md:py-7'
        }`}
      >
        <div
          className={`max-w-[1440px] mx-auto flex items-center justify-between gap-8 transition-all duration-300 pointer-events-auto ${
            scrolled
              ? 'bg-[#0D0F12]/90 backdrop-blur-xl py-2.5 px-6 rounded-full border border-white/10 shadow-2xl text-white'
              : 'bg-transparent py-0 px-0 text-white'
          }`}
        >
          {/* Zone 1: Brand Wordmark */}
          <motion.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="font-heading font-black tracking-tight text-2xl md:text-[26px] uppercase text-white hover:text-[#FF4D12] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D12] rounded-sm"
          >
            yourtchguy
          </motion.a>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-8 text-xs font-semibold uppercase tracking-[0.14em]"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-white/80 hover:text-white transition-colors relative py-1 group whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D12] rounded-sm"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#FF4D12] transition-all duration-200 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Zone 3: Mobile Toggle */}
          <div className="flex items-center shrink-0 md:hidden">
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2.5 text-white hover:text-[#FF4D12] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D12] rounded-lg min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Toggle Menu"
              aria-expanded={isMenuOpen}
            >
              <div className="space-y-1.5">
                <span className="block w-5 h-[2px] bg-current" />
                <span className="block w-5 h-[2px] bg-current" />
                <span className="block w-3.5 h-[2px] bg-current ml-auto" />
              </div>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Fullscreen Drawer Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[950] bg-[#0D0F12]/98 backdrop-blur-2xl flex items-center justify-center"
            aria-hidden={!isMenuOpen}
          >
            <motion.button
              type="button"
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
              transition={{ duration: 0.25 }}
              onClick={() => setIsMenuOpen(false)}
              className="absolute top-6 right-6 text-white hover:text-[#FF4D12] p-3 rounded-full border border-white/10 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Close Menu"
            >
              <X className="w-5 h-5" />
            </motion.button>

            <div className="text-center space-y-6 p-8">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05, duration: 0.35 }}
                className="text-xs font-mono tracking-[0.2em] text-[#FF4D12] uppercase"
              >
                yourtchguy · Daniel Samuel
              </motion.p>
              <div className="space-y-3">
                {navLinks.map((link, idx) => (
                  <motion.a
                    key={link.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ delay: 0.08 + idx * 0.05, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="block font-heading font-black text-4xl sm:text-5xl text-white hover:text-[#FF4D12] uppercase tracking-tight transition-colors py-1"
                  >
                    {link.name}
                  </motion.a>
                ))}
              </div>
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.34, duration: 0.35 }}
                className="pt-4"
              >
                <button
                  type="button"
                  onClick={openContactModal}
                  className="inline-flex items-center gap-3 bg-[#FF4D12] text-white py-3 px-7 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-white hover:text-[#111418] transition-colors"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
