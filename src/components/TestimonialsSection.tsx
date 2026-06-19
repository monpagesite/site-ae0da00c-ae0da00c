import React, { useEffect, useRef } from 'react';
import { Star, Quote } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function TestimonialsSection() {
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
      id="testimonials"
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
            {siteContent.testimonials.overline}
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-text mb-4 font-serif tracking-tight"
            data-reveal
            style={{ animationDelay: '0.1s' }}
          >
            {siteContent.testimonials.heading}
          </h2>
          <p
            className="text-lg text-text-muted max-w-3xl mx-auto"
            data-reveal
            style={{ animationDelay: '0.2s' }}
          >
            {siteContent.testimonials.subtext}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {siteContent.testimonials.items.map((testimonial, index) => (
            <div
              key={index}
              className="bg-surface border border-border rounded-2xl p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 relative"
              data-reveal
              style={{ animationDelay: `${0.3 + index * 0.08}s` }}
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 opacity-10">
                <Quote size={48} className="text-primary" />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="text-accent fill-accent"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-base text-text mb-6 leading-relaxed relative z-10">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="border-t border-border pt-4">
                <p className="text-base font-semibold text-text mb-1">
                  {testimonial.author}
                </p>
                <p className="text-sm text-text-muted">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
