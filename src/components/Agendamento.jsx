import { useForm } from 'react-hook-form';

const Agendamento = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    console.log(data); // Em prod, envia pra email/API
    alert('Solicitação enviada! Entraremos em contato.'); // Teste simples
  };

  return (
    <section id="agendamento" className="bg-white py-16">
      <div className="max-w-[1100px] mx-auto px-4">
        <h2 className="text-3xl font-bold text-[var(--brand-dark)] text-center mb-6">Agende um Horário</h2>
        <p className="text-center text-gray-700 max-w-3xl mx-auto mb-8">Preencha o formulário abaixo e nossa equipe entrará em contato para agendamento e orientações técnicas.</p>
        <form onSubmit={handleSubmit(onSubmit)} className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 bg-[var(--muted)] p-6 rounded-lg shadow">
          {/* Nome */}
          <div>
            <label className="text-sm font-semibold text-gray-700 mb-1 block">Nome</label>
            <input
              type="text"
              {...register('nome', { required: 'Nome é obrigatório' })}
              className="w-full rounded-lg px-4 py-2 border border-gray-300 focus:border-[var(--brand-yellow)] focus:outline-none"
              placeholder="Nome completo"
            />
            {errors.nome && <p className="text-red-500 text-xs mt-1">{errors.nome.message}</p>}
          </div>

          {/* Empresa */}
          <div>
            <label className="text-sm font-semibold text-gray-700 mb-1 block">Empresa</label>
            <input
              type="text"
              {...register('empresa')}
              className="w-full rounded-lg px-4 py-2 border border-gray-300 focus:border-[var(--brand-yellow)] focus:outline-none"
              placeholder="Nome da empresa"
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-sm font-semibold text-gray-700 mb-1 block">E-mail</label>
            <input
              type="email"
              {...register('email', { required: 'E-mail é obrigatório', pattern: { value: /^\S+@\S+$/i, message: 'E-mail inválido' } })}
              className="w-full rounded-lg px-4 py-2 border border-gray-300 focus:border-[var(--brand-yellow)] focus:outline-none"
              placeholder="seu@empresa.com"
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
          </div>

          {/* Telefone */}
          <div>
            <label className="text-sm font-semibold text-gray-700 mb-1 block">Telefone / WhatsApp</label>
            <input
              type="tel"
              {...register('telefone', { required: 'Telefone é obrigatório' })}
              className="w-full rounded-lg px-4 py-2 border border-gray-300 focus:border-[var(--brand-yellow)] focus:outline-none"
              placeholder="(11) 99999-9999"
            />
            {errors.telefone && <p className="text-red-500 text-xs mt-1">{errors.telefone.message}</p>}
          </div>

          {/* Select Serviço */}
          <div className="md:col-span-2">
            <label className="text-sm font-semibold text-gray-700 mb-1 block">Serviço de interesse</label>
            <select {...register('servico')} className="w-full rounded-lg px-4 py-2 border border-gray-300 focus:border-[var(--brand-yellow)] focus:outline-none">
              <option>Tratamento em fábrica</option>
              <option>Tratamento em campo</option>
              <option>Ensaios laboratoriais</option>
              <option>Consultoria técnica</option>
            </select>
          </div>

          {/* Mensagem */}
          <div className="md:col-span-2">
            <label className="text-sm font-semibold text-gray-700 mb-1 block">Mensagem / Detalhes</label>
            <textarea
              rows="4"
              {...register('mensagem')}
              className="w-full rounded-lg px-4 py-2 border border-gray-300 focus:border-[var(--brand-yellow)] focus:outline-none"
              placeholder="Descreva o serviço, dimensões, material, prazos..."
            ></textarea>
          </div>

          {/* Botão Enviar */}
          <div className="md:col-span-2 text-center">
            <button type="submit" className="bg-[var(--brand-yellow)] text-[var(--brand-dark)] font-semibold px-8 py-3 rounded-lg hover:bg-yellow-300 transition">
              Enviar Solicitação
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Agendamento;