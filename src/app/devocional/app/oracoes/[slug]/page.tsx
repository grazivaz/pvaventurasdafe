import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icone } from "@/components/devocional/Icones";
import Ouvir from "@/components/devocional/Ouvir";
import { Guardar } from "@/components/devocional/Pessoal";
import { exigirAcesso } from "@/lib/devocional/acesso";
import { linkWhatsapp, marca } from "@/lib/devocional/config";
import { oracoes } from "@/lib/devocional/conteudo/oracoes";

export const metadata: Metadata = { title: "Oração" };

export default async function PaginaOracao({ params }: PageProps<"/devocional/app/oracoes/[slug]">) {
  await exigirAcesso();
  const { slug } = await params;
  const o = oracoes.find((x) => x.slug === slug);
  if (!o) notFound();
  return (
    <article className="folha-azul">
      <div className="coluna">
        <Link className="voltar" href="/devocional/app/oracoes"><Icone nome="voltar" /> Orações</Link>
        <h1>{o.titulo}</h1>
        <Ouvir rotulo="Ouvir a oração" texto={o.texto} />
        <div className="leitura">{o.texto.map((p) => <p key={p}>{p}</p>)}</div>
        <div className="acoes">
          <a className="botao botao-claro" target="_blank" rel="noopener" href={linkWhatsapp(`*${o.titulo}*\n\n${o.texto.join("\n\n")}\n\n${marca.nome}`)}>
            <Icone nome="enviar" /> Mandar no WhatsApp
          </a>
          <Guardar item={{ titulo: o.titulo, tipo: "Oração", href: `/devocional/app/oracoes/${o.slug}` }} />
        </div>
      </div>
    </article>
  );
}
