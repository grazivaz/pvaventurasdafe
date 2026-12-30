"use client";

import { useActionState } from "react";
import { entrar } from "@/app/devocional/acoes";

export default function FormEntrar({ codigo }: { codigo: string }) {
  const [estado, acao, indo] = useActionState(entrar, {});
  return (
    <form action={acao}>
      <label htmlFor="codigo">Meu código</label>
      <input
        id="codigo" name="codigo" className="campo-codigo" defaultValue={codigo} required placeholder="AAAA-BBBB-CCCC"
        autoComplete="off" autoCapitalize="characters" spellCheck={false} aria-describedby="erro-codigo"
      />
      <p id="erro-codigo" role="alert" className="erro">{estado.erro}</p>
      <button className="botao botao-azul botao-largo" disabled={indo}>{indo ? "Abrindo..." : "Entrar"}</button>
    </form>
  );
}
