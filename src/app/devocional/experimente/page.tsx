import type { Metadata } from "next";
import Link from "next/link";
import LeituraDoDia from "@/components/devocional/LeituraDoDia";
import TamanhoLetra from "@/components/devocional/TamanhoLetra";
import { marca } from "@/lib/devocional/config";
import { devocionais } from "@/lib/devocional/conteudo/devocionais";
import { hoje } from "@/lib/devocional/dia";

export const metadata: Metadata = { title: "Experimente um dia" };
export const dynamic = "force-dynamic"; // a saudação depende da hora

const AMOSTRA = devocionais.findIndex((d) => d.ref === "Isaías 46:4");

export default function Experimente() {
  return (
    <main>
      <div className="barra"><Link href="/devocional" className="logo">{marca.nome}</Link><TamanhoLetra /></div>
      <header className="topo"><div className="coluna"><p>Um devocional completo, de presente para você.</p></div></header>
      <LeituraDoDia dia={devocionais[AMOSTRA]} numero={AMOSTRA + 1} saudacao={hoje().saudacao} nivel="h1" amostra />
      <div className="coluna convite-final">
        <h2>Quer um destes todos os dias?</h2>
        <Link className="botao botao-azul botao-largo" href="/devocional#comprar">Quero o meu {marca.nome}</Link>
      </div>
    </main>
  );
}
