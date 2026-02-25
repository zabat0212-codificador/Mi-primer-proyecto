import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Monitor, Shield, ShoppingCart, Cloud, ArrowRight, ChevronUp, MessageCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Monitor,
    title: 'Soporte Técnico Calificado',
    description:
      'Asistencia a usuarios, mantenimiento preventivo y correctivo. Resolvemos problemas rápidamente.',
    link: 'https://wa.me/5215516827759?text=Hola,%20me%20interesa%20información%20sobre%20Soporte%20Técnico',
    detailedContent: (
      <div className="space-y-4">
        <p>Es el servicio de asistencia técnica proporcionado a usuarios de computadoras y Tecnologías de la información para la solución de problemas relacionados con la operación y mantenimiento de sus equipos de cómputo y de la infraestructura informática de negocios y empresas para mantener la productividad, y garantizar la seguridad de la información y datos generados.</p>
        <h4 className="font-space font-bold text-lg text-psj-burgundy mt-6 mb-3">Opciones de Servicio</h4>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Servicios por Evento:</strong> Dirigido a Usuarios particulares, pequeños negocios y oficinas, que de manera esporádica requieren de asistencia técnica para resolver problemas de operación y mantenimiento de sus equipos de cómputo, Conexiones de Redes e Internet, o asesoría técnica para la implementación de nuevos proyectos. La atención puede ser presencial, vía remota ó telefónica.</li>
          <li><strong>Servicios Administrados:</strong> Dirigido a Oficinas, Negocios y Empresas que de manera frecuente requieren de asistencia técnica. Incluye control de inventario, administración de red, respaldos y soporte técnico ilimitado.</li>
          <li><strong>Consultoría Informática:</strong> Asesoría técnica adecuada que permita a las empresas, pequeños negocios y usuarios contar con la información necesaria para la toma de decisiones tecnológicas.</li>
        </ul>
      </div>
    ),
  },
  {
    icon: Shield,
    title: 'Redes y Seguridad',
    description:
      'Diseño, cableado, monitoreo y protección de datos. Mantenga su red segura y eficiente.',
    link: 'https://wa.me/5215516827759?text=Hola,%20me%20interesa%20información%20sobre%20Redes%20y%20Seguridad',
    detailedContent: (
      <div className="space-y-4">
        <p>Asesoría técnica calificada para la correcta operación de su sistema de red existente, o para la planeación e instalación de un nuevo proyecto de red de cómputo a través de los siguientes servicios:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>Soporte técnico para solucionar problemas con su infraestructura de red actual mediante análisis y buenas prácticas de seguridad.</li>
          <li>Instalación y mantenimiento del cableado de red, configuración de redes inalámbricas y recursos compartidos.</li>
          <li>Programación para realizar de manera automática el respaldo diario de información.</li>
          <li>Filtrado de sitios web para controlar el acceso a internet, garantizando una navegación segura.</li>
          <li>Interconexión de Redes de oficinas o sucursales de negocios, y acceso Remoto seguro.</li>
          <li>Implementación de Redes con cámaras de video vigilancia IP con monitoreo local o remoto.</li>
          <li>Instalación de Software de seguridad para protección de su Red contra programas Espías, Spam, robo de identidad y Virus informáticos.</li>
        </ul>
      </div>
    ),
  },
  {
    icon: ShoppingCart,
    title: 'Venta y Mantenimiento',
    description:
      'Equipos confiables, actualizaciones y refacciones. Venta de computadoras y hardware.',
    link: 'https://wa.me/5215516827759?text=Hola,%20me%20interesa%20información%20sobre%20Venta%20y%20Mantenimiento',
    detailedContent: (
      <div className="space-y-6">
        <div>
          <h4 className="font-space font-bold text-lg text-psj-burgundy mb-3">Mantenimiento y Actualización de Equipos</h4>
          <p className="mb-3">Es de vital importancia considerar un diagnóstico verídico del problema para evitar exponer el equipo a soluciones costosas e ineficaces.</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Mantenimiento Preventivo:</strong> Revisión operativa del Hardware y Software de forma periódica para detectar y prevenir fallas. Incluye limpieza interna y externa.</li>
            <li><strong>Mantenimiento Correctivo:</strong> Reparación de equipos que presentan fallas en Hardware o Software o que han dejado de funcionar.</li>
            <li><strong>Actualización de Computadoras:</strong> Asesoría técnica gratuita para evaluar si conviene actualizar o reemplazar componentes basándose en el factor costo-beneficio.</li>
          </ul>
        </div>
        <div>
          <h4 className="font-space font-bold text-lg text-psj-burgundy mb-3">Ventas de Equipo de Cómputo, Partes y Refacciones</h4>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Ensamble de Computadoras:</strong> Equipos armados a medida de sus necesidades y presupuesto, con garantía de 1 año y soporte postventa.</li>
            <li><strong>Equipos de Marca:</strong> Computadoras de escritorio y portátiles (HP, Lenovo, Dell, Acer, ASUS, etc).</li>
            <li><strong>Equipo para Redes:</strong> Servidores, Routers, Switches, Modems, Cables y Adaptadores.</li>
            <li><strong>Refacciones:</strong> Baterías, Cargadores, Fuentes de poder, Discos SSD, Ventiladores y más.</li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    icon: Cloud,
    title: 'Servicios Administrados',
    description:
      'Respaldos, nube, hospedaje y dominios. Proteja su información con soluciones en la nube.',
    link: 'https://wa.me/5215516827759?text=Hola,%20me%20interesa%20información%20sobre%20Servicios%20Administrados',
    detailedContent: (
      <div className="space-y-4">
        <p>Soluciones integrales diseñadas para el resguardo y accesibilidad de la información de su negocio en todo momento:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Almacenamiento en la nube:</strong> Espacio seguro, escalable y accesible desde cualquier ubicación.</li>
          <li><strong>Hospedaje Web:</strong> Soluciones de hosting robustas y rápidas para sitios empresariales.</li>
          <li><strong>Dominios de Internet:</strong> Contratación y administración profesional de dominios (.com, .mx, etc).</li>
          <li><strong>Respaldos Automáticos:</strong> Copias de seguridad automatizadas de información crítica para garantizar la protección de sus datos empresariales ante cualquier imprevisto.</li>
        </ul>
      </div>
    ),
  },
];

