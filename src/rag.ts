import { search } from "./vectorStore.js";
import { generate, embed } from "./ollama.js";

/**
 * Asks the RAG system a question and returns the generated answer.
 * @param question The question to ask.
 * @returns A promise resolving to the generated answer.
 */
export async function askRAG(question: string): Promise<string> {
  const queryEmbedding = await embed(question);
  const results = search(queryEmbedding);

  const context = results.map(r => r.text).join("\n");

  const prompt = `
Use the context below to answer the question.

Context:
${context}

Question:
${question}
`;

  return generate(prompt);
}
