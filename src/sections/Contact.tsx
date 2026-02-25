import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageCircle, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface FormData {
  nombre: string;
  email: string;
  telefono: string;
  asunto: string;
  mensaje: string;
}

interface FormErrors {
  [key: string]: string;
}

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState<FormData>({
    nombre: '',
    email: '',
    telefono: '',
    asunto: '',
    mensaje: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Form animation
      gsap.fromTo(
        formRef.current,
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

      // Info card animation
      gsap.fromTo(
        infoRef.current,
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

      // Form fields stagger
      if (formRef.current) {
        const fields = formRef.current.querySelectorAll('.form-field');
        gsap.fromTo(
          fields,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: formRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.nombre.trim()) {
      newErrors.nombre = 'El nombre es requerido';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'El email es requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'El email no es válido';
    }

    if (!formData.telefono.trim()) {
      newErrors.telefono = 'El teléfono es requerido';
    } else if (!/^[\d\s\-\+\(\)]{10,}$/.test(formData.telefono)) {
      newErrors.telefono = 'El teléfono no es válido';
    }

    if (!formData.mensaje.trim()) {
      newErrors.mensaje = 'El mensaje es requerido';
    } else if (formData.mensaje.length < 10) {
      newErrors.mensaje = 'El mensaje debe tener al menos 10 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const encode = (data: any) => {
    return Object.keys(data)
      .map((key) => encodeURIComponent(key) + '=' + encodeURIComponent(data[key]))
      .join('&');
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode({ "form-name": "contact", ...formData })
      });

      setIsSubmitted(true);

      // Optional: Give them choice to also open WhatsApp after successful email sending
      const message = `Hola, soy ${formData.nombre}. ${formData.mensaje}`;
      const whatsappUrl = `https://wa.me/5215516827759?text=${encodeURIComponent(message)}`;

      setTimeout(() => {
        window.open(whatsappUrl, '_blank');
      }, 2000);
    } catch (error) {
      console.error('Error submitting form', error);
      alert('Hubo un error al enviar el formulario. Por favor intente nuevamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const contactMethods = [
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: '+52 55 1682 7759',
      href: 'https://wa.me/5215516827759?text=Hola,%20necesito%20información%20sobre%20sus%20servicios',
      color: 'bg-whatsapp',
    },
    {
      icon: Phone,
      label: 'Teléfono',
      value: '(55) 1682-7759',
      href: 'tel:+525516827759',
      color: 'bg-psj-teal',
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'info@psjservicios.com',
      href: 'mailto:info@psjservicios.com?subject=Consulta%20de%20servicios',
      color: 'bg-blue-500',
    },
    {
      icon: Clock,
      label: 'Horario',
      value: 'Lunes a Viernes: 9:00 – 18:00',
      href: null,
      color: 'bg-gray-500',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="seccion-contacto"
      className="relative w-full py-20 lg:py-28 bg-psj-dark"
    >
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Form */}
          <div ref={formRef}>
            <h2 className="text-3xl sm:text-4xl font-space font-bold text-psj-burgundy mb-2">
              Solicite información
            </h2>
            <p className="text-psj-gray mb-8">
              Complete el formulario y nos pondremos en contacto con usted.
            </p>

            {isSubmitted ? (
              <div className="glass-card p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-psj-teal/20 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-psj-teal" />
                </div>
                <h3 className="text-xl font-space font-bold text-white mb-2">
                  ¡Mensaje enviado!
                </h3>
                <p className="text-psj-gray">
                  Gracias por contactarnos. Redirigiendo a WhatsApp...
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="form-field">
                  <label className="block text-sm text-psj-gray mb-2">
                    Nombre <span className="text-psj-teal">*</span>
                  </label>
                  <input
                    type="text"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    className={`form-input ${errors.nombre ? 'border-red-500' : ''}`}
                    placeholder="Su nombre completo"
                  />
                  {errors.nombre && (
                    <p className="text-red-500 text-xs mt-1">{errors.nombre}</p>
                  )}
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="form-field">
                    <label className="block text-sm text-psj-gray mb-2">
                      Email <span className="text-psj-teal">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`form-input ${errors.email ? 'border-red-500' : ''}`}
                      placeholder="su@email.com"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                    )}
                  </div>

                  <div className="form-field">
                    <label className="block text-sm text-psj-gray mb-2">
                      Teléfono <span className="text-psj-teal">*</span>
                    </label>
                    <input
                      type="tel"
                      name="telefono"
                      value={formData.telefono}
                      onChange={handleChange}
                      className={`form-input ${errors.telefono ? 'border-red-500' : ''}`}
                      placeholder="(55) 1234-5678"
                    />
                    {errors.telefono && (
                      <p className="text-red-500 text-xs mt-1">{errors.telefono}</p>
                    )}
                  </div>
                </div>

                <div className="form-field">
                  <label className="block text-sm text-psj-gray mb-2">
                    Asunto
                  </label>
                  <input
                    type="text"
                    name="asunto"
                    value={formData.asunto}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="¿Sobre qué nos quiere consultar?"
                  />
                </div>

                <div className="form-field">
                  <label className="block text-sm text-psj-gray mb-2">
                    Mensaje <span className="text-psj-teal">*</span>
                  </label>
                  <textarea
                    name="mensaje"
                    value={formData.mensaje}
                    onChange={handleChange}
                    rows={4}
                    className={`form-input resize-none ${errors.mensaje ? 'border-red-500' : ''}`}
                    placeholder="Describa su consulta..."
                  />
                  {errors.mensaje && (
                    <p className="text-red-500 text-xs mt-1">{errors.mensaje}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-psj-dark/30 border-t-psj-dark rounded-full animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Enviar mensaje
                    </>
                  )}
                </button>

                <p className="text-xs text-psj-gray text-center">
                  Al enviar, acepta que lo contactemos vía WhatsApp o email.
                </p>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div ref={infoRef}>
            <h3 className="text-xl font-space font-bold text-white mb-6">
              O contáctenos directamente
            </h3>

            <div className="space-y-4">
              {contactMethods.map((method, index) => {
                const Icon = method.icon;
                const content = (
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors duration-300">
                    <div
                      className={`w-12 h-12 rounded-xl ${method.color} flex items-center justify-center shrink-0`}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-sm text-psj-gray">{method.label}</div>
                      <div className="text-white font-medium">{method.value}</div>
                    </div>
                  </div>
                );

                return method.href ? (
                  <a
                    key={index}
                    href={method.href}
                    target={method.href.startsWith('http') ? '_blank' : undefined}
                    rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  >
                    {content}
                  </a>
                ) : (
                  <div key={index}>{content}</div>
                );
              })}
            </div>

            {/* Decorative Element */}
            <div className="mt-8 glass-card p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="accent-line" />
                <span className="text-sm text-psj-gray">Respuesta garantizada</span>
              </div>
              <p className="text-white text-sm leading-relaxed">
                Nos comprometemos a responder su consulta en menos de 2 horas
                durante horario laboral.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
