/* eslint-disable @next/next/no-img-element */
"use client";
import { useState } from "react";
import { DATA } from "@/data/resume";
import { useLang } from "@/lib/i18n";

function LogoImage({ src, alt }: { src: string; alt: string }) {
  const [imageError, setImageError] = useState(false);

  if (!src || imageError) {
    return (
      <div className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border bg-muted flex-none" />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border overflow-hidden object-contain flex-none bg-white"
      onError={() => setImageError(true)}
    />
  );
}

export default function WorkSection() {
  const { t } = useLang();
  return (
    <div className="grid w-full gap-6">
      {DATA.work.map((work) => (
        <div
          key={work.company.en + work.start}
          className="flex items-center justify-between gap-x-3"
        >
          <div className="flex min-w-0 flex-1 items-center gap-x-3">
            <LogoImage src={work.logoUrl} alt={t(work.company)} />
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <div className="font-semibold leading-snug">{t(work.company)}</div>
              <div className="font-sans text-sm text-muted-foreground">{t(work.title)}</div>
            </div>
          </div>
          <div className="flex-none text-right text-xs tabular-nums text-muted-foreground">
            {work.start} - {work.end}
          </div>
        </div>
      ))}
    </div>
  );
}