export default function ServicesOverview() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Cards animation
      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll('.service-card');
        gsap.fromTo(
          cards,
          { y: '10vh', opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        // Decorative lines
        const lines = cardsRef.current.querySelectorAll('.accent-line');
        gsap.fromTo(
          lines,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.4,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 70%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCardClick = (index: number) => {
    const isExpanding = expandedIndex !== index;
    setExpandedIndex(isExpanding ? index : null);

    if (isExpanding) {
      setTimeout(() => {
        if (contentRef.current) {
          const yOffset = contentRef.current.getBoundingClientRect().top;
          const currentScroll = window.pageYOffset;
          // Offset negative smoothly to not cover the active card
          window.scrollTo({ top: currentScroll + yOffset - 120, behavior: 'smooth' });
        }
      }, 150);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative w-full py-20 lg:py-28 bg-psj-dark"
    >
      <div className="section-container">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <span className="eyebrow">Servicios</span>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-space font-bold text-psj-burgundy mt-4">
            Nuestras soluciones
          </h2>
          <p className="text-psj-gray mt-4 max-w-2xl mx-auto">
            Ofrecemos un conjunto completo de servicios tecnológicos para mantener
            su empresa funcionando sin interrupciones.
          </p>
        </div>

        {/* Service Cards Grid */}
        <div
          ref={cardsRef}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            const isExpanded = expandedIndex === index;
            return (
              <div
                key={index}
                onClick={() => handleCardClick(index)}
                className={`service-card group cursor-pointer border-psj-gray hover:border-psj-teal ${isExpanded ? 'border-psj-teal bg-white/[0.08]' : ''
                  }`}
              >
                <div className="flex flex-col h-full">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-psj-teal/10 flex items-center justify-center mb-5 group-hover:bg-psj-teal/20 transition-colors duration-300">
                    <Icon className="w-6 h-6 text-psj-teal" />
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-space font-bold text-psj-gray mb-3 group-hover:text-psj-teal transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-psj-gray text-sm leading-relaxed flex-grow">
                    {service.description}
                  </p>

                  {/* Decorative Line */}
                  <div className="accent-line mt-5 origin-left" />

                  {/* Link / Action Indicator */}
                  <div className="flex items-center gap-2 mt-4 text-psj-teal text-sm font-medium transition-opacity duration-300">
                    <span>{isExpanded ? 'Ver menos' : 'Más información'}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ArrowRight className="w-4 h-4" />
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Expanded Content Drawer */}
        <div
          ref={contentRef}
          className={`w-full mt-8 overflow-hidden transition-all duration-500 ease-in-out ${expandedIndex !== null ? 'max-h-[2500px] opacity-100' : 'max-h-0 opacity-0'
            }`}
        >
          {expandedIndex !== null && (
            <div className="bg-gray-50 rounded-2xl p-6 sm:p-8 lg:p-12 shadow-inner border border-gray-200">
              <div className="flex items-center gap-4 mb-8">
                {(() => {
                  const ActiveIcon = services[expandedIndex].icon;
                  return (
                    <div className="w-14 h-14 rounded-xl bg-psj-teal/20 flex items-center justify-center shrink-0">
                      <ActiveIcon className="w-7 h-7 text-psj-teal-dark" />
                    </div>
                  );
                })()}
                <h3 className="text-2xl lg:text-3xl font-space font-bold text-psj-burgundy">
                  {services[expandedIndex].title}
                </h3>
              </div>

              <div className="text-psj-dark leading-relaxed text-base lg:text-lg opacity-90">
                {services[expandedIndex].detailedContent}
              </div>

              <div className="mt-10 pt-8 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-6">
                <p className="text-psj-gray-dark font-medium text-center sm:text-left">
                  ¿Necesita asistencia inmediata en esta área?
                </p>
                <a
                  href={services[expandedIndex].link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full sm:w-auto shrink-0 justify-center"
                >
                  <MessageCircle className="w-5 h-5" />
                  Contactar por WhatsApp
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
