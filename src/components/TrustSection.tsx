import React from 'react';
import { Gem, Sparkles, ShieldCheck, HeartHandshake } from 'lucide-react';
import { TRUST_PILLARS } from '../data/jewelleryData';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';

export const TrustSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Gem':
        return <Gem className="w-6 h-6 text-[#C5A880]" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-[#C5A880]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-[#C5A880]" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-6 h-6 text-[#C5A880]" />;
      default:
        return <Gem className="w-6 h-6 text-[#C5A880]" />;
    }
  };

  return (
    <section id="why-us" className="py-16 sm:py-20 bg-[#FAF8F5] border-y border-[#C5A880]/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
        >
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#B08D5B] block mb-2">
            The JP JEWELLERS Promise
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#1F1D1A]">
            Rooted in Trust, Driven by Perfection
          </h2>
          <div className="w-16 h-[1.5px] bg-gradient-to-r from-transparent via-[#C5A880] to-transparent mx-auto mt-4" />
        </motion.div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {TRUST_PILLARS.map((pillar, index) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Tilt tiltMaxAngleX={8} tiltMaxAngleY={8} scale={1.02} transitionSpeed={1000} className="h-full">
                <div
                  className="h-full p-6 sm:p-7 rounded-2xl bg-white border border-[#C5A880]/25 shadow-sm hover:shadow-md hover:border-[#DFBE82] transition-all duration-300 group relative overflow-hidden"
                >
                  {/* Top Accent Line */}
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C5A880]/40 to-transparent group-hover:via-[#DFBE82] transition-colors" />
                  
                  {/* Icon Container */}
                  <div className="w-12 h-12 rounded-xl bg-[#FAF6F0] border border-[#C5A880]/30 flex items-center justify-center mb-5 group-hover:bg-[#C5A880]/15 group-hover:scale-105 transition-all duration-300">
                    {getIcon(pillar.iconName)}
                  </div>

                  {/* Number Watermark */}
                  <span className="absolute top-4 right-4 text-2xl font-serif-luxury font-bold text-[#C5A880]/20 select-none">
                    0{index + 1}
                  </span>

                  {/* Title */}
                  <h3 className="font-serif-luxury text-xl font-bold text-[#1F1D1A] mb-2.5 group-hover:text-[#997D4D] transition-colors">
                    {pillar.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-[#635E57] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </Tilt>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
