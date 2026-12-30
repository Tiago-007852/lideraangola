'use client';

import { useEffect, useState } from 'react';

export default function Nav() {
  const [aberto, setAberto] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const aoScroll = () => setScrolled(window.scrollY > 16);
    aoScroll();
    window.addEventListener('scroll', aoScroll, { passive: true });
    return () => window.removeEventListener('scroll', aoScroll);
  }, []);

  const fechar = () => setAberto(false);

  return (
    <header className={scrolled ? 'site-header scrolled' : 'site-header'}>
      <div className="w header-inner">
        <a href="#inicio" className="brand" onClick={fechar}>
          LIDERA ANGOLA
        </a>

        <nav className="nav-links" aria-label="Navegação principal">
          <a href="#mentoria">Mentoria</a>
          <a href="#aprender">Programa</a>
          <a href="#aulas">Formato</a>
          <a href="#oportunidade">Planos</a>
          <a href="#faq">Dúvidas</a>
        </nav>

        <div className="header-actions">
          <a href="#oportunidade" className="nav-cta">
            Inscrever-se
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={aberto}
            onClick={() => setAberto((v) => !v)}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {aberto ? (
                <>
                  <path d="M18 6L6 18" />
                  <path d="M6 6l12 12" />
                </>
              ) : (
                <>
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {aberto && (
        <nav className="mobile-menu" aria-label="Menu móvel">
          <a href="#mentoria" onClick={fechar}>
            Mentoria
          </a>
          <a href="#aprender" onClick={fechar}>
            Programa
          </a>
          <a href="#aulas" onClick={fechar}>
            Formato
          </a>
          <a href="#oportunidade" onClick={fechar}>
            Planos
          </a>
          <a href="#faq" onClick={fechar}>
            Dúvidas
          </a>
          <a href="#oportunidade" className="mobile-cta" onClick={fechar}>
            Inscrever-se
          </a>
        </nav>
      )}
    </header>
  );
}
