import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const differentials = [
  { title: "Soluções sob medida", desc: "Projetos desenvolvidos especificamente para as necessidades do seu negócio." },
  { title: "Tecnologias modernas", desc: "Utilizamos as stacks mais atuais e performáticas do mercado global." },
  { title: "Escalabilidade", desc: "Sistemas preparados para crescer junto com a sua demanda de usuários." },
  { title: "Segurança", desc: "Protocolos rigorosos de proteção de dados e integridade de sistemas." },
  { title: "Suporte especializado", desc: "Acompanhamento técnico próximo e consultoria contínua." }
];

const Differentials = () => {
  return (
    <section className="py-24 bg-[#0A2540] text-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="grid grid-cols-10 gap-4 h-full">
          {Array.from({ length: 100 }).map((_, i) => (
            <div key={i} className="border border-white/20 rounded-sm"></div>
          ))}
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Por que escolher a <span className="text-[#0066CC]">DR Tech</span>?</h2>
            <p className="text-gray-300 text-lg mb-10">
              Não entregamos apenas código. Entregamos valor estratégico através de tecnologia de ponta e processos refinados.
            </p>
            
            <div className="space-y-6">
              {differentials.map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="mt-1 text-[#D4AF37]">
                    <CheckCircle2 size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-1">{item.title}</h4>
                    <p className="text-gray-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10">
            <div className="grid grid-cols-2 gap-6">
              <div className="p-6 bg-[#0066CC]/20 rounded-2xl text-center">
                <div className="text-4xl font-bold text-[#0066CC] mb-2">100%</div>
                <div className="text-sm text-gray-300 uppercase tracking-wider">Personalizado</div>
              </div>
              <div className="p-6 bg-[#D4AF37]/20 rounded-2xl text-center">
                <div className="text-4xl font-bold text-[#D4AF37] mb-2">24/7</div>
                <div className="text-sm text-gray-300 uppercase tracking-wider">Monitoramento</div>
              </div>
              <div className="p-6 bg-white/10 rounded-2xl text-center col-span-2">
                <div className="text-4xl font-bold text-white mb-2">+50</div>
                <div className="text-sm text-gray-300 uppercase tracking-wider">Projetos Entregues</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Differentials;