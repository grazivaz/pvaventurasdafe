"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icone, type NomeIcone } from "./Icones";

const itens: { href: string; nome: string; icone: NomeIcone }[] = [
  { href: "/devocional/app", nome: "Hoje", icone: "sol" },
  { href: "/devocional/app/oracoes", nome: "Orações", icone: "maos" },
  { href: "/devocional/app/historias", nome: "Histórias", icone: "gente" },
  { href: "/devocional/app/biblia", nome: "Bíblia", icone: "livro" },
  { href: "/devocional/app/cantinho", nome: "Cantinho", icone: "coracao" },
];

export default function Navegacao() {
  const caminho = usePathname();
  return (
    <nav className="nav" aria-label="Partes do aplicativo">
      {itens.map((i) => {
        const aqui = i.href === "/devocional/app" ? caminho === i.href || /\/app\/(dias?|coracao)(\/|$)/.test(caminho) : caminho.startsWith(i.href);
        return (
          <Link key={i.href} href={i.href} aria-current={aqui ? "page" : undefined}>
            <Icone nome={i.icone} />
            {i.nome}
          </Link>
        );
      })}
    </nav>
  );
}
