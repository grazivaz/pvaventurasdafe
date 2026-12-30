import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Arte from "@/components/devocional/Arte";
import { Icone } from "@/components/devocional/Icones";
import Ouvir from "@/components/devocional/Ouvir";
import { Guardar } from "@/components/devocional/Pessoal";
import { exigirAcesso } from "@/lib/devocional/acesso";
import { citacao } from "@/lib/devocional/biblia";
import { personagens } from "@/lib/devocional/conteudo/personagens";

export const metadata: Metadata = { title: "História" };

export default async function Historia({ params }: PageProps<"/devocional/app/historias/[slug]">) {
  await exigirAcesso();
  const { slug } = await params;
  const i = personagens.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = personagens[i];
  const outra = personagens[(i + 1) % personagens.length];
  return (
    <article>
      <div className="coluna"><Link className="voltar" href="/devocional/app/historias"><Icone nome="voltar" /> Histórias</Link></div>
      <Arte tema={p.arte} forma="arco" legenda urgente />
      <div className="coluna">
        <h1 className="titulo-dia">{p.nome}</h1>
        <p className="chamada">{p.chamada}</p>
        <Ouvir rotulo="Ouvir a história" texto={[p.nome, ...p.historia, "O que aprendemos.", p.licao, "Para conversar com Deus.", p.pergunta]} />
        <div className="leitura">{p.historia.map((t) => <p key={t}>{t}</p>)}</div>
        <blockquote className="verso"><p>{citacao(p.ref)}</p><cite>{p.ref}</cite></blockquote>
      </div>
      <section className="gesto"><div className="coluna"><h2>O que aprendemos</h2><p>{p.licao}</p></div></section>
      <section className="oracao-dia"><div className="coluna"><h2>Para conversar com Deus</h2><p>{p.pergunta}</p></div></section>
      <div className="coluna">
        <p className="miudo">Leia na sua Bíblia: {p.onde}</p>
        <div className="acoes">
          <Guardar item={{ titulo: p.nome, tipo: "História", href: `/devocional/app/historias/${p.slug}` }} />
          <Link className="botao botao-claro" href={`/devocional/app/historias/${outra.slug}`}>Próxima: {outra.nome}</Link>
        </div>
      </div>
    </article>
  );
}
