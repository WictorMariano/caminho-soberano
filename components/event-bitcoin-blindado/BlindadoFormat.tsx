"use client";

import { CheckCircle2 } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { blindadoOutcomes } from "@/lib/event-bitcoin-blindado";

export function BlindadoFormat() {
  const reduce = useReducedMotion();

  return (
    <section className="relative border-t border-white/8 bg-surface py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
            Formato e resultado esperado
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">
            Resultado esperado
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/65 md:text-lg">
            Dois dias presenciais para sair com clareza prática, sem promessa de
            lucro.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {blindadoOutcomes.map((item, index) => (
            <motion.article
              key={item.title}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="rounded-[1.5rem] border border-white/10 bg-background p-6"
            >
              <CheckCircle2 className="text-accent" size={22} />
              <h3 className="mt-4 text-lg font-bold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/65">
                {item.text}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
