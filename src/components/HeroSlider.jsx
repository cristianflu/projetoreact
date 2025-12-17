import { useState, useEffect } from 'react';

const slides = [
  {
    bg: 'https://ekw8krzuvj8.exactdn.com/wp-content/uploads/2024/03/benefits-of-heat-treatment-in-metals.jpg',
    title: 'Tratamento térmico industrial com controle rigoroso',
    desc: 'Alívio de tensões, têmpera e revenimento, normalização, recozimento e serviços em laboratório.',
    ctas: [
      { text: 'Agende um atendimento', href: '/contato', class: 'bg-[var(--brand-yellow)] text-[var(--brand-dark)]' },
      { text: 'Nossos fornos', href: '/equipamentos', class: 'border border-white/30 text-white' },
      { text: 'Fale conosco (WhatsApp)', href: 'https://wa.me/551141489060', class: 'border border-white/30 text-white', target: '_blank' }
    ]
  },
  {
    bg: 'https://www.odobez.com/wp-content/uploads/2024/10/043-1500-1000-1500x1000-1.jpg',
    title: 'Serviços em campo e suporte em fábrica',
    desc: 'Pré-aquecimento para soldagem, alívio de tensões e aquecimentos especiais em campo.',
    ctas: [
      { text: 'Ver serviços', href: '/contato', class: 'bg-[var(--brand-yellow)] text-[var(--brand-dark)]' },
      { text: 'Equipamentos', href: '/equipamentos', class: 'border border-white/30 text-white' }
    ]
  },
  {
    bg: 'https://www.odobez.com/wp-content/uploads/2024/11/img-6422-1920-1080-1920x1080-1.jpg',
    title: 'Laboratório próprio — ensaios e análises',
    desc: 'Ensaio de dureza, líquido penetrante, análises metalográficas e macrografia.',
    ctas: [
      { text: 'Ver laboratório', href: '/equipamentos', class: 'bg-[var(--brand-yellow)] text-[var(--brand-dark)]' },
      { text: 'Certificados', href: '/tabela', class: 'border border-white/30 text-white' }
    ]
  }
];

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-white py-8">
      <div className="max-w-[1100px] mx-auto px-4">
        <div className="relative overflow-hidden rounded-lg shadow-lg border border-yellow-400">
          <div className="flex transition-transform duration-700 ease-in-out" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
            {slides.map((slide, idx) => (
              <div key={idx} className="min-w-full h-[300px] md:h-[420px] bg-cover bg-center relative" style={{ backgroundImage: `url(${slide.bg})` }}>
                <div className="absolute inset-0 bg-[rgba(44,44,44,0.56)] flex items-center">
                  <div className="w-full p-4 md:p-6 text-white break-words">
                    <h1 className="text-lg md:text-3xl lg:text-4xl font-bold mb-3 break-words">
                      {slide.title}
                    </h1>
                    <p className="mb-6 text-white/90 text-sm md:text-base break-words">
                      {slide.desc}
                    </p>
                    <div className="flex gap-3 flex-wrap">
                      {slide.ctas.map((cta, cIdx) => (
                        <a 
                          key={cIdx} 
                          href={cta.href} 
                          target={cta.target || '_self'}
                          rel={cta.target ? 'noopener noreferrer' : ''}
                          className={`${cta.class} font-semibold px-4 py-2 rounded-lg hover:opacity-95 transition text-sm md:text-base`}
                        >
                          {cta.text}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* Dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                className={`w-3 h-3 rounded-full bg-white/60 ${currentSlide === idx ? 'bg-[var(--brand-yellow)]' : ''}`}
                onClick={() => setCurrentSlide(idx)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;