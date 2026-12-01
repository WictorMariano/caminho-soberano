"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  MapPin,
  ShieldAlert,
  Users,
} from "lucide-react";

import { BlindadoAgendaTimeline } from "@/components/event-bitcoin-blindado/BlindadoAgendaTimeline";
import { BlindadoFormat } from "@/components/event-bitcoin-blindado/BlindadoFormat";
import { BlindadoInterestForm } from "@/components/event-bitcoin-blindado/BlindadoInterestForm";
import { BlindadoPricing } from "@/components/event-bitcoin-blindado/BlindadoPricing";
import { DefiAudience } from "@/components/event-defi-soberano/DefiAudience";
import { DefiBenefits } from "@/components/event-defi-soberano/DefiBenefits";
import { DefiGallery } from "@/components/event-defi-soberano/DefiGallery";
import { DefiHeroMarquee } from "@/components/event-defi-soberano/DefiHeroMarquee";
import { DefiHosts } from "@/components/event-defi-soberano/DefiHosts";
import { SiteFooter } from "@/components/SiteFooter";
import {
  blindadoAgenda,
  blindadoAudiences,
  blindadoBenefits,
  blindadoEventMeta,
  blindadoFaqs,
  blindadoGalleryPhotos,
  blindadoHeroColumnA,
  blindadoHeroColumnB,
  blindadoHosts,
  blindadoNetworking,
  blindadoWhatsAppHref,
} from "@/lib/event-bitcoin-blindado";

