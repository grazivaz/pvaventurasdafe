import type { Metadata } from "next";
import Link from "next/link";
import Navegacao from "@/components/devocional/Navegacao";
import TamanhoLetra from "@/components/devocional/TamanhoLetra";
import { marca } from "@/lib/devocional/config";

export const metadata: Metadata = { robots: { index: false } };

// O acesso é conferido em cada página com exigirAcesso(), e não aqui: o layout
// não é refeito quando se navega entre as páginas.
export default function AppLayout({ children }: LayoutProps<"/devocional/app">) {
  return (
    <div className="app">
      <div className="barra">
        <Link href="/devocional/app" className="logo">{marca.nome}</Link>
        <TamanhoLetra />
      </div>
      <main>{children}</main>
      <Navegacao />
    </div>
  );
}
