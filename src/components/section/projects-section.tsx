"use client";

import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import { DATA } from "@/data/resume";
import { type L, useLang } from "@/lib/i18n";

const BLUR_FADE_DELAY = 0.04;

type Project = (typeof DATA.workProjects)[number] | (typeof DATA.projects)[number];

function ProjectGroup({ title, projects }: { title: L; projects: readonly Project[] }) {
  const { t } = useLang();
  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-lg font-semibold">{t(title)}</h3>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {projects.map((project, id) => (
          <BlurFade
            key={project.title.en}
            delay={BLUR_FADE_DELAY * 2 + id * 0.05}
            className="h-full"
          >
            <ProjectCard
              href={project.href}
              title={t(project.title)}
              description={t(project.description)}
              dates={t(project.dates)}
              status={t(project.status)}
              live={project.status.live}
              tags={project.technologies}
              image={project.image}
            />
          </BlurFade>
        ))}
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const { t } = useLang();
  return (
    <section id="projects">
      <div className="flex min-h-0 flex-col gap-y-8">
        <div className="flex flex-col gap-y-4 items-center justify-center">
          <div className="flex items-center w-full">
            <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
            <div className="border bg-primary z-10 rounded-xl px-4 py-1">
              <span className="text-background text-sm font-medium">
                {t({ zh: "项目", en: "My Projects" })}
              </span>
            </div>
            <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
          </div>
          <div className="flex flex-col gap-y-3 items-center justify-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
              {t({ zh: "我做过的东西", en: "Things I've built" })}
            </h2>
            <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed text-balance text-center">
              {t({
                zh: "一边在大厂把大模型做进业务，一边和 Coding Agent 把自己的点子做成产品。标着「在线试玩」的，点开就能玩。",
                en: "LLMs in production at my internships, and my own ideas built with coding agents. Anything marked Play is one click away.",
              })}
            </p>
          </div>
        </div>
        <ProjectGroup
          title={{ zh: "实习项目", en: "At work" }}
          projects={DATA.workProjects}
        />
        <ProjectGroup
          title={{ zh: "个人作品", en: "On my own" }}
          projects={DATA.projects}
        />
      </div>
    </section>
  );
}
