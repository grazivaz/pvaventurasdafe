import type { Metadata } from "next";
import Link from "next/link";
import Arte from "@/components/devocional/Arte";
import { exigirAcesso } from "@/lib/devocional/acesso";
import { passagens } from "@/lib/devocional/conteudo/passagens";

export const metadata: Metadata = { title: "Bíblia explicada" };

export default async function Biblia() {
  await exigirAcesso();
  return (
    <>
      <header className="topo"><div className="coluna"><h1>Bíblia explicada</h1><p>Os trechos mais queridos, com palavras simples.</p></div></header>
      <div className="coluna">
        <ul className="lista">
          {passagens.map((p) => (
            <li key={p.slug}>
              <Link href={`/devocional/app/biblia/${p.slug}`}>
                <Arte tema={p.arte} forma="selo" pequena />
                <span><strong>{p.titulo}</strong><small>{p.ref}</small><small>{p.resumo}</small></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
