import { focusAreas } from "@/data";

export function About() {
  return (
    <section className="mb-20" id="about">
      <h2 className="mb-8 flex items-baseline gap-4 font-serif text-2xl text-ink">
        About
        <span className="h-px flex-1 self-center bg-line" />
      </h2>

      <div className="max-w-xl space-y-4 text-[15px] leading-relaxed text-soft">
        <p>
          Staff AI Engineer with 10 years in IT — 7+ years designing and
          deploying production AI systems across enterprise, healthcare, and
          semiconductor EDA. Currently building LLM orchestration and RAG
          pipelines for FPGA tooling at Lattice Semiconductor.
        </p>
        <p>
          Proven record of{" "}
          <span className="font-medium text-ink">delivering $1M+ in business value</span>{" "}
          through end-to-end AI system ownership: architecture, modelling, deployment,
          observability, and continuous improvement.
        </p>
        <p>
          I got here the long way — mainframes at IBM, then NLP and contract
          intelligence at Icertis (where ML, deep learning, and language models
          became my craft), then healthcare GenAI, now agentic AI for chip
          design. Each move meant learning on the job, mostly by shipping
          rather than studying first. Modern AI tooling makes me faster, but
          the thinking and the architecture stay mine.
        </p>
        <p className="text-sm text-faint">
          M.Tech · Electronics Engineering · Walchand College of Engineering, 2016
          <span className="mx-2">·</span>
          Generative AI Nanodegree (Udacity, 2024)
        </p>
      </div>

      <p className="mt-8 max-w-xl text-[15px] leading-relaxed text-soft">
        The tool follows the problem: rules when the answer can be written
        down, a small model when the signal&apos;s in the data, an LLM when
        the input is language, OCR when it&apos;s pixels.
      </p>

      <div className="mt-8 flex max-w-lg flex-wrap gap-2">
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
