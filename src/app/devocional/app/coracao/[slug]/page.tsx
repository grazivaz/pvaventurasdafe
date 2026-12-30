import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icone } from "@/components/devocional/Icones";
import Ouvir from "@/components/devocional/Ouvir";
import { exigirAcesso } from "@/lib/devocional/acesso";
import { citacao } from "@/lib/devocional/biblia";
import { oracoes } from "@/lib/devocional/conteudo/oracoes";
import { passagens } from "@/lib/devocional/conteudo/passagens";
import { sentimentos } from "@/lib/devocional/conteudo/sentimentos";

export const metadata: Metadata = { title: "Como está seu coração" };

export default async function Coracao({ params }: PageProps<"/devocional/app/coracao/[slug]">) {
  await exigirAcesso();
  const { slug } = await params;
  const s = sentimentos.find((x) => x.slug === slug);
  if (!s) notFound();
  const oracao = oracoes.find((o) => o.slug === s.oracao);
  const passagem = passagens.find((p) => p.slug === s.passagem);
  const verso = citacao(s.ref);
  return (
    <article className="coluna pagina-coracao">
      <Link className="voltar" href="/devocional/app"><Icone nome="voltar" /> Hoje</Link>
      <h1 className="titulo-dia">{s.nome}</h1>
      <p className="chamada">{s.frase}</p>
      <blockquote className="verso"><p>{verso}</p><cite>{s.ref}</cite></blockquote>
      <Ouvir texto={[verso, s.palavra]} />
      <div className="leitura"><p>{s.palavra}</p></div>
      {s.apoio && (
        <aside className="apoio">
          <h2>Quer conversar com alguém agora?</h2>
          <p>O CVV atende de graça, 24 horas por dia, com sigilo.</p>
          <a className="botao botao-azul" href="tel:188">Ligar para o 188</a>
        </aside>
      )}
      <ul className="lista">
        {oracao && <li><Link href={`/devocional/app/oracoes/${oracao.slug}`}><span><small>Uma oração</small><strong>{oracao.titulo}</strong></span><Icone nome="seguir" /></Link></li>}
        {passagem && <li><Link href={`/devocional/app/biblia/${passagem.slug}`}><span><small>Uma passagem</small><strong>{passagem.titulo}</strong></span><Icone nome="seguir" /></Link></li>}
      </ul>
    </article>
  );
}
