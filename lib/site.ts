import { BLINDADO_EVENT_PATH } from "@/lib/event-bitcoin-blindado";
import { EVENT_PATH } from "@/lib/event-bitcoin-pratica";
import { DEFI_EVENT_PATH } from "@/lib/event-defi-soberano";

/** Links do menu — apenas páginas reais do site */
export const mainNav = [
  { href: "/", label: "Home" },
  { href: "/#eventos", label: "Eventos" },
  { href: "/conteudo", label: "Conteúdo" },
  { href: "/comunidade", label: "Comunidade" },
  { href: "/sobre", label: "Sobre" },
] as const;

export const footerNav = [
  { href: "/sobre", label: "Sobre" },
  { href: "/eventos", label: "Eventos" },
  { href: "/conteudo", label: "Conteúdo" },
  { href: "/comunidade", label: "Comunidade" },
  { href: "/workshop-pne", label: "Workshop PNE" },
  { href: "/faq", label: "FAQ" },
  { href: "/politica-de-privacidade", label: "Privacidade" },
  { href: "/termos-de-uso", label: "Termos de Uso" },
] as const;

/** Lista completa de páginas públicas do site (rodapé) */
export const sitePages = [
  { href: "/", label: "Home" },
  { href: "/eventos", label: "Eventos" },
  { href: "/lista-de-espera", label: "Lista de espera" },
  { href: "/conteudo", label: "Conteúdo" },
  { href: "/comunidade", label: "Comunidade" },
  { href: "/sobre", label: "Sobre" },
  { href: "/workshop-pne", label: "Workshop PNE" },
  { href: EVENT_PATH, label: "Dominando o Bitcoin" },
  { href: DEFI_EVENT_PATH, label: "DeFi Soberano" },
  { href: BLINDADO_EVENT_PATH, label: "Bitcoin Blindado" },
  { href: "/eventos/programa-nova-economia", label: "Programa Nova Economia" },
  { href: "/membros/login", label: "Área de membros" },
  { href: "/faq", label: "FAQ" },
] as const;

export const footerLegalPages = [
  { href: "/politica-de-privacidade", label: "Política de Privacidade" },
  { href: "/termos-de-uso", label: "Termos de Uso" },
] as const;

export const ctaNav = {
  href: "/eventos",
  label: "Oportunidade",
} as const;

export const membersLoginNav = {
  href: "/membros/login",
  label: "Login",
} as const;

export const socialLinks = {
  instagram: "https://www.instagram.com/ocaminhosoberano/",
  x: "https://x.com/",
  youtube: "https://www.youtube.com/",
  /** Comunidade gratuita — conteúdo semanal e lives */
  whatsappCommunity: "https://chat.whatsapp.com/",
} as const;

export const siteContact = {
  email: "contato@caminhosoberano.com.br",
  supportPhone: "+55 43 9660-0353",
  supportPhoneHref: "tel:+554396600353",
  supportWhatsappHref: `https://wa.me/554396600353?text=${encodeURIComponent(
    "Olá! Vim pelo site do Caminho Soberano e gostaria de falar com o suporte.",
  )}`,
} as const;

export const legalLinks = [
  { href: "/politica-de-privacidade", label: "Política de Privacidade" },
  { href: "/termos-de-uso", label: "Termos de Uso" },
] as const;

export const educationProducts = [
  {
    id: "imersao-bitcoin",
    title: "Imersão Bitcoin na Prática",
    description:
      "Do zero à autocustódia: wallets, segurança, operação real e os erros que mais custam caro.",
    tag: "Presencial",
    href: EVENT_PATH,
  },
  {
    id: "trilha-autocustodia",
    title: "Trilha de Autocustódia",
    description:
      "Passo a passo para guardar seus próprios bitcoin com segurança, sem depender de corretoras.",
    tag: "Treinamento",
    href: "/conteudo#educacao",
  },
  {
    id: "soberania-patrimonial",
    title: "Soberania Patrimonial",
    description:
      "Estratégias para proteger patrimônio, reduzir exposição a bloqueios e pensar em liberdade de longo prazo.",
    tag: "Formação",
    href: "/conteudo#educacao",
  },
  {
    id: "lives-semanais",
    title: "Lives e Conteúdo Semanal",
    description:
      "Atualizações, alertas e aulas ao vivo na comunidade, para manter o aprendizado em movimento.",
    tag: "Comunidade",
    href: "/comunidade",
  },
] as const;

export const siteFaqs = [
  {
    question: "Como faço para participar dos eventos?",
    answer:
      'Basta clicar no botão "Inscreva-se Agora" e preencher o formulário com seus dados.',
  },
  {
    question: "Os eventos são presenciais ou online?",
    answer:
      "Nossos eventos são presenciais, realizados mensalmente em locais estratégicos.",
  },
  {
    question: "Existe algum pré-requisito para participar?",
    answer:
      "Não. Qualquer pessoa interessada em liberdade e soberania pode participar.",
  },
  {
    question: "Qual o valor de inscrição?",
    answer:
      "Os valores variam de R$500,00 a R$5.000,00, dependendo do tipo de evento.",
  },
  {
    question: "Como o Caminho Soberano se diferencia de outros eventos?",
    answer:
      "Oferecemos uma experiência única de aprendizado e conexões profundas com um networking de altíssimo nível.",
  },
];
