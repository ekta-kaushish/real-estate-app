import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import FloatingWhatsApp from '../../components/FloatingWhatsApp';

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Fixed Navigation */}
      <Navbar />
      
      {/* Content wrapper with top padding for navbar spacing */}
      <main className="flex-grow pt-[72px] md:pt-[84px] bg-slate-50">
        {children}
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Action WhatsApp */}
      <FloatingWhatsApp />
    </div>
  );
}
