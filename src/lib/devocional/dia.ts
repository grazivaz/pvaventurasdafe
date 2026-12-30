import "server-only";
import { devocionais } from "./conteudo/devocionais";

const FUSO = "America/Sao_Paulo";

function partes(agora: Date) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: FUSO, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23",
    }).formatToParts(agora).map((x) => [x.type, x.value]),
  );
  return { iso: `${p.year}-${p.month}-${p.day}`, hora: Number(p.hour) };
}

/** O dia de hoje no horário de Brasília, onde quer que o servidor esteja. */
export function hoje(agora = new Date()) {
  const { iso, hora } = partes(agora);
  const corridos = Math.floor(Date.parse(`${iso}T00:00:00Z`) / 86_400_000);
  return {
    iso,
    numero: (corridos % devocionais.length) + 1,
    porExtenso: new Intl.DateTimeFormat("pt-BR", {
      timeZone: FUSO, weekday: "long", day: "numeric", month: "long",
    }).format(agora),
    saudacao: hora >= 5 && hora < 12 ? "Bom dia" : hora >= 12 && hora < 18 ? "Boa tarde" : "Boa noite",
  };
}
