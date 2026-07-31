import type { MethodKey } from "./method";

export interface Project {
    title: string;
    description: string;
    tags: string[];
    methods: MethodKey[];
    repo: string;
}

export const projects: Project[] = [
    {
        title: "Akshay Kosh",
        description: "Local-first personal knowledge compiler. Compiles documents into a structured markdown wiki using a cloud LLM once, then answers questions locally via Ollama — no per-query API costs. Includes web UI, CLI, and graph visualisation. Plain markdown output, readable outside the app.",
        tags: ["Personal Knowledge Base", "Ollama", "FastAPI", "Local LLM", "Python"],
        methods: ["language"],
        repo: "https://github.com/akshayDhotre/akshay-kosh",
    },
    {
        title: "Crucible Eval",
        description: "Generates ready-to-run LLM test artifacts for Promptfoo, DeepEval, and Ragas. Covers happy-path, adversarial, and safety probes. Supports OpenAI, Anthropic, Gemini, and Ollama.",
        tags: ["LLM Evaluation", "Ragas", "DeepEval", "Promptfoo", "Python"],
        methods: ["language"],
        repo: "https://github.com/akshayDhotre/crucible-eval",
    },
    {
        title: "Overbuild Detector",
        description: "Recommends build vs. buy for any problem statement. Runs parallel async search across Libraries.io, GitHub, and npm, then synthesizes a weighted recommendation. Exposed via REST API, CLI, and MCP.",
        tags: ["LLM", "FastAPI", "MCP", "Python", "Pydantic"],
        methods: ["language", "rules"],
        repo: "https://github.com/akshayDhotre/overbuild-detector",
    },
    {
        title: "Wisdom RAG — Bhagavad Gita",
        description: "3-stage hierarchical RAG over the Bhagavad Gita: chapter summary → verse drill-down → cross-chapter fallback. Commentary-enriched indexing with live retrieval visualization. Fully local via Ollama.",
        tags: ["RAG", "ChromaDB", "Ollama", "Streamlit", "Python"],
        methods: ["language", "patterns"],
        repo: "https://github.com/akshayDhotre/slm_bhagwat_gita",
    },
    {
        title: "RxVision",
        description: "Privacy-first medicine label extractor. On-device OCR reads packaging; only text — never image bytes — is sent to a Gemini/OpenAI/Ollama fallback chain. Returns structured JSON with brand, batch, MRP, and dates.",
        tags: ["OCR", "LLM", "RapidOCR", "Python", "Privacy"],
        methods: ["vision", "language"],
        repo: "https://github.com/akshayDhotre/rxvision",
    },
];
