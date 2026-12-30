"use client";

import { useEffect, useRef, useState } from "react";
import { linkWhatsapp, marca } from "@/lib/devocional/config";
import { Icone } from "./Icones";
import { useNoAparelho } from "./guardado";

const SAUDACOES = ["Bom dia!", "Boa tarde!", "Boa noite!", "Deus te abençoe!", "Com carinho"];
const L = 1080;
const A = 1350;

function quebrar(c: CanvasRenderingContext2D, texto: string, largura: number) {
  const linhas: string[] = [];
  let atual = "";
  for (const p of texto.split(" ")) {
    const teste = atual ? `${atual} ${p}` : p;
    if (atual && c.measureText(teste).width > largura) {
      linhas.push(atual);
      atual = p;
    } else atual = teste;
  }
  return [...linhas, atual];
}

function azulejo(c: CanvasRenderingContext2D, x: number, y: number, t: number) {
  c.save();
  c.translate(x, y);
  c.fillStyle = "#fff";
  c.fillRect(0, 0, t, t);
  c.fillStyle = "#17498f";
  for (let i = 0; i < 4; i++) {
    c.save();
    c.translate(t / 2, t / 2);
    c.rotate((i * Math.PI) / 2);
    c.beginPath();
    c.moveTo(0, 0);
    c.quadraticCurveTo(t * 0.22, -t * 0.2, 0, -t * 0.42);
    c.quadraticCurveTo(-t * 0.22, -t * 0.2, 0, 0);
    c.fill();
    c.beginPath();
    c.moveTo(-t / 2, -t / 2);
    c.arc(-t / 2, -t / 2, t * 0.24, 0, Math.PI / 2);
    c.fill();
    c.restore();
  }
  c.fillStyle = "#ffc933";
  c.beginPath();
  c.arc(t / 2, t / 2, t * 0.08, 0, 7);
  c.fill();
  c.restore();
}

async function desenhar(
  tela: HTMLCanvasElement,
  o: { saudacao: string; texto: string; ref: string; imagem?: string; foco?: string },
) {
  const raiz = document.querySelector(".bdf")!;
  const estilo = getComputedStyle(raiz);
  const titulo = estilo.getPropertyValue("--fonte-titulo") || "serif";
  const corpo = estilo.getPropertyValue("--fonte-corpo") || "sans-serif";
  await Promise.all([document.fonts.load(`80px ${titulo}`), document.fonts.load(`700 44px ${corpo}`)]).catch(() => {});

  let img: HTMLImageElement | null = null;
  if (o.imagem) {
    img = new Image();
    img.src = o.imagem;
    await img.decode().catch(() => { img = null; });
  }

  const c = tela.getContext("2d")!;
  tela.width = L;
  tela.height = A;
  c.fillStyle = "#17498f";
  c.fillRect(0, 0, L, A);

  const altoArte = 700;
  if (img) {
    const e = Math.max(L / img.naturalWidth, altoArte / img.naturalHeight);
    const w = img.naturalWidth * e;
    const h = img.naturalHeight * e;
    const [fx, fy] = (o.foco ?? "50% 40%").split(" ").map((v) => parseFloat(v) / 100);
    c.save();
    c.beginPath();
    c.rect(0, 0, L, altoArte);
    c.clip();
    c.drawImage(img, (L - w) * fx, (altoArte - h) * fy, w, h);
    c.restore();
  } else {
    for (let y = 0; y < altoArte; y += 135) for (let x = 0; x < L; x += 135) azulejo(c, x, y, 135);
    c.fillStyle = "#17498f";
    c.fillRect(0, altoArte, L, A);
  }
  for (let x = 0; x < L; x += 60) azulejo(c, x, altoArte, 60);

  c.textAlign = "center";
  c.fillStyle = "#ffc933";
  c.font = `92px ${titulo}`;
  c.fillText(o.saudacao, L / 2, altoArte + 165);

  // Diminui a letra até o versículo caber no espaço.
  let tam = 50;
  let linhas: string[] = [];
  do {
    c.font = `700 ${tam}px ${corpo}`;
    linhas = quebrar(c, o.texto, L - 150);
    tam -= 2;
  } while (linhas.length * (tam + 2) * 1.28 > 290 && tam > 24);
  tam += 2;
  c.fillStyle = "#fff";
  const y0 = altoArte + 225 + (290 - linhas.length * tam * 1.28) / 2 + tam * 0.9;
  linhas.forEach((l, i) => c.fillText(l, L / 2, y0 + i * tam * 1.28));
  c.font = `700 36px ${corpo}`;
  c.fillStyle = "#ffc933";
  c.fillText(o.ref, L / 2, A - 82);
  c.font = `30px ${corpo}`;
  c.fillStyle = "#fff";
  c.fillText(marca.nome, L / 2, A - 34);
}

