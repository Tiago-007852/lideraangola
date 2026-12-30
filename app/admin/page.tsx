'use client';

import { useState, type FormEvent } from 'react';
import type { Registo } from '@/lib/dados';

type Filtro = 'todos' | 'pendente' | 'confirmado';

function extensao(tipo: string) {
  const sub = tipo.split('/')[1] ?? 'bin';
  if (sub === 'jpeg') return 'jpg';
  return sub.replace(/[^a-z0-9]/gi, '');
}

function nomeFicheiroSeguro(nome: string, tipo: string) {
  const base = nome
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 50);
  return `${base || 'comprovativo'}.${extensao(tipo)}`;
}

export default function Admin() {
  const [pw, setPw] = useState('');
  const [autenticado, setAutenticado] = useState(false);
  const [lista, setLista] = useState<Registo[]>([]);
  const [filtro, setFiltro] = useState<Filtro>('todos');
  const [carregando, setCarregando] = useState(false);
  const [aProcessar, setAProcessar] = useState<string | null>(null);
  const [msg, setMsg] = useState('');
  const [erroMsg, setErroMsg] = useState(false);
  const [preview, setPreview] = useState<{ registo: Registo; url: string } | null>(null);

  async function api(q = '', init: RequestInit = {}) {
    const headers = new Headers(init.headers);
    headers.set('x-admin-key', pw);
    if (init.body && !headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/json');
    }
    const r = await fetch('/api/admin' + q, { ...init, headers, cache: 'no-store' });
    if (!r.ok) {
      throw new Error((await r.json().catch(() => ({}))).erro ?? 'Erro no servidor.');
    }
    return r;
  }

  async function carregar() {
    setCarregando(true);
    setErroMsg(false);
    try {
      const l: Registo[] = await (await api()).json();
      setAutenticado(true);
      setLista(l);
      setMsg(l.length ? '' : 'Ainda não há comprovativos enviados.');
    } catch (x) {
      setErroMsg(true);
      setMsg(x instanceof Error ? x.message : 'Erro ao carregar registos.');
    }
    setCarregando(false);
  }

  async function entrar(e: FormEvent) {
    e.preventDefault();
    await carregar();
  }

  function sair() {
    if (preview) URL.revokeObjectURL(preview.url);
    setPreview(null);
    setAutenticado(false);
    setLista([]);
    setPw('');
    setMsg('');
    setErroMsg(false);
  }

  async function abrirPreview(c: Registo) {
    setAProcessar(c.id);
    setErroMsg(false);
    try {
      const blob = await (await api('?ficheiro=' + c.id)).blob();
      if (preview) URL.revokeObjectURL(preview.url);
      setPreview({ registo: c, url: URL.createObjectURL(blob) });
    } catch (x) {
      setErroMsg(true);
      setMsg(x instanceof Error ? x.message : 'Não foi possível abrir o comprovativo.');
    }
    setAProcessar(null);
  }

  function fecharPreview() {
    if (preview) URL.revokeObjectURL(preview.url);
    setPreview(null);
  }

  async function descarregar(c: Registo) {
    setAProcessar(c.id);
    setErroMsg(false);
    try {
      const blob = await (await api('?ficheiro=' + c.id)).blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = nomeFicheiroSeguro(c.nome, c.tipo);
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (x) {
      setErroMsg(true);
      setMsg(x instanceof Error ? x.message : 'Não foi possível descarregar o comprovativo.');
    }
    setAProcessar(null);
  }

  async function confirmar(c: Registo) {
    setAProcessar(c.id);
    setErroMsg(false);
    try {
      await api('', { method: 'POST', body: JSON.stringify({ id: c.id }) });
      await carregar();
    } catch (x) {
      setErroMsg(true);
      setMsg(x instanceof Error ? x.message : 'Não foi possível confirmar o pagamento.');
    }
    setAProcessar(null);
  }

  const pendentes = lista.filter((c) => c.estado === 'pendente').length;
  const confirmados = lista.filter((c) => c.estado === 'confirmado').length;
  const filtrados =
    filtro === 'todos' ? lista : lista.filter((c) => c.estado === filtro);

  return (
    <>
      <header className="site-header scrolled">
        <div className="w header-inner">
          <a href="/" className="brand">
            LIDERA ANGOLA
          </a>
          <div className="header-actions">
            <a href="/" className="admin-top-link">
              Voltar ao site
            </a>
            {autenticado && (
              <button type="button" className="admin-logout-btn" onClick={sair}>
                Sair
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="w admin-main">
        <span className="eyebrow eyebrow-light">Painel administrativo</span>
        <h2>Comprovativos recebidos</h2>
        <p className="lead">
          Analise os comprovativos enviados, valide o pagamento e envie a confirmação directa para
          o WhatsApp do aluno.
        </p>

        {!autenticado ? (
          <form onSubmit={entrar} className="admin-form">
            <label className="field">
              Palavra-passe de administrador
              <input
                type="password"
                required
                value={pw}
                onChange={(e) => setPw(e.target.value)}
                placeholder="Introduza a palavra-passe"
                autoComplete="current-password"
              />
            </label>
            <button className="btn" disabled={carregando}>
              {carregando ? 'A verificar…' : 'Entrar no painel'}
            </button>
            {msg && (
              <p role="status" className={erroMsg ? 'status-msg err' : 'status-msg'}>
                {msg}
              </p>
            )}
          </form>
        ) : (
          <>
            <div className="admin-stats">
              <div className="admin-stat">
                <span className="admin-stat-label">Total recebido</span>
                <strong className="admin-stat-value tabular">{lista.length}</strong>
              </div>
              <div className="admin-stat">
                <span className="admin-stat-label">Por analisar</span>
                <strong className="admin-stat-value tabular">{pendentes}</strong>
              </div>
              <div className="admin-stat">
                <span className="admin-stat-label">Confirmados</span>
                <strong className="admin-stat-value tabular">{confirmados}</strong>
              </div>
            </div>

            <div className="admin-toolbar">
              <div className="admin-filters" role="group" aria-label="Filtrar por estado">
                {(['todos', 'pendente', 'confirmado'] as Filtro[]).map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={filtro === item ? 'filter-btn active' : 'filter-btn'}
                    onClick={() => setFiltro(item)}
                  >
                    {item === 'todos'
                      ? 'Todos'
                      : item === 'pendente'
                        ? 'Pendentes'
                        : 'Confirmados'}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="copy-btn"
                onClick={carregar}
                disabled={carregando}
              >
                {carregando ? 'A actualizar…' : 'Actualizar lista'}
              </button>
            </div>

            {msg && (
              <p role="status" className={erroMsg ? 'status-msg err' : 'status-msg'} style={{ marginBottom: 24 }}>
                {msg}
              </p>
            )}

            {lista.length > 0 && filtrados.length === 0 ? (
              <p className="muted">Não há comprovativos neste filtro.</p>
            ) : (
              <div className="admin-grid">
                {filtrados.map((c) => {
                  const texto = encodeURIComponent(
                    `Olá ${c.nome}, o seu pagamento do plano ${c.plano} na Mentoria Avançada de Oratória foi confirmado. Seja bem-vindo(a)! LIDERA ANGOLA`,
                  );
                  const ocupado = aProcessar === c.id;
                  return (
                    <article key={c.id} className="admin-card">
                      <div className="admin-card-head">
                        <div>
                          <h3>{c.nome}</h3>
                          <p className="admin-meta tabular">
                            +244 {c.telefone} · {c.plano}
                          </p>
                        </div>
                        <span
                          className={
                            c.estado === 'confirmado'
                              ? 'admin-state confirmed'
                              : 'admin-state pending'
                          }
                        >
                          {c.estado === 'confirmado' ? 'Confirmado' : 'Pendente'}
                        </span>
                      </div>

                      <p className="admin-date tabular">
                        Enviado em {new Date(c.data).toLocaleString('pt-PT')} ·{' '}
                        {c.tipo === 'application/pdf' ? 'PDF' : 'Imagem'}
                      </p>

                      <div className="admin-actions">
                        <button
                          type="button"
                          onClick={() => abrirPreview(c)}
                          disabled={ocupado}
                        >
                          Ver comprovativo
                        </button>
                        <button
                          type="button"
                          onClick={() => descarregar(c)}
                          disabled={ocupado}
                        >
                          Descarregar
                        </button>
                        {c.estado === 'pendente' && (
                          <button
                            type="button"
                            className="btn-confirm"
                            onClick={() => confirmar(c)}
                            disabled={ocupado}
                          >
                            {ocupado ? 'A guardar…' : 'Marcar como confirmado'}
                          </button>
                        )}
                      </div>

                      <div className="admin-contact">
                        <a
                          className="admin-whatsapp"
                          href={`https://wa.me/244${c.telefone}?text=${texto}`}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Confirmar por WhatsApp
                        </a>
                        <a href={`sms:+244${c.telefone}?body=${texto}`}>Enviar SMS</a>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}
      </main>

      {preview && (
        <div
          className="preview-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Comprovativo de ${preview.registo.nome}`}
          onClick={fecharPreview}
        >
          <div className="preview-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="preview-head">
              <div>
                <strong>{preview.registo.nome}</strong>
                <span className="muted tabular">
                  {' '}
                  · {preview.registo.plano} · +244 {preview.registo.telefone}
                </span>
              </div>
              <button type="button" className="copy-btn" onClick={fecharPreview}>
                Fechar
              </button>
            </div>
            <div className="preview-body">
              {preview.registo.tipo === 'application/pdf' ? (
                <iframe src={preview.url} title={`PDF de ${preview.registo.nome}`} />
              ) : (
                <img src={preview.url} alt={`Comprovativo de ${preview.registo.nome}`} />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
