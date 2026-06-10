import React from 'react';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/config/siteConfig';
import { MessageCircle } from 'lucide-react';

const CTA = () => {
  return (
    <section id="contato" className="py-24 bg-[#0066CC] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
        </svg>
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">
          Vamos construir seu próximo projeto?
        </h2>
        <p className="text-white/80 text-xl mb-12 max-w-2xl mx-auto">
          Estamos prontos para transformar sua visão em realidade tecnológica. Entre em contato agora mesmo.
        </p>
        <Button 
          className="bg-[#25D366] hover:bg-[#1eb956] text-white rounded-full px-10 py-8 text-xl flex items-center gap-3 mx-auto shadow-2xl hover:scale-105 transition-transform"
          onClick={() => window.open(`https://wa.me/${siteConfig.contact.whatsapp}`, '_blank')}
        >
          <MessageCircle size={28} />
          Falar no WhatsApp
        </Button>
      </div>
    </section>
  );
};

export default CTA;