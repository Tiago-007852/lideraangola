import { randomUUID } from 'node:crypto';
import { planos, type Registo } from '@/lib/dados';
import { guardarRegistoComFicheiro } from '@/lib/db';

const tipos = [
  ['application/pdf', '25504446'],
  ['image/jpeg', 'ffd8ff'],
  ['image/png', '89504e47'],
] as const;

const MAX_BYTES = 3 * 1024 * 1024;
const erro = (m: string, status = 400) => Response.json({ erro: m }, { status });

export async function POST(req: Request) {
  const f = await req.formData().catch(() => null);
  if (!f) return erro('Pedido inválido.');
  if (f.get('site')) return Response.json({ ok: true });

  const nome = String(f.get('nome') ?? '').trim().slice(0, 80);
  const telefone = String(f.get('telefone') ?? '')
    .replace(/\D/g, '')
    .replace(/^244/, '');
  const plano = String(f.get('plano') ?? '');
  const file = f.get('ficheiro');

  if (!nome) return erro('Escreva o seu nome.');
  if (!/^9\d{8}$/.test(telefone)) return erro('Escreva um número angolano com 9 dígitos.');
  if (!planos.some((p) => p.nome === plano)) return erro('Escolha um plano.');
  if (!(file instanceof File) || file.size === 0 || file.size > MAX_BYTES) {
    return erro('Envie um PDF, JPG ou PNG até 3 MB.');
  }

  const buf = Buffer.from(await file.arrayBuffer());
  const tipo = tipos.find((t) => buf.toString('hex', 0, 4).startsWith(t[1]))?.[0];
  if (!tipo) return erro('Envie um PDF, JPG ou PNG até 3 MB.');

  const id = `${Date.now()}-${randomUUID()}`;
  const registo: Registo = {
    id,
    nome,
    telefone,
    plano,
    tipo,
    data: new Date().toISOString(),
    estado: 'pendente',
  };

  try {
    await guardarRegistoComFicheiro(registo, buf);
    return Response.json({ ok: true });
  } catch {
    return erro('Não foi possível guardar a inscrição. Tente novamente.', 500);
  }
}
