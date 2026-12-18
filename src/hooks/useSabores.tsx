import { useEffect, useState } from "react";
import type { Sabor } from "../types";

export function useSabores() {
  const [sabores, setSabores] = useState<Sabor[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    async function carregarSabores() {
      try {
        const resposta = await fetch(`sabores.json`);

        if (!resposta.ok) {
          throw new Error(`Erro ${resposta.status} ao carregar sabores`);
        }

        const dados: Sabor[] = await resposta.json();
        setSabores(dados);
      } catch {
        setErro(
          "Não foi possível carregar os sabores. Tente novamente mais tarde.",
        );
      } finally {
        setCarregando(false);
      }
    }

    carregarSabores();
  }, []);

  return { sabores, carregando, erro };
}
