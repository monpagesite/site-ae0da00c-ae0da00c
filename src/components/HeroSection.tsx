import React, { useEffect, useRef } from 'react';
import { Award, Users, TrendingUp, GraduationCap, ArrowRight } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  Award,
  Users,
  TrendingUp,
};

export default function HeroSection() {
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

  const handleCTAClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center bg-gradient-to-br from-background via-surface to-background pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden"
    >
      {/* Decorative Background Element */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl opacity-30" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] gap-12 items-center">
          {/* Left Content */}
          <div className="max-w-2xl">
            {/* Headline */}
            <h1
              className="text-5xl md:text-7xl font-bold text-text font-serif mb-6 leading-tight tracking-tight"
              data-reveal
              style={{ animationDelay: '0s' }}
            >
              {siteContent.hero.headline.line1}
              <br />
              <span className="bg-gradient-to-r from-accent to-accent/80 bg-clip-text text-transparent">
                {siteContent.hero.headline.line2}
              </span>
            </h1>

            {/* Subtext */}
            <p
              className="text-lg md:text-xl text-text-muted mb-8 leading-relaxed"
              data-reveal
              style={{ animationDelay: '0.1s' }}
            >
              {siteContent.hero.subtext}
            </p>

            {/* Trust Signals */}
            <div
              className="flex flex-wrap items-center gap-4 md:gap-6 mb-10 text-sm text-text-muted"
              data-reveal
              style={{ animationDelay: '0.2s' }}
            >
              {siteContent.hero.trustSignals.map((signal, index) => {
                const Icon = iconMap[signal.icon as keyof typeof iconMap];
                return (
                  <React.Fragment key={index}>
                    {index > 0 && (
                      <span className="hidden md:inline text-border">|</span>
                    )}
                    <div className="flex items-center gap-2">
                      <Icon size={18} className="text-primary" />
                      <span className="font-medium">{signal.text}</span>
                    </div>
                  </React.Fragment>
                );
              })}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => handleCTAClick('#enroll')}
                className="bg-accent text-white rounded-full px-8 py-4 text-lg font-medium shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
                data-reveal
                style={{ animationDelay: '0.25s' }}
              >
                {siteContent.hero.cta.primary}
              </button>
              <button
                onClick={() => handleCTAClick('#contact')}
                className="border-2 border-primary text-primary rounded-full px-8 py-4 text-lg font-medium hover:bg-primary hover:text-white transition-all duration-300 flex items-center justify-center gap-2"
                data-reveal
                style={{ animationDelay: '0.35s' }}
              >
                {siteContent.hero.cta.secondary}
                <ArrowRight size={20} />
              </button>
            </div>
          </div>

          {/* Right Illustration */}
          <div
            className="flex items-center justify-center"
            data-reveal
            style={{ animationDelay: '0.3s' }}
          >
            <div className="w-full aspect-square bg-primary/5 rounded-3xl flex items-center justify-center hover:scale-105 transition-transform duration-500">
              <GraduationCap size={120} className="text-primary/20" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
