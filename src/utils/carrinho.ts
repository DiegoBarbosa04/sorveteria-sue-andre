import type { ItemCarrinho } from "../types";

export function calcularTotalCarrinho(itens: ItemCarrinho[]): number {
  return itens.reduce((soma, item) => soma + item.total, 0);
}
