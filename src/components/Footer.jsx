import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Facebook, Instagram, Linkedin, Youtube, MessageCircle } from 'lucide-react';

const Footer = () => (
  <footer className="bg-gradient-to-b from-[#1a1a1a] to-[#0f0f0f] text-white border-t-4 border-[var(--brand-yellow)]">
    <div className="max-w-[1100px] mx-auto px-4 py-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Coluna 1: Logo e Descrição */}
        <div className="space-y-4">
          <h5 className="text-2xl font-bold text-[var(--brand-yellow)] flex items-center gap-3">
            <span className="text-3xl">🔥</span> PHT Phoenix
          </h5>
          <p className="text-gray-300 text-sm leading-relaxed">
            Especialistas em tratamento térmico industrial com controle rigoroso de qualidade e homologações técnicas.
          </p>
          <p className="text-xs text-gray-500">
            <a href="https://phtphoenix.com.br" className="text-[var(--brand-yellow)] hover:underline">phtphoenix.com.br</a>
          </p>
        </div>

        {/* Coluna 2: Navegação */}
        <div className="space-y-4">
          <h5 className="font-bold text-xl text-[var(--brand-yellow)] flex items-center gap-3">
            <MapPin size={20} /> Navegação
          </h5>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><Link to="/empresa" className="hover:text-[var(--brand-yellow)] transition">› Empresa</Link></li>
            <li><Link to="/equipamentos" className="hover:text-[var(--brand-yellow)] transition">› Equipamentos</Link></li>
            <li><Link to="/#localizacao" className="hover:text-[var(--brand-yellow)] transition">› Localização</Link></li>
            <li><Link to="/#contato" className="hover:text-[var(--brand-yellow)] transition">› Contato</Link></li>
          </ul>
        </div>

        {/* Coluna 3: Contato (Atualizado com Endereço Exato do Original) */}
        <div className="space-y-4">
          <h5 className="font-bold text-xl text-[var(--brand-yellow)] flex items-center gap-3">
            <Phone size={20} /> Contato
          </h5>
          <ul className="space-y-3 text-sm text-gray-300">
            <li className="flex items-center gap-2"><MapPin size={16} className="text-[var(--brand-yellow)]" /> Rua Dr.Ladislau Retti, 815 - Cep 06714-150 - Cotia - São Paulo</li>
            <li className="flex items-center gap-2"><Phone size={16} className="text-[var(--brand-yellow)]" /> Telefone: (11) 4148.9060</li>
            <li className="flex items-center gap-2"><Phone size={16} className="text-[var(--brand-yellow)]" /> Fax: (11) 4148.9064</li>
            <li className="flex items-center gap-2"><Mail size={16} className="text-[var(--brand-yellow)]" /> contato@phtphoenix.com.br</li>
          </ul>
        </div>

        {/* Coluna 4: Social */}
        <div className="space-y-4">
          <h5 className="font-bold text-xl text-[var(--brand-yellow)] flex items-center gap-3">
            <Linkedin size={20} /> Siga-nos
          </h5>
          <div className="flex gap-4 text-2xl">
            <a href="#" className="text-[var(--brand-yellow)] hover:text-yellow-300 transition"><Facebook size={24} /></a>
            <a href="#" className="text-[var(--brand-yellow)] hover:text-yellow-300 transition"><Instagram size={24} /></a>
            <a href="#" className="text-[var(--brand-yellow)] hover:text-yellow-300 transition"><Linkedin size={24} /></a>
            <a href="#" className="text-[var(--brand-yellow)] hover:text-yellow-300 transition"><Youtube size={24} /></a>
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--brand-yellow)]/30 mt-12 pt-6 text-center text-sm text-gray-400">
        © 2025 <span className="text-[var(--brand-yellow)] font-bold">PHT Phoenix</span> — Todos os direitos reservados.
      </div>

      
    </div>

    {/* WhatsApp fixo */}
    <a href="https://wa.me/551141489060" target="_blank" rel="noopener noreferrer" className="fixed bottom-6 right-6 w-16 h-16 bg-[#25D366] hover:bg-[#20B358] text-white rounded-full flex items-center justify-center shadow-2xl hover:shadow-green-500/50 transition-all duration-300 z-40">
      <MessageCircle size={28} strokeWidth={1.5} />
    </a>
  </footer>
);

export default Footer;