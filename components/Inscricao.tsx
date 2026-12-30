'use client';

import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { dadosPagamento, planos } from '@/lib/dados';

const descricoesPlanos: Record<string, string> = {
  Normal: 'Acesso completo às sessões online e presenciais previstas para a turma.',
  Intensivo: 'Ritmo acelerado com prática adicional e acompanhamento próximo dos mentores.',
  'Super intensivo':
    'Imersão completa com foco máximo em presença, técnica vocal e desenvolvimento individual.',
};

function formatarTamanho(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function Inscricao() {
  const [plano, setPlano] = useState<string>(planos[2].nome);
  const [copiado, setCopiado] = useState<'entidade' | 'referencia' | 'valor' | null>(null);
  const [destaque, setDestaque] = useState(false);
  const [ficheiroInfo, setFicheiroInfo] = useState<{ nome: string; tamanho: string } | null>(null);
  const [msg, setMsg] = useState('');
  const [estadoMsg, setEstadoMsg] = useState<'idle' | 'ok' | 'err'>('idle');
  const [aEnviar, setAEnviar] = useState(false);
  const pagamentoRef = useRef<HTMLDivElement>(null);

  const planoAtual = planos.find((p) => p.nome === plano) ?? planos[0];

  function escolherPlano(nomePlano: string) {
    setPlano(nomePlano);
    setDestaque(true);
    window.setTimeout(() => setDestaque(false), 1200);
    if (pagamentoRef.current) {
      pagamentoRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  async function copiar(campo: 'entidade' | 'referencia' | 'valor', valor: string) {
    try {
      await navigator.clipboard.writeText(valor);
      setCopiado(campo);
      window.setTimeout(() => setCopiado((atual) => (atual === campo ? null : atual)), 2200);
    } catch {
      const area = document.createElement('textarea');
      area.value = valor;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
      setCopiado(campo);
      window.setTimeout(() => setCopiado((atual) => (atual === campo ? null : atual)), 2200);
    }
  }

  function aoEscolherFicheiro(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) {
      setFicheiroInfo(null);
      return;
    }
    setFicheiroInfo({ nome: file.name, tamanho: formatarTamanho(file.size) });
    if (file.size > 3 * 1024 * 1024) {
      setEstadoMsg('err');
      setMsg('O ficheiro passa de 3 MB. Envie uma captura de ecrã ou um PDF mais leve.');
    } else if (estadoMsg === 'err') {
      setEstadoMsg('idle');
      setMsg('');
    }
  }

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const dados = new FormData(form);
    const file = dados.get('ficheiro') as File | null;
    if (!file || file.size > 3 * 1024 * 1024) {
      setEstadoMsg('err');
      return setMsg('O ficheiro passa de 3 MB. Envie uma captura de ecrã ou um PDF mais leve.');
    }
    setAEnviar(true);
    setEstadoMsg('idle');
    setMsg('A enviar comprovativo…');
    try {
      const r = await fetch('/api/comprovativo', { method: 'POST', body: dados });
      const j = await r.json();
      if (!r.ok) throw new Error(j.erro);
      form.reset();
      setFicheiroInfo(null);
      setEstadoMsg('ok');
      setMsg(
        'Comprovativo enviado para análise. Receberá a confirmação no seu WhatsApp após a validação.',
      );
    } catch (x) {
      setEstadoMsg('err');
      setMsg(x instanceof Error ? x.message : 'Não foi possível enviar. Tente novamente.');
    }
    setAEnviar(false);
  }

  return (
    <>
      <div className="plans">
        {planos.map((p, i) => {
          const isTop = i === 2;
          const isSelected = plano === p.nome;
          return (
            <article
              key={p.nome}
              className={['plan', isTop ? 'top' : '', isSelected ? 'selected' : '']
                .filter(Boolean)
                .join(' ')}
            >
              <div>
                <p className="plan-kicker">{isTop ? 'Experiência completa' : `Plano 0${i + 1}`}</p>
                <h3>{p.nome}</h3>
                <p className="plan-summary">{descricoesPlanos[p.nome] ?? ''}</p>
                <p className="price tabular">
                  {p.preco}
                  <span>Kz</span>
                </p>
              </div>
              <button
                type="button"
                className={isTop || isSelected ? 'btn' : 'btn btn-outline'}
                onClick={() => escolherPlano(p.nome)}
              >
                {isSelected ? 'Ir para pagamento' : `Escolher ${p.nome.toLowerCase()}`}
              </button>
            </article>
          );
        })}
      </div>

      <div id="inscricao" ref={pagamentoRef} className="enroll-grid">
        <div className={destaque ? 'box box-highlight' : 'box'}>
          <span className="step-num">Passo 01</span>
          <h3>Faça o pagamento via {dadosPagamento.metodo}</h3>
          <p className="muted">
            Copie as coordenadas abaixo na opção <strong>Pagamento por Referência</strong> da sua
            aplicação Multicaixa Express.
          </p>

          <div className="selected-plan-box" aria-live="polite">
            <div>
              <div className="muted" style={{ fontSize: '0.78rem', marginBottom: 2 }}>
                Plano selecionado
              </div>
              <strong>{planoAtual.nome}</strong>
            </div>
            <div className="amount">{planoAtual.preco} Kz</div>
          </div>

          <div className="pay-details" role="group" aria-label="Coordenadas de pagamento">
            <div className="pay-row">
              <div>
                <span className="pay-label">Entidade · {dadosPagamento.entidadeNome}</span>
                <strong className="pay-value tabular">{dadosPagamento.entidade}</strong>
              </div>
              <button
                type="button"
                className="copy-btn"
                onClick={() => copiar('entidade', dadosPagamento.entidade)}
                aria-label="Copiar entidade 10116"
              >
                {copiado === 'entidade' ? 'Copiado' : 'Copiar'}
              </button>
            </div>

            <div className="pay-row">
              <div>
                <span className="pay-label">Referência</span>
                <strong className="pay-value tabular">{dadosPagamento.referencia}</strong>
              </div>
              <button
                type="button"
                className="copy-btn"
                onClick={() => copiar('referencia', dadosPagamento.referencia)}
                aria-label="Copiar referência 951699926"
              >
                {copiado === 'referencia' ? 'Copiado' : 'Copiar'}
              </button>
            </div>

            <div className="pay-row">
              <div>
                <span className="pay-label">Valor ({planoAtual.nome})</span>
                <strong className="pay-value tabular">{planoAtual.preco} Kz</strong>
              </div>
              <button
                type="button"
                className="copy-btn"
                onClick={() => copiar('valor', planoAtual.valorNumerico)}
                aria-label={`Copiar valor ${planoAtual.preco} Kwanzas`}
              >
                {copiado === 'valor' ? 'Copiado' : 'Copiar'}
              </button>
            </div>
          </div>

          <div className="box-contact">
            Depois de pagar, anexe o comprovativo no formulário ao lado. Dúvidas? Fale pelo{' '}
            <a href="https://wa.me/244923080809">WhatsApp +244 923 080 809</a> ou email{' '}
            <a href="mailto:geral@lideraangola.com">geral@lideraangola.com</a>.
          </div>
        </div>

        <form className="enroll-form" onSubmit={enviar}>
          <span className="step-num">Passo 02</span>
          <h3>Envie o comprovativo</h3>

          <div className="field-row">
            <label className="field">
              Nome completo
              <input name="nome" required maxLength={80} autoComplete="name" placeholder="Seu nome" />
            </label>
            <label className="field">
              Telefone (WhatsApp)
              <input
                name="telefone"
                type="tel"
                required
                placeholder="9XX XXX XXX"
                autoComplete="tel"
              />
            </label>
          </div>

          <label className="field">
            Plano escolhido
            <select name="plano" value={plano} onChange={(e) => setPlano(e.target.value)}>
              {planos.map((p) => (
                <option key={p.nome} value={p.nome}>
                  {p.nome}: {p.preco} Kz
                </option>
              ))}
            </select>
          </label>

          <div className="field">
            <span>Comprovativo (PDF, JPG ou PNG, até 3 MB)</span>
            <label className="file-drop">
              <input
                name="ficheiro"
                type="file"
                required
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={aoEscolherFicheiro}
              />
              <span className="file-drop-title">
                {ficheiroInfo ? ficheiroInfo.nome : 'Clique para anexar o comprovativo'}
              </span>
              <span className="file-drop-meta">
                {ficheiroInfo
                  ? `Tamanho: ${ficheiroInfo.tamanho} · Clique para substituir`
                  : 'Formatos aceites: PDF, JPG ou PNG (máx. 3 MB)'}
              </span>
            </label>
          </div>

          <input className="hp" name="site" tabIndex={-1} autoComplete="off" aria-hidden="true" />

          <p className="form-note">
            O seu número serve para receber a confirmação no WhatsApp assim que a equipa validar o
            pagamento no painel administrativo.
          </p>

          <button className="btn" disabled={aEnviar}>
            {aEnviar ? 'A enviar…' : 'Enviar comprovativo para análise'}
          </button>

          {msg && (
            <p
              role="status"
              className={['status-msg', estadoMsg === 'ok' ? 'ok' : '', estadoMsg === 'err' ? 'err' : '']
                .filter(Boolean)
                .join(' ')}
            >
              {msg}
            </p>
          )}
        </form>
      </div>
    </>
  );
}
