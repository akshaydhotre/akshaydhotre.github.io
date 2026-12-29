export interface Experience {
    company: string;
    role: string;
    period: string;
    description: string;
}

export const experiences: Experience[] = [
    {
        company: "Lattice Semiconductor",
        role: "Staff AI Engineer, Agentic AI",
        period: "May 2026 – Present",
        description: "Designing and building an agent and data platform for EDA, combining RAG, LLM orchestration, and data pipelines for low-power FPGA development. Defining reusable frameworks for agents and MCP servers — shared building blocks for different chip design workflows. Working with EDA and VLSI teams to translate engineering and business needs into platform design.",
    },
    {
        company: "Evolent Health International",
        role: "Lead Data Scientist (Technical IC)",
        period: "Nov 2022 – May 2026",
        description: "Designed and deployed a hybrid AI decisioning platform combining rules engines, ML models, and GenAI to automate clinical prior authorisation — improving automation from ~6–7% to ~45% and delivering ~$1M in measurable business impact (Hall of Fame Award, 2025). Built an end-to-end document ingestion pipeline (OCR → NLP → GenAI) with chunking, metadata tagging, structured extraction, and Airflow DAG scheduling — integrated into downstream decision systems, reducing processing time by 50–60% and saving ~$0.5M annually. Developed a GenAI-powered patient summarisation platform using RAG: dense embeddings, Azure vector storage, GPT-4/Claude synthesis, source citation, and confidence scoring — reducing clinical data review time by 70–80%. Built a Health Policy Intelligence tool with multi-source aggregation, NLP processing, and LLM-based query-answering with citation-based referencing across CMS, payer, and guideline databases. Implemented multi-layer guardrails for all GenAI outputs: JSON schema validation, rule-based policy checks, grounding and source attribution, self-critique patterns, fallback to human review, and audit logging for HIPAA compliance. Implemented production-grade observability: structured logging, model performance monitoring, latency tracking, data drift detection, and offline evaluation pipelines. Established CI/CD and configuration management for AI deployments; led AWS-to-Azure migration (Azure Functions, Blob Storage, OpenAI Service).",
    },
    {
        company: "Icertis Solutions",
        role: "Senior Software Engineer – AI/ML (R&D)",
        period: "Jun 2019 – Nov 2022",
        description: "Designed end-to-end NLP pipelines for enterprise contract intelligence: OCR optimisation, named entity recognition, information extraction, and structured data output from legal documents. Led transition from classical ML to HuggingFace Transformer models (BERT-class) for entity extraction; optimised inference with ONNX runtime, significantly reducing latency. Delivered multiple client-specific fine-tuning projects; established foundational MLOps workflows for reproducible experimentation and staged deployments. Participated in pre-sales engagements — designed and delivered AI-driven PoCs, explained architectural trade-offs, and translated client feedback into production-ready enhancements.",
    },
    {
        company: "Intellection Software & Technologies",
        role: "Application Developer",
        period: "Dec 2018 – Apr 2019",
        description: "Built Python-based analytics and reporting systems for large-scale broadcasting data platforms. Developed blockchain-based PoCs and integrated external APIs for real-time data pipelines.",
    },
    {
        company: "IBM India",
        role: "Application Developer",
        period: "Jul 2016 – Nov 2018",
        description: "Developed and maintained enterprise mainframe healthcare reporting systems using COBOL and JCL in high-reliability production environments. Introduced Python-based analytics automation, improving report generation efficiency and supporting modernization of legacy workflows.",
    },
];
