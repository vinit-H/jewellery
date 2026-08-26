import React from 'react';
import { MessageCircle, Phone, Sparkles, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/jewelleryData';

export const CTASection: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 bg-gradient-to-b from-[#1E1C1A] via-[#141312] to-[#0D0C0B] text-[#FAF8F5] relative overflow-hidden">
      {/* Background Decorative Gold Radial Light */}
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,#C5A880_0%,transparent_65%)] opacity-20 pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        {/* Crest */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-[#DFBE82]/30 text-xs font-semibold uppercase tracking-[0.25em] text-[#DFBE82] mb-6 backdrop-blur-sm">
          <Sparkles className="w-3.5 h-3.5" />
          <span>JP JEWELLERS • SAMASTIPUR</span>
        </div>

        {/* Heading */}
        <h2 className="font-serif-luxury text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.15] text-[#FAF8F5] tracking-tight">
          Let&apos;s Create{' '}
          <span className="italic font-normal gold-gradient-text-light block sm:inline">
            Beautiful Memories
          </span>
        </h2>

        {/* Subheading */}
        <p className="text-base sm:text-xl text-[#D3CBC2] mt-4 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          Discover jewellery for weddings, festivals and every special occasion.
        </p>

        {/* Dual Conversion Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
          
          {/* WhatsApp Us CTA */}
          <a
            href={BUSINESS_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-sm font-bold tracking-wider text-[#141312] gold-gradient-bg hover:brightness-110 shadow-xl gold-glow-hover transition-all duration-300 transform hover:-translate-y-0.5"
            id="main-cta-whatsapp-btn"
          >
            <MessageCircle className="w-4 h-4 fill-current text-[#141312]" />
            <span>WhatsApp Us</span>
          </a>

          {/* Call Now CTA */}
          <a
            href={BUSINESS_INFO.phoneHref}
            className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-sm font-semibold tracking-wider text-[#FAF8F5] bg-white/5 border border-[#C5A880]/40 hover:border-[#DFBE82] hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
            id="main-cta-call-btn"
          >
            <Phone className="w-4 h-4 text-[#DFBE82]" />
            <span>Call Now</span>
          </a>

        </div>

        {/* Showroom reminder chip */}
        <div className="mt-8">
          <a
            href={BUSINESS_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs text-[#DFBE82]/80 hover:text-[#DFBE82] transition-colors"
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>Dharampur Chowk, Near New Khana Khajana Restaurant, Tajpur Road</span>
          </a>
        </div>

      </div>
    </section>
  );
};
