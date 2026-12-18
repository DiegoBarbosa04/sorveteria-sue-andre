import { Star } from "lucide-react";
import type { Sabor } from "../types";
import "./Hero.css";

const SABOR_DA_SEMANA_ID = 7;

interface HeroProps {
  sabores: Sabor[];
}

function Hero({ sabores }: HeroProps) {
  const saborDaSemana = sabores.find(
    (sabor) => sabor.id === SABOR_DA_SEMANA_ID && sabor.disponivel,
  );

  return (
    <section id="inicio" className="hero" aria-labelledby="hero-titulo">
      <div className="container hero__conteudo">
        <div className="hero__texto">
          <h1 id="hero-titulo">Bem-vindo à Sorveteria Sue Andre!</h1>
          <p className="hero__descricao">
            Frutas frescas, chocolate de verdade e receitas da casa. Escolha
            seus sabores e monte o pote do seu jeito.
          </p>
          <a href="#monte-seu-pote" className="botao hero__botao">
            Fazer pedido
          </a>
        </div>

        {saborDaSemana && (
          <article
            className="hero__destaque"
            aria-labelledby="sabor-semana-nome"
          >
            <p className="hero__selo">
              <Star size={16} aria-hidden="true" />
              Sabor da semana
            </p>
            <img
              className="hero__imagem"
              src={`${saborDaSemana.imagem}`}
              alt={`Sorvete de ${saborDaSemana.nome}`}
            />
            <div className="hero__destaque-texto">
              <h2 id="sabor-semana-nome" className="hero__destaque-nome">
                {saborDaSemana.nome}
              </h2>
              <p>{saborDaSemana.descricao}</p>
            </div>
          </article>
        )}
      </div>
    </section>
  );
}

export default Hero;
