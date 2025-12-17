import { Download, ExternalLink, Package, FileCheck } from 'lucide-react';

const Certificados = () => {
  return (
    <section className="py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center text-gray-900 mb-4">
          Certificados e Recursos
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
          Nossos certificados de qualidade e dimensões dos fornos — clique para baixar ou ver detalhes.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* ISO 9001 */}
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <FileCheck className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">ISO 9001:2008</h3>
            </div>
            <p className="text-gray-600 mb-4">
              Certificado ISO 9001:2008<br />
              Nosso compromisso com qualidade rigorosa em todos os processos de tratamento térmico.
            </p>
            <a
              href="http://phtphoenix.com.br/images/PHT_Certificado_ISO.pdf"
              download
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-blue-600 text-white font-bold px-5 py-2 rounded-lg hover:bg-blue-700 transition text-sm"
            >
              <Download size={16} /> Baixar PDF
            </a>
          </div>

          {/* Tabela API-6A */}
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Package className="w-6 h-6 text-yellow-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">
                Tabela de Dimensões dos Fornos (API-6A)
              </h3>
            </div>
            <p className="text-gray-600 mb-4">
              Dimensões e capacidades dos nossos fornos de grande porte, homologados API-6A.
            </p>
            <a
              href="/tabela"
              className="inline-flex items-center gap-2 bg-yellow-400 text-black font-bold px-5 py-2 rounded-lg hover:bg-yellow-300 transition text-sm"
            >
              <ExternalLink size={16} /> Ver Tabela
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certificados;