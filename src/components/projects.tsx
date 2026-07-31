import Link from "next/link";
import { projects, methods } from "@/data";
import { siteConfig } from "@/config/site";
import { MethodIcon } from "@/components/method";

export function Projects() {
  return (
    <section className="mb-20" id="projects">
      <h2 className="mb-8 flex items-baseline gap-4 font-serif text-2xl text-ink">
        Projects
        <span className="h-px flex-1 self-center bg-line" />
      </h2>

      <div className="grid gap-5 sm:grid-cols-2">
        {projects.map((project) => (
          <Link
            key={project.title}
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col rounded-lg border border-line bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-sm"
          >
            <div className="mb-2 flex items-baseline justify-between gap-3">
              <span className="font-serif text-lg text-ink transition-colors group-hover:text-accent">
                {project.title}
              </span>
              <span className="shrink-0 font-mono text-xs text-faint transition-colors group-hover:text-accent">
                github ↗
              </span>
            </div>

            <p className="mb-4 flex-1 text-sm leading-relaxed text-soft">
              {project.description}
            </p>

            <div className="mb-3 flex flex-wrap gap-1.5">
              {project.methods.map((key) => (
                <span
                  key={key}
                  className="inline-flex items-center gap-1 rounded-full border border-line bg-paper px-2 py-0.5 font-mono text-[10px] text-soft"
                >
                  <MethodIcon node={key} className="h-3 w-3 text-accent" />
                  {methods[key].name}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-x-3 gap-y-1">
              {project.tags.map((tag) => (
                <span key={tag} className="font-mono text-[11px] text-faint">{tag}</span>
              ))}
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-8">
        <Link
          href={siteConfig.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-soft underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
        >
          View all on GitHub
        </Link>
      </div>
    </section>
  );
}
