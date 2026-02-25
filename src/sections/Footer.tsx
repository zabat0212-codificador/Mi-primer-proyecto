import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageCircle, Phone, Mail, Globe, Linkedin, Facebook } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface FooterProps {
  onNavigate: (section: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const footerRef = useRef<HTMLElement>(null);
  const columnsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (columnsRef.current) {
        const columns = columnsRef.current.querySelectorAll('.footer-column');
        gsap.fromTo(
          columns,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleNavClick = (section: string) => {
    onNavigate(section);
    if (section === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const quickLinks = [
    { label: 'Inicio', section: 'hero' },
    { label: 'Servicios', section: 'seccion-servicios' },
    { label: 'Ubicación', section: 'seccion-ubicacion' },
    { label: 'Contacto', section: 'seccion-contacto' },
  ];

  const contactInfo = [
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: '55 1682 7759',
      href: 'https://wa.me/5215516827759?text=Hola,%20necesito%20información%20sobre%20sus%20servicios',
    },
    {
      icon: Phone,
      label: 'Teléfono',
      value: '(55) 1682-7759',
      href: 'tel:+525516827759',
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'info@psjservicios.com',
      href: 'mailto:info@psjservicios.com',
    },
    {
      icon: Globe,
      label: 'Web',
      value: 'www.psjservicios.com',
      href: 'https://www.psjservicios.com',
    },
  ];

  const socialLinks = [
    {
      icon: Facebook,
      label: 'Facebook',
      href: '#facebook', // REPLACE WITH ACTUAL URL
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: '#linkedin', // REPLACE WITH ACTUAL URL
    },
  ];

  return (
    <footer ref={footerRef} className="relative w-full bg-psj-dark border-t border-white/10">
      <div className="section-container py-16">
        <div
          ref={columnsRef}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8"
        >
          {/* Logo & Tagline */}
          <div className="footer-column sm:col-span-2 lg:col-span-1">
            <button
              onClick={() => handleNavClick('hero')}
              className="flex items-center gap-2 mb-4"
            >
              <img
                src="/images/Logopsj-jpg-300.jpg"
                alt="PSJ Servicios"
                className="h-14 w-auto rounded-lg object-contain bg-white p-1"
              />
            </button>
            <p className="text-psj-gray text-sm leading-relaxed mb-6">
              Soporte técnico que mantiene tu negocio en marcha.
            </p>
            <div className="accent-line" />
          </div>

          {/* Quick Links */}
          <div className="footer-column">
            <h4 className="text-white font-space font-semibold mb-4">
              Enlaces rápidos
            </h4>
            <nav className="space-y-3">
              {quickLinks.map((link) => (
                <button
                  key={link.section}
                  onClick={() => handleNavClick(link.section)}
                  className="block text-psj-gray hover:text-psj-teal transition-colors duration-300 text-sm"
                >
                  {link.label}
                </button>
              ))}
              <a
                href="#privacidad"
                className="block text-psj-gray hover:text-psj-teal transition-colors duration-300 text-sm"
              >
                Privacidad
              </a>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="footer-column">
            <h4 className="text-white font-space font-semibold mb-4">
              Contacto
            </h4>
            <div className="space-y-3">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;
                return (
                  <a
                    key={index}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex items-center gap-2 text-psj-gray hover:text-psj-teal transition-colors duration-300 text-sm"
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.value}</span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Social */}
          <div className="footer-column">
            <h4 className="text-white font-space font-semibold mb-4">
              Síguenos
            </h4>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-psj-gray hover:text-psj-teal hover:border-psj-teal transition-all duration-300"
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>

            <div className="mt-6 p-4 bg-white/5 rounded-xl">
              <p className="text-xs text-psj-gray">
                ¿Necesita ayuda urgente?
              </p>
              <a
                href="https://wa.me/5215516827759?text=Hola,%20tengo%20una%20emergencia%20técnica"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-psj-teal text-sm font-medium mt-2 hover:underline"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp directo
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-psj-gray text-sm text-center sm:text-left">
            © {new Date().getFullYear()} PSJ Servicios. Todos los derechos
            reservados.
          </p>
          <p className="text-psj-gray text-xs">
            Sitio desarrollado por{' '}
            <a
              href="https://autowebstudio.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-psj-teal hover:underline"
            >
              AutoWeb Studio
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
