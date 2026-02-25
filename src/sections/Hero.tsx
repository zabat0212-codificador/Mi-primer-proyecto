import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageCircle, ChevronDown, Shield, Clock, Award, Phone } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  onNavigate: (section: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Auto-play entrance animation on load
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      // Background fade in
      tl.fromTo(
        bgRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.6 },
        0
      );

      // Headline words animation
      if (headlineRef.current) {
        const words = headlineRef.current.querySelectorAll('.word');
        tl.fromTo(
          words,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.02 },
          0.15
        );
      }

      // Subheadline
      tl.fromTo(
        subheadlineRef.current,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5 },
        0.35
      );

      // CTA buttons
      tl.fromTo(
        ctaRef.current,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5 },
        0.55
      );

      // Right card
      tl.fromTo(
        cardRef.current,
        { x: '10vw', opacity: 0, scale: 0.98 },
        { x: 0, opacity: 1, scale: 1, duration: 0.6 },
        0.45
      );

      // Scroll-driven exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset all elements to visible when scrolling back
            gsap.set([headlineRef.current, subheadlineRef.current, ctaRef.current], {
              x: 0,
              opacity: 1,
            });
            gsap.set(cardRef.current, { x: 0, opacity: 1, scale: 1 });
            gsap.set(bgRef.current, { scale: 1, opacity: 1 });
          },
        },
      });

      // EXIT phase (70% - 100%)
      scrollTl.fromTo(
        headlineRef.current,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        subheadlineRef.current,
        { x: 0, opacity: 1 },
        { x: '-14vw', opacity: 0, ease: 'power2.in' },
        0.72
      );

      scrollTl.fromTo(
        ctaRef.current,
        { x: 0, opacity: 1 },
        { x: '-10vw', opacity: 0, ease: 'power2.in' },
        0.74
      );

      scrollTl.fromTo(
        cardRef.current,
        { x: 0, opacity: 1 },
        { x: '18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        bgRef.current,
        { scale: 1, opacity: 1 },
        { scale: 1.06, opacity: 0.35, ease: 'power2.in' },
        0.75
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const headlineText = 'Soporte técnico que mantiene tu negocio en marcha.';

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-full h-screen overflow-hidden"
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0 }}
      >
        <img
          src="/images/hero-server-room.jpg"
          alt="Técnico en sala de servidores"
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(11,15,23,0.88) 0%, rgba(11,15,23,0.55) 55%, rgba(11,15,23,0.25) 100%)',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="section-container w-full">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="max-w-2xl">
              <h1
                ref={headlineRef}
                className="text-4xl sm:text-5xl lg:text-6xl font-space font-bold text-white leading-[1.05] mb-6"
              >
                {headlineText.split(' ').map((word, i) => (
                  <span key={i} className="word inline-block mr-[0.3em]">
                    {word}
                  </span>
                ))}
              </h1>

              <p
                ref={subheadlineRef}
                className="text-lg sm:text-xl text-psj-gray mb-8"
                style={{ opacity: 0 }}
              >
                Redes, seguridad y mantenimiento en Ciudad de México.
              </p>

              <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4" style={{ opacity: 0 }}>
                <a
                  href="https://wa.me/5215516827759?text=Hola,%20necesito%20información%20sobre%20sus%20servicios"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-base"
                >
                  <MessageCircle className="w-5 h-5" />
                  Agendar asesoría
                </a>
                <button
                  onClick={() => onNavigate('seccion-servicios')}
                  className="btn-secondary text-base"
                >
                  Ver servicios
                  <ChevronDown className="w-5 h-5" />
                </button>
              </div>

              {/* Trust Badges */}
              <div className="mt-10 flex flex-wrap items-center gap-6">
                <div className="flex items-center gap-2 text-white/70">
                  <Award className="w-5 h-5 text-psj-teal" />
                  <span className="text-sm">25+ años de experiencia</span>
                </div>
                <div className="flex items-center gap-2 text-white/70">
                  <Shield className="w-5 h-5 text-psj-teal" />
                  <span className="text-sm">Servicio garantizado</span>
                </div>
                <div className="flex items-center gap-2 text-white/70">
                  <Clock className="w-5 h-5 text-psj-teal" />
                  <span className="text-sm">Respuesta rápida</span>
                </div>
              </div>
            </div>

            {/* Right Card */}
            <div
              ref={cardRef}
              className="hidden lg:block glass-card p-8"
              style={{ opacity: 0 }}
            >
              <div className="flex justify-center mb-6">
                <div className="h-24 w-auto bg-white rounded-xl p-2 shadow-lg">
                  <img
                    src="/images/Logopsj-jpg-300.jpg"
                    alt="PSJ Servicios"
                    className="h-full w-auto object-contain rounded-lg"
                  />
                </div>
              </div>
              <div className="flex items-start gap-4 mb-6">
                <div className="accent-line-vertical shrink-0" />
                <div>
                  <h2 className="text-xl font-space font-bold text-white mb-3">
                    Soporte Técnico de Redes e Infraestructura Informática
                  </h2>
                  <p className="text-psj-gray leading-relaxed">
                    Asesoría técnica personalizada para mantener tus equipos y
                    redes estables, seguras y actualizadas.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-6 border-t border-white/10">
                <div className="w-2 h-2 rounded-full bg-psj-teal animate-pulse" />
                <span className="text-sm text-psj-gray">
                  Atención inmediata vía WhatsApp
                </span>
              </div>

              <div className="mt-6 flex items-center gap-4">
                <a
                  href="https://wa.me/5215516827759?text=Hola,%20necesito%20información%20sobre%20sus%20servicios"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 btn-primary text-sm justify-center"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
                <a
                  href="tel:+525516827759"
                  className="flex-1 btn-secondary text-sm justify-center"
                >
                  <Phone className="w-4 h-4" />
                  Llamar
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden lg:flex flex-col items-center gap-2">
        <span className="text-xs text-psj-gray uppercase tracking-wider">
          Desplaza
        </span>
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-1.5 bg-psj-teal rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
