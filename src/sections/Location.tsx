import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Navigation } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Location() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Text animation
      gsap.fromTo(
        textRef.current,
        { x: '-8vw', opacity: 0 },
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

      // Map animation
      gsap.fromTo(
        mapRef.current,
        { x: '8vw', opacity: 0, scale: 0.98 },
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="seccion-ubicacion"
      className="relative w-full py-20 lg:py-28 bg-psj-light"
    >
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div ref={textRef}>
            <span className="eyebrow text-psj-teal-dark">Ubicación</span>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-space font-bold text-psj-burgundy mt-4 mb-6">
              Nuestra ubicación
            </h2>

            <p className="text-psj-gray-dark text-lg leading-relaxed mb-8">
              Ciudad de México y área metropolitana. Atención también en Estado
              de México, Hidalgo, Morelos y Puebla.
            </p>

            {/* Coverage Areas */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-psj-teal/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-psj-teal-dark" />
                </div>
                <div>
                  <div className="font-medium text-psj-dark">Ciudad de México</div>
                  <div className="text-sm text-psj-gray-dark">Área metropolitana completa</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-psj-teal/10 flex items-center justify-center">
                  <Navigation className="w-5 h-5 text-psj-teal-dark" />
                </div>
                <div>
                  <div className="font-medium text-psj-dark">Estados circunvecinos</div>
                  <div className="text-sm text-psj-gray-dark">Edo. Méx, Hidalgo, Morelos, Puebla</div>
                </div>
              </div>
            </div>

            {/* Decorative Line */}
            <div className="accent-line" />

            {/* Note */}
            <p className="text-sm text-psj-gray-dark mt-6">
              Para servicios fuera de la zona metropolitana, consulte
              disponibilidad y tarifas de traslado.
            </p>
          </div>

          {/* Map */}
          <div ref={mapRef}>
            <div className="relative rounded-2xl overflow-hidden shadow-card-light bg-white">
              {/* 
                GOOGLE MAPS EMBED PLACEHOLDER
                Reemplace el div de abajo con el código de embed de Google Maps:
                
                <iframe
                  src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              */}
              <div className="relative w-full h-[350px] lg:h-[450px] bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                {/* Placeholder Content */}
                <div className="text-center p-8">
                  <div className="w-16 h-16 rounded-full bg-psj-teal/10 flex items-center justify-center mx-auto mb-4">
                    <MapPin className="w-8 h-8 text-psj-teal-dark" />
                  </div>
                  <h3 className="text-lg font-space font-bold text-psj-dark mb-2">
                    Ciudad de México
                  </h3>
                  <p className="text-psj-gray-dark text-sm mb-4">
                    y estados circunvecinos
                  </p>
                  <div className="inline-flex items-center gap-2 text-psj-teal-dark text-sm font-medium">
                    <span>📍 CDMX y área metropolitana</span>
                  </div>
                </div>

                {/* Grid Pattern Overlay */}
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: `
                      linear-gradient(to right, #00D6A3 1px, transparent 1px),
                      linear-gradient(to bottom, #00D6A3 1px, transparent 1px)
                    `,
                    backgroundSize: '40px 40px',
                  }}
                />
              </div>

              {/* Map Overlay Info */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-auto shrink-0 bg-white rounded-lg p-1 border border-gray-200">
                    <img
                      src="/images/Logopsj-jpg-300.jpg"
                      alt="PSJ Servicios"
                      className="h-full w-auto object-contain rounded-sm"
                    />
                  </div>
                  <div>
                    <div className="font-medium text-psj-dark text-sm">
                      PSJ Servicios
                    </div>
                    <div className="text-xs text-psj-gray-dark">
                      Soporte Técnico CDMX
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Insert Map Instructions */}
            <div className="mt-4 p-4 bg-gray-100 rounded-xl">
              <p className="text-xs text-psj-gray-dark">
                <strong>Nota:</strong> Para agregar Google Maps, reemplace el
                placeholder con el código embed de Google Maps en el archivo{' '}
                <code className="bg-gray-200 px-1 py-0.5 rounded">
                  src/sections/Location.tsx
                </code>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
