"use client";

import { useCallback, useSyncExternalStore } from "react";

/** Tudo o que é pessoal fica só no aparelho dela, no localStorage. */
export type Favorito = { titulo: string; tipo: string; href: string };
export type Pedido = { id: string; texto: string; data: string; atendido?: boolean };
type Dados = {
  nome: string;
  catolicas: boolean;
  apresentada: boolean;
  escala: number;
  favoritos: Favorito[];
  pedidos: Pedido[];
  dias: string[];
};

const padrao: Dados = {
  nome: "",
  catolicas: false,
  apresentada: false,
  escala: 1,
  favoritos: [],
  pedidos: [],
  dias: [],
};

const PREFIXO = "bdf:";
const cache = new Map<string, { bruto: string | null; valor: unknown }>();
const ouvintes = new Set<() => void>();
// Usado se o navegador bloquear o localStorage (alguns modos anônimos).
const memoria = new Map<string, string>();

function lerBruto(chave: string): string | null {
  try {
    return localStorage.getItem(PREFIXO + chave) ?? memoria.get(chave) ?? null;
  } catch {
    return memoria.get(chave) ?? null;
  }
}

function ler<K extends keyof Dados>(chave: K): Dados[K] {
  const bruto = lerBruto(chave);
  const c = cache.get(chave);
  if (c && c.bruto === bruto) return c.valor as Dados[K];
  let valor: Dados[K] = padrao[chave];
  if (bruto !== null) {
    try {
      const lido = JSON.parse(bruto);
      if (typeof lido === typeof valor && Array.isArray(lido) === Array.isArray(valor)) valor = lido;
    } catch {}
  }
  cache.set(chave, { bruto, valor });
  return valor;
}

function assinar(f: () => void) {
  ouvintes.add(f);
  window.addEventListener("storage", f);
  return () => {
    ouvintes.delete(f);
    window.removeEventListener("storage", f);
  };
}

export function useGuardado<K extends keyof Dados>(chave: K) {
  const valor = useSyncExternalStore(
    assinar,
    () => ler(chave),
    () => padrao[chave],
  );
  const gravar = useCallback(
    (novo: Dados[K] | ((v: Dados[K]) => Dados[K])) => {
      const v = typeof novo === "function" ? (novo as (v: Dados[K]) => Dados[K])(ler(chave)) : novo;
      const bruto = JSON.stringify(v);
      try {
        localStorage.setItem(PREFIXO + chave, bruto);
      } catch {
        memoria.set(chave, bruto);
      }
      ouvintes.forEach((f) => f());
    },
    [chave],
  );
  return [valor, gravar] as const;
}

const semAssinatura = () => () => {};
/** Falso no servidor e na primeira pintura; evita piscar conteúdo errado. */
export const useNoAparelho = () => useSyncExternalStore(semAssinatura, () => true, () => false);
