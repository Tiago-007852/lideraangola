import { neon } from '@neondatabase/serverless';
import { guardar, ler, listar } from '@/lib/blob';
import type { Registo } from '@/lib/dados';

type SqlClient = ReturnType<typeof neon>;

const globalForDb = globalThis as typeof globalThis & {
  __lideraNeonSchemaPromise?: Promise<void> | null;
};

function getSql(): SqlClient | null {
  const url = process.env.DATABASE_URL?.trim();
  if (!url) return null;
  return neon(url);
}

async function garantirSchema(sql: SqlClient): Promise<void> {
  if (!globalForDb.__lideraNeonSchemaPromise) {
    globalForDb.__lideraNeonSchemaPromise = (async () => {
      await sql`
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
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS comprovativos_ficheiros (
          registo_id TEXT PRIMARY KEY REFERENCES registos(id) ON DELETE CASCADE,
          conteudo BYTEA NOT NULL,
          content_type TEXT NOT NULL CHECK (content_type IN ('application/pdf', 'image/jpeg', 'image/png')),
          criado_em TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
      await sql`CREATE INDEX IF NOT EXISTS idx_registos_data ON registos (data DESC)`;
      await sql`CREATE INDEX IF NOT EXISTS idx_registos_estado ON registos (estado)`;
    })().catch((erro) => {
      globalForDb.__lideraNeonSchemaPromise = null;
      throw erro;
    });
  }
  await globalForDb.__lideraNeonSchemaPromise;
}

function normalizarRegisto(row: Record<string, unknown>): Registo {
  const rawData = row.data;
  const isoData =
    rawData instanceof Date ? rawData.toISOString() : new Date(String(rawData)).toISOString();
  return {
    id: String(row.id),
    nome: String(row.nome),
    telefone: String(row.telefone),
    plano: String(row.plano),
    tipo: String(row.tipo),
    data: isoData,
    estado: row.estado === 'confirmado' ? 'confirmado' : 'pendente',
  };
}

export async function guardarRegistoComFicheiro(
  registo: Registo,
  ficheiro: Buffer,
): Promise<void> {
  const sql = getSql();
  if (!sql) {
    await guardar(`ficheiros/${registo.id}`, ficheiro, registo.tipo);
    await guardar(`registos/${registo.id}.json`, JSON.stringify(registo), 'application/json');
    return;
  }

  try {
    await garantirSchema(sql);
    const base64 = ficheiro.toString('base64');
    await sql.transaction([
      sql`
        INSERT INTO registos (id, nome, telefone, plano, tipo, tamanho_bytes, estado, data)
        VALUES (
          ${registo.id},
          ${registo.nome},
          ${registo.telefone},
          ${registo.plano},
          ${registo.tipo},
          ${ficheiro.byteLength},
          ${registo.estado},
          ${registo.data}
        )
      `,
      sql`
        INSERT INTO comprovativos_ficheiros (registo_id, conteudo, content_type)
        VALUES (${registo.id}, decode(${base64}, 'base64'), ${registo.tipo})
      `,
    ]);
  } catch (erro) {
    console.error('Erro ao guardar registo na base de dados:', erro);
    throw new Error('Falha ao guardar os dados da inscrição.', { cause: erro });
  }
}

export async function listarRegistos(): Promise<Registo[]> {
  const sql = getSql();
  if (!sql) {
    const caminhos = await listar('registos/');
    const todos = await Promise.all(
      caminhos.map(async (path): Promise<Registo | null> => {
        const b = await ler(path);
        return b ? (JSON.parse(Buffer.from(b).toString()) as Registo) : null;
      }),
    );
    return todos
      .filter((r): r is Registo => r !== null)
      .sort((a, b) => b.data.localeCompare(a.data));
  }

  try {
    await garantirSchema(sql);
    const rows = (await sql`
      SELECT id, nome, telefone, plano, tipo, estado, data
      FROM registos
      ORDER BY data DESC
    `) as Record<string, unknown>[];
    return rows.map(normalizarRegisto);
  } catch (erro) {
    console.error('Erro ao listar registos da base de dados:', erro);
    throw new Error('Falha ao carregar os comprovativos.', { cause: erro });
  }
}

export async function obterFicheiroRegisto(
  id: string,
): Promise<{ tipo: string; ficheiro: ArrayBuffer } | null> {
  const sql = getSql();
  if (!sql) {
    const metaBuf = await ler(`registos/${id}.json`);
    const ficheiro = await ler(`ficheiros/${id}`);
    if (!metaBuf || !ficheiro) return null;
    const meta = JSON.parse(Buffer.from(metaBuf).toString()) as Registo;
    return { tipo: meta.tipo, ficheiro };
  }

  try {
    await garantirSchema(sql);
    const rows = (await sql`
      SELECT content_type, encode(conteudo, 'base64') AS conteudo_base64
      FROM comprovativos_ficheiros
      WHERE registo_id = ${id}
      LIMIT 1
    `) as Record<string, unknown>[];
    const row = rows[0];
    if (!row || !row.conteudo_base64) return null;
    const buf = Buffer.from(String(row.conteudo_base64), 'base64');
    const arrayBuffer = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);
    return { tipo: String(row.content_type), ficheiro: arrayBuffer };
  } catch (erro) {
    console.error('Erro ao obter comprovativo da base de dados:', erro);
    throw new Error('Falha ao obter o comprovativo.', { cause: erro });
  }
}

export async function confirmarRegisto(id: string): Promise<boolean> {
  const sql = getSql();
  if (!sql) {
    const metaBuf = await ler(`registos/${id}.json`);
    if (!metaBuf) return false;
    const meta = JSON.parse(Buffer.from(metaBuf).toString()) as Registo;
    meta.estado = 'confirmado';
    await guardar(`registos/${id}.json`, JSON.stringify(meta), 'application/json');
    return true;
  }

  try {
    await garantirSchema(sql);
    const rows = (await sql`
      UPDATE registos
      SET estado = 'confirmado', confirmado_em = NOW()
      WHERE id = ${id}
      RETURNING id
    `) as Record<string, unknown>[];
    return rows.length > 0;
  } catch (erro) {
    console.error('Erro ao confirmar registo na base de dados:', erro);
    throw new Error('Falha ao confirmar o pagamento.', { cause: erro });
  }
}
