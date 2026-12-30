// Lê todas as referências (ref: "Salmo 23:1-6") do conteúdo e grava o texto
// bíblico em src/lib/devocional/conteudo/versiculos.json.
//
// Texto: Bíblia Libera (registro formal), licença CC BY 4.0 — https://biblialibera.org
// Uso: npm run versiculos
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const VERSAO = "0.5.0";
const PASTA = fileURLToPath(new URL("../../src/lib/devocional/conteudo/", import.meta.url));

const LIVROS = {
  Gênesis: "Gen", Êxodo: "Exod", Números: "Num", Deuteronômio: "Deut", Josué: "Josh", Rute: "Ruth",
  "1 Samuel": "1Sam", "2 Samuel": "2Sam", "1 Reis": "1Kgs", "2 Reis": "2Kgs", Ester: "Esth", Jó: "Job",
  Salmo: "Ps", Provérbios: "Prov", Eclesiastes: "Eccl", Cantares: "Song", Isaías: "Isa", Jeremias: "Jer",
  Lamentações: "Lam", Ezequiel: "Ezek", Daniel: "Dan", Oseias: "Hos", Joel: "Joel", Miqueias: "Mic",
  Habacuque: "Hab", Sofonias: "Zeph", Zacarias: "Zech", Malaquias: "Mal", Mateus: "Matt", Marcos: "Mark",
  Lucas: "Luke", João: "John", Atos: "Acts", Romanos: "Rom", "1 Coríntios": "1Cor", "2 Coríntios": "2Cor",
  Gálatas: "Gal", Efésios: "Eph", Filipenses: "Phil", Colossenses: "Col", "1 Tessalonicenses": "1Thess",
  "2 Tessalonicenses": "2Thess", "1 Timóteo": "1Tim", "2 Timóteo": "2Tim", Tito: "Titus", Hebreus: "Heb",
  Tiago: "Jas", "1 Pedro": "1Pet", "2 Pedro": "2Pet", "1 João": "1John", Judas: "Jude", Apocalipse: "Rev",
};

// A fonte segue a numeração hebraica dos Salmos, em que o título conta como
// versículo. Nas Bíblias brasileiras não conta: somamos a diferença ao buscar.
const MAIS_UM = new Set([
  3, 4, 5, 6, 7, 8, 9, 12, 13, 18, 19, 20, 21, 22, 30, 31, 34, 36, 38, 39, 40, 41, 42, 44, 45, 46, 47, 48, 49, 53,
  55, 56, 57, 58, 59, 61, 62, 63, 64, 65, 67, 68, 69, 70, 75, 76, 77, 80, 81, 83, 84, 85, 88, 89, 92, 102, 108, 140, 142,
]);
const MAIS_DOIS = new Set([51, 52, 54, 60]);
/** Outros capítulos em que a numeração hebraica está um versículo à frente. */
const OUTROS_MAIS_UM = new Set(["Dan 6"]);

/** Tira do começo o título do salmo ("Salmo de Davi.") e as marcas musicais ("Selá"). */
const limpar = (t) =>
  t
    .replace(/^(Salmo de Davi|De Davi|Cântico de peregrinação|Oração de Moisés[^.]*)\.\s+/, "")
    .replace(/\s*Selá\.?/g, "")
    .trim();

const refs = new Set();
for (const arq of readdirSync(PASTA).filter((f) => f.endsWith(".ts"))) {
  for (const m of readFileSync(PASTA + arq, "utf8").matchAll(/\bref: "([^"]+)"/g)) refs.add(m[1]);
}

const tmp = mkdtempSync(join(tmpdir(), "versiculos-"));
try {
  execFileSync("npm", ["pack", `biblialibera@${VERSAO}`, "--silent"], { cwd: tmp, stdio: "ignore", timeout: 60_000 });
  execFileSync("tar", ["xzf", `biblialibera-${VERSAO}.tgz`, "package/data/pt/formal"], { cwd: tmp });
  const dados = join(tmp, "package/data/pt/formal");
  const cache = {};
  const saida = {};
  for (const ref of refs) {
    const m = ref.match(/^(.+) (\d+):(\d+)(?:-(\d+))?$/);
    const codigo = m && LIVROS[m[1]];
    if (!codigo) throw new Error(`Referência não reconhecida: ${ref}`);
    const cap = Number(m[2]);
    const de = Number(m[3]);
    const ate = Number(m[4] ?? m[3]);
    const soma =
      codigo !== "Ps" ? (OUTROS_MAIS_UM.has(`${codigo} ${cap}`) ? 1 : 0) : MAIS_UM.has(cap) ? 1 : MAIS_DOIS.has(cap) ? 2 : 0;
    cache[codigo] ??= JSON.parse(readFileSync(join(dados, `${codigo}.json`), "utf8"));
    const versos = cache[codigo].chapters.find((c) => Number(c.chapter) === cap)?.verses ?? [];
    saida[ref] = [];
    for (let n = de; n <= ate; n++) {
      const v = versos.find((x) => Number(x.verse) === n + soma);
      if (!v) throw new Error(`Versículo não encontrado: ${ref} (${n})`);
      saida[ref].push({ n, t: limpar(v.text) });
    }
  }
  writeFileSync(PASTA + "versiculos.json", JSON.stringify(saida, null, 1) + "\n");
  console.log(`${Object.keys(saida).length} referências gravadas.`);
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
