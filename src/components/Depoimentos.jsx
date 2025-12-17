import { useEffect } from 'react';

const Depoimentos = () => {
  useEffect(() => {
    const wrap = document.getElementById('testimonial-slider');
    const next = document.getElementById('test-next');
    const prev = document.getElementById('test-prev');

    if (wrap && next && prev) {
      const width = () => wrap.children[0].offsetWidth + 24;

      const handleNext = () => wrap.scrollBy({ left: width(), behavior: 'smooth' });
      const handlePrev = () => wrap.scrollBy({ left: -width(), behavior: 'smooth' });

      next.addEventListener('click', handleNext);
      prev.addEventListener('click', handlePrev);

      return () => {
        next.removeEventListener('click', handleNext);
        prev.removeEventListener('click', handlePrev);
      };
    }
  }, []);

  return (
    <section id="depoimentos" className="bg-[var(--muted)] py-12">
      <div className="max-w-[1100px] mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-[var(--brand-dark)] text-center mb-6 tracking-tight">Depoimentos</h2>
        <div className="relative">
          <div id="testimonial-slider" className="flex gap-6 overflow-hidden">
            {/* Card 1 */}
            <div className="min-w-full md:min-w-[50%] lg:min-w-[33.333%] bg-white rounded-xl shadow-lg p-6 hover:scale-105 transition-transform duration-300 relative border border-gray-100">
              <div className="absolute top-4 left-4 text-6xl text-[var(--brand-yellow)] opacity-10">“</div>
              <p className="text-gray-700 italic mb-4 text-lg leading-relaxed relative z-10">"Serviço impecável: tratamos peças grandes com precisão e dentro do prazo."</p>
              <div className="flex justify-between items-end">
                <div>
                  <p className="font-semibold text-[var(--brand-dark)]">Indústria Metalúrgica S.A.</p>
                  <p className="text-xs text-gray-500">Cliente</p>
                </div>
                <div className="text-2xl text-[var(--brand-yellow)]">”</div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="min-w-full md:min-w-[50%] lg:min-w-[33.333%] bg-white rounded-xl shadow-lg p-6 hover:scale-105 transition-transform duration-300 relative border border-gray-100">
              <div className="absolute top-4 left-4 text-6xl text-[var(--brand-yellow)] opacity-10">“</div>
              <p className="text-gray-700 italic mb-4 text-lg leading-relaxed relative z-10">"Excelência no controle de qualidade — resultados repetíveis e documentação completa."</p>
              <div className="flex justify-between items-end">
                <div>
                  <p className="font-semibold text-[var(--brand-dark)]">Engenharia & Co.</p>
                  <p className="text-xs text-gray-500">Cliente</p>
                </div>
                <div className="text-2xl text-[var(--brand-yellow)]">”</div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="min-w-full md:min-w-[50%] lg:min-w-[33.333%] bg-white rounded-xl shadow-lg p-6 hover:scale-105 transition-transform duration-300 relative border border-gray-100">
              <div className="absolute top-4 left-4 text-6xl text-[var(--brand-yellow)] opacity-10">“</div>
              <p className="text-gray-700 italic mb-4 text-lg leading-relaxed relative z-10">"Equipe técnica muito competente, atendimento rápido e eficiente."</p>
              <div className="flex justify-between items-end">
                <div>
                  <p className="font-semibold text-[var(--brand-dark)]">Manutenção Industrial LTDA</p>
                  <p className="text-xs text-gray-500">Cliente</p>
                </div>
                <div className="text-2xl text-[var(--brand-yellow)]">”</div>
              </div>
            </div>
          </div>

          {/* Botões prev/next */}
          <button id="test-prev" className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[var(--brand-dark)] text-white shadow-lg hover:bg-[var(--brand-yellow)] hover:text-[var(--brand-dark)] transition-all duration-300 z-10">
            ‹
          </button>
          <button id="test-next" className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[var(--brand-dark)] text-white shadow-lg hover:bg-[var(--brand-yellow)] hover:text-[var(--brand-dark)] transition-all duration-300 z-10">
            ›
          </button>
        </div>
      </div>
    </section>
  );
};

export default Depoimentos;