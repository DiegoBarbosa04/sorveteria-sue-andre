import type {
  Cobertura,
  CoberturaId,
  ItemCarrinho,
  Pote,
  Sabor,
  Tamanho,
  TamanhoId,
} from "../types";

export const TAMANHOS: Record<TamanhoId, Tamanho> = {
  P: { id: "P", nome: "Pequeno", bolas: 2, preco: 1200 },
  M: { id: "M", nome: "Médio", bolas: 3, preco: 1600 },
  G: { id: "G", nome: "Grande", bolas: 4, preco: 2000 },
};

export const COBERTURAS: Cobertura[] = [
  { id: "calda-chocolate", nome: "Calda de chocolate" },
  { id: "calda-morango", nome: "Calda de morango" },
  { id: "granulado", nome: "Granulado" },
  { id: "castanhas", nome: "Castanhas" },
];

export const PRECO_COBERTURA = 200;

export const POTE_INICIAL: Pote = {
  tamanho: "P",
  sabores: [],
  coberturas: [],
};

function alternarItem<T>(lista: T[], item: T): T[] {
  return lista.includes(item)
    ? lista.filter((atual) => atual !== item)
    : [...lista, item];
}

export function calcularTotalPote(pote: Pote): number {
  return (
    TAMANHOS[pote.tamanho].preco + pote.coberturas.length * PRECO_COBERTURA
  );
}

export function atingiuLimite(pote: Pote): boolean {
  return pote.sabores.length >= TAMANHOS[pote.tamanho].bolas;
}

export function contarBolas(pote: Pote, saborId: number): number {
  return pote.sabores.filter((id) => id === saborId).length;
}

export function podeAdicionarBola(pote: Pote, sabor: Sabor): boolean {
  return sabor.disponivel && !atingiuLimite(pote);
}

export function adicionarBola(pote: Pote, sabor: Sabor): Pote {
  if (!podeAdicionarBola(pote, sabor)) return pote;

  return { ...pote, sabores: [...pote.sabores, sabor.id] };
}

export function removerBola(pote: Pote, saborId: number): Pote {
  const indice = pote.sabores.lastIndexOf(saborId);
  if (indice === -1) return pote;

  return {
    ...pote,
    sabores: pote.sabores.filter((_, posicao) => posicao !== indice),
  };
}

export function alternarCobertura(pote: Pote, coberturaId: CoberturaId): Pote {
  return { ...pote, coberturas: alternarItem(pote.coberturas, coberturaId) };
}

export function trocarTamanho(pote: Pote, tamanhoId: TamanhoId): Pote {
  const limite = TAMANHOS[tamanhoId].bolas;

  return {
    ...pote,
    tamanho: tamanhoId,
    sabores: pote.sabores.slice(0, limite),
  };
}

export function nomesDosSabores(pote: Pote, sabores: Sabor[]): string[] {
  return sabores
    .map((sabor) => ({
      nome: sabor.nome,
      quantidade: contarBolas(pote, sabor.id),
    }))
    .filter(({ quantidade }) => quantidade > 0)
    .map(({ nome, quantidade }) =>
      quantidade > 1 ? `${quantidade}x ${nome}` : nome,
    );
}

export function nomesDasCoberturas(pote: Pote): string[] {
  return COBERTURAS.filter((cobertura) =>
    pote.coberturas.includes(cobertura.id),
  ).map((cobertura) => cobertura.nome);
}

export function criarItemCarrinho(pote: Pote, sabores: Sabor[]): ItemCarrinho {
  return {
    id: crypto.randomUUID(),
    tamanho: pote.tamanho,
    sabores: nomesDosSabores(pote, sabores),
    coberturas: nomesDasCoberturas(pote),
    total: calcularTotalPote(pote),
  };
}
