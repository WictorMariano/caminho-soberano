"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";

import { blindadoAgenda } from "@/lib/event-bitcoin-blindado";

type AgendaTalk = {
  id: string;
  moment: string;
  title: string;
  text: string;
};

const easeOut = [0.22, 1, 0.36, 1] as const;

export function BlindadoAgendaTimeline({
  items = blindadoAgenda,
  title = "Programação do workshop",
  subtitle = "Sábado de soberania e autocustódia. Domingo de DeFi com critério.",
}: {
  items?: readonly AgendaTalk[];
  title?: string;
  subtitle?: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.75", "end 0.4"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={sectionRef}
      id="cronograma"
      className="relative scroll-mt-24 overflow-hidden bg-background py-16 text-white md:py-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,color-mix(in_srgb,var(--accent)_16%,transparent),transparent_55%)]"
      />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: reduce ? 0 : 0.55, ease: easeOut }}
        >
          <h2 className="text-balance text-3xl font-bold tracking-tight md:text-5xl">
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/65 md:text-lg">
            {subtitle}
          </p>
        </motion.div>

        <div className="relative mx-auto mt-14 max-w-4xl md:mt-20">
          <div
            aria-hidden
            className="absolute left-[0.6875rem] top-3 bottom-3 w-px bg-white/12 md:left-1/2 md:-translate-x-1/2"
          />
          <motion.div
            aria-hidden
            style={{
              scaleY: reduce ? 1 : lineScale,
              transformOrigin: "top center",
            }}
            className="absolute left-[0.6875rem] top-3 bottom-3 w-px bg-gradient-to-b from-accent via-accent to-accent/25 md:left-1/2 md:-translate-x-1/2"
          />

          <ol className="relative space-y-14 md:space-y-20">
            {items.map((item, index) => (
              <TimelineTopic
                key={item.id}
                item={item}
                index={index}
                reduce={!!reduce}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function TimelineTopic({
  item,
  index,
  reduce,
}: {
  item: AgendaTalk;
  index: number;
  reduce: boolean;
}) {
  const left = index % 2 === 0;
  const fromX = left ? -36 : 36;

  const blockVariants: Variants = reduce
    ? {
        hidden: { opacity: 1, x: 0 },
        show: { opacity: 1, x: 0 },
      }
    : {
        hidden: { opacity: 0, x: fromX },
        show: {
          opacity: 1,
          x: 0,
          transition: {
            duration: 0.55,
            ease: easeOut,
            when: "beforeChildren",
            staggerChildren: 0.12,
          },
        },
      };

  const lineVariants: Variants = reduce
    ? {
        hidden: { opacity: 1, y: 0 },
        show: { opacity: 1, y: 0 },
      }
    : {
        hidden: { opacity: 0, y: 14 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.4, ease: easeOut },
        },
      };

  const revealVariants: Variants = reduce
    ? {
        hidden: { opacity: 1, y: 0 },
        show: { opacity: 1, y: 0 },
      }
    : {
        hidden: { opacity: 0, y: "110%" },
        show: {
          opacity: 1,
          y: "0%",
          transition: { duration: 0.5, ease: easeOut },
        },
      };

  return (
    <li className="relative md:grid md:grid-cols-2 md:gap-16">
      <motion.div
        aria-hidden
        initial={reduce ? false : { scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.55 }}
        transition={{ duration: reduce ? 0 : 0.35, ease: easeOut }}
        className="absolute left-[0.6875rem] top-2 z-10 h-3 w-3 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_0_6px_#120904,0_0_18px_color-mix(in_srgb,var(--accent)_55%,transparent)] md:left-1/2"
      />
      {!reduce ? (
        <motion.div
          aria-hidden
          initial={{ scale: 0.4, opacity: 0.7 }}
          whileInView={{ scale: 2.4, opacity: 0 }}
          viewport={{ once: true, amount: 0.55 }}
          transition={{ duration: 0.7, ease: easeOut, delay: 0.08 }}
          className="pointer-events-none absolute left-[0.6875rem] top-2 z-[9] h-3 w-3 -translate-x-1/2 rounded-full bg-accent/50 md:left-1/2"
        />
      ) : null}

      <motion.div
        variants={blockVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.45 }}
        className={`pl-10 md:pl-0 ${
          left
            ? "md:col-start-1 md:pr-4 md:text-right"
            : "md:col-start-2 md:pl-4 md:text-left"
        }`}
      >
        <div className="overflow-hidden">
          <motion.p
            variants={revealVariants}
            className="text-xs font-semibold tracking-[0.14em] text-accent"
          >
            {item.moment}
          </motion.p>
        </div>
        <div className="mt-2 overflow-hidden">
          <motion.h3
            variants={revealVariants}
            className="text-xl font-bold tracking-tight text-white md:text-2xl"
          >
            {item.title}
          </motion.h3>
        </div>
        <motion.p
          variants={lineVariants}
          className={`mt-2 max-w-md text-sm leading-relaxed text-white/65 md:text-base ${
            left ? "md:ml-auto" : ""
          }`}
        >
          {item.text}
        </motion.p>
      </motion.div>
    </li>
  );
}
