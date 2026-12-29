import { focusAreas } from "@/data";

export function About() {
  return (
    <section className="mb-20" id="about">
      <h2 className="mb-8 flex items-baseline gap-4 font-serif text-2xl text-ink">
        About
        <span className="h-px flex-1 self-center bg-line" />
      </h2>

      <div className="space-y-4 text-[15px] leading-relaxed text-soft">
        <p>
          I&apos;m a Staff AI Engineer at Lattice Semiconductor, building an
          agent and data platform for chip design. The goal is simple: give
          engineers AI agents that understand their tools, their data, and the
          way they already work.
        </p>
        <p>
          That takes more than knowing AI models. Over 10 years in IT, 7+ of
          them in AI, I&apos;ve picked up the pieces one job at a time:
          enterprise systems at IBM, NLP and model fine-tuning at Icertis, then
          healthcare AI at Evolent, where I took systems from idea to
          production and{" "}
          <span className="font-medium text-ink">delivered $1M+ in business value</span>.
          Along the way I learned to deploy, monitor, and maintain what I
          build, and to start from the business problem.
        </p>
        <p>
          Now I&apos;m putting those pieces together: designing MCP servers
          that connect agents to engineering tools, the harnesses that keep
          agents reliable, and shared frameworks that teams can reuse across
          workflows.
        </p>
        <p>
          It also brings me back to electronics, which I studied for my
          master&apos;s. I&apos;m building on that base by learning how VLSI
          and EDA teams work day to day, because the better I understand their
          work, the more useful the platform becomes.
        </p>
        <p className="text-sm text-faint">
          M.Tech · Electronics Engineering · Walchand College of Engineering, 2016
          <span className="mx-2">·</span>
          Generative AI Nanodegree (Udacity, 2024)
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {focusAreas.map((area) => (
          <span
            key={area}
            className="rounded-full border border-line bg-card px-3 py-1 font-mono text-[11px] tracking-wider text-soft"
          >
            {area}
          </span>
        ))}
      </div>
    </section>
  );
}
