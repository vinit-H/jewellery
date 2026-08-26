import React from 'react';
import { MapPin, Phone, MessageCircle, ArrowRight, Clock, Store, CheckCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/jewelleryData';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 sm:py-28 bg-[#FAF8F5] relative overflow-hidden">
      {/* Decorative Light Background Geometry */}
      <div
        className="absolute -right-32 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[#DFBE82]/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          {/* Left Column: Brand Story & Showroom Card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-6 space-y-7 text-left"
          >
            
            <div>
              <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#B08D5B] block mb-2">
                About JP JEWELLERS
              </span>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#1F1D1A] leading-[1.18]">
                Where Tradition Meets Perfection
              </h2>
              <div className="w-16 h-[2px] bg-[#C5A880] mt-3" />
            </div>

            <div className="space-y-4 text-[#5A554E] text-base sm:text-lg leading-relaxed font-light">
              <p>
                At <strong className="text-[#1F1D1A] font-semibold">JP JEWELLERS</strong>, we believe every piece of jewellery carries profound meaning — from the eternal sanctity of wedding vows to the radiant joy of festive traditions.
              </p>
              <p>
                Located in the heart of Samastipur at Dharampur Chowk, our showroom brings together authentic Indian gold craftsmanship, brilliant diamond creations, and exquisite silver jewellery. We are committed to helping you and your family celebrate life’s most precious moments with unmatched purity, warmth, and enduring beauty.
              </p>
            </div>

            {/* Showroom Details Box */}
            <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#C5A880]/30 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-[#997D4D]">
                <Store className="w-5 h-5" />
                <h3 className="font-serif-luxury text-xl font-bold text-[#1F1D1A]">
                  Visit Our Showroom
                </h3>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#C5A880] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-[#1F1D1A]">
                    {BUSINESS_INFO.address.street}
                  </p>
                  <p className="text-xs text-[#7D756C] mt-0.5">
                    Samastipur – 848101, Bihar, India
                  </p>
                </div>
              </div>

              {/* Timing */}
              <div className="flex items-center gap-3 text-xs text-[#635E57] pt-1">
                <Clock className="w-4 h-4 text-[#C5A880] shrink-0" />
                <span>{BUSINESS_INFO.openingHours}</span>
              </div>

              {/* Contacts info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#C5A880]/20 text-sm">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-[#A69E95] block">Phone</span>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="font-semibold text-[#1F1D1A] hover:text-[#997D4D] transition-colors"
                  >
                    {BUSINESS_INFO.phone}
                  </a>
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-[#A69E95] block">WhatsApp</span>
                  <a
                    href={BUSINESS_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#1F1D1A] hover:text-[#997D4D] transition-colors"
                  >
                    {BUSINESS_INFO.phone}
                  </a>
                </div>
              </div>

              {/* Buttons Row */}
              <div className="flex flex-col sm:flex-row gap-3 pt-3">
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl gold-gradient-bg text-[#141312] text-xs font-bold uppercase tracking-wider hover:brightness-110 shadow-sm transition-all text-center"
                  id="about-get-directions-btn"
                >
                  <span>Get Directions →</span>
                  <MapPin className="w-3.5 h-3.5" />
                </a>

                <a
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#FAF6F0] border border-[#C5A880]/40 text-[#1F1D1A] text-xs font-bold uppercase tracking-wider hover:bg-[#C5A880]/15 transition-all text-center"
                  id="about-whatsapp-btn"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#25D366] fill-current" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

          </motion.div>

          {/* Right Column: Showroom Photography Composition */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="lg:col-span-6 relative"
          >
            <Tilt tiltMaxAngleX={3} tiltMaxAngleY={3} perspective={1000} scale={1.01} transitionSpeed={2000}>
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                
                {/* Decorative Gold Frame Background */}
                <div
                  className="absolute -top-4 -right-4 w-full h-full rounded-2xl border-2 border-[#C5A880]/40 -z-10"
                  aria-hidden="true"
                />

                {/* Main Showroom Interior Showcase */}
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#C5A880]/30 bg-[#1E1C1A] group">
                  <img
                    src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=900&q=85"
                    alt="JP JEWELLERS Luxury Showroom Interior Samastipur"
                    className="w-full h-[440px] sm:h-[500px] object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />

                  {/* Overlaid Showroom Atmosphere Banner */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141312]/90 via-transparent to-transparent" />
                  
                  <div className="absolute bottom-6 left-6 right-6 p-5 rounded-xl luxury-glass-dark border border-[#DFBE82]/30 text-white space-y-2">
                    <div className="flex items-center gap-2 text-[#DFBE82] text-xs font-semibold uppercase tracking-wider">
                      <CheckCircle className="w-4 h-4 text-[#DFBE82]" />
                      <span>Personalized Experience</span>
                    </div>
                    <h4 className="font-serif-luxury text-xl font-bold">
                      Warm Hospitality &amp; Private Viewing
                    </h4>
                    <p className="text-xs text-[#D3CBC2] leading-relaxed">
                      Enjoy a relaxed, air-conditioned showroom environment designed for you and your family to select jewels with complete peace of mind.
                    </p>
                  </div>
                </div>

              </div>
            </Tilt>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
