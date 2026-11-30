"use client";

import { MoonStar } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import {
  blindadoDays,
  blindadoNetworking,
} from "@/lib/event-bitcoin-blindado";

export function BlindadoAgenda() {
  const reduce = useReducedMotion();

  return (
    <section id="cronograma" className="relative border-t border-white/8 bg-background py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
            Programação preliminar
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">
            Dois dias de aprendizado e prática
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/65 md:text-lg">
            Conteúdo sujeito à validação final de Elídio Segundo. Explicações,
            demonstrações e exercícios orientados.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {blindadoDays.map((day, index) => (
            <motion.article
              key={day.id}
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="rounded-[1.75rem] border border-white/10 bg-surface p-6 md:p-8"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">
                {day.label} · {day.date}
              </p>
              <h3 className="mt-3 text-2xl font-bold text-white md:text-3xl">
                {day.title}
              </h3>
              <ul className="mt-6 space-y-4">
                {day.topics.map((topic) => (
                  <li key={topic.title} className="border-t border-white/10 pt-4 first:border-t-0 first:pt-0">
                    <p className="font-semibold text-white">{topic.title}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/65">
                      {topic.text}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="mt-6 rounded-2xl border border-accent/20 bg-accent/5 px-4 py-3 text-sm leading-relaxed text-white/80">
                {day.outcome}
              </p>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="mt-6 flex flex-col gap-4 rounded-[1.75rem] border border-accent/25 bg-accent/5 p-6 md:flex-row md:items-center md:justify-between md:p-8"
        >
          <div className="flex gap-4">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10 text-accent">
              <MoonStar size={22} />
            </span>
            <div>
              <h3 className="text-xl font-bold text-white">
                {blindadoNetworking.title}
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/70">
                {blindadoNetworking.text} {blindadoNetworking.note}
              </p>
            </div>
          </div>
          <p className="shrink-0 text-2xl font-extrabold text-accent md:text-3xl">
            {blindadoNetworking.price}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
