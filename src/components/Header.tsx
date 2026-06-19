import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-background/95 backdrop-blur-md shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="text-2xl font-semibold text-primary font-serif"
            >
              {siteContent.header.logo}
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {siteContent.header.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="text-base font-medium text-text hover:text-primary transition-colors duration-200"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* CTA Button */}
            <a
              href="#enroll"
              onClick={(e) => handleNavClick(e, '#enroll')}
              className="hidden md:block bg-accent text-white rounded-full px-6 py-2.5 font-medium hover:shadow-lg hover:scale-105 transition-all duration-200"
            >
              {siteContent.header.cta}
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-text hover:text-primary transition-colors"
              aria-label="Toggle menu"
            >
              <Menu size={28} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-background md:hidden">
          <div className="flex flex-col items-center justify-center h-full">
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-6 right-6 text-text hover:text-primary transition-colors"
              aria-label="Close menu"
            >
              <X size={32} />
            </button>

            <nav className="flex flex-col items-center space-y-8">
              {siteContent.header.nav.map((item, index) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="text-3xl font-medium text-text hover:text-primary transition-colors duration-200"
                  style={{
                    animation: `fadeIn 0.4s ease-out ${index * 0.05}s both`,
                  }}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#enroll"
                onClick={(e) => handleNavClick(e, '#enroll')}
                className="bg-accent text-white rounded-full px-8 py-3 text-xl font-medium hover:shadow-lg transition-all duration-200"
                style={{
                  animation: `fadeIn 0.4s ease-out ${siteContent.header.nav.length * 0.05}s both`,
                }}
              >
                {siteContent.header.cta}
              </a>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
