import { useState, useEffect } from 'react';
import { 
  User, 
  Mail, 
  Building, 
  Phone, 
  MessageSquare, 
  Send,
  CheckCircle,
  XCircle,
  MapPin
} from 'lucide-react';

const Contato = () => {
  const [status, setStatus] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Lê ?status=success ou ?status=error
  useEffect(() => {
  const params = new URLSearchParams(window.location.search);
  const urlStatus = params.get('status');
  if (urlStatus === 'success') setStatus('success');
  if (urlStatus === 'error') setStatus('error');
}, [window.location.search]); // <--- ESSA LINHA É OBRIGATÓRIA

  // Auto-play do slider
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 1); // Só 1 slide por enquanto
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* SLIDER */}
      <section className="bg-white py-8">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="relative overflow-hidden rounded-lg shadow-lg border border-[var(--brand-yellow)] h-[320px]">
            <div 
              className="flex transition-transform duration-700 ease-in-out h-full"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {/* Slide 1 */}
              <div className="min-w-full h-full bg-cover bg-center relative" style={{ backgroundImage: "url('/images/contato-bg.jpg')" }}>
                <div className="absolute inset-0 bg-[rgba(44,44,44,0.56)] flex items-center">
                  <div className="max-w-[1100px] mx-auto p-6 text-white">
                    <h1 className="text-3xl md:text-4xl font-bold mb-3">Fale com a PHT Phoenix</h1>
                    <p className="mb-6 text-white/90 max-w-xl">
                      Preencha o formulário abaixo e responderemos o mais breve possível.
                    </p>
                    <a 
                      href="#formulario" 
                      className="inline-block bg-[var(--brand-yellow)] text-[var(--brand-dark)] font-semibold px-5 py-2 rounded-lg hover:bg-yellow-300 transition"
                    >
                      Começar Agora
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FORMULÁRIO */}
      <section id="formulario" className="bg-gradient-to-b from-white via-yellow-50 to-white pt-4 pb-10">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-extrabold text-[var(--brand-dark)] mb-2">
              Envie sua Mensagem
            </h1>
            <p className="text-base md:text-lg text-gray-700">
              Envie sua mensagem por meio do formulário. Nossa equipe fará o retorno <strong className="text-green-600">o mais breve possível</strong>.
            </p>
          </div>

          {/* STATUS */}
          {status && (
            <div className="mb-6">
              {status === 'success' && (
                <div className="p-6 rounded-2xl text-center font-bold text-lg flex items-center justify-center gap-3 shadow-lg bg-gradient-to-r from-green-50 to-green-100 text-green-700 border-2 border-green-200">
                  <CheckCircle size={24} />
                  Mensagem enviada com sucesso!
                </div>
              )}
              {status === 'error' && (
                <div className="p-6 rounded-2xl text-center font-bold text-lg flex items-center justify-center gap-3 shadow-lg bg-gradient-to-r from-red-50 to-red-100 text-red-700 border-2 border-red-200">
                  <XCircle size={24} />
                  Erro ao enviar. Tente novamente.
                </div>
              )}
            </div>
          )}

          {/* FORM */}
          <form 
            action="/enviar.php" 
            method="POST" 
            className="bg-white/95 backdrop-blur-sm p-6 md:p-10 rounded-3xl shadow-xl border border-yellow-400/60"
          >
            {/* NOME + EMAIL */}
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                  <User className="text-yellow-400 text-xl group-focus-within:text-yellow-600 transition-all duration-300 group-focus-within:scale-110" />
                </div>
                <input
                  type="text"
                  name="nome"
                  required
                  placeholder="Seu nome completo *"
                  className="w-full pl-16 pr-5 py-4 rounded-2xl border-2 border-gray-200 focus:border-yellow-500 focus:ring-4 focus:ring-yellow-100/50 transition-all duration-300 text-lg font-semibold bg-gradient-to-br from-gray-50 to-white focus:from-white focus:to-white shadow-inner focus:shadow-lg outline-none"
                />
              </div>

              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                  <Mail className="text-yellow-400 text-xl group-focus-within:text-yellow-700 transition-all duration-300 group-focus-within:scale-110" />
                </div>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="seu@email.com *"
                  className="w-full pl-16 pr-5 py-4 rounded-2xl border-2 border-gray-200 focus:border-yellow-500 focus:ring-4 focus:ring-yellow-100/50 transition-all duration-300 text-lg font-semibold bg-gradient-to-br from-gray-50 to-white focus:from-white focus:to-white shadow-inner focus:shadow-lg outline-none"
                />
              </div>
            </div>

            {/* EMPRESA + TELEFONE */}
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                  <Building className="text-yellow-400 text-xl group-focus-within:text-yellow-700 transition-all duration-300 group-focus-within:scale-110" />
                </div>
                <input
                  type="text"
                  name="empresa"
                  placeholder="Nome da empresa (opcional)"
                  className="w-full pl-16 pr-5 py-4 rounded-2xl border-2 border-gray-200 focus:border-yellow-400 focus:ring-4 focus:ring-yellow-50/50 transition-all duration-300 text-lg bg-gradient-to-br from-gray-50 to-white focus:from-white focus:to-white shadow-inner outline-none"
                />
              </div>

              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                  <Phone className="text-yellow-400 text-xl group-focus-within:text-yellow-700 transition-all duration-300 group-focus-within:scale-110" />
                </div>
                <input
                  type="tel"
                  name="telefone"
                  placeholder="(11) 99999-9999"
                  className="w-full pl-16 pr-5 py-4 rounded-2xl border-2 border-gray-200 focus:border-yellow-400 focus:ring-4 focus:ring-yellow-50/50 transition-all duration-300 text-lg bg-gradient-to-br from-gray-50 to-white focus:from-white focus:to-white shadow-inner outline-none"
                />
              </div>
            </div>

            {/* MENSAGEM */}
            <div className="relative group mb-8">
              <div className="absolute top-6 left-5 pointer-events-none">
                <MessageSquare className="text-yellow-400 text-xl group-focus-within:text-yellow-700 transition-all duration-300 group-focus-within:scale-110" />
              </div>
              <textarea
                name="mensagem"
                rows="6"
                required
                placeholder="Descreva sua necessidade, peça um orçamento ou tire dúvidas... *"
                className="w-full pl-16 pr-5 pt-6 pb-5 rounded-2xl border-2 border-gray-200 focus:border-yellow-500 focus:ring-4 focus:ring-yellow-100/50 transition-all duration-300 text-lg font-medium bg-gradient-to-br from-gray-50 to-white focus:from-white focus:to-white shadow-inner focus:shadow-lg resize-none outline-none"
              ></textarea>
            </div>

            {/* BOTÃO */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black font-extrabold text-xl py-5 rounded-2xl shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3 group"
            >
              <span>Enviar Mensagem</span>
              <Send className="text-lg group-hover:translate-x-1 transition" />
            </button>
          </form>
        </div>
      </section>

      {/* OUTRAS FORMAS */}
      <section className="bg-gradient-to-b from-yellow-50 to-gray-50 py-16">
        <div className="max-w-[1200px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-[var(--brand-dark)] mb-10">
            Outras Formas de Contato
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6 max-w-6xl mx-auto">
            {/* TELEFONE */}
            <div className="bg-white p-5 rounded-2xl shadow-md text-center hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Phone className="text-green-600 text-lg" />
              </div>
              <h3 className="font-semibold text-base text-gray-800 mb-1">Telefone</h3>
              <p className="text-sm text-gray-600 font-medium">(11) 4148-9060</p>
            </div>

            {/* WHATSAPP */}
            <div className="bg-white p-5 rounded-2xl shadow-md text-center hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-[#25D366]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <i className="fab fa-whatsapp text-[#25D366] text-lg"></i>
              </div>
              <h3 className="font-semibold text-base text-gray-800 mb-1">WhatsApp</h3>
              <a href="https://wa.me/551141489060" target="_blank" rel="noopener noreferrer" className="text-sm text-green-600 hover:underline font-medium">
                (11) 4148-9060
              </a>
            </div>

            {/* EMAIL */}
            <div className="bg-white p-5 rounded-2xl shadow-md text-center hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Mail className="text-yellow-600 text-lg" />
              </div>
              <h3 className="font-semibold text-base text-gray-800 mb-1">E-mail</h3>
              <a href="mailto:contato@phtphoenix.com.br" className="text-sm text-gray-700 hover:underline break-all">
                contato@phtphoenix.com.br
              </a>
            </div>

            {/* ENDEREÇO */}
            <div className="bg-white p-5 rounded-2xl shadow-md text-center hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <MapPin className="text-red-600 text-lg" />
              </div>
              <h3 className="font-semibold text-base text-gray-800 mb-1">Endereço</h3>
              <p className="text-sm text-gray-600 leading-tight">
                Estrada dos Alpes, 1234<br />Cotia – SP
              </p>
            </div>

            {/* FAX */}
            <div className="bg-white p-5 rounded-2xl shadow-md text-center hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <i className="fas fa-fax text-blue-600 text-lg"></i>
              </div>
              <h3 className="font-semibold text-base text-gray-800 mb-1">Fax</h3>
              <p className="text-sm text-gray-600 font-medium">(11) 4148-9064</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contato;