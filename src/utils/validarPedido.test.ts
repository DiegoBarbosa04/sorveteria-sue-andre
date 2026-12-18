import { describe, expect, it } from "vitest";
import type { DadosPedido } from "../types";
import { formatarTelefone, validarPedido } from "./validarPedido";

const dadosValidos: DadosPedido = {
  nome: "Diego Barbosa",
  telefone: "(21) 98765-4321",
  email: "diego@email.com",
  endereco: "Rua das Flores, 10, Centro",
};

describe("validarPedido", () => {
  it("não retorna erros com dados válidos", () => {
    expect(validarPedido(dadosValidos)).toEqual({});
  });

  it("exige todos os campos", () => {
    const erros = validarPedido({
      nome: "",
      telefone: "",
      email: "",
      endereco: "",
    });

    expect(Object.keys(erros)).toEqual([
      "nome",
      "telefone",
      "email",
      "endereco",
    ]);
  });

  it("ignora espaços em branco", () => {
    const erros = validarPedido({ ...dadosValidos, nome: "   " });

    expect(erros.nome).toBe("Informe seu nome.");
  });

  it.each(["(21) 98765-4321", "(21) 3333-4444", "21987654321"])(
    "aceita o telefone %s",
    (telefone) => {
      expect(
        validarPedido({ ...dadosValidos, telefone }).telefone,
      ).toBeUndefined();
    },
  );

  it.each([
    ["sem DDD", "98765-4321"],
    ["com DDD começando em 0", "(01) 98765-4321"],
    ["com dígitos a menos", "(21) 8765-432"],
    ["celular sem o 9", "(21) 88765-4321"],
  ])("recusa telefone %s", (_, telefone) => {
    expect(validarPedido({ ...dadosValidos, telefone }).telefone).toBeDefined();
  });

  it.each(["diego@", "diego@email", "diego email@x.com", "@email.com"])(
    "recusa o e-mail %s",
    (email) => {
      expect(validarPedido({ ...dadosValidos, email }).email).toBeDefined();
    },
  );
});

describe("formatarTelefone", () => {
  it.each([
    ["", ""],
    ["2", "(2"],
    ["2198", "(21) 98"],
    ["2133334444", "(21) 3333-4444"],
    ["21987654321", "(21) 98765-4321"],
    ["219876543210000", "(21) 98765-4321"],
    ["(21) abc 9876", "(21) 9876"],
  ])("formata %s como %s", (entrada, esperado) => {
    expect(formatarTelefone(entrada)).toBe(esperado);
  });
});
