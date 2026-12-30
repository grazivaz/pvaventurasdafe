import type { Metadata } from "next";
import Link from "next/link";
import { marca } from "@/lib/devocional/config";
import { todasAsObras } from "@/lib/devocional/obras";

export const metadata: Metadata = { title: "Créditos" };

export default function Creditos() {
  const obras = todasAsObras().sort((a, b) => a.autor.localeCompare(b.autor, "pt-BR"));
  return (
    <main className="entrar">
      <div className="barra"><Link href="/devocional" className="logo">{marca.nome}</Link></div>
      <div className="coluna">
        <h1>Créditos</h1>
        <h2>Texto bíblico</h2>
        <p>
          Os textos da Bíblia são da <a href="https://biblialibera.org">Bíblia Libera</a>, registro formal, usados sob a licença{" "}
          <a href="https://creativecommons.org/licenses/by/4.0/deed.pt-br">CC BY 4.0</a>. Retiramos os títulos dos salmos e as notas,
          ajustamos a pontuação dos trechos curtos e usamos a numeração das Bíblias brasileiras. O Pai Nosso da parte de orações
          segue a forma tradicional.
        </p>
        <p>As reflexões, orações, histórias e explicações foram escritas para este aplicativo e não substituem a orientação da sua igreja.</p>
        {obras.length > 0 && (
          <>
            <h2>Pinturas</h2>
            <p>Todas estão em domínio público. Algumas aparecem recortadas.</p>
            <ul className="creditos">
              {obras.map((o) => <li key={o.arquivo}><strong>{o.autor}</strong>, <em>{o.titulo}</em>, {o.ano}.{o.acervo && ` ${o.acervo}.`}</li>)}
            </ul>
          </>
        )}
      </div>
    </main>
  );
}
