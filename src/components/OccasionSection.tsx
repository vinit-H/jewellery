import React from 'react';
import { Sparkles, Heart, Crown, Calendar, Users, Star, ArrowRight } from 'lucide-react';
import { OCCASIONS, BUSINESS_INFO } from '../data/jewelleryData';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';

export const OccasionSection: React.FC = () => {
  const getOccasionIcon = (id: string) => {
    switch (id) {
      case 'weddings':
        return <Crown className="w-5 h-5 text-[#DFBE82]" />;
      case 'engagements':
        return <Heart className="w-5 h-5 text-[#DFBE82]" />;
      case 'festivals':
        return <Sparkles className="w-5 h-5 text-[#DFBE82]" />;
      case 'family-celebrations':
        return <Users className="w-5 h-5 text-[#DFBE82]" />;
      case 'special-occasions':
        return <Star className="w-5 h-5 text-[#DFBE82]" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#DFBE82]" />;
    }
  };

  return (
    <section id="occasions" className="py-20 sm:py-28 bg-[#141312] text-[#FAF8F5] relative overflow-hidden">
      {/* Subtle Warm Background Glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-[radial-gradient(ellipse_at_top,#C5A880_0%,transparent_70%)] opacity-15 pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-14 sm:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-[#C5A880]/30 text-xs font-semibold uppercase tracking-[0.2em] text-[#DFBE82] mb-3 backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Celebrating Every Milestone</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#FAF8F5] leading-tight">
            Jewellery for Your Beautiful Moments
          </h2>
          <p className="text-base sm:text-lg text-[#D3CBC2] mt-3 font-light max-w-2xl mx-auto leading-relaxed">
            From wedding celebrations to festive traditions, discover jewellery designed to make every special moment memorable.
          </p>
          <div className="w-20 h-[1.5px] bg-gradient-to-r from-transparent via-[#DFBE82] to-transparent mx-auto mt-5" />
        </motion.div>

        {/* Occasions Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8">
          {OCCASIONS.map((occasion, index) => {
            const whatsappLink = BUSINESS_INFO.getWhatsAppEnquiryUrl(`${occasion.title} Jewellery Collection`);

            return (
              <motion.div
                key={occasion.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className={`${index === 0 ? 'md:col-span-2 lg:col-span-2' : ''} h-full`}
              >
                <Tilt tiltMaxAngleX={3} tiltMaxAngleY={3} scale={1.01} transitionSpeed={1000} className="h-full">
                  <div
                    className="h-full group relative rounded-2xl overflow-hidden bg-[#1D1B19] border border-[#C5A880]/20 hover:border-[#DFBE82] transition-all duration-500 flex flex-col"
                  >
                    {/* Image Showcase */}
                    <div className={`relative overflow-hidden ${index === 0 ? 'h-72 sm:h-96' : 'h-64 sm:h-72'}`}>
                      <img
                        src={occasion.image}
                        alt={`${occasion.title} Jewellery by JP JEWELLERS`}
                        className="w-full h-full object-cover object-center transform group-hover:scale-106 transition-transform duration-700 ease-out"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#141312] via-[#141312]/40 to-transparent" />

                      {/* Floating Icon Pill */}
                      <div className="absolute top-4 left-4 p-2.5 rounded-full bg-[#141312]/80 border border-[#DFBE82]/40 backdrop-blur-md">
                        {getOccasionIcon(occasion.id)}
                      </div>

                      {/* Overlaid Title on Image */}
                      <div className="absolute bottom-4 left-5 right-5">
                        <span className="text-xs uppercase tracking-widest text-[#DFBE82] font-semibold block drop-shadow">
                          {occasion.subtitle}
                        </span>
                        <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-white mt-0.5">
                          {occasion.title}
                        </h3>
                      </div>
                    </div>

                    {/* Text Content & Curations */}
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <p className="text-sm text-[#D3CBC2] leading-relaxed font-light">
                        {occasion.description}
                      </p>

                      <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-[#DFBE82]">
                        <span className="font-semibold block text-[#FAF8F5] mb-0.5">Curated Highlights:</span>
                        {occasion.curation}
                      </div>

                      <div className="pt-2 flex items-center justify-between border-t border-[#C5A880]/15">
                        <a
                          href={whatsappLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-[#DFBE82] hover:text-white transition-colors group/cta"
                        >
                          <span>Explore For {occasion.title}</span>
                          <ArrowRight className="w-3.5 h-3.5 transform group-hover/cta:translate-x-1 transition-transform" />
                        </a>

                        <a
                          href={BUSINESS_INFO.googleMapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-[#A69E95] hover:text-[#DFBE82] transition-colors"
                        >
                          Visit Showroom 📍
                        </a>
                      </div>
                    </div>

                  </div>
                </Tilt>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
