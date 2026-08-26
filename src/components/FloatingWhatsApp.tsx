import React, { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/jewelleryData';

export const FloatingWhatsApp: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  // Auto-hide the badge after a few seconds or allow closing
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTooltip(false);
    }, 9000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed bottom-6 right-5 z-40 flex flex-col items-end pointer-events-auto">
      
      {/* Interactive Tooltip Card */}
      {showTooltip && (
        <div className="mb-3 max-w-[240px] p-3 rounded-2xl bg-[#141312]/95 border border-[#DFBE82]/40 shadow-2xl backdrop-blur-md text-white animate-fadeIn relative">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute top-1.5 right-1.5 p-1 text-[#A69E95] hover:text-white transition-colors"
            aria-label="Close tooltip"
          >
            <X className="w-3 h-3" />
          </button>
          
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
            <span className="text-[11px] font-bold text-[#DFBE82] uppercase tracking-wider">
              Showroom Support
            </span>
          </div>
          
          <p className="text-xs text-[#E5E0D8] leading-tight">
            Have questions about jewellery designs or bridal sets? Chat with us directly!
          </p>
        </div>
      )}

      {/* Pulsing Floating WhatsApp Button */}
      <a
        href={BUSINESS_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative group p-3.5 sm:p-4 rounded-full bg-[#25D366] text-white shadow-2xl hover:scale-110 transition-transform duration-300 flex items-center justify-center focus:outline-none focus:ring-4 focus:ring-[#25D366]/40"
        aria-label="Chat with JP JEWELLERS on WhatsApp"
        id="floating-whatsapp-btn"
      >
        {/* Pulse ring */}
        <span className="absolute -inset-1.5 rounded-full bg-[#25D366]/40 animate-ping pointer-events-none opacity-75" />
        
        {/* Main WhatsApp Icon */}
        <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 fill-current relative z-10" />

        {/* Hover text on Desktop */}
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out text-xs font-bold font-sans tracking-wide ml-0 group-hover:ml-2 relative z-10">
          Chat with Us
        </span>
      </a>

    </div>
  );
};
