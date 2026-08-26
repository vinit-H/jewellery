import React from 'react';
import { Phone, MessageCircle, MapPin, ArrowRight, ShieldCheck, Heart } from 'lucide-react';
import { BUSINESS_INFO, COLLECTIONS } from '../data/jewelleryData';

export const Footer: React.FC = () => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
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

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Collections', href: '#collections' },
    { name: 'About Us', href: '#about' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Popular', href: '#popular' },
    { name: 'Occasions', href: '#occasions' },
    { name: 'Contact Us', href: '#contact' },
  ];

  return (
    <footer className="bg-[#0F0E0D] text-[#FAF8F5] border-t border-[#C5A880]/20 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-[#C5A880]/15">
          
          {/* Col 1: Brand & Wordmark (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full border border-[#DFBE82]/40 bg-gradient-to-br from-[#242220] to-[#121110] flex items-center justify-center">
                <span className="font-serif-luxury text-2xl font-bold gold-gradient-text">
                  JP
                </span>
              </div>
              <div>
                <span className="font-serif-luxury text-2xl font-bold tracking-wider text-[#FAF8F5] block">
                  JP JEWELLERS
                </span>
                <span className="text-[11px] tracking-[0.25em] text-[#DFBE82] uppercase font-medium">
                  Gold • Diamond • Silver
                </span>
              </div>
            </div>

            <p className="text-sm text-[#A69E95] font-light leading-relaxed max-w-sm">
              Samastipur&apos;s destination for timeless gold, diamond, and silver jewellery. Crafted with hallmark purity and heritage artistry for your grandest celebrations.
            </p>

            <div className="pt-2">
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-[#C5A880]/30 hover:border-[#DFBE82] text-xs uppercase tracking-wider font-semibold text-[#DFBE82] transition-colors"
                id="footer-visit-showroom-btn"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Visit Showroom (Google Maps)</span>
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-serif-luxury text-lg font-bold text-[#FAF8F5] tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-xs uppercase tracking-wider text-[#A69E95] hover:text-[#DFBE82] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Collections (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif-luxury text-lg font-bold text-[#FAF8F5] tracking-wider">
              Collections
            </h4>
            <ul className="space-y-2">
              {COLLECTIONS.map((col) => (
                <li key={col.id}>
                  <a
                    href={BUSINESS_INFO.getWhatsAppEnquiryUrl(col.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs uppercase tracking-wider text-[#A69E95] hover:text-[#DFBE82] transition-colors flex items-center gap-1.5"
                  >
                    <span>{col.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact & Showroom Address (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif-luxury text-lg font-bold text-[#FAF8F5] tracking-wider">
              Showroom Contact
            </h4>
            
            <div className="space-y-2.5 text-xs text-[#A69E95]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#DFBE82] shrink-0 mt-0.5" />
                <span>
                  {BUSINESS_INFO.address.street}, Samastipur – 848101, Bihar
                </span>
              </div>

              <div className="flex items-center gap-2.5 pt-1">
                <Phone className="w-4 h-4 text-[#DFBE82] shrink-0" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="hover:text-[#FAF8F5] font-semibold transition-colors"
                >
                  Phone: {BUSINESS_INFO.phone}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0 fill-current" />
                <a
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FAF8F5] font-semibold transition-colors"
                >
                  WhatsApp: {BUSINESS_INFO.phone}
                </a>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl gold-gradient-bg text-[#141312] text-xs font-bold uppercase tracking-wider hover:brightness-110 transition-all shadow-sm"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-current" />
                <span>Send WhatsApp Enquiry</span>
              </a>
            </div>

          </div>

        </div>

        {/* Bottom Copyright & Disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7D756C]">
          <p>
            © {new Date().getFullYear()} <strong className="text-[#FAF8F5]">JP JEWELLERS</strong>. All rights reserved. Samastipur, Bihar.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-[#A69E95]">Dharampur Chowk • Tajpur Road</span>
            <span>•</span>
            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#DFBE82] hover:underline"
            >
              Get Directions
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
