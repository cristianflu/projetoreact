import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  // Função para abrir/fechar menu mobile
  const toggleMobileMenu = () => {
    const menu = document.getElementById('mobile-menu');
    const btn = document.getElementById('menu-btn');
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', !expanded);
    menu.classList.toggle('hidden');
  };

  return (
    <>
      <header className="bg-[var(--brand-yellow)] text-[var(--brand-dark)] shadow-md fixed top-0 left-0 right-0 z-50">
        <div className="header-inner flex items-center justify-between h-full relative px-4 sm:px-6 lg:px-8">
          {/* Logo PHT */}
          <Link to="/" className="flex items-center gap-4">
            <div
              style={{ fontFamily: 'Montserrat, sans-serif' }}
              className="text-4xl font-extrabold text-[var(--brand-dark)] relative inline-block"
            >
              <span className="relative z-10 px-2 py-2">PHT</span>
              <span className="absolute inset-0 border-2 border-[var(--brand-dark)] rounded-lg -z-0"></span>
            </div>
          </Link>

          {/* Menu Desktop */}
          <nav className="hidden md:flex gap-8 items-center">
            {[
              { to: '/', label: 'Home' },
              { to: '/empresa', label: 'Empresa' },
              { to: '/equipamentos', label: 'Equipamentos' },
              { to: '/tabela', label: 'Tabela' },
              { to: '/localizacao', label: 'Localização' },
              { to: '/contato', label: 'Contato' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`font-medium hover:opacity-80 transition ${
                  isActive(item.to) ? 'font-semibold underline underline-offset-4' : ''
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Botão Mobile */}
          <button
            id="menu-btn"
            aria-expanded="false"
            aria-label="Abrir menu"
            className="md:hidden p-2 rounded-md bg-black/10 hover:bg-black/20 text-[var(--brand-dark)] absolute top-3 right-4 z-50"
            onClick={toggleMobileMenu}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path d="M3 6h18M3 12h18M3 18h18"></path>
            </svg>
          </button>
        </div>

        {/* Menu Mobile */}
        <div id="mobile-menu" className="hidden md:hidden absolute top-full right-0 w-full bg-[var(--brand-yellow)] shadow-lg z-40">
          <div className="px-4 pb-4 space-y-1 section-inner">
            {[
              { to: '/', label: 'Home' },
              { to: '/empresa', label: 'Empresa' },
              { to: '/equipamentos', label: 'Equipamentos' },
              { to: '/tabela', label: 'Tabela' },
              { to: '/localizacao', label: 'Localização' },
              { to: '/contato', label: 'Contato' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="block text-[var(--brand-dark)] px-3 py-2 rounded-md bg-[var(--brand-light)] hover:bg-black/5"
                onClick={toggleMobileMenu} // Fecha ao clicar
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </header>

      

      {/* Estilos globais (copiados do original) */}
      <style jsx>{`
        :root {
          --brand-yellow: #ffdc04;
          --brand-light: #fff8cc;
          --brand-dark: #2c2c2c;
          --muted: #F4F4F4;
          --content-w: 1100px;
          --header-h: 72px;
        }
        .header-inner, .section-inner {
          max-width: var(--content-w);
          margin: 0 auto;
          padding-left: 1rem;
          padding-right: 1rem;
        }
        header { height: var(--header-h); }
        section[id] { scroll-margin-top: calc(var(--header-h) + 16px); }
      `}</style>
    </>
  );
};

export default Header;