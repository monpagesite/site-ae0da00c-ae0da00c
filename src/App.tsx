import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import SubjectsSection from './components/SubjectsSection';
import WhyUsSection from './components/WhyUsSection';
import TestimonialsSection from './components/TestimonialsSection';
import EnrollSection from './components/EnrollSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <SubjectsSection />
        <WhyUsSection />
        <TestimonialsSection />
        <EnrollSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
