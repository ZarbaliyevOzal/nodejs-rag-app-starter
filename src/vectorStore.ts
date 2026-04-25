type Doc = {
  text: string;
  embedding: number[];
};

const store: Doc[] = [];

/**
 * Adds a document to the vector store.
 * @param doc The document to add.
 */
export function addDoc(doc: Doc) {
  store.push(doc);
}

/**
 * Calculates the cosine similarity between two vectors.
 * @param a The first vector.
 * @param b The second vector.
 * @returns The cosine similarity.
 */
function cosineSimilarity(a: number[], b: number[]) {
  const dot = a.reduce((sum, val, i) => sum + val * b[i], 0);
  const magA = Math.sqrt(a.reduce((sum, val) => sum + val * val, 0));
  const magB = Math.sqrt(b.reduce((sum, val) => sum + val * val, 0));
  return dot / (magA * magB);
}

/**
 * Searches for the most similar documents to the query embedding.
 * @param queryEmbedding The embedding of the query.
 * @param topK The number of top results to return.
 * @returns A promise resolving to the list of most similar documents.
 */
export function search(queryEmbedding: number[], topK = 3) {
  return store
    .map(doc => ({
      ...doc,
      score: cosineSimilarity(queryEmbedding, doc.embedding)
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);
}
