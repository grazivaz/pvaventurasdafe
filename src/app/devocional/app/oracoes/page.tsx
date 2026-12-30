import type { Metadata } from "next";
import Link from "next/link";
import { Icone } from "@/components/devocional/Icones";
import { SoCatolicas } from "@/components/devocional/Pessoal";
import { exigirAcesso } from "@/lib/devocional/acesso";
import { grupos, oracoes } from "@/lib/devocional/conteudo/oracoes";

export const metadata: Metadata = { title: "Orações" };

export default async function Oracoes() {
  await exigirAcesso();
  return (
    <>
      <header className="topo"><div className="coluna"><h1>Orações</h1><p>Para cada momento, uma conversa com Deus.</p></div></header>
      <div className="coluna">
        {grupos.map((g) => {
          const grupo = (
            <section key={g.id} className="grupo" aria-labelledby={g.id}>
              <h2 id={g.id}>{g.nome}</h2>
              <p>{g.descricao}</p>
              <ul className="lista">
                {oracoes.filter((o) => o.grupo === g.id).map((o) => (
                  <li key={o.slug}>
                    <Link href={`/devocional/app/oracoes/${o.slug}`}><span><strong>{o.titulo}</strong></span><Icone nome="seguir" /></Link>
                  </li>
                ))}
              </ul>
            </section>
          );
          return g.id === "catolicas" ? <SoCatolicas key={g.id}>{grupo}</SoCatolicas> : grupo;
        })}
      </div>
    </>
  );
}
