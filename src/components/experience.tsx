function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex gap-3">
      <span className="shrink-0 text-accent/60">—</span>
      <div className="text-soft">{children}</div>
    </div>
  );
}

export function Experience() {
  return (
    <section className="mb-20" id="experience">
      <h2 className="mb-8 flex items-baseline gap-4 font-serif text-2xl text-ink">
        Experience
        <span className="h-px flex-1 self-center bg-line" />
      </h2>

      <div className="space-y-12 text-[15px]">

        {/* Lattice */}
        <div>
          <div className="mb-1 font-mono text-xs uppercase tracking-wider text-faint">May 2026 – Present</div>
          <div className="mb-4">
            <span className="font-serif text-lg text-ink">Lattice Semiconductor</span>
            <span className="text-faint"> · </span>
            <span className="text-soft">Staff AI Engineer, Agentic AI</span>
          </div>
          <div className="space-y-2.5">
            <Bullet>Agent and data platform for EDA — RAG, LLM orchestration, and data pipelines for low-power FPGA development</Bullet>
            <Bullet>Reusable agent and MCP server frameworks — shared building blocks for different chip design workflows</Bullet>
            <Bullet>Workflow discovery with EDA and VLSI teams — engineering and business needs translated into platform design</Bullet>
          </div>
        </div>

        <div className="border-t border-line" />

        {/* Evolent */}
        <div>
          <div className="mb-1 font-mono text-xs uppercase tracking-wider text-faint">Nov 2022 – May 2026</div>
          <div className="mb-4">
            <span className="font-serif text-lg text-ink">Evolent Health International</span>
            <span className="text-faint"> · </span>
            <span className="text-soft">Lead Data Scientist (Technical IC)</span>
          </div>
          <div className="space-y-2.5">
            <Bullet>
              Hybrid AI decisioning platform — clinical prior auth automation{" "}
              <span className="font-medium text-accent">6% → 45%</span>
              <div className="mt-0.5 text-xs text-faint">$1M+ business impact · Hall of Fame Award 2025</div>
            </Bullet>
            <Bullet>
              Document ingestion pipeline (OCR → NLP → GenAI) with Airflow DAG scheduling
              <div className="mt-0.5 text-xs text-faint">50–60% faster processing · ~$0.5M annual savings</div>
            </Bullet>
            <Bullet>
              Patient summarisation platform — RAG, dense embeddings, GPT-4/Claude, source citation
              <div className="mt-0.5 text-xs text-faint">70–80% reduction in clinical data review time</div>
            </Bullet>
            <Bullet>Health Policy Intelligence tool — multi-source NLP + LLM query-answering with citation</Bullet>
            <Bullet>Multi-layer GenAI guardrails — JSON schema, rule checks, self-critique, HIPAA audit logging</Bullet>
            <Bullet>Production MLOps observability, CI/CD for AI, AWS → Azure migration</Bullet>
          </div>
        </div>

        <div className="border-t border-line" />

        {/* Icertis */}
        <div>
          <div className="mb-1 font-mono text-xs uppercase tracking-wider text-faint">Jun 2019 – Nov 2022</div>
          <div className="mb-4">
            <span className="font-serif text-lg text-ink">Icertis Solutions</span>
            <span className="text-faint"> · </span>
            <span className="text-soft">Senior Software Engineer – AI/ML (R&amp;D)</span>
          </div>
          <div className="space-y-2.5">
            <Bullet>End-to-end NLP pipelines — OCR, NER, information extraction from legal documents</Bullet>
            <Bullet>Classical ML → HuggingFace Transformers (BERT) → ONNX inference optimisation</Bullet>
            <Bullet>MLOps workflows, client fine-tuning projects, pre-sales AI PoCs for Fortune 500</Bullet>
          </div>
        </div>

        <div className="border-t border-line" />

        {/* Earlier */}
        <div>
          <div className="mb-4 font-mono text-xs uppercase tracking-wider text-faint">Earlier</div>
          <div className="space-y-4">
            <Bullet>
              <span className="text-ink">Intellection Software</span>
              <span className="ml-2 font-mono text-xs text-faint">Dec 2018 – Apr 2019</span>
              <div className="mt-0.5 text-xs text-faint">Python analytics, blockchain PoCs, real-time API integrations</div>
            </Bullet>
            <Bullet>
              <span className="text-ink">IBM India</span>
              <span className="ml-2 font-mono text-xs text-faint">Jul 2016 – Nov 2018</span>
              <div className="mt-0.5 text-xs text-faint">Mainframe healthcare systems (COBOL/JCL), Python automation</div>
            </Bullet>
          </div>
        </div>

      </div>
    </section>
  );
}
