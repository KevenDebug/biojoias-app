const BASE_URL = `${import.meta.env.VITE_API_URL || ''}/joias`;

// Busca a árvore completa de uma joia pelo código
export async function buscarJoia(codigo: string) {
  const res = await fetch(`${BASE_URL}/${codigo}`);
  if (!res.ok) throw new Error('Joia não encontrada');
  return res.json();
}

// Lista todas as joias
export async function listarJoias() {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error('Erro ao listar joias');
  return res.json();
}

// Cria uma nova joia
export async function criarJoia(dados: {
  nome: string;
  artesao: string;
  origem: string;
  metadados?: Array<{
    tipo: string;
    latitude?: number;
    longitude?: number;
    descricao?: string;
  }>;
}) {
  const res = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados),
  });
  if (!res.ok) throw new Error('Erro ao criar joia');
  return res.json();
}

// Adiciona etapa ao histórico
export async function adicionarHistorico(codigo: string, dados: {
  etapa: string;
  descricao?: string;
  responsavel?: string;
}) {
  const res = await fetch(`${BASE_URL}/${codigo}/historico`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados),
  });
  if (!res.ok) throw new Error('Erro ao adicionar histórico');
  return res.json();
}