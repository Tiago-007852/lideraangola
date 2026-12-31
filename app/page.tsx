import type { CSSProperties } from 'react';
import Nav from '@/components/Nav';
import Video from '@/components/Video';
import Inscricao from '@/components/Inscricao';
import { videos } from '@/lib/videos';

const pilares = [
  {
    numero: '01',
    area: 'Clareza',
    titulo: 'Organizar as ideias',
    descricao:
      'Estruturar mensagens e apresentações com princípio, meio e fim — sem se perder no discurso.',
  },
  {
    numero: '02',
    area: 'Confiança',
    titulo: 'Gerir o nervosismo',
    descricao:
      'Reconhecer as emoções e desenvolver recursos práticos para comunicar sob pressão.',
  },
  {
    numero: '03',
    area: 'Presença',
    titulo: 'Falar com impacto',
    descricao: 'Trabalhar voz, postura, expressão e ligação ao público em contextos reais.',
  },
];

const modulos = [
  {
    numero: '01',
    titulo: 'Língua Portuguesa aplicada à oratória',
    descricao: 'Usar as palavras com rigor quando fala.',
  },
  {
    numero: '02',
    titulo: 'Gestão emocional e nervosismo',
    descricao: 'Comunicar sob pressão.',
  },
  {
    numero: '03',
    titulo: 'Gestão do medo de falar em público',
    descricao: 'Ganhar segurança diante de uma audiência.',
  },
  {
    numero: '04',
    titulo: 'Expressão cénica e presença em palco',
    descricao: 'Trabalhar postura, gesto e olhar.',
  },
  {
    numero: '05',
    titulo: 'Voz, entoação e ritmo de fala',
    descricao: 'Dar clareza e intenção ao que diz.',
  },
  {
    numero: '06',
    titulo: 'Comunicação assertiva e intencional',
    descricao: 'Dizer o que quer, com o objectivo certo.',
  },
  {
    numero: '07',
    titulo: 'Marketing pessoal e profissional',
    descricao: 'Apresentar o seu valor.',
  },
  {
    numero: '08',
    titulo: 'Projecto final',
    descricao: 'Pôr tudo em prática.',
  },
];

const mentores = [
  {
    iniciais: 'SM',
    nome: 'Sandra Mateus',
    papel: 'Mentora de comunicação e oratória',
    foco: 'Comunicação estratégica, estrutura de discurso e presença para profissionais em contextos reais.',
  },
  {
    iniciais: 'AC',
    nome: 'Adilson Camacho',
    papel: 'Mentor de comunicação e oratória',
    foco: 'Gestão emocional, clareza na fala e acompanhamento prático orientado à confiança em público.',
  },
];

const perguntas = [
  {
    q: 'Preciso de experiência prévia?',
    a: 'O programa trabalha competências em diferentes níveis. O percurso adapta-se à sua evolução com acompanhamento próximo dos mentores.',
  },
  {
    q: 'As aulas são presenciais ou online?',
    a: 'Ambas. Há sessões online de segunda a quinta-feira e encontros presenciais aos sábados, em Luanda, segundo o calendário comunicado pela organização.',
  },
  {
    q: 'Como funcionam as sextas-feiras?',
    a: 'São reservadas a sessões individuais mediante marcação prévia, em horário acordado, e não a aulas colectivas regulares.',
  },
  {
    q: 'Como é confirmado o pagamento?',
    a: 'Depois de escolher o seu plano, efectua o pagamento por referência no Multicaixa Express (MCX Express), anexa o comprovativo no formulário com o seu número de WhatsApp e a equipa valida antes de confirmar a inscrição.',
  },
  {
    q: 'Quem acompanha os participantes?',
    a: 'Sandra Mateus, Adilson Camacho e convidados, com sessões práticas, teoria aplicada e acompanhamento personalizado.',
  },
];

const barrasVoz = [
  18, 34, 62, 40, 78, 100, 68, 48, 86, 60, 32, 74, 94, 52, 28, 64, 42, 24, 38, 18, 46, 82, 56, 30,
  70, 92, 44, 22,
];

