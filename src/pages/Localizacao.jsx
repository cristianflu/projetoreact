import { MapPin, Clock, Truck, ExternalLink } from 'lucide-react';

const Localizacao = () => (
  <>
    {/* SLIDER DE LOCALIZAÇÃO */}
    <section className="bg-white py-8">
      <div className="max-w-[1200px] mx-auto px-4">
        <div 
          className="h-[420px] bg-cover bg-center rounded-lg shadow-lg border border-[var(--brand-yellow)] relative"
          style={{ backgroundImage: "url('https://www.phtphoenix.com.br/images/equipamentos/fachada.jpg')" }}
        >
          <div className="absolute inset-0 bg-black/50 flex items-center rounded-lg">
            <div className="max-w-[1100px] mx-auto p-6 text-white">
              <h1 className="text-4xl md:text-5xl font-bold mb-3">Nossa Localização</h1>
              <p className="mb-6 text-lg max-w-2xl">
                Estamos em Cotia/SP, prontos para atender com excelência em tratamento térmico industrial.
              </p>
              <a 
                href="#mapa" 
                className="inline-block bg-[var(--brand-yellow)] text-[var(--brand-dark)] font-bold px-6 py-3 rounded-lg hover:bg-yellow-300 transition"
              >
                Ver no Mapa
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* MAPA + INFORMAÇÕES */}
    <section id="mapa" className="bg-gradient-to-b from-white to-yellow-50 py-16">
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">

          {/* MAPA INTERATIVO */}
          <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-200">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3655.987981234567!2d-46.948123!3d-23.604567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cf03b1f0a1b2c3%3A0x9a8f5e6d7c8b9a0!2sPHT%20Phoenix!5e0!3m2!1spt-BR!2sbr!4v1738886400000!5m2!1spt-BR!2sbr"
              width="100%"
              height="500"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-2xl"
              title="Localização PHT Phoenix"
            ></iframe>
          </div>

          {/* INFORMAÇÕES DE CONTATO */}
          <div className="flex flex-col justify-center space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[var(--brand-dark)] mb-6">
                Visite a PHT Phoenix
              </h2>
              <p className="text-lg text-gray-700 mb-8">
                Estamos localizados em uma área estratégica, com fácil acesso às principais rodovias de São Paulo.
              </p>
            </div>

            <div className="space-y-6">
              {/* ENDEREÇO */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin size={20} className="text-red-600" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-[var(--brand-dark)]">Endereço</h3>
                  <p className="text-gray-700">
                    Estrada dos Alpes, 1234<br />
                    Cotia – SP, 06700-000
                  </p>
                </div>
              </div>

              {/* HORÁRIO */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock size={20} className="text-green-600" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-[var(--brand-dark)]">Horário de Atendimento</h3>
                  <p className="text-gray-700">
                    Segunda a Sexta: 07h às 17h<br />
                    Sábado: 07h às 12h
                  </p>
                </div>
              </div>

              {/* COMO CHEGAR */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Truck size={20} className="text-yellow-600" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-[var(--brand-dark)]">Como Chegar</h3>
                  <p className="text-gray-700">
                    Acesso pela Rodovia Raposo Tavares (km 28)<br />
                    Próximo ao Parque Industrial Anhanguera
                  </p>
                </div>
              </div>
            </div>

            <a 
              href="https://maps.app.goo.gl/abc123" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[var(--brand-yellow)] text-[var(--brand-dark)] font-bold px-6 py-3 rounded-xl hover:bg-yellow-300 transition mt-6"
            >
              <ExternalLink size={20} />
              Abrir no Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  </>
);

export default Localizacao;