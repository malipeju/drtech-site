import React from 'react';
import { siteConfig } from '@/config/siteConfig';

const About = () => {
  return (
    <section id="sobre" className="py-24 bg-[#F5F7FA]">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800" 
                alt="Equipe DR Tech" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl hidden md:block">
              <div className="text-[#0066CC] font-bold text-xl mb-1">Excelência Técnica</div>
              <div className="text-gray-500 text-sm">Compromisso com resultados</div>
            </div>
          </div>

          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0A2540] mb-6">Quem Somos</h2>
            <div className="w-20 h-1.5 bg-[#D4AF37] mb-8 rounded-full"></div>
            <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
              <p>
                A <strong>{siteConfig.name}</strong> nasceu da paixão por transformar desafios complexos em soluções digitais elegantes e eficientes. Somos uma empresa especializada em desenvolvimento de software que une visão estratégica e excelência técnica.
              </p>
              <p>
                Nossa missão é impulsionar negócios através da tecnologia, criando ferramentas que não apenas funcionam, mas que geram impacto real na operação e no faturamento de nossos clientes.
              </p>
              <p>
                Com uma equipe focada em inovação constante, utilizamos as melhores práticas de engenharia de software para garantir que cada projeto seja seguro, escalável e preparado para o futuro.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;