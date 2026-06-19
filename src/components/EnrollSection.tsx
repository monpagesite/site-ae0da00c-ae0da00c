import React, { useEffect, useRef } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function EnrollSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('[data-reveal]');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleCTAClick = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="enroll"
      ref={sectionRef}
      className="py-16 md:py-24 bg-gradient-to-br from-primary to-secondary relative overflow-hidden"
    >
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-white/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl" />

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-12">
          <p
            className="text-sm uppercase tracking-wide text-white/80 font-medium mb-4"
            data-reveal
          >
            {siteContent.enroll.overline}
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-white mb-6 font-serif tracking-tight"
            data-reveal
            style={{ animationDelay: '0.1s' }}
          >
            {siteContent.enroll.heading}
          </h2>
          <p
            className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto"
            data-reveal
            style={{ animationDelay: '0.2s' }}
          >
            {siteContent.enroll.subtext}
          </p>
        </div>

        {/* Benefits Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10"
          data-reveal
          style={{ animationDelay: '0.3s' }}
        >
          {siteContent.enroll.benefits.map((benefit, index) => (
            <div
              key={index}
              className="flex items-center gap-3 text-white bg-white/10 backdrop-blur-sm rounded-xl px-6 py-4"
            >
              <CheckCircle2 size={24} className="text-white flex-shrink-0" />
              <span className="text-base font-medium">{benefit}</span>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div
          className="text-center"
          data-reveal
          style={{ animationDelay: '0.4s' }}
        >
          <button
            onClick={handleCTAClick}
            className="bg-accent text-white rounded-full px-10 py-5 text-lg font-medium shadow-2xl hover:shadow-accent/50 hover:scale-105 transition-all duration-300 inline-flex items-center gap-3"
          >
            {siteContent.enroll.cta}
            <ArrowRight size={20} />
          </button>
          <p className="text-sm text-white/70 mt-6 max-w-md mx-auto">
            {siteContent.enroll.note}
          </p>
        </div>
      </div>
    </section>
  );
}
