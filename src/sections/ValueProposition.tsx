import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageCircle, CheckCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function ValueProposition() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Text block animation
      gsap.fromTo(
        textRef.current,
        { x: '-12vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            end: 'top 45%',
            scrub: 1,
          },
        }
      );

      // Image animation
      gsap.fromTo(
        imageRef.current,
        { x: '12vw', opacity: 0, scale: 1.04 },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            end: 'top 40%',
            scrub: 1,
          },
        }
      );

      // Decorative line animation
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 50%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const benefits = [
    'Servicio Profesional',
    'Respuesta Rápida',
    'Precios Accesibles',
  ];

  return (
    <section
      ref={sectionRef}
      id="seccion-servicios"
      className="relative w-full py-20 lg:py-28 bg-psj-light"
    >
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div ref={textRef} className="order-2 lg:order-1">
            <span className="eyebrow text-psj-teal-dark">Nuestra Prioridad</span>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-space font-bold text-psj-dark leading-tight mt-4 mb-6">
              Su actividad, negocio o empresa merecen un{' '}
              <span className="text-psj-teal-dark">soporte técnico calificado</span>.
            </h2>

            <p className="text-psj-gray-dark text-lg leading-relaxed mb-8">
              Entendemos que la tecnología no puede detenerse. Por eso respondemos
              con rapidez, claridad y soluciones que duran. Nuestro equipo está
              comprometido con mantener sus sistemas funcionando sin interrupciones.
            </p>

            {/* Benefits */}
            <div className="space-y-4 mb-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-psj-teal-dark shrink-0" />
                  <span className="text-psj-dark font-medium">{benefit}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <a
              href="https://wa.me/5215516827759?text=Hola,%20me%20interesa%20solicitar%20una%20asesoría%20gratuita"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-psj-teal text-psj-dark font-semibold px-6 py-3 rounded-xl transition-all duration-300 hover:bg-psj-teal-dark hover:shadow-lg"
            >
              <MessageCircle className="w-5 h-5" />
              Solicitar asesoría gratuita
            </a>

            {/* Decorative Line */}
            <div
              ref={lineRef}
              className="hidden lg:block absolute bottom-16 left-[7vw] w-0.5 h-24 bg-psj-teal origin-top"
              style={{ transform: 'scaleY(0)' }}
            />
          </div>

          {/* Image */}
          <div ref={imageRef} className="order-1 lg:order-2">
            <div className="relative rounded-2xl overflow-hidden shadow-card-light">
              <img
                src="/images/value-technician.jpg"
                alt="Técnico profesional sonriendo"
                className="w-full h-[400px] lg:h-[500px] object-cover"
              />
              {/* Subtle overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-psj-dark/20 to-transparent" />
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 lg:bottom-8 lg:-left-8 bg-psj-teal text-psj-dark px-6 py-4 rounded-xl shadow-lg">
              <div className="text-3xl font-space font-bold">25+</div>
              <div className="text-sm font-medium">Años de experiencia</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
