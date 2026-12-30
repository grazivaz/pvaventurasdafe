"use client";

import { useActionState } from "react";
import { abrirPainel, criarCodigos } from "@/app/devocional/acoes";
import { marca } from "@/lib/devocional/config";
import { CopiarTexto } from "./Pessoal";

export function FormSenha() {
  const [estado, acao, indo] = useActionState(abrirPainel, {});
  return (
    <form action={acao}>
      <h1>Painel de vendas</h1>
      <label htmlFor="senha">Senha</label>
      <input id="senha" name="senha" type="password" required autoComplete="current-password" />
      <p role="alert" className="erro">{estado.erro}</p>
      <button className="botao botao-azul" disabled={indo}>Entrar no painel</button>
    </form>
  );
}

export function FormCodigos() {
  const [{ codigos }, acao, indo] = useActionState(criarCodigos, { codigos: [] });
  const mensagem = (c: string) =>
    `Olá! Que alegria ter você no ${marca.nome}.\n\nToque no link para entrar:\n${location.origin}/devocional/entrar?c=${c}\n\nSeu código, para guardar: ${c}`;
  return (
    <>
      <h1>Criar códigos de acesso</h1>
      <p>Cada compradora recebe um código só dela. Copie a mensagem pronta e envie pelo WhatsApp ou por e-mail.</p>
      <form action={acao}>
        <label htmlFor="quantos">Quantos códigos?</label>
        <input id="quantos" name="quantos" type="number" min={1} max={200} defaultValue={1} />
        <button className="botao botao-azul" disabled={indo}>{indo ? "Criando..." : "Criar"}</button>
      </form>
      {codigos.length > 0 && (
        <>
          <p><strong>Copie antes de sair desta página:</strong> os códigos não ficam guardados aqui. Anote quem recebeu cada um.</p>
          {codigos.length > 1 && <CopiarTexto rotulo="Copiar todos os códigos" texto={codigos.join("\n")} />}
          <ul className="pedidos">
            {codigos.map((c) => (
              <li key={c}><strong className="codigo">{c}</strong> <CopiarTexto rotulo="Copiar mensagem" texto={mensagem(c)} /></li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
