-- Schema PostgreSQL (Neon) — Mentoria Avançada de Oratória (LIDERA ANGOLA)
-- Pode executar este ficheiro directamente no SQL Editor da Neon.
-- A aplicação também garante a criação automática das tabelas no primeiro pedido.

CREATE TABLE IF NOT EXISTS registos (
  id TEXT PRIMARY KEY,
  nome VARCHAR(80) NOT NULL,
  telefone VARCHAR(9) NOT NULL CHECK (telefone ~ '^9[0-9]{8}$'),
  plano TEXT NOT NULL CHECK (plano IN ('Normal', 'Intensivo', 'Super intensivo')),
  tipo TEXT NOT NULL CHECK (tipo IN ('application/pdf', 'image/jpeg', 'image/png')),
  tamanho_bytes INTEGER NOT NULL CHECK (tamanho_bytes > 0 AND tamanho_bytes <= 3145728),
  estado TEXT NOT NULL DEFAULT 'pendente' CHECK (estado IN ('pendente', 'confirmado')),
  data TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  confirmado_em TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS comprovativos_ficheiros (
  registo_id TEXT PRIMARY KEY REFERENCES registos(id) ON DELETE CASCADE,
  conteudo BYTEA NOT NULL,
  content_type TEXT NOT NULL CHECK (content_type IN ('application/pdf', 'image/jpeg', 'image/png')),
  criado_em TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_registos_data ON registos (data DESC);
CREATE INDEX IF NOT EXISTS idx_registos_estado ON registos (estado);
