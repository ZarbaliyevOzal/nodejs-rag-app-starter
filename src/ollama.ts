import axios from "axios";
import { config } from "./app.config.js";

/**
 * Generates a response based on the provided prompt.
 * @param prompt The input prompt for generation.
 * @returns A promise resolving to the generated response.
 */
export async function generate(prompt: string): Promise<string> {
  const res = await axios.post(`${config.ollamaUrl}/api/generate`, {
    model: "mistral",
    prompt: prompt,
    stream: false,
  });

  return res.data.response;
}

/**
 * Generates embeddings for the provided text.
 * @param text The input text for embedding.
 * @returns A promise resolving to the generated embeddings.
 */
export async function embed(text: string): Promise<number[]> {
  const res = await axios.post(`${config.ollamaUrl}/api/embeddings`, {
    model: "nomic-embed-text",
    prompt: text
  });

  // console.log(
  //   "text to embed:\n",
  //   text,
  //   "\n",
  //   "Embedding response:\n", res.data);

  return res.data.embedding;
}
