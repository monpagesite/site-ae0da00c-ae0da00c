import React from 'react';
import { siteContent } from '../lib/siteContent';

export default function Footer() {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="bg-text text-white py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-semibold mb-3 font-serif">
              {siteContent.header.logo}
            </h3>
            <p className="text-white/70 text-sm leading-relaxed">
              {siteContent.footer.tagline}
            </p>
          </div>

          {/* Footer Sections */}
          {siteContent.footer.sections.map((section, index) => (
            <div key={index}>
              <h4 className="text-base font-semibold mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="text-white/70 hover:text-white text-sm transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Copyright */}
        <div className="border-t border-white/20 pt-8">
          <p className="text-white/60 text-sm text-center">
            {siteContent.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
