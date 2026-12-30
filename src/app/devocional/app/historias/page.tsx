import type { Metadata } from "next";
import Link from "next/link";
import Arte from "@/components/devocional/Arte";
import { exigirAcesso } from "@/lib/devocional/acesso";
import { personagens } from "@/lib/devocional/conteudo/personagens";

export const metadata: Metadata = { title: "Histórias da Bíblia" };

export default async function Historias() {
  await exigirAcesso();
  return (
    <>
      <header className="topo"><div className="coluna"><h1>Histórias da Bíblia</h1><p>Gente como nós, que caminhou com Deus.</p></div></header>
      <ul className="galeria">
        {personagens.map((p, i) => (
          <li key={p.slug}>
            <Link href={`/devocional/app/historias/${p.slug}`}>
              <Arte tema={p.arte} forma="quadro" urgente={i < 2} />
              <strong>{p.nome}</strong>
              <span>{p.chamada}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
