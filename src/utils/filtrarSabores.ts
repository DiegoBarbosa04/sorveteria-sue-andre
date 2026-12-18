import type { FiltroCategoria, Sabor } from "../types";

export function normalizarTexto(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function filtrarSabores(
  sabores: Sabor[],
  categoria: FiltroCategoria,
  busca: string,
): Sabor[] {
  const buscaNormalizada = normalizarTexto(busca);

  return sabores.filter((sabor) => {
    const combinaCategoria =
      categoria === "Todos" || sabor.categoria === categoria;
    const combinaBusca = normalizarTexto(sabor.nome).includes(buscaNormalizada);

    return combinaCategoria && combinaBusca;
  });
}
