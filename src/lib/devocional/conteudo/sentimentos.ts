import "server-only";

export type Sentimento = {
  slug: string;
  nome: string;
  frase: string;
  ref: string;
  palavra: string;
  oracao: string;
  passagem: string;
  /** Mostra os telefones de apoio (CVV). */
  apoio?: boolean;
};

export const sentimentos: Sentimento[] = [
  {
    slug: "em-paz", nome: "Em paz", frase: "Meu coração está tranquilo",
    ref: "Números 6:24-26",
    palavra: "Que bom! A paz também merece ser celebrada. Receba esta bênção muito antiga, que os sacerdotes diziam sobre o povo, e depois diga-a a alguém que você ama.",
    oracao: "gratidao", passagem: "salmo-103",
  },
  {
    slug: "agradecida", nome: "Agradecida", frase: "Hoje só quero agradecer",
    ref: "Salmo 100:5",
    palavra: "Um coração agradecido ilumina a casa inteira. Conte a Deus, com detalhes, o motivo da sua alegria. Ele gosta de ouvir.",
    oracao: "gratidao", passagem: "salmo-103",
  },
  {
    slug: "preocupada", nome: "Preocupada", frase: "Não paro de pensar num problema",
    ref: "Salmo 55:22",
    palavra: "Preocupação costuma ser amor que não sabe o que fazer com as mãos. Junte as suas mãos agora e transforme esse pensamento em oração, uma coisa de cada vez.",
    oracao: "ansiedade", passagem: "aves-e-lirios",
  },
  {
    slug: "triste", nome: "Triste", frase: "Meu coração está pesado",
    ref: "Salmo 34:18",
    palavra: "Você não precisa fingir que está bem. Deus fica perto justamente de quem está com o coração partido. Se a tristeza já dura muitos dias, converse também com alguém da família ou com o seu médico.",
    oracao: "ansiedade", passagem: "salmo-23", apoio: true,
  },
  {
    slug: "com-saudade", nome: "Com saudade", frase: "Sinto falta de alguém",
    ref: "João 11:25",
    palavra: "A saudade é o amor que continuou depois da despedida. Pode chorar, pode sorrir com as lembranças, pode falar o nome da pessoa em voz alta.",
    oracao: "saudade", passagem: "muitas-moradas", apoio: true,
  },
  {
    slug: "sozinha", nome: "Sozinha", frase: "A casa está vazia demais",
    ref: "Hebreus 13:5",
    palavra: "Que bom que você veio. Fique aqui um pouquinho. E depois, que tal ligar para alguém, mesmo sem motivo? Talvez a outra pessoa também esteja precisando.",
    oracao: "solidao", passagem: "nada-nos-separa", apoio: true,
  },
  {
    slug: "com-medo", nome: "Com medo", frase: "Algo está me assustando",
    ref: "Isaías 41:10",
    palavra: "Respire bem devagar, três vezes. Sinta os pés no chão. Você está aqui, e Deus está com você. Leia o versículo em voz alta, como quem segura uma mão.",
    oracao: "ansiedade", passagem: "salmo-91",
  },
  {
    slug: "cansada", nome: "Cansada", frase: "Estou sem forças hoje",
    ref: "Mateus 11:28",
    palavra: "Descansar não é preguiça, é necessidade. Até Deus descansou no sétimo dia. Hoje, faça só o necessário e deixe-se cuidar.",
    oracao: "saude", passagem: "forca-ao-cansado",
  },
];
