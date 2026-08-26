import React, { useState } from 'react';
import { Sparkles, MessageCircle, ArrowUpRight } from 'lucide-react';
import { POPULAR_PRODUCTS, BUSINESS_INFO } from '../data/jewelleryData';
import { motion, AnimatePresence } from 'framer-motion';
import Tilt from 'react-parallax-tilt';

export const PopularJewellery: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<'All' | 'Gold' | 'Diamond' | 'Traditional'>('All');

  const filterTabs: Array<'All' | 'Gold' | 'Diamond' | 'Traditional'> = ['All', 'Gold', 'Diamond', 'Traditional'];

  const filteredProducts = selectedFilter === 'All'
    ? POPULAR_PRODUCTS
    : POPULAR_PRODUCTS.filter((p) => p.category === selectedFilter);

  return (
    <section id="popular" className="py-20 sm:py-28 bg-[#FFFDFB] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FAF6F0] border border-[#C5A880]/30 text-xs font-semibold uppercase tracking-[0.2em] text-[#997D4D] mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Curated Showroom Highlights</span>
            </div>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#1F1D1A]">
              Popular Jewellery Designs
            </h2>
            <p className="text-sm sm:text-base text-[#6B635A] mt-2 font-light max-w-xl">
              A glimpse of beloved jewellery designs admired by our customers in Samastipur.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 p-1.5 rounded-full bg-[#FAF6F0] border border-[#C5A880]/25">
            {filterTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedFilter(tab)}
                className={`px-5 py-2 rounded-full text-xs uppercase tracking-wider font-semibold transition-all duration-300 ${
                  selectedFilter === tab
                    ? 'gold-gradient-bg text-[#141312] shadow-sm'
                    : 'text-[#6B635A] hover:text-[#1F1D1A] hover:bg-white/60'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Product Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8">
          <AnimatePresence>
          {filteredProducts.map((product) => {
            const enquiryLink = BUSINESS_INFO.getWhatsAppEnquiryUrl(product.title);

            return (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={product.id}
                className="h-full"
              >
                <Tilt tiltMaxAngleX={4} tiltMaxAngleY={4} scale={1.01} transitionSpeed={1000} className="h-full">
                  <div
                    className="h-full group rounded-2xl overflow-hidden bg-white border border-[#C5A880]/20 hover:border-[#DFBE82] shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col"
                  >
                    {/* Image Box */}
                    <div className="relative h-72 sm:h-76 overflow-hidden bg-[#FAF6F0]">
                      <img
                        src={product.image}
                        alt={`${product.title} - JP JEWELLERS Samastipur`}
                        className="w-full h-full object-cover object-center transform group-hover:scale-106 transition-transform duration-700 ease-out"
                        loading="lazy"
                      />

                      {/* Category Pill */}
                      <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#141312]/80 border border-[#DFBE82]/40 backdrop-blur-sm text-[11px] font-serif-luxury tracking-widest text-[#DFBE82] uppercase">
                        {product.category}
                      </div>

                      {/* Quick Enquiry Floating Icon */}
                      <a
                        href={enquiryLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute top-4 right-4 p-2.5 rounded-full bg-white/90 text-[#141312] border border-[#C5A880]/30 hover:bg-[#25D366] hover:text-white transition-all shadow-sm hover:scale-105"
                        title={`Enquire about ${product.title} on WhatsApp`}
                        aria-label={`Enquire about ${product.title} on WhatsApp`}
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </a>

                      <div className="absolute inset-0 bg-gradient-to-t from-[#141312]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>

                    {/* Content Box */}
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <h3 className="font-serif-luxury text-2xl font-bold text-[#1F1D1A] group-hover:text-[#997D4D] transition-colors">
                          {product.title}
                        </h3>
                        <p className="text-sm text-[#635E57] mt-2 leading-relaxed">
                          {product.description}
                        </p>
                      </div>

                      {/* Highlights List */}
                      <div className="space-y-1.5 pt-2 border-t border-[#C5A880]/15">
                        {product.highlights.map((h, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs text-[#7D756C]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#C5A880]" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>

                      {/* CTA Action */}
                      <div className="pt-2">
                        <a
                          href={enquiryLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#C5A880]/30 bg-[#FAF6F0] text-[#1F1D1A] hover:bg-[#C5A880]/20 hover:border-[#DFBE82] text-xs uppercase tracking-wider font-bold transition-all"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-[#25D366] fill-current" />
                          <span>Enquire on WhatsApp</span>
                        </a>
                      </div>
                    </div>

                  </div>
                </Tilt>
              </motion.div>
            );
          })}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};
