import React from 'react';
import { MapPin, Navigation, Clock, Phone, MessageCircle, Store, Car, Compass, CheckCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/jewelleryData';
import { motion } from 'framer-motion';

export const ShowroomVisit: React.FC = () => {
  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#FAF8F5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-14 sm:mb-18"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FAF6F0] border border-[#C5A880]/30 text-xs font-semibold uppercase tracking-[0.2em] text-[#997D4D] mb-3">
            <MapPin className="w-3.5 h-3.5" />
            <span>Samastipur Showroom Experience</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#1F1D1A]">
            Visit Our Showroom
          </h2>
          <p className="text-base sm:text-lg text-[#6B635A] mt-3 font-light max-w-xl mx-auto">
            Experience our timeless jewellery in person with personalized assistance and genuine hospitality.
          </p>
          <div className="w-20 h-[1.5px] bg-gradient-to-r from-transparent via-[#C5A880] to-transparent mx-auto mt-4" />
        </motion.div>

        {/* Location & Guide Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Address, Hours, Amenities & Direct Actions */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-6 flex flex-col justify-between p-8 sm:p-10 rounded-3xl bg-white border border-[#C5A880]/30 shadow-md"
          >
            
            <div className="space-y-6">
              {/* Brand Title */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#141312] border border-[#DFBE82]/40 flex items-center justify-center">
                  <span className="font-serif-luxury text-xl font-bold gold-gradient-text">JP</span>
                </div>
                <div>
                  <h3 className="font-serif-luxury text-2xl font-bold text-[#1F1D1A]">
                    JP JEWELLERS
                  </h3>
                  <span className="text-xs uppercase tracking-widest text-[#B08D5B] font-medium">
                    Showroom • Samastipur, Bihar
                  </span>
                </div>
              </div>

              {/* Exact Address */}
              <div className="p-5 rounded-2xl bg-[#FAF6F0] border border-[#C5A880]/20 space-y-2">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#997D4D] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs uppercase tracking-wider font-bold text-[#7D6B4F]">
                      Official Showroom Address
                    </h4>
                    <p className="text-sm sm:text-base font-semibold text-[#1F1D1A] mt-1 leading-snug">
                      {BUSINESS_INFO.address.street}
                    </p>
                    <p className="text-xs text-[#635E57] mt-0.5">
                      Samastipur – 848101, Bihar, India
                    </p>
                  </div>
                </div>
              </div>

              {/* Landmark & Navigation Tip */}
              <div className="space-y-3">
                <div className="flex items-start gap-3 text-sm text-[#5A554E]">
                  <Compass className="w-4 h-4 text-[#C5A880] shrink-0 mt-1" />
                  <div>
                    <strong className="text-[#1F1D1A] font-semibold">Prominent Landmark:</strong> Near New Khana Khajana Restaurant, Tajpur Road, Dharampur Chowk.
                  </div>
                </div>

                <div className="flex items-start gap-3 text-sm text-[#5A554E]">
                  <Clock className="w-4 h-4 text-[#C5A880] shrink-0 mt-1" />
                  <div>
                    <strong className="text-[#1F1D1A] font-semibold">Showroom Hours:</strong> {BUSINESS_INFO.openingHours}
                  </div>
                </div>

                <div className="flex items-start gap-3 text-sm text-[#5A554E]">
                  <Car className="w-4 h-4 text-[#C5A880] shrink-0 mt-1" />
                  <div>
                    <strong className="text-[#1F1D1A] font-semibold">Accessibility:</strong> Convenient customer approach and parking on Tajpur Road.
                  </div>
                </div>
              </div>

              {/* Contact numbers */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="flex items-center gap-3 p-3.5 rounded-xl border border-[#C5A880]/30 hover:border-[#DFBE82] hover:bg-[#FAF6F0] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#C5A880]" />
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#A69E95] block">Direct Call</span>
                    <span className="text-xs font-bold text-[#1F1D1A]">{BUSINESS_INFO.phone}</span>
                  </div>
                </a>

                <a
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3.5 rounded-xl border border-[#C5A880]/30 hover:border-[#DFBE82] hover:bg-[#FAF6F0] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366] fill-current" />
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#A69E95] block">WhatsApp</span>
                    <span className="text-xs font-bold text-[#1F1D1A]">{BUSINESS_INFO.phone}</span>
                  </div>
                </a>
              </div>

            </div>

            {/* Main Action Buttons */}
            <div className="pt-6 border-t border-[#C5A880]/20 flex flex-col sm:flex-row gap-3">
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full gold-gradient-bg text-[#141312] text-xs font-bold uppercase tracking-wider hover:brightness-110 shadow-md gold-glow-hover transition-all text-center"
                id="showroom-google-maps-btn"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions (Google Maps)</span>
              </a>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-[#141312] text-[#141312] text-xs font-semibold uppercase tracking-wider hover:bg-[#141312] hover:text-white transition-all text-center"
              >
                <Phone className="w-4 h-4" />
                <span>Call Showroom</span>
              </a>
            </div>

          </motion.div>

          {/* Right Column: Google Maps Interactive Card & Visual Banner */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="lg:col-span-6 flex flex-col rounded-3xl overflow-hidden border border-[#C5A880]/30 shadow-md bg-white"
          >
            
            {/* Visual Map Preview Banner */}
            <div className="relative h-64 sm:h-72 bg-[#1C1A18] overflow-hidden flex items-center justify-center">
              <img
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1000&q=85"
                alt="Map View Dharampur Chowk Samastipur"
                className="w-full h-full object-cover opacity-60 filter saturate-50 hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141312] via-[#141312]/30 to-transparent" />

              {/* Pin Indicator */}
              <div className="absolute flex flex-col items-center animate-bounce">
                <div className="p-3 rounded-full gold-gradient-bg text-[#141312] shadow-xl border-2 border-white">
                  <Store className="w-6 h-6" />
                </div>
                <div className="mt-2 px-3 py-1 rounded-full bg-[#141312]/90 border border-[#DFBE82]/50 text-white text-[11px] font-bold tracking-wider uppercase backdrop-blur-md">
                  JP JEWELLERS
                </div>
              </div>
            </div>

            {/* Map Info Box */}
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-4 bg-white">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#B08D5B] font-semibold block">
                  Google Maps Plus Code
                </span>
                <p className="font-mono text-sm font-semibold text-[#1F1D1A] mt-1 bg-[#FAF6F0] p-2 rounded-lg border border-[#C5A880]/20 inline-block">
                  VQ88+CG5, Dharampur, Samastipur, Bihar 848101
                </p>
                <p className="text-xs text-[#7D756C] mt-2 leading-relaxed">
                  Click the button below to open directly in Google Maps application or browser for turn-by-turn navigation from your current location.
                </p>
              </div>

              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#141312] text-[#FAF8F5] text-xs uppercase tracking-wider font-bold hover:bg-[#2A2622] transition-colors shadow-sm group"
              >
                <MapPin className="w-4 h-4 text-[#DFBE82] group-hover:animate-bounce" />
                <span>Open in Google Maps App →</span>
              </a>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};
