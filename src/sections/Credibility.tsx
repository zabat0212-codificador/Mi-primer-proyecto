import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageCircle, MapPin, CreditCard } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const paymentMethods = [
  { name: 'Visa', icon: '💳' },
  { name: 'Mastercard', icon: '💳' },
  { name: 'American Express', icon: '💳' },
  { name: 'Transferencia', icon: '🏦' },
];

export default function Credibility() {
  const sectionRef = useRef<HTMLElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const paymentsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Quote animation
      gsap.fromTo(
        quoteRef.current,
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

      // Card animation
      gsap.fromTo(
        cardRef.current,
        { x: '10vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Payment icons animation
      if (paymentsRef.current) {
        const icons = paymentsRef.current.querySelectorAll('.payment-icon');
        gsap.fromTo(
          icons,
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            stagger: 0.06,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: paymentsRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-20 lg:py-28 bg-psj-dark"
    >
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Quote Block */}
          <div ref={quoteRef}>
            <div className="relative">
              {/* Quote Mark */}
              <div className="absolute -top-4 -left-2 text-6xl text-psj-teal/20 font-serif">
                "
              </div>

              <blockquote className="text-2xl sm:text-3xl lg:text-[28px] font-space font-bold text-white leading-snug pl-6 border-l-2 border-psj-teal">
                Más de 25 años de experiencia y constante actualización son la
                mejor garantía de un conocimiento sólido y un servicio calificado.
              </blockquote>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <div className="h-12 w-auto shrink-0 bg-white rounded-lg p-1 border border-white/10">
                <img
                  src="/images/Logopsj-jpg-300.jpg"
                  alt="PSJ Servicios"
                  className="h-full w-auto object-contain rounded-sm"
                />
              </div>
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.18em] text-psj-teal">
                  Más de 25 años de experiencia
                </div>
                <div className="text-psj-gray text-sm">Servicio confiable</div>
              </div>
            </div>
          </div>

          {/* Info Card */}
          <div ref={cardRef} className="glass-card p-8">
            <h3 className="text-xl font-space font-bold text-white mb-4">
              Nuestro alcance
            </h3>

            <div className="flex items-start gap-3 mb-6">
              <MapPin className="w-5 h-5 text-psj-teal shrink-0 mt-0.5" />
              <p className="text-psj-gray">
                Ciudad de México y estados circunvecinos. Atención también en
                Estado de México, Hidalgo, Morelos y Puebla.
              </p>
            </div>

            {/* Payment Methods */}
            <div ref={paymentsRef} className="border-t border-white/10 pt-6">
              <div className="flex items-center gap-2 mb-4">
                <CreditCard className="w-4 h-4 text-psj-teal" />
                <span className="text-sm text-psj-gray">Aceptamos:</span>
              </div>

              <div className="flex flex-wrap gap-3">
                {paymentMethods.map((method, index) => (
                  <div
                    key={index}
                    className="payment-icon flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-3 py-2"
                  >
                    <span className="text-lg">{method.icon}</span>
                    <span className="text-sm text-white/80">{method.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <a
              href="https://wa.me/5215516827759?text=Hola,%20me%20interesa%20agendar%20una%20asesoría%20técnica%20gratuita"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full mt-6 justify-center"
            >
              <MessageCircle className="w-5 h-5" />
              Agendar asesoría técnica gratuita
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
