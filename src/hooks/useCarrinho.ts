import { useEffect, useState } from "react";
import type { ItemCarrinho } from "../types";
import { calcularTotalCarrinho } from "../utils/carrinho";

const CHAVE_STORAGE = "sue-andre:carrinho";

function lerCarrinhoSalvo(): ItemCarrinho[] {
  try {
    const salvo = localStorage.getItem(CHAVE_STORAGE);
    if (!salvo) return [];

    const dados: unknown = JSON.parse(salvo);
    return Array.isArray(dados) ? (dados as ItemCarrinho[]) : [];
  } catch {
    return [];
  }
}

export function useCarrinho() {
  const [itens, setItens] = useState<ItemCarrinho[]>(lerCarrinhoSalvo);

  useEffect(() => {
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(itens));
  }, [itens]);

  function adicionarItem(item: ItemCarrinho) {
    setItens((itensAtuais) => [...itensAtuais, item]);
  }

  function removerItem(id: string) {
    setItens((itensAtuais) => itensAtuais.filter((item) => item.id !== id));
  }

  function limparCarrinho() {
    setItens([]);
  }

  return {
    itens,
    total: calcularTotalCarrinho(itens),
    adicionarItem,
    removerItem,
    limparCarrinho,
  };
}
