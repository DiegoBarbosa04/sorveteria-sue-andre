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
