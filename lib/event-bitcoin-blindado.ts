export const BLINDADO_EVENT_SLUG = "bitcoin-blindado" as const;
export const BLINDADO_EVENT_PATH = `/eventos/${BLINDADO_EVENT_SLUG}`;

const WHATSAPP_NUMBER = "554396600353";

export const blindadoEventMeta = {
  title: "Bitcoin Blindado",
  shortTitle: "Bitcoin Blindado",
  location: "São Paulo - SP",
  dateLabel: "30 e 31 de janeiro de 2027",
  dateShort: "30 e 31 de janeiro",
  format: "Workshop presencial · 2 dias",
  partners: "Caminho Soberano + Elídio Segundo",
  headline: "Dois dias para desenvolver sua soberania financeira digital",
  subheadline:
    "Uma imersão presencial em São Paulo com Elídio Segundo e Caminho Soberano. Você pode escolher um ou dois dias de conteúdo, além do networking opcional no sábado à noite.",
  cta: "Garantir vaga",
  notice:
    "Programação preliminar sujeita à validação de Elídio Segundo. Horário e local do networking a confirmar.",
};

export function blindadoWhatsAppHref(ticketLabel?: string) {
  const detail = ticketLabel ? ` — ${ticketLabel}` : "";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Olá! Quero garantir vaga no Bitcoin Blindado${detail}.`,
  )}`;
}

export const blindadoAudiences = [
  {
    label: "Quem quer autocustódia",
    icon: "compass" as const,
    description: "Entender carteiras, chaves e cuidados com ativos digitais.",
  },
  {
    label: "Quem busca privacidade",
    icon: "shield" as const,
    description: "Boas práticas de exposição de dados e proteção contra golpes.",
  },
  {
    label: "Operadores conscientes",
    icon: "chart" as const,
    description: "DeFi, crédito e alavancagem com critérios de risco.",
  },
  {
    label: "Empresários",
    icon: "briefcase" as const,
    description: "Soberania financeira digital com decisão responsável.",
  },
  {
    label: "Pró-liberdade",
    icon: "unlock" as const,
    description: "Autonomia real sobre o próprio capital digital.",
  },
];

export const blindadoBenefits = [
  {
    title: "Autocustódia com clareza",
    description:
      "Fundamentos de soberania financeira digital, Bitcoin, blockchain e o papel da autocustódia no controle dos seus ativos.",
    icon: "book" as const,
    image: "/images/gallery/gallery-06.jpg",
    tags: ["Bitcoin", "Blockchain", "Controle"],
  },
  {
    title: "Carteiras e proteção",
    description:
      "Tipos de carteiras, chaves privadas, frases de recuperação e práticas para reduzir risco de perda ou acesso indevido.",
    icon: "layers" as const,
    image: "/images/events/dominando-bitcoin/benefits/protection.jpg",
    tags: ["Carteiras", "Chaves", "Segurança"],
  },
  {
    title: "DeFi com critérios",
    description:
      "Protocolos, empréstimos com garantia, alavancagem e opções — com estudos de caso e limites claros, sem promessa de retorno.",
    icon: "wrench" as const,
    image: "/images/events/dominando-bitcoin/benefits/strategy.jpg",
    tags: ["DeFi", "Risco", "Método"],
  },
  {
    title: "Networking soberano",
    description:
      "Encontro opcional no sábado à noite para troca de experiências e conexões entre participantes.",
    icon: "network" as const,
    image: "/images/events/dominando-bitcoin/benefits/networking.jpg",
    tags: ["Rede", "Troca", "Presencial"],
  },
];

export const blindadoThemes = [
  {
    title: "Soberania e segurança",
    text: "Fundamentos, autocustódia e cuidados com ativos digitais.",
    image: "/images/gallery/gallery-01.png",
  },
  {
    title: "Carteiras e chaves",
    text: "Tipos de carteiras, recuperação e redução de risco operacional.",
    image: "/images/gallery/gallery-04.png",
  },
  {
    title: "Privacidade responsável",
    text: "Rastreabilidade, exposição de dados e proteção contra golpes.",
    image: "/images/gallery/gallery-07.jpg",
  },
  {
    title: "Ecossistema DeFi",
    text: "Protocolos, contratos inteligentes e riscos operacionais.",
    image: "/images/gallery/gallery-09.jpg",
  },
  {
    title: "Estratégias avançadas",
    text: "Empréstimos, alavancagem, opções e critérios para não operar.",
    image: "/images/gallery/gallery-12.jpg",
  },
];

