/* eslint-disable @next/next/no-img-element */
"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import Markdown from "react-markdown";

function ProjectImage({ src, alt }: { src: string; alt: string }) {
  const [imageError, setImageError] = useState(false);

  if (!src || imageError) {
    return <div className="size-full bg-muted" />;
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className="size-full object-cover"
      onError={() => setImageError(true)}
    />
  );
}

interface Props {
  title: string;
  href?: string;
  description: string;
  dates: string;
  status: string;
  live: boolean;
  tags: readonly string[];
  image: string;
}

export function ProjectCard({ title, href, description, dates, status, live, tags, image }: Props) {
  const Wrapper = href ? "a" : "div";
  return (
    <Wrapper
      {...(href ? { href, target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-xl border border-border transition-all duration-200",
        href &&
          "hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      )}
    >
      <div className="aspect-video shrink-0 overflow-hidden border-b">
        <ProjectImage src={image} alt="" />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-1">
            <h4 className="font-semibold leading-snug">{title}</h4>
            <time className="text-xs text-muted-foreground">{dates}</time>
          </div>
          <span
            className={cn(
              "inline-flex flex-none items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium",
              live ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
            )}
          >
            {status}
            {live && <ArrowUpRight className="size-3" aria-hidden />}
          </span>
        </div>
        <div className="prose max-w-full flex-1 text-pretty font-sans text-sm leading-relaxed text-muted-foreground dark:prose-invert">
          <Markdown>{description}</Markdown>
        </div>
        <div className="mt-auto flex flex-wrap gap-1">
          {tags.map((tag) => (
            <Badge
              key={tag}
              className="h-6 w-fit border border-border px-2 text-[11px] font-medium"
              variant="outline"
            >
              {tag}
            </Badge>
          ))}
        </div>
      </div>
    </Wrapper>
  );
}
