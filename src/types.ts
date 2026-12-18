export type Categoria = "Tradicionais" | "Frutas" | "Especiais";

export type FiltroCategoria = Categoria | "Todos";

export interface Sabor {
  id: number;
  nome: string;
  categoria: Categoria;
  descricao: string;
  imagem: string;
  vegano: boolean;
  zeroAcucar: boolean;
  disponivel: boolean;
}

export type TamanhoId = "P" | "M" | "G";

export interface Tamanho {
  id: TamanhoId;
  nome: string;
  bolas: number;
  preco: number;
}

export type CoberturaId =
  | "calda-chocolate"
  | "calda-morango"
  | "granulado"
  | "castanhas";

export interface Cobertura {
  id: CoberturaId;
  nome: string;
}

export interface Pote {
  tamanho: TamanhoId;
  sabores: number[];
  coberturas: CoberturaId[];
}

export interface ItemCarrinho {
  id: string;
  tamanho: TamanhoId;
  sabores: string[];
  coberturas: string[];
  total: number;
}

export interface DadosPedido {
  nome: string;
  telefone: string;
  email: string;
  endereco: string;
}

export type ErrosPedido = Partial<Record<keyof DadosPedido, string>>;

export interface PedidoConfirmado {
  nome: string;
  itens: ItemCarrinho[];
  total: number;
}
