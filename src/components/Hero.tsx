import React from 'react';
import { ArrowRight, MapPin, Sparkles, Phone, ShieldCheck, Award } from 'lucide-react';
import { BUSINESS_INFO } from '../data/jewelleryData';
import { GoldParticles } from './GoldParticles';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';

export const Hero: React.FC = () => {
  const handleScrollToCollections = (e: React.MouseEvent) => {
    e.preventDefault();
    const collectionsSection = document.querySelector('#collections');
    if (collectionsSection) {
      const headerOffset = 80;
      const elementPosition = collectionsSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] lg:min-h-screen flex items-center justify-center pt-24 pb-16 lg:py-32 bg-gradient-to-b from-[#141312] via-[#1C1A18] to-[#25221F] text-[#FAF8F5] overflow-hidden"
    >
      {/* Background Subtle Radial Glow & Sparkles */}
      <div
        className="absolute inset-0 opacity-25 bg-[radial-gradient(circle_at_50%_30%,#D4AF37_0%,transparent_60%)] pointer-events-none"
        aria-hidden="true"
      />
      <GoldParticles />

      {/* Hero Content Container */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & Call to Actions */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 text-center lg:text-left space-y-6 sm:space-y-8"
          >
            
            {/* Showroom Badge / Location Pill */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FAF8F5]/5 border border-[#C5A880]/30 backdrop-blur-md"
            >
              <span className="w-2 h-2 rounded-full bg-[#DFBE82] animate-ping" />
              <span className="text-xs uppercase tracking-[0.2em] font-medium text-[#DFBE82]">
                Dharampur Chowk • Samastipur, Bihar
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="font-serif-luxury text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] font-bold leading-[1.12] tracking-tight text-[#FAF8F5]"
            >
              Timeless Elegance.{' '}
              <span className="block italic font-normal gold-gradient-text-light mt-1 sm:mt-2">
                Crafted for Every Moment.
              </span>
            </motion.h1>

            {/* Supporting Subtext */}
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="text-base sm:text-lg md:text-xl text-[#D3CBC2] max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed"
            >
              Exquisite Gold, Diamond &amp; Silver Jewellery for Weddings, Festivals and Every Celebration.
            </motion.p>

            {/* Dual CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              
              {/* Primary CTA: Explore Collections */}
              <a
                href="#collections"
                onClick={handleScrollToCollections}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-sm font-semibold tracking-wider text-[#141312] gold-gradient-bg hover:brightness-110 shadow-lg gold-glow-hover transition-all duration-300 transform hover:-translate-y-0.5"
                id="hero-explore-collections-btn"
              >
                <span>Explore Collections</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              {/* Secondary CTA: Visit Our Showroom (Google Maps) */}
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-sm font-medium tracking-wider text-[#FAF8F5] bg-white/5 border border-[#C5A880]/40 hover:border-[#DFBE82] hover:bg-white/10 transition-all duration-300 backdrop-blur-sm shadow-sm"
                id="hero-visit-showroom-btn"
              >
                <MapPin className="w-4 h-4 text-[#DFBE82]" />
                <span>Visit Our Showroom 📍</span>
              </a>

            </div>

            {/* Quick Assurance Badges */}
            <div className="pt-4 border-t border-[#C5A880]/15 grid grid-cols-3 gap-2 text-center lg:text-left max-w-lg mx-auto lg:mx-0">
              <div className="space-y-0.5">
                <span className="text-xs font-serif-luxury uppercase tracking-widest text-[#DFBE82] font-semibold block">
                  100% Pure
                </span>
                <span className="text-[11px] text-[#A69E95] block">
                  Finest Craftsmanship
                </span>
              </div>
              <div className="space-y-0.5 border-x border-[#C5A880]/20 px-2">
                <span className="text-xs font-serif-luxury uppercase tracking-widest text-[#DFBE82] font-semibold block">
                  Exclusive
                </span>
                <span className="text-[11px] text-[#A69E95] block">
                  Bridal &amp; Festive
                </span>
              </div>
              <div className="space-y-0.5">
                <span className="text-xs font-serif-luxury uppercase tracking-widest text-[#DFBE82] font-semibold block">
                  Direct Care
                </span>
                <span className="text-[11px] text-[#A69E95] block">
                  Trusted in Samastipur
                </span>
              </div>
            </div>

          </motion.div>

          {/* Right Column: Hero Visual Artwork */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
            className="lg:col-span-5 relative"
          >
            <Tilt tiltMaxAngleX={5} tiltMaxAngleY={5} perspective={1000} scale={1.02} transitionSpeed={2000}>
              <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Decorative Gold Frame Accent */}
              <div
                className="absolute -inset-3 rounded-2xl bg-gradient-to-tr from-[#C5A880]/30 via-transparent to-[#DFBE82]/40 blur-sm -z-10"
                aria-hidden="true"
              />
              
              {/* Main Image Frame with Warm Ivory/Cream Lighting */}
              <div className="relative rounded-2xl overflow-hidden border border-[#C5A880]/40 shadow-2xl bg-[#1A1816] group">
                <img
                  src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1000&q=85"
                  alt="JP JEWELLERS Handcrafted Royal Gold and Diamond Jewellery Showpiece"
                  className="w-full h-[380px] sm:h-[460px] lg:h-[500px] object-cover object-center transform group-hover:scale-105 transition-transform duration-1000 ease-out"
                  loading="eager"
                />
                
                {/* Subtle Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#141312]/90 via-transparent to-transparent" />

                {/* Floating Showcase Tag */}
                <div className="absolute bottom-5 left-5 right-5 p-4 rounded-xl luxury-glass-dark border border-[#C5A880]/30 backdrop-blur-md">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[11px] uppercase tracking-widest text-[#DFBE82] font-semibold">
                        Showroom Heritage
                      </p>
                      <h3 className="font-serif-luxury text-base sm:text-lg font-bold text-[#FAF8F5]">
                        Handcrafted Bridal &amp; Festive Jewels
                      </h3>
                    </div>
                    <a
                      href={BUSINESS_INFO.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-full gold-gradient-bg text-[#141312] hover:scale-105 transition-transform shadow-md"
                      title="Open Showroom on Google Maps"
                      aria-label="Open Showroom on Google Maps"
                    >
                      <MapPin className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Gold Crest Accent Top Right */}
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#141312]/80 border border-[#DFBE82]/40 backdrop-blur-sm flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#DFBE82]" />
                  <span className="text-[11px] font-serif-luxury tracking-widest text-[#DFBE82] uppercase">
                    JP Signature
                  </span>
                </div>

              </div>
              </div>
            </Tilt>
          </motion.div>

        </div>
      </div>
      
      {/* Bottom Subtle Wave Transition */}
      <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-[#FAF8F5] to-transparent pointer-events-none opacity-10" />
    </section>
  );
};
