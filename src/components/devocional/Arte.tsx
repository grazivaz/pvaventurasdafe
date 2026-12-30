import Image from "next/image";
import { obraDe } from "@/lib/devocional/obras";

/** A pintura do tema. Sem pintura cadastrada, mostra um painel de azulejos. */
export default function Arte({
  tema, forma = "quadro", legenda, urgente, pequena,
}: {
  tema: string;
  forma?: "arco" | "quadro" | "selo" | "faixa";
  legenda?: boolean;
  urgente?: boolean;
  pequena?: boolean;
}) {
  const obra = obraDe(tema);
  if (!obra) return <div className={`arte arte-${forma} azulejos`} aria-hidden="true" />;
  const pasta = pequena ? "/devocional/arte/p/" : "/devocional/arte/";
  const imagem = (
    <div className={`arte arte-${forma}`}>
      <Image
        // As pinturas já são gravadas no tamanho e na compressão certos.
        unoptimized
        src={pasta + obra.arquivo} width={obra.largura} height={obra.altura}
        alt={pequena ? "" : obra.alt} loading={urgente ? "eager" : "lazy"}
        fetchPriority={urgente ? "high" : undefined}
        style={{ objectPosition: obra.foco ?? "50% 40%" }}
      />
    </div>
  );
  if (!legenda) return imagem;
  return (
    <figure className="figura">
      {imagem}
      <figcaption>
        {obra.titulo}, de {obra.autor}
      </figcaption>
    </figure>
  );
}
