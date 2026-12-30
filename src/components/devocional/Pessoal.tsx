"use client";

import { useState } from "react";
import { Icone } from "./Icones";
import { useGuardado, useNoAparelho, type Favorito } from "./guardado";

export function Saudacao({ base }: { base: string }) {
  const [nome] = useGuardado("nome");
  return <h1>{nome ? `${base}, ${nome}` : `${base}!`}</h1>;
}

/** Aparece só na primeira visita. Pode ser pulado. */
export function BoasVindas() {
  const pronto = useNoAparelho();
  const [apresentada, setApresentada] = useGuardado("apresentada");
  const [, setNome] = useGuardado("nome");
  const [, setCatolicas] = useGuardado("catolicas");
  if (!pronto || apresentada) return null;
  return (
    <form
      className="bloco boas-vindas"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        setNome(String(f.get("nome") ?? "").trim().slice(0, 30));
        setCatolicas(f.get("catolicas") === "sim");
        setApresentada(true);
      }}
    >
      <h2>Que bom que você chegou!</h2>
      <label htmlFor="bv-nome">Como você gosta de ser chamada?</label>
      <input id="bv-nome" name="nome" autoComplete="given-name" maxLength={30} placeholder="Seu nome ou apelido" />
      <fieldset>
        <legend>Quer ver também as orações católicas, como a Ave Maria?</legend>
        <label className="escolha"><input type="radio" name="catolicas" value="sim" /> Sim, quero</label>
        <label className="escolha"><input type="radio" name="catolicas" value="nao" defaultChecked /> Agora não</label>
      </fieldset>
      <button className="botao botao-azul">Começar</button>
      <p className="miudo">Você pode mudar isso depois, em Cantinho.</p>
    </form>
  );
}

export function Guardar({ item }: { item: Favorito }) {
  const [favoritos, setFavoritos] = useGuardado("favoritos");
  const guardado = favoritos.some((f) => f.href === item.href);
  return (
    <button
      type="button" className="botao botao-claro" aria-pressed={guardado}
      onClick={() => setFavoritos((l) => (l.some((f) => f.href === item.href) ? l.filter((f) => f.href !== item.href) : [item, ...l]))}
    >
      <Icone nome="coracao" cheio={guardado} />
      {guardado ? "Guardado" : "Guardar"}
    </button>
  );
}

export function FizHoje({ dia }: { dia: string }) {
  const [dias, setDias] = useGuardado("dias");
  const feito = dias.includes(dia);
  const n = dias.length;
  return (
    <div className="fiz">
      <button
        type="button" className="botao botao-azul botao-largo" aria-pressed={feito}
        onClick={() => setDias((l) => (l.includes(dia) ? l.filter((d) => d !== dia) : [...l, dia]))}
      >
        <Icone nome="certo" />
        {feito ? "Momento de hoje feito" : "Fiz meu momento com Deus"}
      </button>
      <p role="status">{feito ? (n === 1 ? "Seu primeiro dia com Deus aqui. Até amanhã!" : `Você já marcou ${n} dias com Deus. Até amanhã!`) : ""}</p>
    </div>
  );
}

/** Mostra os filhos só para quem pediu as orações católicas; senão, um convite discreto. */
export function SoCatolicas({ children }: { children: React.ReactNode }) {
  const [catolicas, setCatolicas] = useGuardado("catolicas");
  if (catolicas) return <>{children}</>;
  return (
    <section className="grupo">
      <button type="button" className="botao botao-claro" onClick={() => setCatolicas(true)}>
        Mostrar também as orações católicas
      </button>
    </section>
  );
}

export function CopiarTexto({ texto, rotulo }: { texto: string; rotulo: string }) {
  const [estado, setEstado] = useState("");
  return (
    <>
      <button
        type="button" className="botao botao-claro"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(texto);
            setEstado("Copiado!");
          } catch {
            setEstado("Não consegui copiar. Segure o dedo sobre o texto para selecionar.");
          }
        }}
      >
        {rotulo}
      </button>
      <span role="status">{estado}</span>
    </>
  );
}
