import React from 'react';
import { Building2, Clock } from 'lucide-react';

const Products = () => {
  return (
    <section id="produtos" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0A2540] mb-4">Nossos Produtos</h2>
          <div className="w-20 h-1.5 bg-[#D4AF37] mx-auto mb-6 rounded-full"></div>
          <p className="text-gray-600 text-lg">
            Além de projetos sob medida, desenvolvemos soluções proprietárias para setores específicos.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative group overflow-hidden rounded-3xl border border-gray-100 bg-[#F5F7FA] p-8 md:p-12 flex flex-col md:flex-row gap-10 items-center">
            <div className="absolute top-0 right-0 bg-[#D4AF37] text-white px-6 py-2 rounded-bl-2xl font-bold flex items-center gap-2">
              <Clock size={18} />
              Em Breve
            </div>
            
            <div className="w-24 h-24 md:w-32 md:h-32 bg-white rounded-2xl shadow-lg flex items-center justify-center text-[#0066CC] shrink-0">
              <Building2 size={48} />
            </div>

            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-[#0A2540] mb-4">Sistema de Gestão de Condomínios</h3>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                Solução moderna para administração de condomínios, moradores, reservas, comunicação e gestão financeira. Tudo em uma plataforma integrada e intuitiva.
              </p>
              <div className="flex flex-wrap gap-3">
                {['Financeiro', 'Reservas', 'Comunicação', 'Segurança'].map(tag => (
                  <span key={tag} className="px-4 py-1 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-500">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;