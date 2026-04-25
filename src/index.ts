import { addDoc } from "./vectorStore.js";
import { askRAG } from "./rag.js";
import { embed } from "./ollama.js";
import fs from "fs";

/**
 * Splits text into chunks of a specified size.
 * @param text The text to split.
 * @param size The size of each chunk.
 * @returns An array of text chunks.
 */
function chunkText(text: string, size = 500): string[] {
  const chunks: string[] = [];

  for (let i = 0; i < text.length; i += size) {
    chunks.push(text.slice(i, i + size));
  }

  return chunks;
}

async function main() {
  console.log("Reading data...");

  const data = fs.readFileSync("docs.txt", "utf-8");

  // console.log("Data:\n", data);

  // const docs = [
  //   "Node.js is a JavaScript runtime built on Chrome's V8 engine.",
  //   "Ollama allows running LLMs locally.",
  //   "RAG stands for Retrieval-Augmented Generation."
  // ];

  // // index docs
  // for (const text of docs) {
  //   const embedding = await embed(text);
  //   addDoc({ text, embedding });
  // }

  console.log("Indexing data...");

  const chunks = chunkText(data);

  for (const chunk of chunks) {
    const embedding = await embed(chunk);
    addDoc({ text: chunk, embedding });
  }

  // ask question
  console.log("Asking question...");
  const answer = await askRAG("What is ai?");

  console.log("\nAnswer:\n", answer);
}

main();
