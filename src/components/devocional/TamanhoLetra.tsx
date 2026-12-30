"use client";

import { useEffect } from "react";
import { useGuardado } from "./guardado";

const ESCALAS = [1, 1.15, 1.3, 1.5];

export default function TamanhoLetra() {
  const [escala, setEscala] = useGuardado("escala");
  const i = Math.max(0, ESCALAS.indexOf(escala));

  useEffect(() => {
    document.querySelector<HTMLElement>(".bdf")?.style.setProperty("--escala", String(ESCALAS[i]));
  }, [i]);

  return (
    <div className="letra" role="group" aria-label="Tamanho da letra">
      <button type="button" disabled={i === 0} onClick={() => setEscala(ESCALAS[i - 1])} aria-label="Diminuir a letra">
        A<span aria-hidden="true">−</span>
      </button>
      <button type="button" disabled={i === ESCALAS.length - 1} onClick={() => setEscala(ESCALAS[i + 1])} aria-label="Aumentar a letra">
        A<span aria-hidden="true">+</span>
      </button>
    </div>
  );
}
