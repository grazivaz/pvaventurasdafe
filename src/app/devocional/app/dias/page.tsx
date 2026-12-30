import type { Metadata } from "next";
import Link from "next/link";
import Arte from "@/components/devocional/Arte";
import { exigirAcesso } from "@/lib/devocional/acesso";
import { devocionais } from "@/lib/devocional/conteudo/devocionais";
import { hoje } from "@/lib/devocional/dia";

export const metadata: Metadata = { title: "Todos os devocionais" };

export default async function Dias() {
  await exigirAcesso();
  const { numero } = hoje();
  return (
    <>
      <header className="topo"><div className="coluna"><h1>Todos os devocionais</h1><p>Leia na ordem que quiser.</p></div></header>
      <div className="coluna">
        <ul className="lista">
          {devocionais.map((d, i) => (
            <li key={d.titulo}>
              <Link href={`/devocional/app/dia/${i + 1}`}>
                <Arte tema={d.arte} forma="selo" pequena />
                <span><strong>{d.titulo}</strong><small>{d.ref}{i + 1 === numero && ", o de hoje"}</small></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
