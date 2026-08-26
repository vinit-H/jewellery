import React, { useState } from 'react';
import { X, MessageCircle, Sparkles, MapPin, CheckCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/jewelleryData';

interface QuickEnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialItem?: string;
}

export const QuickEnquiryModal: React.FC<QuickEnquiryModalProps> = ({
  isOpen,
  onClose,
  initialItem = 'General Collection Enquiry',
}) => {
  const [selectedOccasion, setSelectedOccasion] = useState('Wedding / Bridal');
  const [selectedCategory, setSelectedCategory] = useState('Gold Jewellery');
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hello JP JEWELLERS,\nI am enquiring about: ${selectedCategory}\nOccasion: ${selectedOccasion}${notes ? `\nNote: ${notes}` : ''}\nCould you please share catalogue designs & showroom availability?`;
    const url = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg rounded-3xl bg-[#141312] border border-[#DFBE82]/40 shadow-2xl p-6 sm:p-8 text-[#FAF8F5]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-[#D3CBC2] hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-4 h-4 text-[#DFBE82]" />
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#DFBE82]">
            JP JEWELLERS SHOWROOM ENQUIRY
          </span>
        </div>
        <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-white">
          Personalized Jewellery Assistance
        </h3>
        <p className="text-xs sm:text-sm text-[#A69E95] mt-1 mb-6">
          Connect directly with our showroom team on WhatsApp with your preferences.
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Category Selection */}
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#DFBE82] font-semibold mb-1.5">
              Select Jewellery Category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-[#1F1D1A] border border-[#C5A880]/30 text-white text-sm focus:outline-none focus:border-[#DFBE82]"
            >
              <option value="Gold Jewellery">Gold Jewellery (Necklaces, Bangles, Chains)</option>
              <option value="Diamond Jewellery">Diamond Jewellery (Solitaires, Earrings, Rings)</option>
              <option value="Bridal Collection">Bridal Collection &amp; Chokers</option>
              <option value="Silver Jewellery">Silver Jewellery &amp; Ornaments</option>
              <option value="Festival Collection">Festival &amp; Puja Special (Coins, Auspicious)</option>
              <option value="Custom Design / Repair">Custom Craftsmanship / Hallmark Enquiry</option>
            </select>
          </div>

          {/* Occasion Selection */}
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#DFBE82] font-semibold mb-1.5">
              Select Occasion
            </label>
            <select
              value={selectedOccasion}
              onChange={(e) => setSelectedOccasion(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-[#1F1D1A] border border-[#C5A880]/30 text-white text-sm focus:outline-none focus:border-[#DFBE82]"
            >
              <option value="Wedding / Bridal">Wedding / Grand Bridal</option>
              <option value="Engagement">Engagement / Ring Ceremony</option>
              <option value="Festival (Diwali, Chhath, Dhanteras)">Festival (Diwali, Chhath, Dhanteras, Eid)</option>
              <option value="Anniversary / Birthday">Anniversary / Birthday Celebration</option>
              <option value="Everyday Premium Wear">Everyday Premium Wear</option>
            </select>
          </div>

          {/* Optional Message/Note */}
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#DFBE82] font-semibold mb-1.5">
              Specific Requirements (Optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Looking for a traditional choker set or diamond earrings..."
              rows={3}
              className="w-full px-4 py-3 rounded-xl bg-[#1F1D1A] border border-[#C5A880]/30 text-white text-sm focus:outline-none focus:border-[#DFBE82] placeholder:text-[#635E57]"
            />
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl gold-gradient-bg text-[#141312] text-sm font-bold uppercase tracking-wider hover:brightness-110 shadow-lg transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-current text-[#141312]" />
              <span>Open in WhatsApp &amp; Send</span>
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 pt-2 text-center text-xs text-[#A69E95]">
            <MapPin className="w-3.5 h-3.5 text-[#DFBE82]" />
            <span>Showroom: Dharampur Chowk, Samastipur, Bihar</span>
          </div>

        </form>

      </div>
    </div>
  );
};
