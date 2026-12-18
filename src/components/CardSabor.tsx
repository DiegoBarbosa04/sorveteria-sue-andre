import type { Sabor } from "../types";
import Selo from "./Selo";
import "./CardSabor.css";

interface CardSaborProps {
  sabor: Sabor;
}

function CardSabor({ sabor }: CardSaborProps) {
  const esgotado = !sabor.disponivel;
  const temSelos = sabor.vegano || sabor.zeroAcucar || esgotado;

  return (
    <article
      className={esgotado ? "card-sabor card-sabor--esgotado" : "card-sabor"}
    >
      <img
        className="card-sabor__imagem"
        src={sabor.imagem}
        alt={`Sorvete de ${sabor.nome}`}
        loading="lazy"
      />

      <div className="card-sabor__conteudo">
        <h3 className="card-sabor__nome">{sabor.nome}</h3>
        <p className="card-sabor__descricao">{sabor.descricao}</p>

        {temSelos && (
          <ul className="card-sabor__selos" aria-label="Características">
            {esgotado && (
              <li>
                <Selo variante="esgotado" texto="Esgotado" />
              </li>
            )}
            {sabor.vegano && (
              <li>
                <Selo variante="vegano" texto="Vegano" />
              </li>
            )}
            {sabor.zeroAcucar && (
              <li>
                <Selo variante="zero-acucar" texto="Zero açúcar" />
              </li>
            )}
          </ul>
        )}
      </div>
    </article>
  );
}

export default CardSabor;
