"use client";

import Link from "next/link";
import { useState } from "react";
import { Icone } from "./Icones";
import { useGuardado } from "./guardado";

const novoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const dataCurta = (d: string) => new Date(d).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });

export function Caderninho() {
  const [pedidos, setPedidos] = useGuardado("pedidos");
  const [texto, setTexto] = useState("");
  const [apagado, setApagado] = useState<(typeof pedidos)[number] | null>(null);
  const abertos = pedidos.filter((p) => !p.atendido);
  const atendidos = pedidos.filter((p) => p.atendido);

  const linha = (p: (typeof pedidos)[number]) => (
    <li key={p.id}>
      <p>{p.texto}</p>
      <small>{dataCurta(p.data)}</small>
      <div className="acoes">
        <button type="button" className="botao botao-claro" onClick={() => setPedidos((l) => l.map((x) => (x.id === p.id ? { ...x, atendido: !x.atendido } : x)))}>
          {p.atendido ? "Voltar para os pedidos" : "Deus respondeu"}
        </button>
        <button type="button" className="botao botao-claro" onClick={() => { setApagado(p); setPedidos((l) => l.filter((x) => x.id !== p.id)); }}>
          Apagar
        </button>
      </div>
    </li>
  );

  return (
    <section className="bloco" aria-labelledby="cad">
      <h2 id="cad">Caderninho de oração</h2>
      <p>Escreva por quem ou pelo que você está orando. Só você vê: fica guardado neste aparelho.</p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const t = texto.trim();
          if (!t) return;
          setPedidos((l) => [{ id: novoId(), texto: t, data: new Date().toISOString() }, ...l]);
          setTexto("");
        }}
      >
        <label htmlFor="pedido">Meu pedido ou agradecimento</label>
        <textarea id="pedido" rows={3} maxLength={600} value={texto} onChange={(e) => setTexto(e.target.value)} />
        <button className="botao botao-azul">Guardar no caderninho</button>
      </form>
      <div role="status">
        {apagado && (
          <p className="desfazer">
            Pedido apagado.{" "}
            <button type="button" onClick={() => { setPedidos((l) => [apagado, ...l]); setApagado(null); }}>Desfazer</button>
          </p>
        )}
      </div>
      {abertos.length > 0 && <ul className="pedidos">{abertos.map(linha)}</ul>}
      {atendidos.length > 0 && (
        <>
          <h3>Orações respondidas</h3>
          <ul className="pedidos">{atendidos.map(linha)}</ul>
        </>
      )}
    </section>
  );
}

export function Favoritos() {
  const [favoritos] = useGuardado("favoritos");
  return (
    <section aria-labelledby="fav">
      <h2 id="fav">O que você guardou</h2>
      {favoritos.length === 0 ? (
        <p>Quando gostar de uma oração ou história, toque em “Guardar”. Ela aparece aqui.</p>
      ) : (
        <ul className="lista">
          {favoritos.map((f) => (
            <li key={f.href}>
              <Link href={f.href}>
                <span><strong>{f.titulo}</strong><small>{f.tipo}</small></span>
                <Icone nome="seguir" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function Preferencias() {
  const [nome, setNome] = useGuardado("nome");
  const [catolicas, setCatolicas] = useGuardado("catolicas");
  const [dias] = useGuardado("dias");
  return (
    <section aria-labelledby="pref">
      <h2 id="pref">Do seu jeito</h2>
      {dias.length > 0 && <p>Dias que você marcou com Deus: <strong>{dias.length}</strong></p>}
      <label htmlFor="nome">Como você gosta de ser chamada</label>
      <input id="nome" value={nome} maxLength={30} autoComplete="given-name" onChange={(e) => setNome(e.target.value)} />
      <label className="escolha">
        <input type="checkbox" checked={catolicas} onChange={(e) => setCatolicas(e.target.checked)} />
        Mostrar as orações católicas
      </label>
    </section>
  );
}
