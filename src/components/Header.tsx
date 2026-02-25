import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

interface HeaderProps {
  onNavigate: (section: string) => void;
}

export default function Header({ onNavigate }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (section: string) => {
    onNavigate(section);
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { label: 'Servicios', section: 'seccion-servicios' },
    { label: 'Ubicación', section: 'seccion-ubicacion' },
    { label: 'Contacto', section: 'seccion-contacto' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
          ? 'bg-psj-dark/95 backdrop-blur-lg shadow-lg py-3'
          : 'bg-transparent py-5'
          }`}
      >
        <div className="section-container">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <button
              onClick={() => handleNavClick('hero')}
              className="flex items-center gap-3 group"
            >
              <img
                src="/images/Logopsj-jpg-300.jpg"
                alt="PSJ Servicios"
                className="h-10 w-10 sm:h-12 sm:w-12 rounded-lg object-contain bg-white"
              />
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.section}
                  onClick={() => handleNavClick(link.section)}
                  className="text-sm font-medium text-white/80 hover:text-psj-teal transition-colors duration-300 relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-psj-teal transition-all duration-300 group-hover:w-full" />
                </button>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href="tel:+525516827759"
                className="flex items-center gap-2 text-sm text-white/80 hover:text-psj-teal transition-colors duration-300"
              >
                <Phone className="w-4 h-4" />
                <span>(55) 1682-7759</span>
              </a>
              <a
                href="https://wa.me/5215516827759?text=Hola,%20necesito%20información%20sobre%20sus%20servicios"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-sm"
              >
                Agendar asesoría
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden touch-target flex items-center justify-center text-white"
              aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`mobile-menu lg:hidden ${isMobileMenuOpen
          ? 'opacity-100 pointer-events-auto'
          : 'opacity-0 pointer-events-none'
          }`}
      >
        {/* Mobile Logo */}
        <div className="bg-white rounded-xl p-2 shadow-xl mb-8">
          <img
            src="/images/Logopsj-jpg-300.jpg"
            alt="PSJ Servicios"
            className="h-20 w-auto rounded-lg object-contain"
          />
        </div>
        <nav className="flex flex-col items-center gap-6">
          {navLinks.map((link) => (
            <button
              key={link.section}
              onClick={() => handleNavClick(link.section)}
              className="mobile-menu-link"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex flex-col items-center gap-4 mt-8">
          <a
            href="tel:+525516827759"
            className="flex items-center gap-2 text-white/80 hover:text-psj-teal transition-colors"
          >
            <Phone className="w-5 h-5" />
            <span>(55) 1682-7759</span>
          </a>
          <a
            href="https://wa.me/5215516827759?text=Hola,%20necesito%20información%20sobre%20sus%20servicios"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Agendar asesoría
          </a>
        </div>
      </div>
    </>
  );
}
