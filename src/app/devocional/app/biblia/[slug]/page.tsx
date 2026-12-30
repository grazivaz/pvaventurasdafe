import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Arte from "@/components/devocional/Arte";
import { Icone } from "@/components/devocional/Icones";
import Ouvir from "@/components/devocional/Ouvir";
import { Guardar } from "@/components/devocional/Pessoal";
import { exigirAcesso } from "@/lib/devocional/acesso";
import { versos } from "@/lib/devocional/biblia";
import { passagens } from "@/lib/devocional/conteudo/passagens";

export const metadata: Metadata = { title: "Passagem explicada" };

export default async function PaginaPassagem({ params }: PageProps<"/devocional/app/biblia/[slug]">) {
  await exigirAcesso();
  const { slug } = await params;
  const p = passagens.find((x) => x.slug === slug);
  if (!p) notFound();
  const texto = versos(p.ref);
  return (
    <article>
      <div className="coluna"><Link className="voltar" href="/devocional/app/biblia"><Icone nome="voltar" /> Bíblia explicada</Link></div>
      <Arte tema={p.arte} forma="faixa" legenda urgente />
      <div className="coluna">
        <h1 className="titulo-dia">{p.titulo}</h1>
        <p className="chamada">{p.ref}</p>
        <Ouvir rotulo="Ouvir a passagem" texto={texto.map((v) => v.t)} />
        <div className="leitura escritura">
          {texto.map((v) => <p key={v.n}><sup>{v.n}</sup>{v.t}</p>)}
        </div>
      </div>
      <section className="explicacao">
        <div className="coluna">
          <h2>Entendendo juntas</h2>
          <p>{p.contexto}</p>
          <Ouvir rotulo="Ouvir a explicação" texto={[p.contexto, ...p.explicacao.flatMap((e) => [`${e.trecho}.`, e.texto])]} />
          <dl>
            {p.explicacao.map((e) => <div key={e.trecho}><dt>{e.trecho}</dt><dd>{e.texto}</dd></div>)}
          </dl>
        </div>
      </section>
      <section className="gesto"><div className="coluna"><h2>Para viver hoje</h2><p>{p.paraHoje}</p></div></section>
      <div className="coluna"><div className="acoes">
        <Guardar item={{ titulo: p.titulo, tipo: p.ref, href: `/devocional/app/biblia/${p.slug}` }} />
      </div></div>
    </article>
  );
}
