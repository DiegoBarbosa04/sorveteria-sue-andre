import { describe, expect, it } from "vitest";
import type { Pote, Sabor } from "../types";
import {
  POTE_INICIAL,
  adicionarBola,
  alternarCobertura,
  atingiuLimite,
  calcularTotalPote,
  contarBolas,
  nomesDosSabores,
  removerBola,
  trocarTamanho,
} from "./pote";

function criarSabor(dados: Partial<Sabor> = {}): Sabor {
  return {
    id: 1,
    nome: "Morango",
    categoria: "Frutas",
    descricao: "",
    imagem: "",
    vegano: false,
    zeroAcucar: false,
    disponivel: true,
    ...dados,
  };
}

function criarPote(dados: Partial<Pote> = {}): Pote {
  return { ...POTE_INICIAL, ...dados };
}

const morango = criarSabor();
const chocolate = criarSabor({
  id: 2,
  nome: "Chocolate",
  categoria: "Tradicionais",
});
const cupuacu = criarSabor({ id: 6, nome: "Cupuaçu", disponivel: false });

describe("calcularTotalPote", () => {
  it.each([
    ["P", 1200],
    ["M", 1600],
    ["G", 2000],
  ] as const)(
    "pote %s sem coberturas custa %i centavos",
    (tamanho, esperado) => {
      expect(calcularTotalPote(criarPote({ tamanho }))).toBe(esperado);
    },
  );

  it("soma R$ 2,00 por cobertura", () => {
    const pote = criarPote({
      tamanho: "M",
      coberturas: ["granulado", "castanhas"],
    });

    expect(calcularTotalPote(pote)).toBe(2000);
  });

  it("pote G com as 4 coberturas custa R$ 28,00", () => {
    const pote = criarPote({
      tamanho: "G",
      coberturas: [
        "calda-chocolate",
        "calda-morango",
        "granulado",
        "castanhas",
      ],
    });

    expect(calcularTotalPote(pote)).toBe(2800);
  });

  it("a quantidade de bolas escolhidas não muda o preço", () => {
    const vazio = criarPote({ tamanho: "P" });
    const cheio = criarPote({ tamanho: "P", sabores: [1, 2] });

    expect(calcularTotalPote(cheio)).toBe(calcularTotalPote(vazio));
  });
});

describe("adicionarBola", () => {
  it("adiciona bolas até o limite do tamanho", () => {
    let pote = criarPote({ tamanho: "P" });
    pote = adicionarBola(pote, morango);
    pote = adicionarBola(pote, chocolate);

    expect(pote.sabores).toEqual([1, 2]);
    expect(atingiuLimite(pote)).toBe(true);
  });

  it("não passa do limite de bolas", () => {
    const cheio = criarPote({ tamanho: "P", sabores: [1, 2] });

    expect(adicionarBola(cheio, morango).sabores).toHaveLength(2);
  });

  it("permite repetir o mesmo sabor", () => {
    let pote = criarPote({ tamanho: "M" });
    pote = adicionarBola(pote, morango);
    pote = adicionarBola(pote, morango);

    expect(contarBolas(pote, morango.id)).toBe(2);
  });

  it("não adiciona sabor esgotado", () => {
    expect(adicionarBola(criarPote(), cupuacu).sabores).toEqual([]);
  });

  it("não altera o pote original", () => {
    const pote = criarPote();
    adicionarBola(pote, morango);

    expect(pote.sabores).toEqual([]);
  });
});

describe("removerBola", () => {
  it("remove só uma bola do sabor", () => {
    const pote = criarPote({ tamanho: "M", sabores: [1, 1, 2] });

    expect(removerBola(pote, 1).sabores).toEqual([1, 2]);
  });

  it("devolve o mesmo pote se o sabor não estiver nele", () => {
    const pote = criarPote({ sabores: [2] });

    expect(removerBola(pote, 1)).toBe(pote);
  });
});

describe("trocarTamanho", () => {
  it("ao diminuir, mantém as primeiras bolas escolhidas", () => {
    const pote = criarPote({ tamanho: "G", sabores: [1, 2, 3, 4] });

    expect(trocarTamanho(pote, "P").sabores).toEqual([1, 2]);
  });

  it("ao aumentar, mantém todas as bolas", () => {
    const pote = criarPote({ tamanho: "P", sabores: [1, 2] });

    expect(trocarTamanho(pote, "G").sabores).toEqual([1, 2]);
  });
});

describe("alternarCobertura", () => {
  it("marca e desmarca uma cobertura", () => {
    const marcado = alternarCobertura(criarPote(), "granulado");
    const desmarcado = alternarCobertura(marcado, "granulado");

    expect(marcado.coberturas).toEqual(["granulado"]);
    expect(desmarcado.coberturas).toEqual([]);
  });
});

describe("nomesDosSabores", () => {
  it("agrupa sabores repetidos com a quantidade", () => {
    const pote = criarPote({ tamanho: "M", sabores: [1, 2, 1] });

    expect(nomesDosSabores(pote, [morango, chocolate])).toEqual([
      "2x Morango",
      "Chocolate",
    ]);
  });
});
