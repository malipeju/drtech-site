import React, { useState, useEffect } from 'react';
import Logo from '@/components/Logo';
import { siteConfig } from '@/config/siteConfig';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Início', href: siteConfig.links.home },
    { label: 'Serviços', href: siteConfig.links.services },
    { label: 'Produtos', href: siteConfig.links.products },
    { label: 'Clientes', href: siteConfig.links.clients },
    { label: 'Sobre', href: siteConfig.links.about },
    { label: 'Contato', href: siteConfig.links.contact },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Logo className="h-10" />
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a 
              key={item.label} 
              href={item.href} 
              className="text-sm font-medium text-[#0A2540] hover:text-[#0066CC] transition-colors"
            >
              {item.label}
            </a>
          ))}
          <Button 
            className="bg-[#0066CC] hover:bg-[#0052a3] text-white rounded-full px-6"
            onClick={() => window.open(`https://wa.me/${siteConfig.contact.whatsapp}`, '_blank')}
          >
            Solicitar Orçamento
          </Button>
        </nav>

        {/* Mobile Toggle */}
        <button className="md:hidden text-[#0A2540]" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-t border-gray-100 p-4 flex flex-col gap-4 shadow-xl animate-in slide-in-from-top duration-300">
          {navItems.map((item) => (
            <a 
              key={item.label} 
              href={item.href} 
              className="text-lg font-medium text-[#0A2540] py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <Button 
            className="bg-[#0066CC] w-full py-6 text-lg"
            onClick={() => window.open(`https://wa.me/${siteConfig.contact.whatsapp}`, '_blank')}
          >
            Solicitar Orçamento
          </Button>
        </div>
      )}
    </header>
  );
};

export default Header;