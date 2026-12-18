import type { DadosPedido, ErrosPedido } from "../types";

export const DADOS_VAZIOS: DadosPedido = {
  nome: "",
  telefone: "",
  email: "",
  endereco: "",
};

const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const REGEX_TELEFONE = /^[1-9]{2}9?\d{8}$/;

export function apenasDigitos(texto: string): string {
  return texto.replace(/\D/g, "");
}

export function formatarTelefone(valor: string): string {
  const digitos = apenasDigitos(valor).slice(0, 11);
  const ddd = digitos.slice(0, 2);

  if (digitos.length === 0) return "";
  if (digitos.length <= 2) return `(${digitos}`;
  if (digitos.length <= 6) return `(${ddd}) ${digitos.slice(2)}`;
  if (digitos.length <= 10) {
    return `(${ddd}) ${digitos.slice(2, 6)}-${digitos.slice(6)}`;
  }
  return `(${ddd}) ${digitos.slice(2, 7)}-${digitos.slice(7)}`;
}

export function validarPedido(dados: DadosPedido): ErrosPedido {
  const erros: ErrosPedido = {};

  const nome = dados.nome.trim();
  if (!nome) {
    erros.nome = "Informe seu nome.";
  } else if (nome.length < 3) {
    erros.nome = "O nome precisa ter pelo menos 3 letras.";
  }

  const telefone = apenasDigitos(dados.telefone);
  if (!telefone) {
    erros.telefone = "Informe seu telefone.";
  } else if (!REGEX_TELEFONE.test(telefone)) {
    erros.telefone = "Informe um telefone com DDD, como (21) 98765-4321.";
  }

  const email = dados.email.trim();
  if (!email) {
    erros.email = "Informe seu e-mail.";
  } else if (!REGEX_EMAIL.test(email)) {
    erros.email = "Informe um e-mail válido, como nome@email.com.";
  }

  const endereco = dados.endereco.trim();
  if (!endereco) {
    erros.endereco = "Informe o endereço de entrega.";
  } else if (endereco.length < 10) {
    erros.endereco = "Informe rua, número e bairro.";
  }

  return erros;
}
