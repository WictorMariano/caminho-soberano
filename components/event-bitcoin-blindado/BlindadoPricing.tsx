"use client";

import { ArrowUpRight, Check, Moon, Sparkles, Ticket } from "lucide-react";

import {
  blindadoIncluded,
  blindadoTickets,
  blindadoWhatsAppHref,
} from "@/lib/event-bitcoin-blindado";
import { cn } from "@/lib/utils";

const icons = {
  "1-dia": Ticket,
  "2-dias": Sparkles,
  networking: Moon,
} as const;

export function BlindadoPricing() {
  return (
    <section id="ingressos" className="relative scroll-mt-24 border-t border-white/8 bg-background py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
            Investimento · Circuito 2027
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">
            Escolha seu ingresso
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/65 md:text-lg">
            Incluso no ingresso do workshop: {blindadoIncluded.join(", ").toLowerCase()}.
            Detalhes de entrega, modelo das hardwallets e condições serão
            confirmados pela organização.
          </p>
        </div>

        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
          {blindadoTickets.map((ticket) => {
            const Icon = icons[ticket.id];
            return (
              <article
                key={ticket.id}
                className={cn(
                  "pne-project-card group relative flex h-full flex-col rounded-[1.75rem] border",
                  ticket.featured &&
                    "!border-accent/60 shadow-[0_0_0_1px_rgba(247,147,26,0.22),0_30px_70px_-30px_rgba(247,147,26,0.4)] lg:-mt-3 lg:mb-3",
                )}
              >
                <div className="pne-project-card__shine" aria-hidden />
                <div className="relative flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      {ticket.featured ? (
                        <span className="mb-3 inline-flex rounded-full bg-accent px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-accent-ink">
                          Mais completo
                        </span>
                      ) : null}
                      <h3 className="text-xl font-semibold leading-snug text-white">
                        {ticket.name}
                      </h3>
                    </div>
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/80">
                      <Icon size={20} />
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">
                    {ticket.tagline}
                  </p>

                  <div className="mt-6">
                    <p className="text-4xl font-extrabold tracking-tight text-white">
                      {ticket.price}
                    </p>
                  </div>

                  <ul className="mt-6 flex-1 space-y-3 border-t border-white/10 pt-6">
                    {ticket.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-3 text-sm leading-relaxed text-white/80"
                      >
                        <Check
                          size={16}
                          className="mt-0.5 shrink-0 text-accent"
                          aria-hidden
                        />
                        {benefit}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={blindadoWhatsAppHref(ticket.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition",
                      ticket.featured
                        ? "bg-accent text-accent-ink hover:brightness-105"
                        : "border border-white/15 bg-white/[0.04] text-white hover:border-accent/40 hover:text-accent",
                    )}
                  >
                    Garantir vaga
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
