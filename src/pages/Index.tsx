import React from 'react';
import Header from '@/sections/Header';
import Hero from '@/sections/Hero';
import Services from '@/sections/Services';
import Differentials from '@/sections/Differentials';
import Clients from '@/sections/Clients';
import About from '@/sections/About';
import Products from '@/sections/Products';
import CTA from '@/sections/CTA';
import Footer from '@/sections/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-white selection:bg-[#0066CC]/30 selection:text-[#0A2540]">
      <Header />
      <main>
        <Hero />
        <Services />
        <Differentials />
        <Clients />
        <About />
        <Products />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;