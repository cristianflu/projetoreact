import { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const Equipamentos = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 4;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const slides = [
    {
      bg: 'https://images.weserv.nl/?url=www.phtphoenix.com.br/images/equipamentos/forno1.jpg&w=800',
      title: 'Fornos Industriais',
      desc: 'Fornos campânula elétricos, painéis tiristorizados e pirometria digital. Homologados conforme API-6A.',
      ctaHref: '#fornos',
      ctaText: 'Ver detalhes'
    },
    {
      bg: 'https://images.weserv.nl/?url=www.phtphoenix.com.br/images/equipamentos/microscopio.jpg&w=800',
      title: 'Equipamentos de Laboratório',
      desc: 'Durômetros, politriz e microscópios de alta precisão para ensaios e análises metalográficas.',
      ctaHref: '#laboratorio',
      ctaText: 'Ver equipamentos'
    },
    {
      bg: 'https://images.weserv.nl/?url=www.phtphoenix.com.br/images/equipamentos/tanque_de_oleos.jpg&w=800',
      title: 'Controle e Resfriamento',
      desc: 'Controle de temperatura, ventiladores e torres de resfriamento com precisão e segurança.',
      ctaHref: '#controle',
      ctaText: 'Ver sistema'
    },
    {
      bg: 'https://images.weserv.nl/?url=www.phtphoenix.com.br/images/equipamentos/ponte_rolante.jpg&w=800',
      title: 'Pontes Rolantes',
      desc: 'Movimentação de até 20 toneladas, garantindo produtividade e segurança no manuseio.',
      ctaHref: '#pontes',
      ctaText: 'Saiba mais'
    }
  ];

  return (
    <>
      {/* SLIDER PRINCIPAL */}
      <section className="bg-white py-8">
        <div className="max-w-[1100px] mx-auto px-4">
          <div className="relative overflow-hidden rounded-lg shadow-lg border-[1px] border-yellow-400">
            <div 
              className="flex transition-transform duration-700 ease-in-out will-change-transform" 
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {slides.map((slide, idx) => (
                <div 
                  key={idx} 
                  className="min-w-full h-[420px] bg-cover bg-center relative slide" 
                  style={{ backgroundImage: `url(${slide.bg})` }}
                >
                  <div className="absolute inset-0 bg-[rgba(44,44,44,0.56)] flex items-center">
                    <div className="max-w-[1100px] mx-auto p-6 text-white">
                      <h1 className="text-3xl md:text-4xl font-bold mb-3">{slide.title}</h1>
                      <p className="mb-6 text-white/90 max-w-xl">{slide.desc}</p>
                      <a 
                        href={slide.ctaHref} 
                        className="equip-link inline-block bg-yellow-400 text-black font-semibold px-5 py-2 rounded-lg hover:bg-yellow-300 transition"
                      >
                        {slide.ctaText}
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Controls */}
            <button 
              id="equip-prev" 
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border-2 border-yellow-400 text-yellow-400 bg-black/30 hover:bg-yellow-400 hover:text-black transition hidden sm:flex items-center justify-center z-20"
              onClick={() => setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides)}
            >
              <ArrowLeft size={16} />
            </button>

            <button 
              id="equip-next" 
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border-2 border-yellow-400 text-yellow-400 bg-black/30 hover:bg-yellow-400 hover:text-black transition hidden sm:flex items-center justify-center z-20"
              onClick={() => setCurrentSlide((prev) => (prev + 1) % totalSlides)}
            >
              <ArrowRight size={16} />
            </button>

            {/* Dots */}
            <div id="equip-dots" className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
              {slides.map((_, idx) => (
                <button 
                  key={idx}
                  className={`w-3 h-3 rounded-full bg-yellow-400/80 dot ${currentSlide === idx ? 'dot-active' : ''}`}
                  onClick={() => setCurrentSlide(idx)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BANNER */}
      <section className="bg-white py-16 text-center">
        <div className="max-w-[1100px] mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold text-[var(--brand-dark)] mb-4">Nossos Equipamentos</h1>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Fornos campânula elétricos com painéis tiristorizados e pirometria digital.<br />
            <strong>Equipamentos homologados conforme norma API-6A, apêndice H.</strong>
          </p>
        </div>
      </section>

      {/* FORNOS */}
      <section id="fornos" className="py-16 bg-[var(--brand-light)]">
        <div className="max-w-[1100px] mx-auto px-4">
          <h2 className="text-3xl font-semibold text-center text-[var(--brand-dark)] mb-12">Fornos Industriais</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
              <img 
                src="https://images.weserv.nl/?url=www.phtphoenix.com.br/images/equipamentos/forno1.jpg&w=800" 
                alt="Forno Grande" 
                className="h-48 w-full object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-1">Forno Grande</h3>
                <p className="text-sm text-gray-600">Largura: 2.500 mm<br />Comprimento: 7.000 mm<br />Altura: 1.900 mm</p>
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
              <img 
                src="https://images.weserv.nl/?url=www.phtphoenix.com.br/images/equipamentos/forno2.jpg&w=800" 
                alt="Forno Médio" 
                className="h-48 w-full object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-1">Forno Médio</h3>
                <p className="text-sm text-gray-600">Largura: 1.700 mm<br />Comprimento: 2.300 mm<br />Altura: 1.400 mm</p>
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
              <img 
                src="https://images.weserv.nl/?url=www.phtphoenix.com.br/images/equipamentos/forno3.jpg&w=800" 
                alt="Forno Longo" 
                className="h-48 w-full object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-1">Forno Longo</h3>
                <p className="text-sm text-gray-600">Largura: 1.000 mm<br />Comprimento: 10.000 mm<br />Altura: 1.000 mm</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LABORATÓRIO */}
      <section id="laboratorio" className="py-16 bg-white">
        <div className="max-w-[1100px] mx-auto px-4 text-center">
          <h2 className="text-3xl font-semibold text-[var(--brand-dark)] mb-12">Equipamentos de Laboratório</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[var(--brand-light)] rounded-2xl shadow-sm hover:shadow-md p-6">
              <img 
                src="https://images.weserv.nl/?url=www.phtphoenix.com.br/images/equipamentos/durometros_de_bancada.jpg&w=800" 
                alt="Durômetros" 
                className="h-48 w-full object-cover rounded-lg mb-4"
              />
              <h3 className="text-xl font-medium text-[var(--brand-dark)]">Durômetros</h3>
            </div>
            <div className="bg-[var(--brand-light)] rounded-2xl shadow-sm hover:shadow-md p-6">
              <img 
                src="https://images.weserv.nl/?url=www.phtphoenix.com.br/images/equipamentos/bancada_com_mesa_politriz.jpg&w=800" 
                alt="Politriz" 
                className="h-48 w-full object-cover rounded-lg mb-4"
              />
              <h3 className="text-xl font-medium text-[var(--brand-dark)]">Politriz</h3>
            </div>
            <div className="bg-[var(--brand-light)] rounded-2xl shadow-sm hover:shadow-md p-6">
              <img 
                src="https://images.weserv.nl/?url=www.phtphoenix.com.br/images/equipamentos/microscopio.jpg&w=800" 
                alt="Microscópio" 
                className="h-48 w-full object-cover rounded-lg mb-4"
              />
              <h3 className="text-xl font-medium text-[var(--brand-dark)]">Microscópio</h3>
            </div>
          </div>
        </div>
      </section>

      {/* CONTROLE / TANQUES / TORRES */}
      <section id="controle" className="py-16 bg-[var(--brand-light)]">
        <div className="max-w-[1100px] mx-auto px-4">
          <h2 className="text-3xl font-semibold text-center text-[var(--brand-dark)] mb-12">Controle e Resfriamento</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl shadow-md p-6 text-center">
              <h3 className="text-xl font-semibold mb-4">Controle de Temperatura</h3>
              <img 
                src="https://images.weserv.nl/?url=www.phtphoenix.com.br/images/equipamentos/monitoramento.jpg&w=800" 
                alt="Controle de Temperatura" 
                className="h-48 w-full object-cover rounded-lg"
              />
            </div>
            <div className="bg-white rounded-2xl shadow-md p-6 text-center">
              <h3 className="text-xl font-semibold mb-4">Tanque de Óleo</h3>
              <img 
                src="https://images.weserv.nl/?url=www.phtphoenix.com.br/images/equipamentos/tanque_de_oleos.jpg&w=800" 
                alt="Tanque de Óleo" 
                className="h-48 w-full object-cover rounded-lg"
              />
            </div>
            <div className="bg-white rounded-2xl shadow-md p-6 text-center">
              <h3 className="text-xl font-semibold mb-4">Ventiladores de Resfriamento</h3>
              <img 
                src="https://images.weserv.nl/?url=www.phtphoenix.com.br/images/equipamentos/ventiladores.jpg&w=800" 
                alt="Ventiladores" 
                className="h-48 w-full object-cover rounded-lg"
              />
            </div>
            <div className="bg-white rounded-2xl shadow-md p-6 text-center">
              <h3 className="text-xl font-semibold mb-4">Torre de Resfriamento</h3>
              <img 
                src="https://images.weserv.nl/?url=www.phtphoenix.com.br/images/equipamentos/torre_de_resfriamento.jpg&w=800" 
                alt="Torre de Resfriamento" 
                className="h-48 w-full object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* PONTES ROLANTES */}
      <section id="pontes" className="py-16 bg-white">
        <div className="max-w-[1100px] mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold text-[var(--brand-dark)] mb-4">Pontes Rolantes</h2>
          <p className="text-base md:text-lg text-gray-700 mb-8">
            Movimentação de até <strong>20 toneladas</strong>
          </p>
          <img 
            src="https://images.weserv.nl/?url=www.phtphoenix.com.br/images/equipamentos/ponte_rolante.jpg&w=1000" 
            alt="Ponte Rolante" 
            className="w-full max-w-[900px] mx-auto rounded-lg shadow-lg object-cover"
          />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-green-600 py-16 text-white">
        <div className="max-w-[1100px] mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-8">Precisa de tratamento térmico?</h2>
          <p className="mb-10 text-white text-2xl">Solicite um orçamento ou tire suas dúvidas com nossa equipe técnica.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="index.html#agendamento" 
              className="bg-yellow-400 text-black font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition"
            >
              Agendar Atendimento
            </a>
            <a 
              href="https://wa.me/551141489060" 
              target="_blank" 
              className="bg-[#25D366] text-white font-semibold px-6 py-3 rounded-lg hover:bg-[#20B358] transition flex items-center justify-center gap-2"
            >
              Fale no WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Equipamentos;