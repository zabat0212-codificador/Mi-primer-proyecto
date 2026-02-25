// src/sections/Promotions.tsx
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageCircle, ArrowRight } from 'lucide-react';
// @ts-ignore - The user specifically requested a .js file, so we suppress the module declaration warning.
import { productos } from '../data/productos';

gsap.registerPlugin(ScrollTrigger);

interface Producto {
  id: number;
  nombre: string;
  imagen: string;
  especificaciones: string;
  precio: string;
  disponible: boolean;
}

export default function Promotions() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  // Filter only products marked as available
  const activeProducts = (productos as Producto[]).filter((p) => p.disponible);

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
        const cards = cardsRef.current.querySelectorAll('.product-card');
        gsap.fromTo(
          cards,
          { y: '10vh', opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 80%',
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
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <span className="eyebrow">Promociones</span>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-space font-bold text-psj-burgundy mt-4">
            Ofertas y equipos destacados
          </h2>
          <p className="text-psj-gray mt-4 max-w-2xl mx-auto">
            Equipos y servicios con precios competitivos para impulsar su negocio.
          </p>
        </div>

        {/* Product Cards */}
        <div
          ref={cardsRef}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {activeProducts.map((product) => (
            <div key={product.id} className="product-card group">
              {/* Image */}
              <div className="relative h-48 overflow-hidden bg-psj-dark">
                <img
                  src={product.imagen}
                  alt={product.nombre}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    // Fallback para imágenes rotas
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://via.placeholder.com/400x300?text=Imagen+No+Disponible';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-space font-bold text-psj-dark mb-2 line-clamp-2">
                  {product.nombre}
                </h3>
                <p className="text-psj-gray-dark text-sm mb-4 line-clamp-2">
                  {product.especificaciones}
                </p>

                <div className="flex items-center justify-between mt-auto">
                  <span className="text-xl font-space font-bold text-psj-teal-dark">
                    {product.precio}
                  </span>
                  <a
                    href={`https://wa.me/5215516827759?text=Hola,%20me%20interesa:%20${encodeURIComponent(product.nombre)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-medium text-psj-dark hover:text-psj-teal-dark transition-colors duration-300 ml-4 shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span className="hidden sm:inline">Informes</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12">
          <a
            href="https://wa.me/5215516827759?text=Hola,%20me%20interesa%20conocer%20más%20promociones%20y%20equipos"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex"
          >
            Ver más promociones
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
