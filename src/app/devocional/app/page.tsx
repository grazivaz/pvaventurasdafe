import Link from "next/link";
import { Icone } from "@/components/devocional/Icones";
import LeituraDoDia from "@/components/devocional/LeituraDoDia";
import { BoasVindas, FizHoje, Saudacao } from "@/components/devocional/Pessoal";
import { exigirAcesso } from "@/lib/devocional/acesso";
import { devocionais } from "@/lib/devocional/conteudo/devocionais";
import { sentimentos } from "@/lib/devocional/conteudo/sentimentos";
import { hoje } from "@/lib/devocional/dia";

export default async function Hoje() {
  await exigirAcesso();
  const h = hoje();
  return (
    <>
      <header className="topo">
        <div className="coluna">
          <Saudacao base={h.saudacao} />
          <p>{h.porExtenso}</p>
        </div>
      </header>
      <div className="coluna"><BoasVindas /></div>
      <LeituraDoDia dia={devocionais[h.numero - 1]} numero={h.numero} saudacao={h.saudacao} />
      <div className="coluna">
        <FizHoje dia={h.iso} />
        <section className="humor" aria-labelledby="humor">
          <h2 id="humor">Como está seu coração hoje?</h2>
          <ul>
            {sentimentos.map((s) => (
              <li key={s.slug}><Link href={`/devocional/app/coracao/${s.slug}`}>{s.nome}</Link></li>
            ))}
          </ul>
        </section>
        <ul className="lista">
          <li><Link href="/devocional/app/dias"><span><strong>Todos os devocionais</strong><small>Reveja os que mais gostou</small></span><Icone nome="seguir" /></Link></li>
        </ul>
      </div>
    </>
  );
}
