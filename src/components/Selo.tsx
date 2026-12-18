import { Ban, CandyOff, Leaf } from "lucide-react";
import "./Selo.css";

type VarianteSelo = "vegano" | "zero-acucar" | "esgotado";

const ICONES = {
  vegano: Leaf,
  "zero-acucar": CandyOff,
  esgotado: Ban,
};

interface SeloProps {
  variante: VarianteSelo;
  texto: string;
}

function Selo({ variante, texto }: SeloProps) {
  const Icone = ICONES[variante];

  return (
    <span className={`selo selo--${variante}`}>
      <Icone size={14} aria-hidden="true" />
      {texto}
    </span>
  );
}

export default Selo;
