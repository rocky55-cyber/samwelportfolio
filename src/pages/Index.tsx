import React from 'react';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import CaseStudies from '@/components/CaseStudies';
import Certifications from '@/components/Certifications';
import Reflections from '@/components/Reflections';
import Contact from '@/components/Contact';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Skills />
        <CaseStudies />
        <Certifications />
        <Reflections />
        <Contact />
      </main>
      
      {/* Footer */}
      <footer className="bg-card border-t border-border py-8">
        <div className="container mx-auto px-6 text-center">
          <p className="text-muted-foreground">
            © 2025 Dr. Samwel J. Nyabasoba, DVM. Dedicated to advancing animal healthcare 
            through innovation, compassion, and excellence.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;