import React, { useEffect, useRef } from 'react';
import {
  Users,
  GraduationCap,
  Clock,
  FileText,
  BarChart,
  Target,
} from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  Users,
  GraduationCap,
  Clock,
  FileText,
  BarChart,
  Target,
};

export default function WhyUsSection() {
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
      id="why-us"
      ref={sectionRef}
      className="py-16 md:py-24 bg-surface"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p
            className="text-sm uppercase tracking-wide text-primary font-medium mb-4"
            data-reveal
          >
            {siteContent.whyUs.overline}
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-text mb-4 font-serif tracking-tight"
            data-reveal
            style={{ animationDelay: '0.1s' }}
          >
            {siteContent.whyUs.heading}
          </h2>
          <p
            className="text-lg text-text-muted max-w-3xl mx-auto"
            data-reveal
            style={{ animationDelay: '0.2s' }}
          >
            {siteContent.whyUs.subtext}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {siteContent.whyUs.features.map((feature, index) => {
            const Icon = iconMap[feature.icon as keyof typeof iconMap];
            return (
              <div
                key={index}
                className="bg-background border border-border rounded-2xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                data-reveal
                style={{ animationDelay: `${0.3 + index * 0.08}s` }}
              >
                {/* Icon */}
                <div className="mb-4 inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-xl">
                  <Icon size={28} className="text-primary" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-text mb-3 font-serif">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-base text-text-muted leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
