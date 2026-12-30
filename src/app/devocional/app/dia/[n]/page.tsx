import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icone } from "@/components/devocional/Icones";
import LeituraDoDia from "@/components/devocional/LeituraDoDia";
import { exigirAcesso } from "@/lib/devocional/acesso";
import { devocionais } from "@/lib/devocional/conteudo/devocionais";
import { hoje } from "@/lib/devocional/dia";

export const metadata: Metadata = { title: "Devocional" };

export default async function Dia({ params }: PageProps<"/devocional/app/dia/[n]">) {
  await exigirAcesso();
  const { n } = await params;
  const dia = /^\d{1,4}$/.test(n) ? devocionais[Number(n) - 1] : undefined;
  if (!dia) notFound();
  return (
    <>
      <div className="coluna"><Link className="voltar" href="/devocional/app/dias"><Icone nome="voltar" /> Todos os devocionais</Link></div>
      <LeituraDoDia dia={dia} numero={Number(n)} saudacao={hoje().saudacao} nivel="h1" />
    </>
  );
}