export function BitcoinBlindadoEventPage() {
  const reduce = useReducedMotion();

  return (
    <div className="theme-bitcoin min-h-full">
      <main>
        <section className="relative overflow-hidden md:min-h-[100svh]">
          <div className="absolute inset-0 ocean-hero-bg" />
          <div className="absolute inset-0 defi-grid opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#120904]/35 via-transparent to-[#120904]" />

          <div className="relative z-10 mx-auto grid max-w-6xl md:min-h-[100svh] md:grid-cols-2 md:items-stretch">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="flex flex-col justify-center px-5 py-10 md:px-8 md:py-16 lg:pr-10"
            >
              <Link href="/" className="mb-7 inline-flex w-fit items-center gap-3">
                <Image
                  src="/images/brand/logo-mark.png"
                  alt="Caminho Soberano"
                  width={40}
                  height={40}
                  className="h-9 w-auto md:h-10"
                  priority
                />
                <span className="leading-none">
                  <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-white/75 md:text-[0.7rem]">
                    Caminho
                  </span>
                  <span className="block text-sm font-semibold uppercase tracking-[0.14em] text-white md:text-base">
                    Soberano
                  </span>
                </span>
              </Link>

              <p className="text-sm font-semibold text-accent">
                {blindadoEventMeta.workshopLabel}
              </p>
              <h1 className="mt-3 max-w-[11em] text-balance text-[2.2rem] font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[3.3rem]">
                {blindadoEventMeta.title}
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/78 md:text-lg">
                {blindadoEventMeta.headline}
              </p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/58 md:text-base">
                {blindadoEventMeta.subheadline}
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5 text-sm">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-white/88">
                  <MapPin size={14} className="text-accent" />
                  {blindadoEventMeta.location}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-white/88">
                  <CalendarDays size={14} className="text-accent" />
                  {blindadoEventMeta.dateLabel}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-white/88">
                  <Users size={14} className="text-accent" />
                  {blindadoEventMeta.format}
                </span>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#ingressos"
                  className="inline-flex w-fit items-center justify-center rounded-full bg-accent px-7 py-3.5 text-base font-bold text-accent-ink transition hover:brightness-105"
                >
                  {blindadoEventMeta.cta}
                </a>
                <a
                  href="#cronograma"
                  className="inline-flex w-fit items-center justify-center rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-base font-semibold text-white transition hover:border-accent/40 hover:text-accent"
                >
                  Ver programação
                </a>
              </div>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/45">
                {blindadoEventMeta.notice}
              </p>

              <div className="relative mt-10 md:hidden">
                <DefiHeroMarquee
                  columnA={blindadoHeroColumnA}
                  columnB={blindadoHeroColumnB}
                />
              </div>
            </motion.div>

            <motion.div
              initial={reduce ? false : { opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative hidden min-h-full md:block"
            >
              <DefiHeroMarquee
                className="absolute inset-0 min-h-0"
                columnA={blindadoHeroColumnA}
                columnB={blindadoHeroColumnB}
              />
            </motion.div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#fff1e4] text-[#1a0c02]">
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="text-sm font-semibold text-[#c2410c]">
                Circuito 2027 em São Paulo
              </p>
              <h2 className="mt-3 max-w-[14em] text-balance text-3xl font-bold tracking-tight md:text-5xl">
                Dois dias para proteger e operar com mais consciência
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#1a0c02]/75 md:text-lg">
                No sábado: autocustódia, carteiras, privacidade e checklist de
                segurança. No domingo: DeFi, empréstimos, alavancagem, opções e
                estudos de caso com critérios de risco.
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#1a0c02]/75 md:text-lg">
                Escolha um ou dois dias. Some o networking opcional no sábado à
                noite. Conteúdo educacional, sem promessa de rentabilidade.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#cronograma"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1a0c02] px-7 py-3.5 text-sm font-bold text-[#f7931a] transition hover:brightness-110"
                >
                  Ver programação <ArrowRight size={16} />
                </a>
                <a
                  href="#ingressos"
                  className="inline-flex items-center gap-2 rounded-full border border-[#1a0c02]/20 px-7 py-3.5 text-sm font-bold text-[#1a0c02] transition hover:border-[#1a0c02]/40"
                >
                  Ver investimento
                </a>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-md">
              <div className="overflow-hidden rounded-[2rem] border border-[#1a0c02]/10 bg-[#120904] shadow-[0_30px_60px_-30px_rgba(26,12,2,0.45)]">
                <div className="relative aspect-[4/5]">
                  <Image
                    src="/images/events/bitcoin-blindado/eligio-segundo.png"
                    alt="Elídio Segundo"
                    fill
                    sizes="(max-width: 768px) 90vw, 420px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
              <p className="mt-4 text-center text-sm font-medium text-[#1a0c02]/65">
                Elídio Segundo · Especialista convidado
              </p>
            </div>
          </div>
        </section>

        <DefiAudience items={blindadoAudiences} />
        <DefiBenefits
          items={blindadoBenefits}
          title="O que você leva destes dois dias"
          subtitle="Controle seguro dos ativos digitais e aplicações DeFi com critério, em workshop presencial com Elídio Segundo."
        />
        <BlindadoFormat />
        <BlindadoAgendaTimeline
          items={blindadoAgenda}
          title="Programação do workshop"
          subtitle="Sábado de soberania e autocustódia. Domingo de DeFi com critério."
        />

        <section className="border-t border-white/8 bg-background px-5 py-10 md:px-8">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 rounded-[1.5rem] border border-accent/25 bg-accent/5 px-5 py-5 md:flex-row md:items-center md:justify-between md:px-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">
                {blindadoNetworking.pricePrefix}
              </p>
              <h3 className="mt-1 text-xl font-bold text-white">
                {blindadoNetworking.title}
              </h3>
              <p className="mt-2 max-w-2xl text-sm text-white/70">
                {blindadoNetworking.text} {blindadoNetworking.note}
              </p>
            </div>
            <p className="text-3xl font-extrabold text-accent">
              {blindadoNetworking.price}
            </p>
          </div>
        </section>

        <DefiGallery
          title="O clima dos encontros presenciais"
          subtitle="A mesma energia dos workshops do Caminho Soberano: conteúdo aplicável, prática orientada e gente alinhada à soberania financeira."
          photos={blindadoGalleryPhotos}
        />
        <DefiHosts
          hosts={blindadoHosts}
          subtitle="Workshop conduzido por Elídio Segundo, com realização do Caminho Soberano no Circuito 2027."
        />
        <BlindadoPricing />

        <section id="garantir-vaga" className="relative overflow-hidden py-16 md:py-24">
          <Image
            src="/images/gallery/gallery-13.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[#120904]/82" aria-hidden />
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[0.9fr_1.1fr] md:gap-14 md:px-8">
            <div className="flex flex-col justify-center">
              <h2 className="text-3xl font-bold tracking-tight text-white md:text-5xl">
                Reserve sua vaga
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/70 md:text-lg">
                Informe seus dados e a preferência de ingresso. A organização
                confirma os próximos passos pelo WhatsApp.
              </p>
              <p className="mt-5 text-sm leading-relaxed text-white/50">
                {blindadoEventMeta.notice}
              </p>
              <a
                href={blindadoWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-6 py-3 text-sm font-semibold text-white transition hover:border-accent/40 hover:text-accent"
              >
                Preferir WhatsApp agora <ArrowRight size={15} />
              </a>
            </div>
            <div className="rounded-[1.75rem] border border-white/10 bg-[#120904]/92 p-5 backdrop-blur-md md:p-8">
              <BlindadoInterestForm />
            </div>
          </div>
        </section>

        <section className="border-t border-white/8 bg-[#120904] py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-white md:text-4xl">
              Perguntas frequentes
            </h2>
            <div className="mt-10 divide-y divide-white/10 border-t border-white/10">
              {blindadoFaqs.map((item) => (
                <details key={item.q} className="group py-5">
                  <summary className="cursor-pointer list-none text-lg font-semibold text-white marker:content-none">
                    <span className="flex items-start justify-between gap-4">
                      {item.q}
                      <span className="text-accent transition group-open:rotate-45">+</span>
                    </span>
                  </summary>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/65">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="relative py-16 md:py-24">
          <div className="relative mx-auto max-w-6xl px-5 md:px-8">
            <div className="ocean-glow-panel relative min-h-[440px] overflow-hidden rounded-[1.75rem] md:min-h-[500px] md:rounded-[2rem]">
              <div className="absolute inset-y-0 right-0 w-full md:w-[58%]">
                <Image
                  src="/images/events/dominando-bitcoin/hero.png"
                  alt="Público do evento Caminho Soberano"
                  fill
                  sizes="(max-width: 768px) 100vw, 58vw"
                  className="object-cover object-[78%_center]"
                />
              </div>
              <div
                className="absolute inset-0 bg-gradient-to-r from-[#1a0e06] from-0% via-[#1a0e06] via-40% to-transparent to-78%"
                aria-hidden
              />
              <div className="ocean-glow-panel__glow" aria-hidden />
              <div className="ocean-glow-panel__line" aria-hidden />
              <div className="relative z-10 flex min-h-[440px] max-w-xl flex-col justify-center px-7 py-12 sm:px-10 md:min-h-[500px] md:px-14 md:py-16">
                <h2 className="max-w-[12em] text-balance text-3xl font-bold tracking-tight text-white md:text-5xl">
                  Pronto para o Bitcoin Blindado?
                </h2>
                <p className="mt-6 text-base leading-relaxed text-white/80 md:text-lg">
                  São Paulo, 30 e 31 de janeiro de 2027. Workshop com Elídio
                  Segundo sobre soberania financeira digital.
                </p>
                <a
                  href={blindadoWhatsAppHref("Workshop 2 dias")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-accent px-8 py-3.5 text-sm font-semibold text-accent-ink transition hover:brightness-95"
                >
                  {blindadoEventMeta.cta}
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>

            <div className="mt-8 flex gap-4 rounded-[1.5rem] border border-amber-300/20 bg-amber-400/5 p-5 md:p-6">
              <ShieldAlert className="mt-0.5 shrink-0 text-amber-200" size={22} />
              <div>
                <h2 className="text-base font-semibold text-amber-50">
                  Aviso educacional
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-amber-50/75">
                  Material informativo e educacional. Não constitui recomendação
                  individual de investimento nem promessa de rentabilidade.
                  Operações com criptoativos e DeFi envolvem risco de perda,
                  inclusive integral. Programação sujeita à validação de Elídio
                  Segundo. Consulte também nossa{" "}
                  <Link href="/politica-de-privacidade" className="underline hover:text-white">
                    política de privacidade
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
