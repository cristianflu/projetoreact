import React from "react";

const QuemSomos = () => {
  return (
    <section className="bg-white py-32 md:py-44">
      <div className="container mx-auto px-6 md:px-20 lg:px-32">

        {/* Grid amplo e extremamente limpo */}
        <div className="md:grid md:grid-cols-12 md:gap-20 items-center">

          {/* Coluna de texto — estética editorial McKinsey */}
          <div className="md:col-span-5">
            <h2 className="text-4xl md:text-6xl font-light tracking-tight text-gray-900 leading-tight mb-12">
              Precisão, método e excelência industrial
            </h2>

            <p className="text-gray-700 text-lg md:text-xl leading-relaxed mb-8">
              A <span className="font-medium text-gray-900">PHT Phoenix</span> atua com rigor metodológico 
              em soluções de tratamento térmico, combinando engenharia avançada, análise técnica e 
              padronização operacional.
            </p>

            <p className="text-gray-700 text-lg md:text-xl leading-relaxed mb-12">
              Nossos processos seguem modelos estruturados, com rastreabilidade completa 
              e conformidade com normas internacionais, assegurando resultados consistentes 
              para setores que exigem confiabilidade absoluta.
            </p>

            <a
              href="/contato"
              className="inline-block bg-[#0a2a43] text-white font-medium text-lg px-10 py-4 rounded-md hover:bg-[#081e30] transition-colors shadow-sm"
            >
              Consultar nossa equipe
            </a>
          </div>

          {/* Imagem grande, simples, institucional */}
          <div className="md:col-span-7 mt-14 md:mt-0">
            <div className="rounded-2xl overflow-hidden shadow-2xl bg-white">
              <img
                src="https://ekw8krzuvj8.exactdn.com/wp-content/uploads/2024/03/benefits-of-heat-treatment-in-metals.jpg"
                alt="Processos industriais de precisão"
                className="w-full h-[460px] md:h-[560px] object-cover"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default QuemSomos;
