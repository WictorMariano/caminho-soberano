import {
  defiAgenda,
  defiAudiences,
  defiAvailability,
  defiBenefits,
  defiFaqs,
  defiHosts,
  defiInterests,
  defiLevels,
  defiMentorshipInterest,
  defiThemes,
} from "@/lib/event-defi-soberano";

export const BLINDADO_EVENT_SLUG = "bitcoin-blindado" as const;
export const BLINDADO_EVENT_PATH = `/eventos/${BLINDADO_EVENT_SLUG}`;

export const blindadoEventMeta = {
  title: "Bitcoin Blindado",
  shortTitle: "Bitcoin Blindado",
  location: "São Paulo - SP",
  dateLabel: "Data a definir",
  format: "Imersão presencial",
  partners: "Caminho Soberano + Eligio Segundo",
  headline:
    "O guia definitivo presencial para blindar seu patrimônio em bitcoin e além.",
  subheadline:
    "Uma imersão presencial em São Paulo com Eligio Segundo e Caminho Soberano, combinando fundamentos, método, prática guiada e conexões.",
  cta: "Quero entrar na lista de espera",
  notice:
    "Cadastro gratuito, sem compromisso de compra. Data, local, vagas e condições comerciais serão comunicados depois.",
};

export const blindadoLevels = defiLevels;
export const blindadoInterests = defiInterests;
export const blindadoAvailability = defiAvailability;
export const blindadoMentorshipInterest = defiMentorshipInterest;
export const blindadoAudiences = defiAudiences;
export const blindadoBenefits = defiBenefits;
export const blindadoThemes = defiThemes;
export const blindadoAgenda = defiAgenda;
export const blindadoFaqs = defiFaqs;

const caminhoHost = defiHosts.find((host) => host.name === "Caminho Soberano")!;

export const blindadoHosts = [
  {
    name: "Eligio Segundo",
    role: "Especialista em Bitcoin e proteção patrimonial",
    bio: "Conduz a imersão com foco em fundamentos, método e prática para blindar patrimônio em bitcoin, sempre com atenção aos riscos reais do mercado.",
    image: "/images/events/bitcoin-blindado/eligio-segundo.png",
    pillars: ["Bitcoin", "Proteção", "Método"],
  },
  caminhoHost,
] as const;