export default function Compartilhar({
  texto, referencia, saudacao, imagem, foco,
}: {
  texto: string;
  referencia: string;
  saudacao: string;
  imagem?: string;
  foco?: string;
}) {
  const noAparelho = useNoAparelho();
  const convite = noAparelho ? `\n${location.origin}/devocional` : "";
  const janela = useRef<HTMLDialogElement>(null);
  const tela = useRef<HTMLCanvasElement>(null);
  const arquivo = useRef<File | null>(null);
  const [aberta, setAberta] = useState(false);
  const [escolhida, setEscolhida] = useState(`${saudacao}!`);
  const [pronta, setPronta] = useState(false);
  const [aviso, setAviso] = useState("");

  useEffect(() => {
    if (!aberta || !tela.current) return;
    let vale = true;
    const t = tela.current;
    desenhar(t, { saudacao: escolhida, texto, ref: referencia, imagem, foco }).then(() => {
      if (!vale) return;
      t.toBlob((b) => {
        if (!vale || !b) return;
        arquivo.current = new File([b], "bom-dia-com-fe.jpg", { type: "image/jpeg" });
        setPronta(true);
      }, "image/jpeg", 0.9);
    });
    return () => { vale = false; };
  }, [aberta, escolhida, texto, referencia, imagem, foco]);

  async function enviar() {
    const f = arquivo.current;
    if (!f) return;
    if (navigator.canShare?.({ files: [f] })) {
      try {
        await navigator.share({ files: [f] });
        return;
      } catch (e) {
        if ((e as Error).name === "AbortError") return;
      }
    }
    const url = URL.createObjectURL(f);
    const a = document.createElement("a");
    a.href = url;
    a.download = f.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
    setAviso("A imagem foi salva no seu aparelho. Agora é só escolhê-la no WhatsApp.");
  }

  return (
    <>
      <button type="button" className="botao botao-claro" onClick={() => { setAberta(true); janela.current?.showModal(); }}>
        <Icone nome="foto" />
        Mandar imagem
      </button>
      <a
        className="botao botao-claro" target="_blank" rel="noopener"
        href={linkWhatsapp(`${texto}\n\n*${referencia}*\n\n${marca.nome}${convite}`)}
      >
        <Icone nome="enviar" />
        Mandar texto
      </a>
      <dialog ref={janela} className="janela" aria-labelledby="janela-titulo" onClose={() => setAberta(false)}>
        <div className="janela-topo">
          <h2 id="janela-titulo">Escolha a saudação</h2>
          <button type="button" className="fechar" onClick={() => janela.current?.close()}>
            <Icone nome="fechar" /> Fechar
          </button>
        </div>
        <div className="opcoes">
          {SAUDACOES.map((s) => (
            <button
              key={s} type="button" aria-pressed={s === escolhida}
              onClick={() => { if (s !== escolhida) { setPronta(false); setAviso(""); setEscolhida(s); } }}
            >
              {s}
            </button>
          ))}
        </div>
        <canvas ref={tela} role="img" aria-label={`${escolhida} ${texto} ${referencia}`} />
        <button type="button" className="botao botao-azul botao-largo" disabled={!pronta} onClick={enviar}>
          <Icone nome="enviar" />
          {pronta ? "Enviar imagem" : "Preparando..."}
        </button>
        <p role="status" className="aviso">{aviso}</p>
      </dialog>
    </>
  );
}
