import React from 'react';
import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react';
import { COLLECTIONS, BUSINESS_INFO } from '../data/jewelleryData';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';

export const Collections: React.FC = () => {
  return (
    <section id="collections" className="py-20 sm:py-28 bg-[#FFFDFB] relative">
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
            <Sparkles className="w-3.5 h-3.5" />
            <span>Masterpieces in Gold, Diamond &amp; Silver</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#1F1D1A] tracking-tight">
            Our Collections
          </h2>
          <p className="text-base sm:text-lg text-[#6B635A] mt-3 font-light max-w-xl mx-auto">
            Each creation is an exquisite union of traditional Indian artistry and contemporary elegance.
          </p>
          <div className="w-20 h-[1.5px] bg-gradient-to-r from-transparent via-[#C5A880] to-transparent mx-auto mt-4" />
        </motion.div>

        {/* 6 Collections Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-9">
          {COLLECTIONS.map((col) => {
            const whatsappLink = BUSINESS_INFO.getWhatsAppEnquiryUrl(col.title);

            return (
              <motion.div
                key={col.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: col.id.length % 3 * 0.15 }}
                className="h-full"
              >
                <Tilt tiltMaxAngleX={4} tiltMaxAngleY={4} scale={1.01} transitionSpeed={1000} className="h-full">
                  <div
                    className="h-full group relative rounded-2xl overflow-hidden bg-white border border-[#C5A880]/25 hover:border-[#DFBE82] shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col"
                  >
                    {/* Image Container with Zoom Effect */}
                    <div className="relative h-72 sm:h-80 overflow-hidden bg-[#FAF6F0]">
                      <img
                        src={col.image}
                        alt={`${col.title} - JP JEWELLERS Samastipur`}
                        className="w-full h-full object-cover object-center transform group-hover:scale-108 transition-transform duration-700 ease-out"
                        loading="lazy"
                      />
                      
                      {/* Subtle Gradient Shadow */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#141312]/80 via-[#141312]/20 to-transparent opacity-60 group-hover:opacity-75 transition-opacity" />

                      {/* Top Tag Pill */}
                      {col.tag && (
                        <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#141312]/85 border border-[#DFBE82]/40 backdrop-blur-sm text-[11px] font-medium tracking-wider text-[#DFBE82] uppercase">
                          {col.tag}
                        </div>
                      )}

                      {/* Quick Enquiry Badge on Hover */}
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <a
                          href={whatsappLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2.5 rounded-full bg-[#25D366] text-white shadow-md hover:scale-110 transition-transform flex items-center justify-center"
                          title={`Ask about ${col.title} on WhatsApp`}
                          aria-label={`Ask about ${col.title} on WhatsApp`}
                        >
                          <MessageCircle className="w-4 h-4 fill-current" />
                        </a>
                      </div>

                      {/* Overlaid Title on Image Bottom */}
                      <div className="absolute bottom-4 left-4 right-4">
                        <span className="text-xs uppercase tracking-widest text-[#DFBE82] font-semibold block mb-0.5 drop-shadow">
                          {col.subtitle}
                        </span>
                        <h3 className="font-serif-luxury text-2xl font-bold text-white drop-shadow-md">
                          {col.title}
                        </h3>
                      </div>
                    </div>

                    {/* Card Content & Features */}
                    <div className="p-6 flex-1 flex flex-col justify-between bg-[#FFFDFB]">
                      <p className="text-sm text-[#635E57] leading-relaxed mb-4">
                        {col.description}
                      </p>

                      {/* Features / Highlights */}
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {col.features.map((feat, idx) => (
                          <span
                            key={idx}
                            className="text-[11px] px-2.5 py-1 rounded-md bg-[#FAF6F0] border border-[#C5A880]/20 text-[#7D6B4F] font-medium"
                          >
                            {feat}
                          </span>
                        ))}
                      </div>

                      {/* Bottom Action Row */}
                      <div className="pt-4 border-t border-[#C5A880]/20 flex items-center justify-between">
                        <a
                          href={whatsappLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-bold text-[#141312] hover:text-[#997D4D] transition-colors group/link"
                        >
                          <span>Enquire Collection</span>
                          <ArrowRight className="w-3.5 h-3.5 transform group-hover/link:translate-x-1 transition-transform" />
                        </a>

                        <a
                          href={BUSINESS_INFO.googleMapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[11px] text-[#A69E95] hover:text-[#997D4D] font-medium transition-colors"
                          title="View Showroom"
                        >
                          In Showroom 📍
                        </a>
                      </div>
                    </div>

                  </div>
                </Tilt>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Banner Note */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="mt-14 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#FAF6F0] via-[#F5EFEB] to-[#FAF6F0] border border-[#C5A880]/30 text-center max-w-4xl mx-auto"
        >
          <p className="font-serif-luxury text-lg sm:text-xl text-[#1F1D1A] italic">
            &ldquo;Looking for custom bridal sets or bespoke gold jewellery crafted to your personal vision?&rdquo;
          </p>
          <p className="text-sm text-[#6B635A] mt-1 mb-4">
            Visit our Samastipur showroom for personalized consultations and hallmark purity.
          </p>
          <a
            href={BUSINESS_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs uppercase tracking-wider font-bold gold-gradient-bg text-[#141312] hover:brightness-110 shadow-sm transition-all"
          >
            <MessageCircle className="w-3.5 h-3.5 fill-current" />
            <span>Connect on WhatsApp</span>
          </a>
        </motion.div>

      </div>
    </section>
  );
};
