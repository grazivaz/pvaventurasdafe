import type { Devocional } from "@/lib/devocional/conteudo/devocionais";
import { citacao } from "@/lib/devocional/biblia";
import { obraDe } from "@/lib/devocional/obras";
import Arte from "./Arte";
import Compartilhar from "./Compartilhar";
import Ouvir from "./Ouvir";
import { Guardar } from "./Pessoal";

/** Um devocional completo. Usado em Hoje, nos outros dias e na amostra grátis. */
export default function LeituraDoDia({
  dia, numero, saudacao, nivel = "h2", amostra,
}: {
  dia: Devocional;
  numero: number;
  saudacao: string;
  nivel?: "h1" | "h2";
  amostra?: boolean;
}) {
  const Titulo = nivel;
  const verso = citacao(dia.ref);
  const obra = obraDe(dia.arte);
  return (
    <article>
      <Arte tema={dia.arte} forma="arco" legenda urgente />
      <div className="coluna">
        <Titulo className="titulo-dia">{dia.titulo}</Titulo>
        <blockquote className="verso">
          <p>{verso}</p>
          <cite>{dia.ref}</cite>
        </blockquote>
        <Ouvir
          rotulo="Ouvir o devocional"
          texto={[dia.titulo, verso, dia.ref.replace(":", ", versículo "), ...dia.reflexao, "Gesto de hoje.", dia.gesto, "Oração.", dia.oracao]}
        />
        <div className="leitura">
          {dia.reflexao.map((p) => <p key={p}>{p}</p>)}
        </div>
      </div>
      <section className="gesto">
        <div className="coluna">
          <h3>Gesto de hoje</h3>
          <p>{dia.gesto}</p>
        </div>
      </section>
      <section className="oracao-dia">
        <div className="coluna">
          <h3>Vamos orar</h3>
          <p>{dia.oracao}</p>
        </div>
      </section>
      <div className="coluna">
        <div className="acoes">
          <Compartilhar
            texto={verso} referencia={dia.ref} saudacao={saudacao}
            imagem={obra && `/devocional/arte/${obra.arquivo}`} foco={obra?.foco}
          />
          {!amostra && <Guardar item={{ titulo: dia.titulo, tipo: "Devocional", href: `/devocional/app/dia/${numero}` }} />}
        </div>
      </div>
    </article>
  );
}
