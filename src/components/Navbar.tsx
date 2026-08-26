import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, Menu, X, MapPin, Sparkles } from 'lucide-react';
import { BUSINESS_INFO } from '../data/jewelleryData';

interface NavbarProps {
  onOpenEnquiryModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenEnquiryModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Collections', href: '#collections' },
    { name: 'About Us', href: '#about' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Popular', href: '#popular' },
    { name: 'Occasions', href: '#occasions' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#141312]/95 backdrop-blur-md text-[#FAF8F5] py-3 shadow-xl border-b border-[#C5A880]/20'
          : 'bg-[#141312]/80 backdrop-blur-sm text-[#FAF8F5] py-4.5 border-b border-[#C5A880]/15'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo / Wordmark */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-2.5 group cursor-pointer"
            aria-label="JP JEWELLERS Home"
          >
            <div className="w-10 h-10 rounded-full border border-[#DFBE82]/40 bg-gradient-to-br from-[#242220] to-[#121110] flex items-center justify-center shadow-inner group-hover:border-[#DFBE82] transition-colors duration-300">
              <span className="font-serif-luxury text-xl font-bold tracking-wider gold-gradient-text">
                JP
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif-luxury text-xl sm:text-2xl font-bold tracking-wider text-[#FAF8F5] group-hover:text-[#DFBE82] transition-colors duration-300">
                JP JEWELLERS
              </span>
              <span className="text-[10px] tracking-[0.25em] text-[#C5A880] uppercase -mt-1 font-medium">
                Samastipur • Dharampur Chowk
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-7" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-[13.5px] uppercase tracking-widest text-[#E5E0D8]/85 hover:text-[#DFBE82] font-medium transition-colors duration-200 py-1 relative group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#DFBE82] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Desktop Action CTAs */}
          <div className="hidden sm:flex items-center space-x-3">
            {/* Direct Call Button */}
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold tracking-wider text-[#FAF8F5] border border-[#C5A880]/30 hover:border-[#DFBE82] hover:bg-[#C5A880]/10 transition-all duration-200"
              aria-label={`Call JP JEWELLERS at ${BUSINESS_INFO.phoneDisplay}`}
            >
              <Phone className="w-3.5 h-3.5 text-[#DFBE82]" />
              <span>{BUSINESS_INFO.phone}</span>
            </a>

            {/* WhatsApp CTA */}
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold tracking-wider text-[#141312] gold-gradient-bg hover:brightness-110 shadow-sm transition-all duration-200 transform hover:-translate-y-0.5"
              aria-label="Chat with JP JEWELLERS on WhatsApp"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#141312] fill-current" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu & WhatsApp Quick Button */}
          <div className="flex items-center gap-2 lg:hidden">
            {/* Quick WhatsApp on Mobile */}
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366] sm:hidden"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
            </a>

            {/* Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-[#DFBE82] hover:text-[#FAF8F5] hover:bg-[#2A2724] transition-colors focus:outline-none"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-full bg-[#141312]/98 backdrop-blur-xl border-b border-[#C5A880]/30 shadow-2xl transition-all duration-300 animate-fadeIn">
          <div className="px-5 pt-4 pb-8 space-y-4 max-w-md mx-auto">
            <div className="flex flex-col space-y-2.5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="px-3 py-2.5 rounded-lg text-base font-serif-luxury tracking-wider text-[#EAE4DC] hover:text-[#DFBE82] hover:bg-[#23201D] transition-colors flex items-center justify-between border-b border-white/5"
                >
                  <span>{link.name}</span>
                  <span className="text-[#C5A880]/40 text-xs">→</span>
                </a>
              ))}
            </div>

            {/* Mobile Contact Information & Direct Buttons */}
            <div className="pt-4 border-t border-[#C5A880]/20 space-y-3">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-[#C5A880]/40 bg-[#1D1B18] text-[#FAF8F5] text-sm font-semibold tracking-wide hover:border-[#DFBE82]"
              >
                <Phone className="w-4 h-4 text-[#DFBE82]" />
                <span>Call Showroom ({BUSINESS_INFO.phone})</span>
              </a>

              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl gold-gradient-bg text-[#141312] text-sm font-bold tracking-wide shadow-md"
              >
                <MessageCircle className="w-4 h-4 fill-current text-[#141312]" />
                <span>Enquire via WhatsApp</span>
              </a>

              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 text-[#DFBE82] text-xs font-medium tracking-wide hover:bg-white/10"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Showroom: Dharampur Chowk, Samastipur</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
