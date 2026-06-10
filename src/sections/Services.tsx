import React from 'react';
import { Globe, Smartphone, Cpu, Zap } from 'lucide-react';

const services = [
  {
    title: "Desenvolvimento Web",
    description: "Sistemas robustos, escaláveis e otimizados para proporcionar a melhor experiência ao usuário.",
    icon: Globe,
    color: "bg-blue-50 text-blue-600"
  },
  {
    title: "Aplicativos Mobile",
    description: "Apps nativos e híbridos de alta performance para iOS e Android, focados em usabilidade.",
    icon: Smartphone,
    color: "bg-indigo-50 text-indigo-600"
  },
  {
    title: "Integrações e APIs",
    description: "Conectamos seus sistemas com as melhores ferramentas do mercado de forma segura e eficiente.",
    icon: Cpu,
    color: "bg-amber-50 text-amber-600"
  },
  {
    title: "Automação de Processos",
    description: "Otimizamos fluxos de trabalho manuais através de tecnologia inteligente e personalizada.",
    icon: Zap,
    color: "bg-emerald-50 text-emerald-600"
  }
];

const Services = () => {
  return (
    <section id="servicos" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0A2540] mb-4">Nossos Serviços</h2>
          <div className="w-20 h-1.5 bg-[#D4AF37] mx-auto mb-6 rounded-full"></div>
          <p className="text-gray-600 text-lg">
            Oferecemos soluções tecnológicas completas para transformar o seu negócio e acelerar o seu crescimento digital.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="p-8 rounded-2xl border border-gray-100 bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${service.color} group-hover:scale-110 transition-transform`}>
                <service.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-[#0A2540] mb-4">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;