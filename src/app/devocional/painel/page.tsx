import type { Metadata } from "next";
import { FormCodigos, FormSenha } from "@/components/devocional/Painel";
import { lojaConfigurada, noPainel } from "@/lib/devocional/acesso";

export const metadata: Metadata = { title: "Painel de vendas", robots: { index: false } };

export default async function Painel() {
  const dentro = await noPainel();
  return (
    <main className="entrar">
      <div className="barra"><span className="logo">Painel de vendas</span></div>
      <div className="coluna">
        {!lojaConfigurada() ? (
          <>
            <h1>Falta configurar</h1>
            <p>Cadastre DEVOCIONAL_SECRET (16 caracteres ou mais) e DEVOCIONAL_PAINEL_SENHA (10 ou mais) na hospedagem e publique de novo. O passo a passo está em docs/devocional.md.</p>
          </>
        ) : dentro ? (
          <FormCodigos />
        ) : (
          <FormSenha />
        )}
      </div>
    </main>
  );
}
