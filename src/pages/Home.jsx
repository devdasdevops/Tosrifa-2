import React from 'react';
import Hero from '../components/Hero';
import WhoWeAre from '../components/WhoWeAre';
import CSR from '../components/CSR';
import Contact from '../components/Contact';
import Seo from '../components/Seo';
import WhatWeDo from '../components/WhatWeDo';

const Home = () => {
  return (
    <>
      <Seo
        title="Northern Tosrifa Group | Bangladesh Garments & Knitwear Manufacturer"
        description="Northern Tosrifa Group (NTG) is a cluster of sustainable garments and knitwear companies in Bangladesh, delivering high-quality apparel for global brands."
        keywords="Northern Tosrifa Group, tosrifa industries, Bangladesh garments manufacturer, knitwear exporter, RMG Bangladesh"
      />
      <main>
        <Hero />
        <WhoWeAre />
        <WhatWeDo />
        <CSR />
        <Contact />
      </main>
    </>
  );
};

export default Home;
