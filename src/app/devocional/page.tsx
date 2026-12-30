import Link from "next/link";
import Arte from "@/components/devocional/Arte";
import { Icone, type NomeIcone } from "@/components/devocional/Icones";
import { linkWhatsapp, marca } from "@/lib/devocional/config";
import { devocionais } from "@/lib/devocional/conteudo/devocionais";
import { oracoes } from "@/lib/devocional/conteudo/oracoes";
import { passagens } from "@/lib/devocional/conteudo/passagens";
import { personagens } from "@/lib/devocional/conteudo/personagens";

const compra = marca.checkout || (marca.whatsapp && linkWhatsapp(`Olá! Quero comprar o ${marca.nome}.`, marca.whatsapp));

function Comprar({ texto }: { texto: string }) {
  if (!compra) return <p className="em-breve">As vendas abrem em breve. Enquanto isso, experimente um dia grátis.</p>;
  return <a className="botao botao-ipe botao-grande" href={compra}>{texto}</a>;
}

const partes: { icone: NomeIcone; titulo: string; texto: string }[] = [
  { icone: "sol", titulo: `${devocionais.length} devocionais`, texto: "Um por dia, com versículo, reflexão, um gesto simples e uma oração. Depois do último, eles recomeçam." },
  { icone: "maos", titulo: `${oracoes.length} orações`, texto: "Para acordar, para dormir, pelos filhos e netos, antes de um exame, na saudade. As católicas aparecem só se você quiser." },
  { icone: "gente", titulo: `${personagens.length} histórias da Bíblia`, texto: "Rute, Ester, Sara, Davi, Moisés e outros, contados com calma e ilustrados com pinturas e gravuras clássicas." },
  { icone: "livro", titulo: `${passagens.length} trechos explicados`, texto: "Salmo 23, Salmo 91, Pai Nosso, Filho Pródigo. O texto bíblico e o que ele quer dizer, em palavras simples." },
  { icone: "som", titulo: "Leitura em voz alta", texto: "Toque em “Ouvir” e o celular lê para você. Bom para quem cansa a vista ou está na cozinha." },
  { icone: "foto", titulo: "Imagens de bom-dia", texto: "Mande o versículo do dia para a família no WhatsApp, em uma imagem já pronta." },
];

const perguntas = [
  ["Preciso instalar alguma coisa?", "Não. Ele abre no navegador do celular, do tablet ou do computador. Se quiser, dá para colocar um ícone na tela do celular, e o app ensina como."],
  ["É difícil de usar?", "Foi feito para ser simples: letras grandes que podem aumentar ainda mais, botões grandes e poucas telas. Você entra uma vez com o código e pronto."],
  ["É católico ou evangélico?", "É para todas as cristãs. Os devocionais falam da Bíblia e do amor de Deus. As orações católicas tradicionais ficam em uma parte separada, que só aparece para quem quiser."],
  ["Preciso de internet?", "Sim, para abrir as páginas. O consumo é pequeno."],
  ["Posso dar de presente?", "Pode. Compre, e depois envie o código para sua mãe, sua avó ou uma amiga."],
  ["E se eu não gostar?", "Você tem 7 dias depois da compra para desistir e receber o dinheiro de volta, como garante a lei."],
  ["Meus pedidos de oração ficam guardados onde?", "Só no seu aparelho. Ninguém mais lê, nem nós."],
];

export default function PaginaDeVendas() {
  return (
    <main className="vendas">
      <header className="capa">
        <div className="capa-texto">
          <p className="logo">{marca.nome}</p>
          <h1>Um encontro com Deus todos os dias, no seu tempo</h1>
          <p>Devocional diário com letras grandes, leitura em voz alta e belas pinturas da Bíblia. Feito com carinho para mulheres com mais de 65 anos.</p>
          <div className="acoes">
            <Comprar texto="Quero começar" />
            <Link className="botao botao-claro" href="/devocional/experimente">Experimentar um dia grátis</Link>
          </div>
        </div>
        <Arte tema="capa" forma="arco" urgente />
      </header>
      <div className="faixa-azulejo" aria-hidden="true" />

      <section className="larga">
        <h2>O que você encontra</h2>
        <ul className="partes">
          {partes.map((p) => (
            <li key={p.titulo}><Icone nome={p.icone} /><h3>{p.titulo}</h3><p>{p.texto}</p></li>
          ))}
        </ul>
      </section>

      <section className="vitrine">
        <div className="larga">
          <h2>Histórias que você vai gostar de rever</h2>
          <ul className="galeria">
            {["ana-profetisa", "rute-e-noemi", "ester", "moises"].map((s) => {
              const p = personagens.find((x) => x.slug === s)!;
              return <li key={s}><Arte tema={p.arte} /><strong>{p.nome}</strong><span>{p.chamada}</span></li>;
            })}
          </ul>
        </div>
      </section>

      <section className="larga passos">
        <h2>Como funciona</h2>
        <ol>
          <li><strong>Você compra</strong><span>Pelo botão desta página.</span></li>
          <li><strong>Recebe seu código</strong><span>Com um link, que é só tocar para entrar.</span></li>
          <li><strong>Começa hoje mesmo</strong><span>Todo dia há uma leitura esperando por você.</span></li>
        </ol>
      </section>

      <section id="comprar" className="comprar">
        <div className="coluna">
          <h2>{marca.nome}</h2>
          {marca.preco && <p className="preco">{marca.preco}</p>}
          <Comprar texto="Quero o meu acesso" />
          <p><Link href="/devocional/entrar">Já comprei e quero entrar</Link></p>
        </div>
      </section>

      <section className="coluna perguntas">
        <h2>Perguntas frequentes</h2>
        {perguntas.map(([p, r]) => <details key={p}><summary>{p}</summary><p>{r}</p></details>)}
      </section>

      <div className="faixa-azulejo" aria-hidden="true" />
      <footer className="rodape">
        <p>{marca.nome}. {marca.assinatura}.</p>
        <p>
          <Link href="/devocional/entrar">Entrar</Link>
          <Link href="/devocional/creditos">Créditos</Link>
          {marca.whatsapp && <a href={linkWhatsapp("Olá! Tenho uma dúvida sobre o devocional.", marca.whatsapp)}>Tirar dúvidas no WhatsApp</a>}
        </p>
      </footer>
    </main>
  );
}
