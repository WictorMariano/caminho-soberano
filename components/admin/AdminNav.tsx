"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BellRing,
  GraduationCap,
  KeyRound,
  LayoutDashboard,
  ListChecks,
  Megaphone,
  MessageCircle,
  Route,
  UserRound,
} from "lucide-react";

import { cn } from "@/lib/utils";

const groups = [
  {
    label: "Visão geral",
    links: [{ href: "/admin", label: "Dashboard", icon: LayoutDashboard }],
  },
  {
    label: "Conteúdo",
    links: [
      { href: "/admin/edu", label: "Edu", icon: GraduationCap },
      { href: "/admin/trilhas", label: "Trilhas", icon: Route },
      { href: "/admin/anuncios", label: "Anúncios", icon: Megaphone },
      { href: "/admin/avisos", label: "Avisos", icon: BellRing },
    ],
  },
  {
    label: "Pessoas",
    links: [
      { href: "/admin/membros", label: "Membros", icon: UserRound },
      { href: "/admin/lista-de-espera", label: "Lista de espera", icon: ListChecks },
      { href: "/admin/grupo-whatsapp", label: "Grupo WhatsApp", icon: MessageCircle },
    ],
  },
  {
    label: "Conta",
    links: [{ href: "/admin/conta", label: "Senha e conta", icon: KeyRound }],
  },
] as const;

export function AdminNav({ activeHref }: { activeHref?: string }) {
  const currentPath = usePathname();
  const pathname = activeHref ?? currentPath;

  return (
    <nav className="flex gap-1 overflow-x-auto lg:flex-col lg:gap-5">
      {groups.map((group) => (
        <div key={group.label} className="flex gap-1 lg:flex-col">
          <p className="mb-1 hidden px-3.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/35 lg:block">
            {group.label}
          </p>
          {group.links.map(({ href, label, icon: Icon }) => {
            const active =
              href === "/admin" ? pathname === href : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex shrink-0 items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition",
                  active
                    ? "bg-accent text-accent-ink"
                    : "text-slate-300 hover:bg-white/5 hover:text-white",
                )}
              >
                <Icon size={17} />
                {label}
              </Link>
            );
          })}
        </div>
      ))}
    </nav>
  );
}
