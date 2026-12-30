const desenhos = {
  sol: "M12 4V2M12 22v-2M4 12H2M22 12h-2M5.6 5.6 4.2 4.2M19.8 19.8l-1.4-1.4M5.6 18.4l-1.4 1.4M19.8 4.2l-1.4 1.4M12 16.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Z",
  maos: "M12 21V9.5C12 6 11 3.5 9.8 2.6c-.6-.4-1.3 0-1.3.8v7L5.2 15c-.5.7-.7 1.5-.7 2.3V21M12 21V9.5C12 6 13 3.5 14.2 2.6c.6-.4 1.3 0 1.3.8v7l3.3 4.6c.5.7.7 1.5.7 2.3V21",
  gente: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.3a3.5 3.5 0 0 1 0 6.4M18 14.3c2.1.9 3.5 2.9 3.5 5.7",
  livro: "M12 6.5C10 5 7 4.5 3 4.5v14c4 0 7 .5 9 2 2-1.5 5-2 9-2v-14c-4 0-7 .5-9 2ZM12 6.5v14",
  coracao: "M12 20.5S3.5 15.5 3.5 9.3C3.5 6.5 5.6 4.5 8 4.5c1.7 0 3.2.9 4 2.5.8-1.6 2.3-2.5 4-2.5 2.4 0 4.5 2 4.5 4.8 0 6.2-8.5 11.2-8.5 11.2Z",
  som: "M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4ZM15.5 9c1.6 1.7 1.6 4.3 0 6M18 6.5c3 3.1 3 7.9 0 11",
  parar: "M6.5 6.5h11v11h-11z",
  enviar: "M21 3 10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5 21 3Z",
  foto: "M4 5h16v14H4zM4 16l4.5-4.5L13 16l2.5-2.5L20 18M15.5 9.5h.01",
  certo: "m5 12.5 4.5 4.5L19 7.5",
  voltar: "M15 5l-7 7 7 7",
  seguir: "m9 5 7 7-7 7",
  fechar: "M6 6l12 12M18 6 6 18",
} as const;

export type NomeIcone = keyof typeof desenhos;

export function Icone({ nome, cheio }: { nome: NomeIcone; cheio?: boolean }) {
  return (
    <svg
      className="icone" viewBox="0 0 24 24" aria-hidden="true" focusable="false"
      fill={cheio ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.9"
      strokeLinecap="round" strokeLinejoin="round"
    >
      <path d={desenhos[nome]} />
    </svg>
  );
}
