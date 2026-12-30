"use server";

import { redirect } from "next/navigation";
import { abrirAcesso, conferirCodigo, entrarNoPainel, fecharAcesso, gerarCodigo, lojaConfigurada, noPainel } from "@/lib/devocional/acesso";

export type EstadoEntrar = { erro?: string };

export async function entrar(_: EstadoEntrar, dados: FormData): Promise<EstadoEntrar> {
  if (!lojaConfigurada()) return { erro: "O aplicativo ainda está sendo preparado. Tente mais tarde." };
  const codigo = conferirCodigo(dados.get("codigo"));
  if (!codigo) return { erro: "Este código não funcionou. Confira se digitou todas as 12 letras e números, como estão na mensagem que você recebeu." };
  await abrirAcesso(codigo);
  redirect("/devocional/app");
}

export async function sair() {
  await fecharAcesso();
  redirect("/devocional/entrar");
}

export async function abrirPainel(_: { erro?: string }, dados: FormData): Promise<{ erro?: string }> {
  if (await entrarNoPainel(dados.get("senha"))) redirect("/devocional/painel");
  // Atrasa tentativas em sequência.
  await new Promise((r) => setTimeout(r, 900));
  return { erro: "Senha incorreta." };
}

export async function criarCodigos(_: { codigos: string[] }, dados: FormData): Promise<{ codigos: string[] }> {
  if (!(await noPainel())) redirect("/devocional/painel");
  const quantos = Math.min(200, Math.max(1, Math.floor(Number(dados.get("quantos"))) || 1));
  const codigos = new Set<string>();
  while (codigos.size < quantos) {
    const c = gerarCodigo();
    if (!c) break;
    codigos.add(c);
  }
  return { codigos: [...codigos] };
}
