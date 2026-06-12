import React, { useState } from 'react';
import Logo from '@/components/Logo';
import { siteConfig } from '@/config/siteConfig';
import { Mail, MessageCircle, Instagram, Linkedin, Github } from 'lucide-react';
import { toast } from 'sonner';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) {
      toast.error('Por favor, insira um e-mail válido.');
      return;
    }
    toast.success('Obrigado! Você foi inscrito na nossa newsletter.');
    setNewsletterEmail('');
  };

  return (
    <footer className="bg-[#0A2540] text-white pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <Logo light className="h-10 mb-6" />
            <p className="text-gray-400 mb-8 max-w-xs">
              {siteConfig.slogan}
            </p>
            <div className="flex gap-4">
              <a href={siteConfig.social.instagram} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#0066CC] transition-colors">
                <Instagram size={20} />
              </a>
              <a href={siteConfig.social.linkedin} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#0066CC] transition-colors">
                <Linkedin size={20} />
              </a>
              <a href={siteConfig.social.github} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#0066CC] transition-colors">
                <Github size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Links Rápidos</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href={siteConfig.links.home} className="hover:text-white transition-colors">Início</a></li>
              <li><a href={siteConfig.links.services} className="hover:text-white transition-colors">Serviços</a></li>
              <li><a href={siteConfig.links.about} className="hover:text-white transition-colors">Sobre</a></li>
              <li><a href={siteConfig.links.products} className="hover:text-white transition-colors">Produtos</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Contato</h4>
            <ul className="space-y-4 text-gray-400">
              <li>
                <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-3 hover:text-white transition-colors">
                  <Mail size={18} className="text-[#0066CC] shrink-0" />
                  {siteConfig.contact.email}
                </a>
              </li>
              <li>
                <a href={`https://wa.me/${siteConfig.contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-white transition-colors">
                  <MessageCircle size={18} className="text-[#0066CC] shrink-0" />
                  {siteConfig.contact.phone}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Newsletter</h4>
            <p className="text-gray-400 mb-4 text-sm">Receba novidades e insights sobre tecnologia.</p>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
              <input 
                type="email" 
                placeholder="Seu e-mail" 
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 w-full focus:outline-none focus:border-[#0066CC] text-white placeholder:text-gray-500"
              />
              <button 
                type="submit"
                className="bg-[#0066CC] px-4 py-2 rounded-lg font-bold hover:bg-[#0052a3] transition-colors shrink-0"
              >
                OK
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
          <p>© {currentYear} {siteConfig.name}. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;