export const BLINDADO_EVENT_SLUG = "bitcoin-blindado" as const;
export const BLINDADO_EVENT_PATH = `/eventos/${BLINDADO_EVENT_SLUG}`;

const WHATSAPP_NUMBER = "554396600353";

export const blindadoEventMeta = {
  title: "Bitcoin Blindado",
  shortTitle: "Bitcoin Blindado",
  workshopLabel: "Workshop com Elídio Segundo",
  circuit: "Caminho Soberano · Circuito 2027",
  location: "São Paulo - SP",
  dateLabel: "30 e 31 de janeiro de 2027",
  dateShort: "30 e 31 de janeiro",
  format: "Workshop presencial · 2 dias",
  partners: "Caminho Soberano + Elídio Segundo",
  headline:
    "O guia definitivo presencial para blindar seu patrimônio em bitcoin e além.",
  subheadline:
    "Dois dias em São Paulo com Elídio Segundo. Você escolhe um ou dois dias de conteúdo e pode somar o networking opcional no sábado à noite.",
  cta: "Garantir vaga",
  notice:
    "Programação preliminar sujeita à validação de Elídio Segundo. Horário, ferramentas e atividades práticas serão confirmados com o especialista.",
};

export function blindadoWhatsAppHref(ticketLabel?: string) {
  const detail = ticketLabel ? ` (${ticketLabel})` : "";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Olá! Quero garantir vaga no Bitcoin Blindado${detail}.`,
  )}`;
}

export const blindadoAudiences = [
  {
    label: "Quem quer autocustódia de verdade",
    icon: "compass" as const,
    description:
      "Entender Bitcoin, blockchain e como manter controle seguro dos próprios ativos digitais.",
  },
  {
    label: "Quem protege patrimônio em cripto",
    icon: "shield" as const,
    description:
      "Carteiras, chaves, frases de recuperação e checklist contra perda ou acesso indevido.",
  },
  {
    label: "Quem busca privacidade responsável",
    icon: "unlock" as const,
    description:
      "Rastreabilidade, exposição de dados e proteção contra golpes, dentro da legalidade.",
  },
  {
    label: "Quem quer operar DeFi com critério",
    icon: "chart" as const,
    description:
      "Empréstimos, alavancagem e opções com visão clara de risco, sem romantizar retorno.",
  },
  {
    label: "Quem decide com soberania",
    icon: "briefcase" as const,
    description:
      "Empresários e investidores que querem método educacional antes de aprofundar operação.",
  },
];

export const blindadoBenefits = [
  {
    title: "Soberania financeira digital",
    description:
      "Entenda o que é soberania financeira digital, o papel do Bitcoin e da blockchain, e por que a autocustódia muda o jogo de quem quer controle real sobre o patrimônio.",
    icon: "book" as const,
    image: "/images/gallery/gallery-06.jpg",
    tags: ["Soberania", "Bitcoin", "Autocustódia"],
  },
  {
    title: "Carteiras, chaves e proteção",
    description:
      "Conheça tipos de carteiras, chaves privadas e frases de recuperação. Saia com práticas concretas para reduzir risco de perda, roubo ou acesso indevido.",
    icon: "layers" as const,
    image: "/images/events/dominando-bitcoin/benefits/protection.jpg",
    tags: ["Carteiras", "Segurança", "Checklist"],
  },
  {
    title: "Privacidade e anti-golpe",
    description:
      "Compreenda rastreabilidade e exposição de dados. Aprenda boas práticas de privacidade e como se proteger de golpes, respeitando obrigações legais.",
    icon: "wrench" as const,
    image: "/images/events/dominando-bitcoin/benefits/bitcoin-practice.jpg",
    tags: ["Privacidade", "Golpes", "Dados"],
  },
  {
    title: "DeFi com limites claros",
    description:
      "No segundo dia: protocolos, empréstimos com garantia, alavancagem e opções. Estudos de caso para saber quando operar e quando não operar.",
    icon: "network" as const,
    image: "/images/events/dominando-bitcoin/benefits/strategy.jpg",
    tags: ["DeFi", "Crédito", "Risco"],
  },
];

export const blindadoOutcomes = [
  {
    title: "Resultado do sábado",
    text: "Identificar os principais cuidados para manter controle e segurança sobre seus ativos digitais, da carteira ao checklist pessoal.",
  },
  {
    title: "Resultado do domingo",
    text: "Compreender oportunidades, limitações e riscos das operações DeFi apresentadas, com critérios para aprofundamento responsável.",
  },
  {
    title: "Formato do workshop",
    text: "Dois dias presenciais com explicações, demonstrações e exercícios orientados. Programação horária e ferramentas confirmadas com Elídio Segundo.",
  },
];

/** Itens do cronograma em rolagem (mesmo formato visual do DeFi). */
export const blindadoAgenda = [
  {
    id: "fundamentos",
    moment: "Sábado 30/01",
    title: "Fundamentos",
    text: "Soberania financeira digital, Bitcoin, blockchain e o papel da autocustódia.",
  },
  {
    id: "carteiras",
    moment: "Sábado 30/01",
    title: "Carteiras e proteção",
    text: "Tipos de carteiras, chaves privadas, frases de recuperação e cuidados com acesso.",
  },
  {
    id: "privacidade",
    moment: "Sábado 30/01",
    title: "Privacidade",
    text: "Rastreabilidade, exposição de dados, boas práticas e proteção contra golpes.",
  },
  {
    id: "pratica",
    moment: "Sábado 30/01",
    title: "Atividade prática",
    text: "Observar uma carteira, revisar checklist de segurança e uso responsável das ferramentas.",
  },
  {
    id: "defi",
    moment: "Domingo 31/01",
    title: "Ecossistema DeFi",
    text: "Protocolos, contratos inteligentes e riscos operacionais das finanças descentralizadas.",
  },
  {
    id: "emprestimos",
    moment: "Domingo 31/01",
    title: "Empréstimos",
    text: "Colateral, dívida e garantia, juros, liquidação e riscos envolvidos.",
  },
  {
    id: "alavancagem",
    moment: "Domingo 31/01",
    title: "Alavancagem e opções",
    text: "Como amplificam ganhos e perdas, limites, monitoramento e cenários de uso.",
  },
  {
    id: "casos",
    moment: "Domingo 31/01",
    title: "Estudos de caso",
    text: "Cenários simulados e critérios para decidir quando não utilizar uma estratégia.",
  },
] as const;

