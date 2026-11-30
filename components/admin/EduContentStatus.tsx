"use client";

import { useEffect, useState } from "react";

import {
  EDU_CONTENT_STORAGE_KEY,
  EDU_CONTENT_UPDATED_EVENT,
  getLessonContent,
  parseEduContentMap,
} from "@/lib/edu/content";

export function EduContentStatus({
  schoolSlug,
  moduleSlug,
  lessonSlug,
}: {
  schoolSlug: string;
  moduleSlug: string;
  lessonSlug: string;
}) {
  const [label, setLabel] = useState<"loading" | "ready" | "empty">("loading");

  useEffect(() => {
    function load() {
      const map = parseEduContentMap(
        window.localStorage.getItem(EDU_CONTENT_STORAGE_KEY),
      );
      const content = getLessonContent(map, schoolSlug, moduleSlug, lessonSlug);
      const ready =
        content.videoUrl.trim().length > 0 ||
        content.description.trim().length > 0 ||
        content.downloads.length > 0;
      setLabel(ready ? "ready" : "empty");
    }
    load();
    window.addEventListener(EDU_CONTENT_UPDATED_EVENT, load);
    window.addEventListener("storage", load);
    return () => {
      window.removeEventListener(EDU_CONTENT_UPDATED_EVENT, load);
      window.removeEventListener("storage", load);
    };
  }, [schoolSlug, moduleSlug, lessonSlug]);

  if (label === "loading") {
    return <span className="text-xs text-slate-500">…</span>;
  }

  if (label === "ready") {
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
