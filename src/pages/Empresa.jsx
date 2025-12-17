import { Target, Eye, Heart, Calendar, MessageCircle } from 'lucide-react';

const Empresa = () => (
  <>
    {/* HERO SECTION */}
    <section className="relative overflow-hidden bg-gradient-to-br from-yellow-400 via-yellow-300 to-amber-400 py-32">
      <div className="absolute inset-0 bg-black opacity-5"></div>
      <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-500 rounded-full filter blur-3xl opacity-30 -translate-x-1/2"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-amber-600 rounded-full filter blur-3xl opacity-30 translate-x-1/3"></div>

      <div className="max-w-[1200px] mx-auto px-4 text-center relative z-10">
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
          Tratamento Térmico de Excelência
        </h1>
        <p className="text-xl md:text-2xl text-gray-800 max-w-4xl mx-auto leading-relaxed font-medium">
          Desde <span className="text-yellow-900">2003</span>, unimos <span className="underline decoration-yellow-600">tecnologia de ponta</span> e 
          <span className="underline decoration-yellow-600">comprometimento</span> para entregar resultados superiores.
        </p>
      </div>
    </section>

    {/* SOBRE A EMPRESA */}
    <section id="empresa" className="py-20 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <div className="order-2 md:order-1">
          <img 
            src="https://images.weserv.nl/?url=www.phtphoenix.com.br/images/empresa1.jpg&w=800" 
            alt="Instalações da PHT Phoenix" 
            className="rounded-2xl shadow-xl w-full object-cover h-[420px] border border-gray-200"
          />
        </div>
        <div className="order-1 md:order-2 space-y-6">
          <h2 className="text-4xl font-bold text-[var(--brand-dark)]">PHT Phoenix Tratamento Térmico</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Fundada em <strong className="text-yellow-600">30 de julho de 2003</strong>, a PHT Phoenix está localizada no 
            <strong>Distrito Industrial de Cotia - SP</strong>, próxima ao Rodoanel Mário Covas.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            Em uma área de <strong>11.000 m²</strong> (sendo <strong>4.000 m²</strong> construídos), nosso layout foi 
            projetado exclusivamente para <strong>tratamento térmico de peças de médio e grande porte</strong>.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            Utilizamos <strong>fornos homologados API-6A</strong> e tecnologia de última geração para garantir 
            <span className="font-semibold text-yellow-700">qualidade, precisão e prazos competitivos</span>.
          </p>
        </div>
      </div>
    </section>

    {/* MISSÃO, VISÃO, VALORES */}
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-[1200px] mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold text-[var(--brand-dark)] mb-16">Nossos Pilares</h2>
        <div className="grid md:grid-cols-3 gap-10">
          {/* Missão */}
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
            <div className="w-16 h-16 mx-auto mb-5 bg-yellow-100 rounded-full flex items-center justify-center">
              <Target size={32} className="text-yellow-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Missão</h3>
            <p className="text-gray-600 leading-relaxed">
              Prover soluções em tratamento térmico com <strong>qualidade, segurança e pontualidade</strong>, superando expectativas e construindo parcerias duradouras.
            </p>
          </div>

          {/* Visão */}
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
            <div className="w-16 h-16 mx-auto mb-5 bg-yellow-100 rounded-full flex items-center justify-center">
              <Eye size={32} className="text-yellow-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Visão</h3>
            <p className="text-gray-600 leading-relaxed">
              Ser <strong>referência nacional</strong> em tratamento térmico, reconhecida por <strong>excelência técnica, inovação e ética</strong>.
            </p>
          </div>

          {/* Valores */}
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
            <div className="w-16 h-16 mx-auto mb-5 bg-yellow-100 rounded-full flex items-center justify-center">
              <Heart size={32} className="text-yellow-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Valores</h3>
            <p className="text-gray-600 leading-relaxed">
              Comprometimento, integridade, responsabilidade ambiental e <strong>foco na melhoria contínua</strong> de processos e pessoas.
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="bg-gradient-to-r from-green-600 to-green-700 py-20 text-white">
      <div className="max-w-[1200px] mx-auto px-4 text-center space-y-8">
        <h2 className="text-4xl md:text-5xl font-extrabold">
          Precisa de tratamento térmico?
        </h2>
        <p className="text-xl md:text-2xl opacity-90">
          Solicite um orçamento ou fale com nossa equipe técnica agora mesmo.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center mt-8">
          <a 
            href="index.html#agendamento" 
            className="inline-flex items-center justify-center gap-3 bg-[var(--brand-yellow)] text-[var(--brand-dark)] font-bold px-8 py-4 rounded-xl hover:bg-yellow-300 transition shadow-lg text-lg"
          >
            <Calendar size={20} />
            Agendar Atendimento
          </a>
          <a 
            href="https://wa.me/551141489060" 
            target="_blank" 
            className="inline-flex items-center justify-center gap-3 bg-[#25D366] text-white font-bold px-8 py-4 rounded-xl hover:bg-[#20B358] transition shadow-lg text-lg"
          >
            <MessageCircle size={20} />
            Fale no WhatsApp
          </a>
        </div>
      </div>
    </section>
  </>
);

export default Empresa;