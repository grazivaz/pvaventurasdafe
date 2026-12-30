## 🌼 Bom Dia com Fé — `/devocional`

Devocional diário para mulheres com mais de 65 anos: devocionais, orações, histórias da Bíblia e passagens explicadas, com letras grandes, leitura em voz alta e pinturas clássicas. Inclui página de vendas, acesso por código e painel. **Como publicar e vender: [docs/devocional.md](docs/devocional.md).**

---

## 🖍️ Rabisquinhos — página inicial (`/`)

App de desenho para bebês (1+ ano): livro de colorir de toque (13 desenhos) e tela em branco.

- **Colorir:** tocar numa área pinta ela inteira (sempre dentro da linha); arrastar pinta tudo por onde o dedo passa. Comemoração com confete ao completar.
- **Desenhar:** pincel grosso / gigante, modo arco-íris ✨, carimbos (estrela, coração, flor, bolinha). Multitoque.
- **Para bebês:** botões enormes, sem texto necessário, som a cada toque (escala pentatônica), nome da cor falado em voz alta, sem estados de “erro”.
- **Trava para os pais:** 🏠 e 🔒 só funcionam segurando (1,5 s / 2 s). A área dos pais tem salvar imagem, apagar, sons, voz e dicas de Acesso Guiado / Fixar app.
- **Privacidade:** sem anúncios, sem cadastro, sem rede — tudo fica no `localStorage` do aparelho. Instalável na tela inicial (manifest em tela cheia).

Código em `src/components/desenho/` e `src/app/(desenho)/`. O ViralLab fica em `/virallab`.

---

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
