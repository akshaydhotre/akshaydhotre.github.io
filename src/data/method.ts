export type MethodKey = "rules" | "patterns" | "language" | "vision";

export const methods: Record<MethodKey, { name: string; blurb: string }> = {
  rules: {
    name: "Rules",
    blurb: "The answer can be fully specified: validators, parsers, decision logic.",
  },
  patterns: {
    name: "Patterns",
    blurb: "The signal lives in the data, not a spec: classifiers, embeddings, ranking.",
  },
  language: {
    name: "Language",
    blurb: "The input or output is natural language: LLMs, RAG, agentic workflows.",
  },
  vision: {
    name: "Vision",
    blurb: "The input is pixels or scanned pages: OCR, layout parsing, document AI.",
  },
};
