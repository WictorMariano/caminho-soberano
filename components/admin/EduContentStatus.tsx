export function EduContentStatus({ ready }: { ready: boolean }) {
  if (ready) {
    return (
      <span className="inline-flex rounded-full bg-emerald-400/15 px-2.5 py-1 text-xs font-semibold text-emerald-200">
        Conteúdo pronto
      </span>
    );
  }

  return (
    <span className="inline-flex rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold text-slate-300">
      Sem conteúdo
    </span>
  );
}