export const blindadoDays = [
  {
    id: "dia-1",
    label: "Dia 1",
    date: "Sábado, 30/01",
    title: "Autocustódia, privacidade e segurança",
    outcome:
      "Ao final do dia, você deverá saber identificar os principais cuidados para manter controle e segurança sobre seus ativos digitais.",
    topics: [
      {
        title: "Fundamentos",
        text: "Soberania financeira digital, Bitcoin, blockchain e o papel da autocustódia.",
      },
      {
        title: "Carteiras e proteção",
        text: "Tipos de carteiras, chaves privadas, frases de recuperação e práticas para reduzir riscos.",
      },
      {
        title: "Privacidade financeira",
        text: "Rastreabilidade, exposição de dados e boas práticas, respeitando obrigações legais.",
      },
      {
        title: "Atividade prática",
        text: "Observar o funcionamento de uma carteira e revisar um checklist pessoal de segurança.",
      },
    ],
  },
  {
    id: "dia-2",
    label: "Dia 2",
    date: "Domingo, 31/01",
    title: "DeFi, crédito e estratégias avançadas",
    outcome:
      "Ao final do dia, você deverá compreender oportunidades, limitações e riscos das principais operações e ter critérios para aprofundamento responsável.",
    topics: [
      {
        title: "Ecossistema DeFi",
        text: "Protocolos, contratos inteligentes e riscos operacionais.",
      },
      {
        title: "Empréstimos com garantia",
        text: "Colateral, relação dívida/garantia, juros e mecanismos de liquidação.",
      },
      {
        title: "Alavancagem e opções",
        text: "Como amplificam ganhos e perdas, cenários de uso e riscos — sem promessas de retorno.",
      },
      {
        title: "Estudos de caso",
        text: "Cenários simulados e critérios para decidir quando não utilizar uma estratégia.",
      },
    ],
  },
] as const;

export const blindadoNetworking = {
  title: "Networking opcional — sábado à noite",
  text: "Encontro especial de relacionamento, troca de experiências e conexões entre participantes.",
  price: "+ R$ 500",
  note: "Ingresso adicional. Horário e local a confirmar.",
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
    name: "Workshop — 1 dia",
    tagline: "Escolha o sábado ou o domingo e vivencie um dia completo de conteúdo.",
    price: "R$ 4.000",
    featured: false,
    benefits: [
      "1 dia de workshop presencial",
      "Alimentação no dia escolhido",
      "Material para anotações e conteúdo",
      "Hardwallets (detalhes a confirmar)",
    ],
  },
  {
    id: "2-dias",
    name: "Workshop — 2 dias",
    tagline: "A trilha completa: soberania no sábado e DeFi no domingo.",
    price: "R$ 6.000",
    featured: true,
    benefits: [
      "Dois dias presenciais (30 e 31/01)",
      "Alimentação nos dois dias",
      "Material para anotações e conteúdo",
      "Hardwallets (detalhes a confirmar)",
    ],
  },
  {
    id: "networking",
    name: "Networking sábado à noite",
    tagline: "Add-on opcional para quem quer conectar com a rede no sábado à noite.",
    price: "+ R$ 500",
    featured: false,
    benefits: [
      "Encontro de relacionamento",
      "Troca de experiências",
      "Conexões entre participantes",
      "Horário e local a confirmar",
    ],
  },
] as const;

export const blindadoTicketOptions = [
  { value: "1-dia", label: "Workshop — 1 dia (R$ 4.000)" },
  { value: "2-dias", label: "Workshop — 2 dias (R$ 6.000)" },
  { value: "2-dias-networking", label: "2 dias + networking (+ R$ 500)" },
  { value: "ainda-nao-sei", label: "Ainda não sei" },
] as const;

export const blindadoHosts = [
  {
    name: "Elídio Segundo",
    role: "Especialista convidado · Workshop 2027",
    bio: "Conduz o workshop com foco em autocustódia, privacidade, DeFi e critérios de risco — conteúdo educacional, sem promessa de rentabilidade.",
    image: "/images/events/bitcoin-blindado/eligio-segundo.png",
    pillars: ["Autocustódia", "DeFi", "Risco"],
  },
  {
    name: "Caminho Soberano",
    role: "Realização",
    bio: "Comunidade e escola de soberania financeira que reúne formação, encontros presenciais e uma rede de pessoas decididas a retomar o controle do próprio dinheiro.",
    image: "/images/founder/tarcisio-machado-expert.png",
    pillars: ["Soberania", "Comunidade", "Prática"],
  },
] as const;

export const blindadoFaqs = [
  {
    q: "Posso fazer só um dia?",
    a: "Sim. O workshop permite escolher 1 dia (R$ 4.000) ou os 2 dias (R$ 6.000). O networking do sábado à noite é opcional e cobrado à parte.",
  },
  {
    q: "O que está incluso no ingresso?",
    a: "Alimentação, material para anotações, material de conteúdo e hardwallets. Detalhes de entrega, modelo das hardwallets e condições serão confirmados pela organização.",
  },
  {
    q: "Como funciona o networking?",
    a: "É um encontro opcional no sábado à noite, com ingresso adicional de R$ 500. Horário e local serão confirmados depois.",
  },
  {
    q: "Já posso pagar online?",
    a: "Neste momento, garanta sua vaga pelo WhatsApp. A organização confirma condições e próximos passos do pagamento.",
  },
  {
    q: "Isso é recomendação de investimento?",
    a: "Não. É material informativo e educacional. Não constitui recomendação individual de investimento nem promessa de rentabilidade. Operações com criptoativos e DeFi envolvem risco de perda, inclusive integral.",
  },
];
