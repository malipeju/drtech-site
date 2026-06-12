import React from 'react';
import { Star, Quote } from 'lucide-react';

const clients = [
  {
    name: "Cardamone JiuJitsu",
    subtitle: "Academia de Artes Marciais",
    description: "Transformação digital completa para a gestão de alunos, turmas e eventos da academia. Sistema personalizado que otimizou matrículas, controle de presença e comunicação com os alunos.",
    highlights: [
      "Sistema de gestão de alunos e turmas",
      "App de agendamento de aulas",
      "Portal de comunicação integrado",
      "Relatórios de desempenho"
    ],
    gradient: "from-amber-600 via-yellow-500 to-orange-400",
    bgPattern: "bg-[#0A0A0A]",
    textColor: "text-white",
    accentColor: "text-amber-400"
  }
];

const Clients = () => {
  return (
    <section id="clientes" className="py-24 bg-[#F5F7FA]">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#0066CC] font-semibold text-sm tracking-widest uppercase mb-4 block">
            Casos de Sucesso
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0A2540] mb-4">
            Clientes que Confiam na{' '}
            <span className="text-[#0066CC]">DR Tech</span>
          </h2>
          <div className="w-20 h-1.5 bg-[#D4AF37] mx-auto mb-6 rounded-full"></div>
          <p className="text-gray-600 text-lg">
            Conheça alguns dos projetos que desenvolvemos e o impacto que geramos para nossos clientes.
          </p>
        </div>

        {/* Client Card - Cardamone JiuJitsu */}
        <div className="max-w-5xl mx-auto">
          <div className="relative group">
            {/* Decorative background elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-[#D4AF37]/30 rounded-2xl -z-10"></div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-2 border-[#0066CC]/30 rounded-2xl -z-10"></div>
            
            <div className="relative overflow-hidden rounded-3xl bg-white shadow-xl hover:shadow-2xl transition-all duration-500">
              {/* Top gradient bar */}
              <div className="h-2 w-full bg-gradient-to-r from-[#D4AF37] via-[#0066CC] to-[#D4AF37]"></div>
              
              <div className="p-8 md:p-12">
                <div className="grid md:grid-cols-5 gap-10">
                  {/* Left - Logo & Info */}
                  <div className="md:col-span-2 flex flex-col items-center md:items-start text-center md:text-left">
                    {/* Avatar/Logo placeholder with martial arts theme */}
                    <div className="relative mb-6">
                      <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg transform group-hover:scale-105 transition-transform duration-500">
                        <span className="text-white text-4xl font-black tracking-tighter">CJ</span>
                      </div>
                      {/* Decorative ring */}
                      <div className="absolute -inset-2 rounded-2xl border-2 border-amber-300/40 -z-10"></div>
                    </div>

                    <h3 className="text-2xl md:text-3xl font-bold text-[#0A2540] mb-1">
                      {clients[0].name.replace('JiuJitsu', '')}<span className="text-[#D4AF37]">JiuJitsu</span>
                    </h3>
                    <p className="text-gray-500 text-sm font-medium uppercase tracking-wider mb-6">
                      {clients[0].subtitle}
                    </p>

                    {/* Stars */}
                    <div className="flex gap-1 mb-6">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={18} className="fill-amber-400 text-amber-400" />
                      ))}
                    </div>

                    {/* Quote */}
                    <div className="relative pl-6 border-l-2 border-[#D4AF37] mb-6">
                      <Quote size={20} className="text-[#D4AF37] mb-2" />
                      <p className="text-gray-600 italic text-sm leading-relaxed">
                        "A DR Tech revolucionou a gestão da nossa academia. Agora temos total controle e nossos alunos amaram a experiência digital."
                      </p>
                    </div>
                  </div>

                  {/* Right - Content */}
                  <div className="md:col-span-3">
                    <p className="text-gray-600 text-lg leading-relaxed mb-8">
                      {clients[0].description}
                    </p>

                    {/* Highlights Grid */}
                    <div className="grid grid-cols-2 gap-4">
                      {clients[0].highlights.map((item, index) => (
                        <div 
                          key={index}
                          className="flex items-start gap-3 p-4 rounded-xl bg-gradient-to-br from-[#F5F7FA] to-white border border-gray-100 hover:border-[#D4AF37]/30 hover:shadow-md transition-all duration-300 group/item"
                        >
                          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shrink-0 mt-0.5 group-hover/item:scale-110 transition-transform">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          </div>
                          <span className="text-sm font-medium text-[#0A2540]">{item}</span>
                        </div>
                      ))}
                    </div>

                    {/* Result metrics */}
                    <div className="mt-8 grid grid-cols-3 gap-4 pt-8 border-t border-gray-100">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-[#0066CC]">+40%</div>
                        <div className="text-xs text-gray-500 uppercase tracking-wider mt-1">Eficiência</div>
                      </div>
                      <div className="text-center border-x border-gray-100">
                        <div className="text-2xl font-bold text-[#D4AF37]">+60%</div>
                        <div className="text-xs text-gray-500 uppercase tracking-wider mt-1">Retenção</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-[#0066CC]">100%</div>
                        <div className="text-xs text-gray-500 uppercase tracking-wider mt-1">Satisfação</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA for new clients */}
          <div className="text-center mt-16">
            <p className="text-gray-500 text-sm mb-4">
              Quer ser nosso próximo caso de sucesso?
            </p>
            <a 
              href="#contato"
              className="inline-flex items-center gap-2 text-[#0066CC] font-semibold hover:text-[#0052a3] transition-colors group"
            >
              <span className="border-b-2 border-[#0066CC]/30 group-hover:border-[#0066CC] transition-colors">
                Solicite uma demonstração
              </span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Clients;
