import { describe, expect, it } from "vitest";
import type { ItemCarrinho } from "../types";
import { calcularTotalCarrinho } from "./carrinho";

function criarItem(total: number): ItemCarrinho {
  return {
    id: String(total),
    tamanho: "P",
    sabores: [],
    coberturas: [],
    total,
  };
}

describe("calcularTotalCarrinho", () => {
  it("é zero com o carrinho vazio", () => {
    expect(calcularTotalCarrinho([])).toBe(0);
  });

  it("soma o total de todos os potes", () => {
    const itens = [criarItem(1200), criarItem(1800), criarItem(2800)];

    expect(calcularTotalCarrinho(itens)).toBe(5800);
  });
});