export default function Home() {
  return (
    <>
      <Nav />

      <main>
        <section className="hero" id="inicio">
          <div className="w">
            <div className="hero-grid">
              <div className="hero-copy">
                <div className="hero-meta">
                  <span>Luanda</span>
                  <span className="sep" aria-hidden="true">
                    ·
                  </span>
                  <span>Formato híbrido</span>
                  <span className="sep" aria-hidden="true">
                    ·
                  </span>
                  <span className="tabular">40 horas</span>
                </div>

                <h1>
                  Fale de modo que <em>o ouçam.</em>
                </h1>

                <p className="hero-subtitle">
                  Mentoria Avançada de Oratória. Desenvolva clareza, confiança e presença em
                  reuniões, apresentações e perante qualquer público, com Sandra Mateus, Adilson
                  Camacho e convidados.
                </p>

                <div className="hero-actions">
                  <a className="btn" href="#oportunidade">
                    Ver os planos
                  </a>
                  <a className="text-link" href="#apresentacao">
                    Assistir apresentação
                  </a>
                </div>
              </div>

              <div className="hero-media">
                <div className="poster-frame">
                  <img
                    src="/assets/aistudio/image_e68e5035.png"
                    alt="Cartaz da Mentoria Avançada de Oratória com os mentores Adilson Camacho e Sandra Mateus"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>

            <div className="hero-strip">
              <div className="hero-fact">
                <div className="hero-fact-label">Carga horária</div>
                <div className="hero-fact-value tabular">40 horas</div>
                <div className="hero-fact-note">Teoria aplicada e prática guiada</div>
              </div>
              <div className="hero-fact">
                <div className="hero-fact-label">Formato</div>
                <div className="hero-fact-value">Híbrido</div>
                <div className="hero-fact-note">Online e presencial em Luanda</div>
              </div>
              <div className="hero-fact">
                <div className="hero-fact-label">Acompanhamento</div>
                <div className="hero-fact-value">Individual</div>
                <div className="hero-fact-note">Sessões por marcação prévia</div>
              </div>
              <div className="hero-fact">
                <div className="hero-fact-label">Currículo</div>
                <div className="hero-fact-value tabular">8 módulos</div>
                <div className="hero-fact-note">Com projecto final prático</div>
              </div>
            </div>

            <div className="voice" aria-hidden="true">
              {barrasVoz.map((h, i) => (
                <i key={i} style={{ '--h': `${h}%`, '--i': i } as CSSProperties} />
              ))}
            </div>
          </div>
        </section>

        <section className="band-light" id="apresentacao">
          <div className="w intro-grid">
            <div>
              <span className="eyebrow eyebrow-light">Apresentação</span>
              <h2>Conheça a mentoria</h2>
              <p className="lead">
                Uma formação pensada para profissionais que precisam de comunicar ideias com rigor,
                autoridade e naturalidade em reuniões, apresentações e contextos reais.
              </p>

              <div className="pillars">
                {pilares.map((p) => (
                  <div key={p.numero} className="pillar">
                    <span className="pillar-area">{p.area}</span>
                    <strong>{p.titulo}</strong>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Video
                video={videos.principal}
                titulo="Conheça a mentoria"
                legenda="Sandra Mateus · Apresentação"
                duracao="0:40"
              />
            </div>
          </div>
        </section>

        <section className="band-alt" id="mentoria">
          <div className="w">
            <div className="section-head">
              <span className="eyebrow eyebrow-light">É para si?</span>
              <h2>Comunicar com clareza é uma competência que se desenvolve.</h2>
              <p className="lead">
                Esta mentoria foi pensada para profissionais, líderes, empreendedores e pessoas que
                querem ganhar segurança e intencionalidade na comunicação — sem perder a sua
                autenticidade.
              </p>
            </div>

            <div className="transform-grid">
              {pilares.map((p) => (
                <article key={p.numero} className="transform-card">
                  <div className="transform-head">
                    <span className="transform-num tabular">{p.numero}</span>
                    <span className="transform-area">{p.area}</span>
                  </div>
                  <h3>{p.titulo}</h3>
                  <p>{p.descricao}</p>
                </article>
              ))}
            </div>

            <div className="mentors-band">
              <div className="mentors-intro">
                <span className="eyebrow eyebrow-light">Quem orienta a mentoria</span>
                <h3>Orientação próxima. Experiência aplicada.</h3>
                <p className="muted">
                  Sandra Mateus e Adilson Camacho acompanham o percurso de desenvolvimento, com a
                  participação de convidados.
                </p>
              </div>

              <div className="mentor-list">
                {mentores.map((m) => (
                  <article key={m.iniciais} className="mentor-card">
                    <div className="mentor-monogram" aria-hidden="true">
                      {m.iniciais}
                    </div>
                    <div>
                      <h4>{m.nome}</h4>
                      <p className="mentor-role">{m.papel}</p>
                      <p className="mentor-focus">{m.foco}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="band-light" id="aprender">
          <div className="w">
            <div className="section-head">
              <span className="eyebrow eyebrow-light">O que vai trabalhar</span>
              <h2>Oito áreas de desenvolvimento. Um objectivo: comunicar melhor.</h2>
              <p className="lead">
                Conteúdos apresentados de forma clara para que saiba exactamente o que está
                incluído em cada etapa da mentoria.
              </p>
            </div>

            <div className="program-grid">
              <div className="program-sticky">
                <Video
                  video={videos.programa}
                  titulo="O programa em vídeo"
                  legenda="Técnica · Fala segura e pausada"
                  duracao="0:38"
                />
              </div>

              <div>
                <ol className="modules">
                  {modulos.map((modulo) => (
                    <li key={modulo.numero} className="module-item">
                      <span className="module-num">{modulo.numero}</span>
                      <h3>{modulo.titulo}</h3>
                      <p>{modulo.descricao}</p>
                    </li>
                  ))}
                </ol>

                <div className="program-callout">
                  <strong>Mais do que assistir a aulas:</strong> o programa integra exercícios,
                  sessões teóricas e práticas, acompanhamento personalizado e um plano de
                  desenvolvimento individual.
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="band-alt" id="aulas">
          <div className="w schedule-grid">
            <div>
              <span className="eyebrow eyebrow-light">Como acontece</span>
              <h2>Uma experiência híbrida, com proximidade.</h2>
              <p className="lead">
                Carga horária oficial anunciada de 40 horas, equilibrando prática contínua online
                com acompanhamento individual e encontros presenciais em Luanda.
              </p>

              <div className="schedule-list">
                <div className="schedule-row">
                  <div className="schedule-day">
                    Segunda a quinta
                    <span className="schedule-time">19h00 – 21h00</span>
                  </div>
                  <div className="schedule-desc">
                    <strong>Encontros online</strong>
                    <p>Sessões práticas e teóricas em grupo, segundo o calendário da formação.</p>
                  </div>
                </div>

                <div className="schedule-row">
                  <div className="schedule-day">
                    Sexta-feira
                    <span className="schedule-time">Por marcação prévia</span>
                  </div>
                  <div className="schedule-desc">
                    <strong>Tempo individual</strong>
                    <p>
                      Sessões individuais em horário acordado, focadas nas suas metas e desafios
                      reais.
                    </p>
                  </div>
                </div>

                <div className="schedule-row">
                  <div className="schedule-day">
                    Sábados
                    <span className="schedule-time">Presencial · Luanda</span>
                  </div>
                  <div className="schedule-desc">
                    <strong>Experiência presencial</strong>
                    <p>
                      Local previsto: Academia BAI, Luanda. Local e horários sujeitos a
                      confirmação.
                    </p>
                  </div>
                </div>
              </div>

              <p className="schedule-note">
                Ao lado, um trecho real de aula sobre gestão emocional e confiança em palco.
              </p>
            </div>

            <div>
              <Video
                video={videos.aulas}
                titulo="As aulas em vídeo"
                legenda="Adilson Camacho · Trecho de aula"
                duracao="2:47"
              />
            </div>
          </div>
        </section>

        <section className="band-dark" id="oportunidade">
          <div className="w">
            <div className="oportunidade-head">
              <div>
                <span className="eyebrow">Investimento e inscrição</span>
                <h2>A oportunidade que poderá ter</h2>
                <p className="lead lead-dark">
                  Apresentar ideias com segurança, conduzir reuniões com presença e valorizar o seu
                  perfil profissional. Escolha o ritmo que lhe serve.
                </p>
              </div>
              <div>
                <Video
                  video={videos.oportunidade}
                  titulo="A oportunidade que poderá ter"
                  legenda="Adilson Camacho · O impacto da oratória"
                  duracao="1:49"
                />
              </div>
            </div>

            <Inscricao />
          </div>
        </section>

        <section className="band-light" id="faq">
          <div className="w faq-wrap">
            <div className="section-head" style={{ marginBottom: 36 }}>
              <span className="eyebrow eyebrow-light">Perguntas frequentes</span>
              <h2>Antes de decidir, esclareça o essencial.</h2>
            </div>

            <div className="faq-list">
              {perguntas.map((item) => (
                <details key={item.q} className="faq-item">
                  <summary>
                    <span>{item.q}</span>
                    <span className="faq-icon" aria-hidden="true" />
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="band-dark closing-band">
          <div className="w closing-inner">
            <span className="eyebrow">LIDERA ANGOLA</span>
            <h2>O próximo passo na sua comunicação.</h2>
            <p className="lead lead-dark">
              Dê o próximo passo com informação clara, acompanhamento e um percurso de
              desenvolvimento estruturado.
            </p>
            <a className="btn" href="#oportunidade">
              Garantir a minha vaga
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="w footer-inner">
          <a href="#inicio" className="brand">
            LIDERA ANGOLA
          </a>

          <div className="footer-links">
            <a href="mailto:geral@lideraangola.com">geral@lideraangola.com</a>
            <span className="footer-sep" aria-hidden="true">
              ·
            </span>
            <a href="https://wa.me/244923080809">WhatsApp +244 923 080 809</a>
          </div>

          <p className="footer-copy">© LIDERA ANGOLA</p>
        </div>
      </footer>
    </>
  );
}
