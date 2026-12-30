"use client";

import { useEffect, useRef, useState } from "react";
import { Icone } from "./Icones";

/** Frases curtas: o Chrome interrompe falas longas depois de uns 15 segundos. */
function emFrases(texto: string[]): string[] {
  return texto
    .flatMap((p) => p.replace(/SENHOR/g, "Senhor").replace(/[“”‘]/g, "").match(/[^.!?;:]+[.!?;:]*\s*/g) ?? [])
    .map((f) => f.trim())
    .filter((f) => /\p{L}/u.test(f));
}

function vozBrasileira(): SpeechSynthesisVoice | undefined {
  const vozes = speechSynthesis.getVoices();
  const pt = vozes.filter((v) => /^pt[-_]?br/i.test(v.lang));
  return pt.find((v) => /google|natural|francisca|luciana|maria/i.test(v.name)) ?? pt[0] ?? vozes.find((v) => /^pt/i.test(v.lang));
}

export default function Ouvir({ texto, rotulo = "Ouvir" }: { texto: string[]; rotulo?: string }) {
  const [lendo, setLendo] = useState(false);
  const [aviso, setAviso] = useState("");
  const vez = useRef(0);
  const posicao = useRef(0);

  useEffect(() => {
    // Em alguns aparelhos a lista de vozes só carrega depois do primeiro pedido.
    if ("speechSynthesis" in window) speechSynthesis.getVoices();
    const contador = vez;
    return () => {
      contador.current++;
      if ("speechSynthesis" in window) speechSynthesis.cancel();
    };
  }, []);

  function parar() {
    vez.current++;
    speechSynthesis.cancel();
    setLendo(false);
  }

  function ler() {
    if (!("speechSynthesis" in window)) {
      setAviso("Este navegador não consegue ler em voz alta. Abra o aplicativo pelo Chrome ou pelo Safari.");
      return;
    }
    const frases = emFrases(texto);
    const minha = ++vez.current;
    speechSynthesis.cancel();
    setAviso("");
    setLendo(true);
    if (posicao.current >= frases.length) posicao.current = 0;

    const proxima = () => {
      if (minha !== vez.current) return;
      if (posicao.current >= frases.length) {
        posicao.current = 0;
        setLendo(false);
        return;
      }
      const fala = new SpeechSynthesisUtterance(frases[posicao.current]);
      fala.lang = "pt-BR";
      const voz = vozBrasileira();
      if (voz) fala.voice = voz;
      fala.rate = 0.88;
      fala.onend = () => {
        if (minha !== vez.current) return;
        posicao.current++;
        proxima();
      };
      fala.onerror = () => {
        if (minha !== vez.current) return;
        vez.current++;
        setLendo(false);
        setAviso("Não consegui ler em voz alta agora. Toque de novo ou tente pelo Chrome ou Safari.");
      };
      speechSynthesis.speak(fala);
    };
    proxima();
  }

  return (
    <div className="ouvir">
      <button type="button" className="botao botao-ipe" onClick={lendo ? parar : ler}>
        <Icone nome={lendo ? "parar" : "som"} />
        {lendo ? "Parar a leitura" : rotulo}
      </button>
      <p role="status" className="aviso">{aviso}</p>
    </div>
  );
}
