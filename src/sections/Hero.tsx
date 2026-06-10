import React from 'react';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/config/siteConfig';
import { MessageCircle, ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="inicio" className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-[#F5F7FA]">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
        <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="300" cy="100" r="150" stroke="#0066CC" strokeWidth="2" />
          <circle cx="350" cy="150" r="100" stroke="#D4AF37" strokeWidth="1" />
          <rect x="200" y="250" width="100" height="100" stroke="#0A2540" strokeWidth="2" transform="rotate(45 200 250)" />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0066CC]/10 text-[#0066CC] text-xs font-bold uppercase tracking-wider mb-6">
              <span className="w-2 h-2 rounded-full bg-[#0066CC] animate-pulse"></span>
              Tecnologia de Ponta
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-[#0A2540] leading-tight mb-6">
              Transformamos ideias em <span className="text-[#0066CC]">soluções digitais</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed">
              Desenvolvimento de sistemas web, aplicativos móveis e soluções sob medida para empresas que desejam crescer com tecnologia.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                className="bg-[#25D366] hover:bg-[#1eb956] text-white rounded-full px-8 py-6 text-lg flex items-center gap-2"
                onClick={() => window.open(`https://wa.me/${siteConfig.contact.whatsapp}`, '_blank')}
              >
                <MessageCircle size={20} />
                Falar no WhatsApp
              </Button>
              <Button 
                variant="outline" 
                className="border-[#0A2540] text-[#0A2540] hover:bg-[#0A2540] hover:text-white rounded-full px-8 py-6 text-lg flex items-center gap-2"
                onClick={() => document.getElementById('servicos')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Conhecer Serviços
                <ArrowRight size={20} />
              </Button>
            </div>
          </div>

          <div className="hidden md:flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="absolute -top-10 -left-10 w-32 h-32 bg-[#D4AF37]/10 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[#0066CC]/10 rounded-full blur-3xl"></div>
              <svg viewBox="0 0 500 500" className="w-full h-auto drop-shadow-2xl" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="50" y="50" width="400" height="300" rx="20" fill="white" />
                <rect x="70" y="70" width="360" height="20" rx="4" fill="#F5F7FA" />
                <rect x="70" y="110" width="100" height="100" rx="8" fill="#0066CC" fillOpacity="0.1" />
                <rect x="180" y="110" width="250" height="10" rx="2" fill="#F5F7FA" />
                <rect x="180" y="130" width="200" height="10" rx="2" fill="#F5F7FA" />
                <rect x="180" y="150" width="230" height="10" rx="2" fill="#F5F7FA" />
                <circle cx="100" cy="300" r="30" fill="#D4AF37" fillOpacity="0.2" />
                <circle cx="400" cy="100" r="40" fill="#0066CC" fillOpacity="0.1" />
                <path d="M300 350L450 200" stroke="#0066CC" strokeWidth="4" strokeLinecap="round" strokeDasharray="10 10" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;