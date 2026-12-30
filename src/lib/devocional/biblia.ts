import "server-only";
import textos from "./conteudo/versiculos.json";

export type Verso = { n: number; t: string };

const curvar = (t: string) =>
  t.replace(/(^|[\s(])"/g, "$1“").replace(/"/g, "”").replace(/(^|[\s(“])'/g, "$1‘").replace(/'/g, "’");

export function versos(ref: string): Verso[] {
  const lista = (textos as Record<string, Verso[]>)[ref];
  if (!lista) throw new Error(`Falta o texto de ${ref}. Rode "npm run versiculos".`);
  return lista.map((v) => ({ n: v.n, t: curvar(v.t) }));
}

/** Trecho curto como citação: sem aspas soltas, começando em maiúscula e com ponto final. */
export function citacao(ref: string): string {
  let t = versos(ref).map((v) => v.t).join(" ");
  if ((t.match(/“/g) ?? []).length > (t.match(/”/g) ?? []).length) t = t.startsWith("“") ? t.slice(1) : `${t}”`;
  if ((t.match(/”/g) ?? []).length > (t.match(/“/g) ?? []).length) t = t.replace(/”(?=[^”]*$)/, "");
  if ((t.match(/’/g) ?? []).length > (t.match(/‘/g) ?? []).length) t = t.replace(/’(?=[^’]*$)/, "");
  t = t.trim().replace(/[,;:]$/, ".");
  if (!/[.!?”]$/.test(t)) t += ".";
  return t.replace(/^([“‘]?)(\p{Ll})/u, (_, a, b) => a + b.toUpperCase());
}
