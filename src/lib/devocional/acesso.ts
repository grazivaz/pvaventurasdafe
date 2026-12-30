import "server-only";
import { createHmac, randomInt, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

/*
 * Cada compradora recebe um código como "K7PM-3XQD-9HRT". Os 4 primeiros
 * caracteres identificam a compra; os 8 últimos são uma assinatura feita com
 * DEVOCIONAL_SECRET. Assim o servidor confere o código sem banco de dados.
 */

// Sem 0, 1, I e O, que se confundem na leitura.
const LETRAS = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
const COOKIE = "bdf_codigo";
const COOKIE_PAINEL = "bdf_painel";
const emProducao = process.env.NODE_ENV === "production";

function segredo(): string | null {
  const s = process.env.DEVOCIONAL_SECRET;
  if (s && s.length >= 16) return s;
  return emProducao ? null : "segredo-apenas-para-desenvolvimento";
}

function senhaPainel(): string | null {
  const s = process.env.DEVOCIONAL_PAINEL_SENHA;
  if (s && s.length >= 10) return s;
  return emProducao ? null : "painel-local";
}

/** Falso quando faltam as variáveis secretas em produção: ninguém entra. */
export const lojaConfigurada = () => segredo() !== null && senhaPainel() !== null;

function hmac(texto: string): Buffer | null {
  const s = segredo();
  return s ? createHmac("sha256", s).update(texto).digest() : null;
}

function iguais(a: string, b: string): boolean {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

function assinatura(id: string): string | null {
  const h = hmac(`codigo:${id}`);
  // 256 é múltiplo de 32: nenhuma letra sai mais que outra.
  return h ? Array.from(h.subarray(0, 8), (b) => LETRAS[b % 32]).join("") : null;
}

const formatar = (c: string) => c.match(/.{4}/g)!.join("-");

export function gerarCodigo(): string | null {
  const id = Array.from({ length: 4 }, () => LETRAS[randomInt(32)]).join("");
  const a = assinatura(id);
  return a ? formatar(id + a) : null;
}

/** Devolve o código arrumado, ou null se não valer. Aceita espaços e minúsculas. */
export function conferirCodigo(digitado: unknown): string | null {
  if (typeof digitado !== "string" || digitado.length > 60) return null;
  const c = digitado.toUpperCase().replace(/[^0-9A-Z]/g, "");
  if (c.length !== 12) return null;
  const id = c.slice(0, 4);
  const esperado = assinatura(id);
  if (!esperado || !iguais(c.slice(4), esperado)) return null;
  const cancelados = (process.env.DEVOCIONAL_CANCELADOS ?? "").toUpperCase().split(/[^0-9A-Z-]+/);
  if (cancelados.some((x) => x.replace(/-/g, "").slice(0, 4) === id)) return null;
  return formatar(c);
}

const opcoes = (path: string, maxAge: number) =>
  ({ httpOnly: true, sameSite: "lax", secure: emProducao, path, maxAge }) as const;

export async function abrirAcesso(codigo: string) {
  // 400 dias é o máximo que os navegadores aceitam.
  (await cookies()).set(COOKIE, codigo, opcoes("/devocional", 400 * 24 * 60 * 60));
}

export async function fecharAcesso() {
  (await cookies()).delete({ name: COOKIE, path: "/devocional" });
}

export async function codigoAtual(): Promise<string | null> {
  return conferirCodigo((await cookies()).get(COOKIE)?.value);
}

/** Chamar no início de toda página paga. */
export async function exigirAcesso(): Promise<string> {
  const codigo = await codigoAtual();
  if (!codigo) redirect("/devocional/entrar");
  return codigo;
}

const seloPainel = () => {
  const senha = senhaPainel();
  return senha ? (hmac(`painel:${senha}`)?.toString("hex") ?? null) : null;
};

export async function entrarNoPainel(senha: unknown): Promise<boolean> {
  const certa = senhaPainel();
  const selo = seloPainel();
  if (!certa || !selo || typeof senha !== "string" || !iguais(senha, certa)) return false;
  (await cookies()).set(COOKIE_PAINEL, selo, opcoes("/devocional/painel", 7 * 24 * 60 * 60));
  return true;
}

export async function noPainel(): Promise<boolean> {
  const selo = seloPainel();
  const valor = (await cookies()).get(COOKIE_PAINEL)?.value;
  return !!selo && !!valor && iguais(valor, selo);
}
