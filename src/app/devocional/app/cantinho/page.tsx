import type { Metadata } from "next";
import Link from "next/link";
import { Caderninho, Favoritos, Preferencias } from "@/components/devocional/Cantinho";
import { Icone } from "@/components/devocional/Icones";
import { exigirAcesso } from "@/lib/devocional/acesso";
import { linkWhatsapp, marca } from "@/lib/devocional/config";
import { sair } from "../../acoes";

export const metadata: Metadata = { title: "Meu cantinho" };

export default async function Cantinho() {
  const codigo = await exigirAcesso();
  return (
    <>
      <header className="topo"><div className="coluna"><h1>Meu cantinho</h1><p>Suas orações e o que você guardou.</p></div></header>
      <div className="coluna cantinho">
        <Caderninho />
        <Favoritos />
        <Preferencias />
        <section>
          <h2>Ajuda</h2>
          <ul className="lista">
            <li><Link href="/devocional/app/instalar"><span><strong>Colocar o app na tela do celular</strong><small>Passo a passo</small></span><Icone nome="seguir" /></Link></li>
            {marca.whatsapp && (
              <li><a href={linkWhatsapp("Olá! Preciso de ajuda com o devocional.", marca.whatsapp)}><span><strong>Falar com a gente</strong><small>Pelo WhatsApp</small></span><Icone nome="seguir" /></a></li>
            )}
            <li><Link href="/devocional/creditos"><span><strong>Créditos</strong><small>Pinturas e texto bíblico</small></span><Icone nome="seguir" /></Link></li>
          </ul>
          <p>Seu código de acesso: <strong className="codigo">{codigo}</strong></p>
          <p className="miudo">Anote este código. Você vai precisar dele se trocar de celular.</p>
          <form action={sair}><button className="botao botao-claro">Sair deste aparelho</button></form>
        </section>
      </div>
    </>
  );
}