export const blindadoNetworking = {
  title: "Networking no sábado à noite",
  text: "Encontro opcional de relacionamento, troca de experiências e conexões entre participantes.",
  price: "R$ 500",
  pricePrefix: "Ingresso adicional",
  note: "Horário e local a confirmar.",
};

export const blindadoIncluded = [
  "Alimentação",
  "Material para anotações",
  "Material de conteúdo",
  "Hardwallets",
] as const;

export const blindadoTickets = [
  {
    id: "1-dia",
    name: "Workshop 1 dia",
    tagline:
      "Escolha o sábado (soberania e autocustódia) ou o domingo (DeFi e estratégias).",
    price: "R$ 4.000",
    featured: false,
    benefits: [
      "1 dia de workshop presencial com Elídio Segundo",
      "Alimentação no dia escolhido",
      "Material para anotações e conteúdo",
      "Hardwallets (modelo e entrega a confirmar)",
    ],
  },
  {
    id: "2-dias",
    name: "Workshop 2 dias",
    tagline:
      "A trilha completa: soberania no sábado e aplicações DeFi no domingo.",
    price: "R$ 6.000",
    featured: true,
    benefits: [
      "Dois dias presenciais, 30 e 31 de janeiro de 2027",
      "Alimentação nos dois dias",
      "Material para anotações e conteúdo",
      "Hardwallets (modelo e entrega a confirmar)",
    ],
  },
  {
    id: "networking",
    name: "Networking sábado à noite",
    tagline:
      "Add-on opcional para relacionamento e troca com a rede após o primeiro dia.",
    price: "+ R$ 500",
    featured: false,
    benefits: [
      "Encontro especial de networking",
      "Troca de experiências entre participantes",
      "Conexões com a rede Caminho Soberano",
      "Horário e local a confirmar",
    ],
  },
] as const;

export const blindadoTicketOptions = [
  { value: "1-dia", label: "Workshop 1 dia (R$ 4.000)" },
  { value: "2-dias", label: "Workshop 2 dias (R$ 6.000)" },
  { value: "2-dias-networking", label: "2 dias + networking (+ R$ 500)" },
  { value: "ainda-nao-sei", label: "Ainda não sei" },
] as const;

export const blindadoHosts = [
  {
    name: "Elídio Segundo",
    role: "Especialista convidado · Bitcoin Blindado 2027",
    bio: "Conduz o workshop com foco em soberania financeira digital: autocustódia, privacidade, segurança de ativos e, no segundo dia, aplicações DeFi com critérios de risco. Conteúdo educacional, sem promessa de rentabilidade.",
    image: "/images/events/bitcoin-blindado/eligio-segundo.png",
    pillars: ["Autocustódia", "Privacidade", "DeFi responsável"],
  },
  {
    name: "Caminho Soberano",
    role: "Realização · Circuito 2027",
    bio: "Comunidade e escola de soberania financeira. Realiza o workshop em São Paulo e reúne formação, encontros presenciais e uma rede de pessoas decididas a retomar o controle do próprio dinheiro.",
    image: "/images/founder/tarcisio-machado-expert.png",
    pillars: ["Soberania", "Comunidade", "Prática"],
  },
] as const;

export const blindadoFaqs = [
  {
    q: "O que é o Bitcoin Blindado?",
    a: "É o workshop presencial com Elídio Segundo no Circuito 2027 do Caminho Soberano: dois dias em São Paulo (30 e 31 de janeiro) para desenvolver soberania financeira digital, da autocustódia às aplicações DeFi.",
  },
  {
    q: "Posso fazer só um dia?",
    a: "Sim. Você pode escolher 1 dia (R$ 4.000) ou os 2 dias (R$ 6.000). O sábado cobre fundamentos, carteiras e privacidade; o domingo cobre DeFi, crédito e estratégias avançadas. O networking do sábado à noite é opcional (+ R$ 500).",
  },
  {
    q: "O que está incluso no ingresso do workshop?",
    a: "Alimentação, material para anotações, material de conteúdo e hardwallets. Detalhes de entrega, modelo das hardwallets e condições serão confirmados pela organização.",
  },
  {
    q: "Como funciona o networking do sábado à noite?",
    a: "É um encontro opcional de relacionamento e troca entre participantes, com ingresso adicional de R$ 500. Horário e local a confirmar.",
  },
  {
    q: "A programação já está fechada?",
    a: "É programação preliminar. Horários, ferramentas e atividades práticas serão confirmados com Elídio Segundo. O conteúdo permanece sujeito à validação final do especialista.",
  },
  {
    q: "Já posso pagar online?",
    a: "Neste momento, garanta a vaga pelo WhatsApp. A organização confirma condições e os próximos passos do pagamento.",
  },
  {
    q: "Isso é recomendação de investimento?",
    a: "Não. É material informativo e educacional. Não constitui recomendação individual de investimento nem promessa de rentabilidade. Operações com criptoativos e DeFi envolvem risco de perda, inclusive integral.",
  },
];
