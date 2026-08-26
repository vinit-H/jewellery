import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustSection } from './components/TrustSection';
import { Collections } from './components/Collections';
import { AboutSection } from './components/AboutSection';
import { PopularJewellery } from './components/PopularJewellery';
import { OccasionSection } from './components/OccasionSection';
import { ShowroomVisit } from './components/ShowroomVisit';
import { CTASection } from './components/CTASection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { QuickEnquiryModal } from './components/QuickEnquiryModal';

export function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalItem, setModalItem] = useState('Bridal & Gold Collection');

  const handleOpenModal = (item?: string) => {
    if (item) setModalItem(item);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1F1D1A] flex flex-col font-sans selection:bg-[#D4AF37]/25 selection:text-[#523E1C]">
      {/* Sticky Header */}
      <Navbar onOpenEnquiryModal={() => handleOpenModal()} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. Trust / Brand Values Section (4 Pillars) */}
        <TrustSection />

        {/* 3. Collections Section (6 Visual Cards) */}
        <Collections />

        {/* 4. About JP JEWELLERS ("Where Tradition Meets Perfection") */}
        <AboutSection />

        {/* 5. Popular Jewellery Showcase / Carousel */}
        <PopularJewellery />

        {/* 6. Occasion Section ("Jewellery for Your Beautiful Moments") */}
        <OccasionSection />

        {/* 7. Dedicated Showroom Visit & Location Guide */}
        <ShowroomVisit />

        {/* 8. Main Conversion CTA */}
        <CTASection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Action Elements */}
      <FloatingWhatsApp />

      {/* Quick Enquiry Modal */}
      <QuickEnquiryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialItem={modalItem}
      />
    </div>
  );
}

export default App;
