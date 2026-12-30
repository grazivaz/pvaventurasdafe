import type { Metadata } from "next";
import Link from "next/link";
import { Icone } from "@/components/devocional/Icones";
import { exigirAcesso } from "@/lib/devocional/acesso";
import { marca } from "@/lib/devocional/config";

export const metadata: Metadata = { title: "Colocar na tela do celular" };

export default async function Instalar() {
  const codigo = await exigirAcesso();
  return (
    <div className="coluna instalar">
      <Link className="voltar" href="/devocional/app/cantinho"><Icone nome="voltar" /> Meu cantinho</Link>
      <h1 className="titulo-dia">Colocar o app na tela do celular</h1>
      <p>Assim o {marca.nome} fica junto dos seus outros aplicativos. Se quiser, peça ajuda a alguém da família: leva um minuto.</p>
      <h2>Se o celular é Android</h2>
      <ol>
        <li>Abra esta página pelo <strong>Chrome</strong>.</li>
        <li>Toque nos <strong>três pontinhos</strong>, no alto, à direita.</li>
        <li>Toque em <strong>Adicionar à tela inicial</strong> ou <strong>Instalar app</strong>.</li>
        <li>Confirme. Pronto!</li>
      </ol>
      <h2>Se o celular é iPhone</h2>
      <ol>
        <li>Abra esta página pelo <strong>Safari</strong>.</li>
        <li>Toque no botão de <strong>compartilhar</strong>, o quadradinho com uma seta para cima.</li>
        <li>Desça e toque em <strong>Adicionar à Tela de Início</strong>.</li>
        <li>Toque em <strong>Adicionar</strong>. Pronto!</li>
      </ol>
      <p>Se o aplicativo pedir o código ao abrir pela primeira vez, digite: <strong className="codigo">{codigo}</strong></p>
    </div>
  );
}
