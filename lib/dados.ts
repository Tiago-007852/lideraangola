export const planos = [
  { nome: 'Normal', preco: '9.599', valorNumerico: '9599' },
  { nome: 'Intensivo', preco: '13.299', valorNumerico: '13299' },
  { nome: 'Super intensivo', preco: '25.599', valorNumerico: '25599' },
] as const;

export const dadosPagamento = {
  metodo: 'Multicaixa Express (MCX Express)',
  entidadeNome: 'Pay Pay África',
  entidade: '10116',
  referencia: '951699926',
} as const;

export interface Registo {
  id: string;
  nome: string;
  telefone: string;
  plano: string;
  tipo: string;
  data: string;
  estado: 'pendente' | 'confirmado';
}
