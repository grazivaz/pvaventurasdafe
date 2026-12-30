import "server-only";

export type Oracao = {
  slug: string;
  titulo: string;
  grupo: "dia" | "familia" | "coracao" | "saude" | "tradicionais" | "catolicas";
  texto: string[];
};

export const grupos: { id: Oracao["grupo"]; nome: string; descricao: string }[] = [
  { id: "dia", nome: "Para cada hora do dia", descricao: "Ao acordar, à mesa e ao deitar" },
  { id: "familia", nome: "Pela família", descricao: "Filhos, netos, lar e amigos" },
  { id: "coracao", nome: "Para o coração", descricao: "Saudade, solidão, medo e gratidão" },
  { id: "saude", nome: "Pela saúde", descricao: "Exames, dores e recuperação" },
  { id: "tradicionais", nome: "Oração de todos os cristãos", descricao: "A oração que Jesus ensinou" },
  { id: "catolicas", nome: "Orações católicas tradicionais", descricao: "As que aprendemos em família" },
];

export const oracoes: Oracao[] = [
  {
    slug: "ao-acordar", titulo: "Ao acordar", grupo: "dia",
    texto: [
      "Senhor, abri os olhos e Tu já estavas aqui.",
      "Obrigada pela noite que passou e pelo dia que começa. Abençoa cada hora: as que já têm compromisso e as que ainda estão vazias.",
      "Dá firmeza aos meus passos, clareza aos meus pensamentos e doçura às minhas palavras. Põe no meu caminho alguém a quem eu possa fazer bem.",
      "Que este dia termine com mais amor do que começou. Amém.",
    ],
  },
  {
    slug: "a-mesa", titulo: "Antes das refeições", grupo: "dia",
    texto: [
      "Senhor, abençoa este alimento e as mãos que o plantaram, colheram e prepararam.",
      "Obrigada pela mesa e pela companhia. E, se hoje eu como sozinha, senta-te comigo.",
      "Dá pão a quem tem fome, e fome de justiça a quem tem pão. Amém.",
    ],
  },
  {
    slug: "no-meio-da-tarde", titulo: "No meio da tarde", grupo: "dia",
    texto: [
      "Senhor, paro um instante no meio do dia só para estar contigo.",
      "O que já fiz, entrego. O que não consegui, também entrego. Não quero levar para a noite a pressa nem a cobrança.",
      "Refresca a minha alma como a brisa que entra pela janela. Fica comigo no que ainda resta deste dia. Amém.",
    ],
  },
  {
    slug: "ao-deitar", titulo: "Ao deitar", grupo: "dia",
    texto: [
      "Pai, chegou a hora do descanso.",
      "Agradeço pelo que foi bom hoje. Peço perdão pelo que podia ter sido melhor. E deixo ao lado da cama tudo o que não posso resolver esta noite.",
      "Guarda minha casa. Guarda meus filhos, meus netos e meus amigos, onde quer que estejam. Que teus anjos velem o nosso sono.",
      "Em tuas mãos eu adormeço, em teus braços quero acordar. Amém.",
    ],
  },
  {
    slug: "noite-sem-sono", titulo: "Para a noite sem sono", grupo: "dia",
    texto: [
      "Senhor, a casa está em silêncio e eu ainda estou acordada.",
      "Não vou brigar com a noite. Vou usá-la para estar contigo.",
      "Lembro diante de Ti as pessoas que amo, uma por uma. Lembro quem também está acordado agora: quem trabalha, quem cuida de um doente, quem chora.",
      "Acalma a minha respiração e solta os meus ombros. Se o sono vier, que venha como teu presente. Se demorar, fica comigo. Amém.",
    ],
  },
  {
    slug: "pelos-filhos", titulo: "Pelos filhos", grupo: "familia",
    texto: [
      "Senhor, os meus filhos cresceram, mas continuam morando no meu coração do mesmo tamanho.",
      "Já não posso segurá-los pela mão na rua. Por isso peço que a tua mão os segure. Livra-os dos perigos que conheço e dos que nem imagino.",
      "Dá-lhes trabalho digno, saúde e paz em casa. Quando errarem, mostra-lhes o caminho de volta. E a mim, dá sabedoria para saber quando falar e quando só orar.",
      "Eles foram teus antes de serem meus. Em tuas mãos os deixo. Amém.",
    ],
  },
  {
    slug: "pelos-netos", titulo: "Pelos netos", grupo: "familia",
    texto: [
      "Deus de todas as gerações, abençoa os meus netos e todas as crianças que eu amo.",
      "Protege seus corpos, suas mentes e seus corações. Dá-lhes bons amigos, bons professores e bons sonhos.",
      "O mundo deles é diferente do meu, mas Tu és o mesmo. Que eles te encontrem cedo e nunca se percam de Ti.",
      "E que, ao se lembrarem de mim, lembrem-se de colo, de riso e de fé. Amém.",
    ],
  },
  {
    slug: "filho-distante", titulo: "Por um filho distante", grupo: "familia",
    texto: [
      "Pai, há um lugar vazio na minha mesa, e Tu sabes de quem é.",
      "Cuida desse filho onde ele estiver. Põe pessoas boas no caminho dele. Fala ao seu coração naquele cantinho onde minha voz já não chega.",
      "Tira de mim a culpa que não ajuda e a mágoa que fecha portas. Ensina-me a esperar como o pai da parábola: olhando a estrada, com os braços prontos. Amém.",
    ],
  },
  {
    slug: "pela-paz-em-casa", titulo: "Pela paz em casa", grupo: "familia",
    texto: [
      "Senhor, entra na nossa casa e senta-te conosco.",
      "Onde houver mágoa, traz conversa. Onde houver silêncio pesado, traz um riso. Onde houver orgulho, dá a alguém a coragem de começar o abraço. E que esse alguém possa ser eu.",
      "Livra a nossa família da discórdia, dos vícios e da indiferença. Que quem entrar por esta porta sinta a tua paz. Amém.",
    ],
  },
  {
    slug: "por-uma-amiga", titulo: "Por uma amiga", grupo: "familia",
    texto: [
      "Senhor, obrigada pela amizade, esse parentesco que o coração escolhe.",
      "Peço hoje por minha amiga. Tu sabes o que ela está vivendo, o que ela conta e o que ela esconde.",
      "Dá a ela força, companhia e uma boa notícia. E faz de mim uma presença que alivia. Amém.",
    ],
  },
  {
    slug: "saudade", titulo: "Na saudade de quem partiu", grupo: "coracao",
    texto: [
      "Senhor, hoje a saudade veio me visitar.",
      "Veio num cheiro, numa música, numa cadeira vazia. Não quero mandá-la embora, porque ela tem o rosto de quem eu amei.",
      "Obrigada pelos anos que tivemos. Pelas conversas, pelos aniversários e até pelas manias que hoje me fazem falta.",
      "Guarda contigo quem partiu e guarda a mim, que fiquei. Firma em meu peito a esperança do reencontro. Amém.",
    ],
  },
  {
    slug: "solidao", titulo: "Quando me sinto só", grupo: "coracao",
    texto: [
      "Jesus, a casa está quieta demais hoje.",
      "O telefone não tocou, e a tarde parece comprida. Tu também conheceste a solidão, naquele jardim em que os amigos dormiram.",
      "Vem me fazer companhia. E dá-me coragem para dar o primeiro passo: ligar, convidar, abrir a porta, aceitar um convite.",
      "Eu sei que não estou sozinha. Ajuda meu coração a sentir o que a minha fé já sabe. Amém.",
    ],
  },
  {
    slug: "ansiedade", titulo: "Na hora da aflição", grupo: "coracao",
    texto: [
      "Senhor, meu coração está acelerado. Vem me acalmar.",
      "Respiro fundo: Tu estás aqui.",
      "Respiro outra vez: isto vai passar.",
      "Respiro de novo: não estou sozinha.",
      "Coloco em tuas mãos o que me aflige. Tu acalmaste o mar com uma palavra. Diz essa palavra também dentro de mim. Amém.",
    ],
  },
  {
    slug: "gratidao", titulo: "De gratidão", grupo: "coracao",
    texto: [
      "Obrigada, meu Deus, pela vida que me deste. Pela infância, com o que teve de pouco e de muito. Pelos amores, pelo trabalho, pelas amizades.",
      "Obrigada pelas portas que se abriram e também pelas que se fecharam, porque algumas me livraram do que eu não via.",
      "Obrigada pelo pão, pelo teto, pela água fresca, pelo cheiro de café e pelo sol na janela.",
      "E obrigada por Ti, que nunca me faltaste. Amém.",
    ],
  },
  {
    slug: "perdao", titulo: "Para conseguir perdoar", grupo: "coracao",
    texto: [
      "Pai, há uma dor antiga que ainda me visita. Tu sabes o que aconteceu e quem me feriu.",
      "Sozinha eu não consigo perdoar. Por isso, peço emprestado o teu perdão.",
      "Não quero mais dar a essa lembrança o melhor dos meus dias. Entrego a Ti a justiça, a mágoa e a pessoa.",
      "E, se eu precisar perdoar de novo amanhã, estarei aqui de novo. Tem paciência comigo. Amém.",
    ],
  },
  {
    slug: "aniversario", titulo: "No meu aniversário", grupo: "coracao",
    texto: [
      "Senhor, completo hoje mais um ano, e quero comemorar contigo.",
      "Obrigada por cada vela que já soprei e por todos os que estiveram à minha volta.",
      "Não peço para voltar no tempo. Peço para viver bem o tempo que me dás: com saúde, com alegria e sem deixar amor guardado na gaveta.",
      "Abençoa este novo ano da minha vida. Ele é teu. Amém.",
    ],
  },
  {
    slug: "saude", titulo: "Pela minha saúde", grupo: "saude",
    texto: [
      "Senhor, este corpo que me deste já trabalhou tanto. Obrigada por ele.",
      "Olha hoje para as minhas dores. Alivia o que pode ser aliviado e dá-me paciência com o que demora.",
      "Abençoa o remédio que tomo e as pessoas que cuidam de mim. Ajuda-me a fazer a minha parte, com bom descanso, boa comida e o tratamento em dia.",
      "E que nenhuma dor me faça esquecer que sou amada. Amém.",
    ],
  },
  {
    slug: "antes-de-exame", titulo: "Antes de um exame ou cirurgia", grupo: "saude",
    texto: [
      "Senhor, vai na minha frente. Entra naquela sala antes de mim.",
      "Guia as mãos e a inteligência dos médicos e enfermeiros. Dá-lhes atenção, calma e bondade.",
      "Acalma o meu coração enquanto espero. Seja qual for a notícia, quero recebê-la de mãos dadas contigo.",
      "O meu socorro vem do Senhor, que fez os céus e a terra. Amém.",
    ],
  },
  {
    slug: "por-um-doente", titulo: "Por alguém doente", grupo: "saude",
    texto: [
      "Jesus, Tu te aproximavas dos doentes e os tocavas sem medo. Aproxima-te agora desta pessoa que eu amo.",
      "Toca o seu corpo com a tua cura e o seu coração com a tua paz. Tira o medo da noite e a solidão do leito.",
      "Fortalece também quem cuida. Que não lhe faltem descanso nem ajuda.",
      "Eu confio em teu amor, que é maior do que qualquer enfermidade. Amém.",
    ],
  },
  {
    slug: "memoria", titulo: "Quando a memória falha", grupo: "saude",
    texto: [
      "Senhor, às vezes a palavra foge, o nome não vem, a chave some.",
      "Ajuda-me a rir do que é pequeno e a pedir ajuda no que for preciso, sem vergonha.",
      "Se um dia eu me esquecer de muita coisa, sei que Tu não te esquecerás de mim. Meu nome está gravado na palma da tua mão.",
      "Nisso eu descanso. Amém.",
    ],
  },
  {
    slug: "pai-nosso", titulo: "Pai Nosso", grupo: "tradicionais",
    texto: [
      "Pai nosso, que estais no céu, santificado seja o vosso nome.",
      "Venha a nós o vosso reino. Seja feita a vossa vontade, assim na terra como no céu.",
      "O pão nosso de cada dia nos dai hoje. Perdoai-nos as nossas ofensas, assim como nós perdoamos a quem nos tem ofendido.",
      "E não nos deixeis cair em tentação, mas livrai-nos do mal. Amém.",
    ],
  },
  {
    slug: "ave-maria", titulo: "Ave Maria", grupo: "catolicas",
    texto: [
      "Ave Maria, cheia de graça, o Senhor é convosco. Bendita sois vós entre as mulheres e bendito é o fruto do vosso ventre, Jesus.",
      "Santa Maria, Mãe de Deus, rogai por nós, pecadores, agora e na hora de nossa morte. Amém.",
    ],
  },
  {
    slug: "gloria-ao-pai", titulo: "Glória ao Pai", grupo: "catolicas",
    texto: [
      "Glória ao Pai, ao Filho e ao Espírito Santo.",
      "Como era no princípio, agora e sempre. Amém.",
    ],
  },
  {
    slug: "salve-rainha", titulo: "Salve Rainha", grupo: "catolicas",
    texto: [
      "Salve, Rainha, Mãe de misericórdia, vida, doçura e esperança nossa, salve!",
      "A vós bradamos, os degredados filhos de Eva. A vós suspiramos, gemendo e chorando neste vale de lágrimas.",
      "Eia, pois, advogada nossa, esses vossos olhos misericordiosos a nós volvei. E, depois deste desterro, mostrai-nos Jesus, bendito fruto do vosso ventre.",
      "Ó clemente, ó piedosa, ó doce sempre Virgem Maria.",
      "Rogai por nós, Santa Mãe de Deus, para que sejamos dignos das promessas de Cristo. Amém.",
    ],
  },
  {
    slug: "santo-anjo", titulo: "Santo Anjo do Senhor", grupo: "catolicas",
    texto: [
      "Santo Anjo do Senhor, meu zeloso guardador,",
      "se a ti me confiou a piedade divina, sempre me rege, me guarda, me governa e me ilumina. Amém.",
    ],
  },
  {
    slug: "vinde-espirito-santo", titulo: "Vinde, Espírito Santo", grupo: "catolicas",
    texto: [
      "Vinde, Espírito Santo, enchei os corações dos vossos fiéis e acendei neles o fogo do vosso amor.",
      "Enviai o vosso Espírito e tudo será criado, e renovareis a face da terra.",
      "Oremos: Ó Deus, que instruístes os corações dos vossos fiéis com a luz do Espírito Santo, fazei que apreciemos retamente todas as coisas segundo o mesmo Espírito e gozemos sempre da sua consolação. Por Cristo, Senhor nosso. Amém.",
    ],
  },
  {
    slug: "sinal-da-cruz", titulo: "Sinal da Cruz", grupo: "catolicas",
    texto: [
      "Pelo sinal da santa cruz, livrai-nos, Deus, nosso Senhor, dos nossos inimigos.",
      "Em nome do Pai, e do Filho, e do Espírito Santo. Amém.",
    ],
  },
];
