import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import FormEntrar from "@/components/devocional/FormEntrar";
import TamanhoLetra from "@/components/devocional/TamanhoLetra";
import { codigoAtual } from "@/lib/devocional/acesso";
import { linkWhatsapp, marca } from "@/lib/devocional/config";

export const metadata: Metadata = { title: "Entrar", robots: { index: false }, referrer: "no-referrer" };

export default async function Entrar({ searchParams }: PageProps<"/devocional/entrar">) {
  const { c } = await searchParams;
  if (!c && (await codigoAtual())) redirect("/devocional/app");
  return (
    <main className="entrar">
      <div className="barra"><Link href="/devocional" className="logo">{marca.nome}</Link><TamanhoLetra /></div>
      <div className="coluna">
        <h1>Que alegria ter você aqui</h1>
        <p>{c ? "Seu código já está preenchido. É só tocar no botão." : "Digite o código que você recebeu depois da compra."}</p>
        <FormEntrar codigo={typeof c === "string" ? c.slice(0, 20) : ""} />
        <p className="miudo">Você só precisa fazer isso uma vez neste aparelho.</p>
        {marca.whatsapp && (
          <a className="botao botao-claro" href={linkWhatsapp("Olá! Preciso de ajuda para entrar no devocional.", marca.whatsapp)}>
            Pedir ajuda no WhatsApp
          </a>
        )}
        <p><Link href="/devocional">Ainda não tenho código</Link></p>
      </div>
    </main>
  );
}
