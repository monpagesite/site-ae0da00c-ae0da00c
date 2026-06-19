import React, { useEffect, useRef } from 'react';
import {
  Calculator,
  FlaskConical,
  Languages,
  BookOpen,
  Globe,
  Microscope,
  CheckCircle2,
} from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  Calculator,
  FlaskConical,
  Languages,
  BookOpen,
  Globe,
  Microscope,
};

export default function SubjectsSection() {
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

  return (
    <section
      id="classes"
      ref={sectionRef}
      className="py-16 md:py-24 bg-background"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p
            className="text-sm uppercase tracking-wide text-primary font-medium mb-4"
            data-reveal
          >
            {siteContent.subjects.overline}
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-text mb-4 font-serif tracking-tight"
            data-reveal
            style={{ animationDelay: '0.1s' }}
          >
            {siteContent.subjects.heading}
          </h2>
          <p
            className="text-lg text-text-muted max-w-3xl mx-auto"
            data-reveal
            style={{ animationDelay: '0.2s' }}
          >
            {siteContent.subjects.subtext}
          </p>
        </div>

        {/* Subject Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {siteContent.subjects.cards.map((card, index) => {
            const Icon = iconMap[card.icon as keyof typeof iconMap];
            return (
              <div
                key={index}
                className="bg-surface border border-border rounded-2xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                data-reveal
                style={{ animationDelay: `${0.3 + index * 0.08}s` }}
              >
                {/* Icon */}
                <div className="mb-4">
                  <Icon size={40} className="text-primary" />
                </div>

                {/* Title and Grade Range */}
                <div className="mb-3">
                  <h3 className="text-2xl font-semibold text-text mb-1 font-serif">
                    {card.title}
                  </h3>
                  <p className="text-sm text-text-muted">{card.grades}</p>
                </div>

                {/* Description */}
                <p className="text-base text-text-muted mb-4">
                  {card.description}
                </p>

                {/* Features List */}
                <ul className="space-y-2">
                  {card.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-2">
                      <CheckCircle2 size={18} className="text-success mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-text">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
