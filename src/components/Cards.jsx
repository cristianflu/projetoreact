import Card from './Card';

const Cards = () => (
  <section id="empresa" className="bg-[var(--muted)] py-16">
    <div className="max-w-[1200px] mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Card Fábrica */}
        <Card
          title="Fábrica"
          description={
            <div>
              <ul className="list-disc list-inside text-sm space-y-1 mb-4">
                <li>Alívio de Tensões</li>
                <li>Recozimento Pleno e Isotérmico</li>
                <li>Normalização</li>
                <li>Ferritização</li>
                <li>Têmpera e Revenimento</li>
                <li>Solubilização de Aço Inox e Manganês</li>
              </ul>
              <p className="text-gray-600 leading-relaxed">Tudo com monitoramento técnico e registro digital de processos.</p>
            </div>
          }
          ctaText="Ver equipamentos"
          ctaHref="/equipamentos"  // Link atualizado para página equipamentos
          icon={<span className="text-2xl">🏭</span>}
        />

        {/* Card Campo */}
        <Card
          title="Campo"
          description={
            <div>
              <ul className="list-disc list-inside text-sm space-y-1 mb-4">
                <li>Pré-Aquecimento para Soldagem</li>
                <li>Alívio de Tensões</li>
                <li>Aquecimentos Especiais em Geral</li>
              </ul>
              <p className="text-gray-600 leading-relaxed">Realizados diretamente nas instalações do cliente.</p>
            </div>
          }
          ctaText="Solicitar serviço"
          ctaHref="/contato"  // Link atualizado para página contato
          icon={<span className="text-2xl">🔧</span>}
        />

        {/* Card Laboratório */}
        <Card
          title="Laboratório"
          description={
            <div>
              <ul className="list-disc list-inside text-sm space-y-1 mb-4">
                <li>Ensaio de Dureza</li>
                <li>Ensaio por Líquido Penetrante</li>
                <li>Análise Metalográfica</li>
                <li>Análise Macrográfica</li>
              </ul>
              <p className="text-gray-600 leading-relaxed">Garantia de precisão técnica e rastreabilidade completa dos resultados.</p>
            </div>
          }
          ctaText="Ver certificações"
          ctaHref="http://phtphoenix.com.br/images/PHT_Certificado_ISO.pdf"  // Link atualizado para PDF externo
          icon={<span className="text-2xl">🧪</span>}
        />
      </div>
    </div>
  </section>
);

export default Cards;