# Bom Dia com Fé: como publicar e vender

O devocional fica em `/devocional`. O Rabisquinhos (`/`) e o ViralLab (`/virallab`) não mudaram.

| Endereço | Para quem |
| --- | --- |
| `/devocional` | Página de vendas. **É este o link para postar no Facebook.** |
| `/devocional/experimente` | Um dia grátis, sem código |
| `/devocional/entrar` | Entrada das compradoras |
| `/devocional/app` | O aplicativo (só com código) |
| `/devocional/painel` | Seu painel, para criar códigos |

## 1. Publicar

Na [Vercel](https://vercel.com), importe este repositório e cadastre em **Settings > Environment Variables**:

| Nome | O que é |
| --- | --- |
| `DEVOCIONAL_SECRET` | Texto aleatório com 16 caracteres ou mais. **Obrigatório.** Não mude depois de vender: todos os códigos deixariam de funcionar. |
| `DEVOCIONAL_PAINEL_SENHA` | Senha do painel, com 10 caracteres ou mais. **Obrigatório.** |
| `NEXT_PUBLIC_DEVOCIONAL_PRECO` | Preço mostrado na página, por exemplo `R$ 19,90` |
| `NEXT_PUBLIC_DEVOCIONAL_CHECKOUT` | Link de pagamento (Hotmart, Kiwify, Mercado Pago...) |
| `NEXT_PUBLIC_DEVOCIONAL_WHATSAPP` | Seu número, com 55 e DDD: `5511999998888` |
| `NEXT_PUBLIC_DEVOCIONAL_SITE` | Só fora da Vercel: o endereço do site, como `https://seusite.com.br` |
| `DEVOCIONAL_CANCELADOS` | Códigos bloqueados, separados por vírgula |

Sem link de pagamento, o botão de compra abre o seu WhatsApp. Sem nenhum dos dois, a página diz que as vendas abrem em breve. Depois de mudar qualquer variável, publique de novo (**Redeploy**).

O plano gratuito da Vercel não permite uso comercial. Para vender, use o plano pago ou outra hospedagem que rode Next.js.

## 2. Vender

1. A cliente paga pelo seu link.
2. Você abre `/devocional/painel`, cria um código e toca em **Copiar mensagem**.
3. Envia a mensagem pelo WhatsApp. Ela toca no link e entra.

Anote quem recebeu cada código, porque o painel não guarda a lista. Para vendas em maior volume, crie vários códigos de uma vez e use o recurso de entrega de códigos da sua plataforma, se ela tiver.

**Reembolso:** compras pela internet têm 7 dias de arrependimento (art. 49 do Código de Defesa do Consumidor). Devolva o dinheiro e ponha o código em `DEVOCIONAL_CANCELADOS`.

**Limite do sistema:** o código identifica a compra, não a pessoa. Se alguém passar o código adiante, ele funciona até você cancelá-lo.

## 3. Mudar o conteúdo

Tudo está em `src/lib/devocional/`:

- `config.ts`: nome do aplicativo. O nome aparece também em `public/devocional.webmanifest` e na imagem `src/app/devocional/opengraph-image.jpg`.
- `conteudo/devocionais.ts`: um item por dia. Depois do último, a lista recomeça.
- `conteudo/oracoes.ts`, `personagens.ts`, `passagens.ts` e `sentimentos.ts`.
- `obras.json`: as pinturas e gravuras.

Ao usar uma referência bíblica nova, rode `npm run versiculos` para buscar o texto.

## 4. Direitos

- **Texto bíblico:** [Bíblia Libera](https://biblialibera.org), licença CC BY 4.0. Permite vender, desde que o crédito continue na página **Créditos**. É uma tradução recente, feita com ajuda de inteligência artificial e ainda sem revisão humana completa. Não troque por Almeida, NVI ou outra tradução moderna sem autorização da editora.
- **Pinturas e gravuras:** domínio público, com os créditos em `/devocional/creditos`.
- **Reflexões, orações e histórias:** escritas para este aplicativo. Vale pedir a alguém da sua igreja que as leia antes do lançamento.
