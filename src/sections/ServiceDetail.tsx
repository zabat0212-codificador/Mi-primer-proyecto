import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Plus, Minus } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const accordionData = [
  {
    title: 'Soporte Técnico',
    items: [
      'Servicios por evento',
      'Servicios administrados',
      'Asesoría técnica personalizada',
      'Soporte remoto y presencial',
    ],
  },
  {
    title: 'Redes y Seguridad',
    items: [
      'Análisis de red existente',
      'Instalación de cableado estructurado',
      'Software de seguridad empresarial',
      'Filtrado de sitios web',
      'Configuración de firewalls',
    ],
  },
  {
    title: 'Venta y Mantenimiento',
    items: [
      'Venta de computadoras y laptops',
      'Mantenimiento preventivo',
      'Mantenimiento correctivo',
      'Actualización de hardware',
      'Venta de refacciones',
    ],
  },
  {
    title: 'Hospedaje y Dominios',
    items: [
      'Almacenamiento en la nube',
      'Servicios de hospedaje web',
      'Contratación de dominios',
      'Correos empresariales',
      'Respaldos automáticos',
    ],
  },
];

export default function ServiceDetail() {
  const sectionRef = useRef<HTMLElement>(null);
  const accordionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Accordion animation
      gsap.fromTo(
        accordionRef.current,
        { x: '-10vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Image animation
      gsap.fromTo(
        imageRef.current,
        { x: '10vw', opacity: 0, scale: 1.03 },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Accordion items stagger
      if (accordionRef.current) {
        const items = accordionRef.current.querySelectorAll('.accordion-item');
        gsap.fromTo(
          items,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: accordionRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-20 lg:py-28 bg-psj-light"
    >
      <div className="section-container">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Accordion */}
          <div ref={accordionRef} className="lg:col-span-3">
            <span className="eyebrow text-psj-teal-dark">Detalles</span>
            <h2 className="text-3xl sm:text-4xl font-space font-bold text-psj-dark mt-4 mb-8">
              Servicios especializados
            </h2>

            <div className="bg-white rounded-2xl shadow-card-light overflow-hidden">
              {accordionData.map((item, index) => (
                <div key={index} className="accordion-item">
                  <button
                    onClick={() => toggleAccordion(index)}
                    className="accordion-trigger px-6"
                  >
                    <span>{item.title}</span>
                    <div
                      className={`w-8 h-8 rounded-full bg-psj-teal/10 flex items-center justify-center transition-all duration-300 ${
                        openIndex === index ? 'bg-psj-teal' : ''
                      }`}
                    >
                      {openIndex === index ? (
                        <Minus
                          className={`w-4 h-4 transition-colors duration-300 ${
                            openIndex === index ? 'text-psj-dark' : 'text-psj-teal'
                          }`}
                        />
                      ) : (
                        <Plus className="w-4 h-4 text-psj-teal" />
                      )}
                    </div>
                  </button>

                  <div
                    className={`accordion-content ${
                      openIndex === index ? 'max-h-96' : 'max-h-0'
                    }`}
                  >
                    <div className="px-6 pb-5">
                      <ul className="space-y-3">
                        {item.items.map((subItem, subIndex) => (
                          <li
                            key={subIndex}
                            className="flex items-center gap-3 text-psj-gray-dark"
                          >
                            <div className="w-1.5 h-1.5 rounded-full bg-psj-teal shrink-0" />
                            <span className="text-sm">{subItem}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div ref={imageRef} className="lg:col-span-2">
            <div className="lg:sticky lg:top-24">
              <div className="rounded-2xl overflow-hidden shadow-card-light">
                <img
                  src="/images/detail-technician.jpg"
                  alt="Técnico revisando documentación"
                  className="w-full h-[400px] lg:h-[500px] object-cover"
                />
              </div>

              {/* Info Card */}
              <div className="mt-6 bg-white rounded-xl p-6 shadow-card-light">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-2 h-2 rounded-full bg-psj-teal animate-pulse" />
                  <span className="text-sm font-medium text-psj-dark">
                    Disponibilidad inmediata
                  </span>
                </div>
                <p className="text-psj-gray-dark text-sm">
                  Atendemos emergencias y proyectos planificados con el mismo
                  nivel de compromiso y profesionalismo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
