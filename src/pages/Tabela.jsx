import { Download, ExternalLink, Package } from 'lucide-react';

const Tabela = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero + Ícone Moderno */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="flex justify-center mb-6">
            <div className="p-6 bg-yellow-100 rounded-full">
              <Package className="w-16 h-16 text-yellow-600" />
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Tabela de Dimensões dos Fornos
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
            Capacidades homologadas API-6A para peças de médio e grande porte
          </p>

          {/* Botões */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <a
              href="/tabela.pdf"
              download
              className="inline-flex items-center gap-2 bg-yellow-400 text-black font-bold px-6 py-3 rounded-lg hover:bg-yellow-300 transition shadow-md"
            >
              <Download size={20} />
              Baixar PDF
            </a>
            <a
              href="http://phtphoenix.com.br/tabela.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-yellow-400 text-yellow-700 font-bold px-6 py-3 rounded-lg hover:bg-yellow-50 transition shadow-md"
            >
              <ExternalLink size={20} />
              Ver Online
            </a>
          </div>
        </div>
      </section>

      {/* Tabela Completa */}
      <section className="py-12">
        <div className="max-w-5xl mx-auto px-4 overflow-x-auto">
          <div className="bg-white rounded-xl shadow-lg border border-gray-200">
            <table className="w-full text-sm md:text-base">
              <thead className="bg-yellow-400 text-gray-900">
                <tr>
                  <th className="p-4 text-left font-bold">Tipos de Tratamento Térmico</th>
                  <th className="p-4 text-center font-bold">Material</th>
                  <th className="p-4 text-center font-bold">Largura (mm)</th>
                  <th className="p-4 text-center font-bold">Comprimento (mm)</th>
                  <th className="p-4 text-center font-bold">Altura (mm)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-gray-50">
                  <td className="p-4">Alívio de Tensões</td>
                  <td className="p-4 text-center">Todos</td>
                  <td className="p-4 text-center">2.500</td>
                  <td className="p-4 text-center">7.000</td>
                  <td className="p-4 text-center">1.900</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-4">Normalização</td>
                  <td className="p-4 text-center">Todos</td>
                  <td className="p-4 text-center">2.500</td>
                  <td className="p-4 text-center">7.000</td>
                  <td className="p-4 text-center">1.900</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-4">Têmpera em Água</td>
                  <td className="p-4 text-center">Todos</td>
                  <td className="p-4 text-center">1.700</td>
                  <td className="p-4 text-center">2.300</td>
                  <td className="p-4 text-center">1.400</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-4">Têmpera em Óleo</td>
                  <td className="p-4 text-center">Todos</td>
                  <td className="p-4 text-center">1.700</td>
                  <td className="p-4 text-center">2.300</td>
                  <td className="p-4 text-center">1.400</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-4">Revenimento</td>
                  <td className="p-4 text-center">Todos</td>
                  <td className="p-4 text-center">2.500</td>
                  <td className="p-4 text-center">7.000</td>
                  <td className="p-4 text-center">1.900</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-4">Recozimento Pleno</td>
                  <td className="p-4 text-center">Todos</td>
                  <td className="p-4 text-center">2.500</td>
                  <td className="p-4 text-center">7.000</td>
                  <td className="p-4 text-center">1.900</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-4">Recozimento de Aço Carbono</td>
                  <td className="p-4 text-center">Todos</td>
                  <td className="p-4 text-center">2.500</td>
                  <td className="p-4 text-center">7.000</td>
                  <td className="p-4 text-center">1.900</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-4">Austenitização</td>
                  <td className="p-4 text-center">Aço Manganês</td>
                  <td className="p-4 text-center">1.700</td>
                  <td className="p-4 text-center">2.300</td>
                  <td className="p-4 text-center">1.400</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-4">Solubilização</td>
                  <td className="p-4 text-center">AISI Série 300</td>
                  <td className="p-4 text-center">1.700</td>
                  <td className="p-4 text-center">2.300</td>
                  <td className="p-4 text-center">1.400</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-4">Perlitização</td>
                  <td className="p-4 text-center">F°F° Cinz. / Nod.</td>
                  <td className="p-4 text-center">2.500</td>
                  <td className="p-4 text-center">7.000</td>
                  <td className="p-4 text-center">1.900</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-4">Ferritização</td>
                  <td className="p-4 text-center">F°F° Cinz. / Nod.</td>
                  <td className="p-4 text-center">2.500</td>
                  <td className="p-4 text-center">7.000</td>
                  <td className="p-4 text-center">1.900</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-4">Coalescimento</td>
                  <td className="p-4 text-center">Todos</td>
                  <td className="p-4 text-center">2.500</td>
                  <td className="p-4 text-center">7.000</td>
                  <td className="p-4 text-center">1.900</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-4">Envelhecimento</td>
                  <td className="p-4 text-center">F°F°</td>
                  <td className="p-4 text-center">2.500</td>
                  <td className="p-4 text-center">7.000</td>
                  <td className="p-4 text-center">1.900</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-center mt-6 text-sm text-gray-500">
            * Capacidades aproximadas. Consulte a equipe técnica para peças específicas.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Tabela;