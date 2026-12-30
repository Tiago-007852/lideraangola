import { createHash, timingSafeEqual } from 'node:crypto';
import { confirmarRegisto, listarRegistos, obterFicheiroRegisto } from '@/lib/db';

const hash = (s: string) => createHash('sha256').update(s).digest();
const autorizado = (req: Request) => {
  const pw = process.env.ADMIN_PASSWORD;
  return !!pw && timingSafeEqual(hash(req.headers.get('x-admin-key') ?? ''), hash(pw));
};
const falha = (erro: string, status: number) => Response.json({ erro }, { status });
const valido = (id: string) => /^\d+-[0-9a-f-]{36}$/.test(id);

export async function GET(req: Request) {
  if (!autorizado(req)) return falha('Palavra-passe incorrecta.', 401);

  const id = new URL(req.url).searchParams.get('ficheiro');
  if (id) {
    if (!valido(id)) return falha('Registo inválido.', 400);
    try {
      const resultado = await obterFicheiroRegisto(id);
      if (!resultado) return falha('Ficheiro não encontrado.', 404);
      return new Response(resultado.ficheiro, {
        headers: {
          'Content-Type': resultado.tipo,
          'Cache-Control': 'no-store',
          'X-Content-Type-Options': 'nosniff',
        },
      });
    } catch {
      return falha('Não foi possível carregar o comprovativo.', 500);
    }
  }

  try {
    const todos = await listarRegistos();
    return Response.json(todos, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return falha('Não foi possível carregar os registos.', 500);
  }
}

export async function POST(req: Request) {
  if (!autorizado(req)) return falha('Palavra-passe incorrecta.', 401);

  const body = await req.json().catch(() => null);
  const id = typeof body?.id === 'string' ? body.id : '';
  if (!valido(id)) return falha('Registo inválido.', 400);

  try {
    const atualizado = await confirmarRegisto(id);
    if (!atualizado) return falha('Registo não encontrado.', 404);
    return Response.json({ ok: true });
  } catch {
    return falha('Não foi possível confirmar o pagamento.', 500);
  }
}
