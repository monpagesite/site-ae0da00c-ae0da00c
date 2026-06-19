import React, { useEffect, useRef } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function ContactSection() {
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

  const contactDetails = [
    {
      icon: MapPin,
      label: siteContent.contact.info.address.label,
      value: siteContent.contact.info.address.value,
      multiline: true,
    },
    {
      icon: Phone,
      label: siteContent.contact.info.phone.label,
      value: siteContent.contact.info.phone.value,
      href: `tel:${siteContent.contact.info.phone.value.replace(/\s/g, '')}`,
    },
    {
      icon: Mail,
      label: siteContent.contact.info.email.label,
      value: siteContent.contact.info.email.value,
      href: `mailto:${siteContent.contact.info.email.value}`,
    },
    {
      icon: Clock,
      label: siteContent.contact.info.hours.label,
      value: siteContent.contact.info.hours.value,
      multiline: true,
    },
  ];

  return (
    <section
      id="contact"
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
            {siteContent.contact.overline}
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-text mb-4 font-serif tracking-tight"
            data-reveal
            style={{ animationDelay: '0.1s' }}
          >
            {siteContent.contact.heading}
          </h2>
          <p
            className="text-lg text-text-muted max-w-3xl mx-auto"
            data-reveal
            style={{ animationDelay: '0.2s' }}
          >
            {siteContent.contact.subtext}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div
            className="space-y-6"
            data-reveal
            style={{ animationDelay: '0.3s' }}
          >
            {contactDetails.map((detail, index) => {
              const Icon = detail.icon;
              const content = detail.multiline
                ? detail.value.split('\n').map((line, i) => (
                    <React.Fragment key={i}>
                      {line}
                      {i < detail.value.split('\n').length - 1 && <br />}
                    </React.Fragment>
                  ))
                : detail.value;

              return (
                <div
                  key={index}
                  className="bg-background border border-border rounded-2xl p-6 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                      <Icon size={24} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text-muted mb-2">
                        {detail.label}
                      </p>
                      {detail.href ? (
                        <a
                          href={detail.href}
                          className="text-base text-text font-medium hover:text-primary transition-colors"
                        >
                          {content}
                        </a>
                      ) : (
                        <p className="text-base text-text font-medium">
                          {content}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Map Placeholder */}
          <div
            className="bg-background border border-border rounded-2xl overflow-hidden h-full min-h-[400px]"
            data-reveal
            style={{ animationDelay: '0.4s' }}
          >
            <div className="w-full h-full flex items-center justify-center bg-primary/5">
              <div className="text-center">
                <MapPin size={64} className="text-primary/40 mx-auto mb-4" />
                <p className="text-lg font-medium text-text-muted">
                  {siteContent.contact.mapPlaceholder}
                </p>
                <p className="text-sm text-text-muted mt-2">
                  டி-நகர், சென்னை
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
