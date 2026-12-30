import catalogo from "./obras.json";

export type Obra = {
  arquivo: string;
  largura: number;
  altura: number;
  titulo: string;
  autor: string;
  ano: string;
  acervo: string;
  /** Descrição para leitores de tela. */
  alt: string;
  /** Ponto que não pode ser cortado (object-position). */
  foco?: string;
};

const obras = catalogo as { obras: Record<string, Obra>; temas: Record<string, string> };

/** Pintura do tema, ou undefined se ainda não houver uma. */
export const obraDe = (tema: string): Obra | undefined => obras.obras[obras.temas[tema] ?? tema];
export const todasAsObras = () => Object.values(obras.obras);
