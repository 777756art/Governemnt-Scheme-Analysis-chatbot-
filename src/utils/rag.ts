// RAG (Retrieval-Augmented Generation) utility functions
// This implements a simple semantic search to retrieve relevant schemes

export interface Scheme {
  id: string;
  name: string;
  category: string;
  description: string;
  keywords: string[];
  [key: string]: any;
}

// Simple tokenization
function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, '')
    .split(/\s+/)
    .filter((token) => token.length > 2);
}

// Calculate similarity score using simple keyword matching
function calculateSimilarity(queryTokens: string[], schemeKeywords: string[], schemeName: string, schemeDescription: string): number {
  let score = 0;

  // Exact match bonus
  const lowerQuery = queryTokens.join(' ').toLowerCase();
  const lowerName = schemeName.toLowerCase();
  const lowerDesc = schemeDescription.toLowerCase();

  if (lowerName.includes(lowerQuery)) {
    score += 50;
  }

  // Keyword matches
  queryTokens.forEach((token) => {
    if (schemeKeywords.some((kw) => kw.includes(token) || token.includes(kw))) {
      score += 20;
    }
  });

  // Description keyword matching
  const descTokens = tokenize(schemeDescription);
  const nameTokens = tokenize(schemeName);
  const combinedTokens = [...schemeKeywords, ...descTokens, ...nameTokens];

  queryTokens.forEach((token) => {
    if (combinedTokens.includes(token)) {
      score += 10;
    }
  });

  // Partial matches
  queryTokens.forEach((token) => {
    if (lowerName.includes(token) || lowerDesc.includes(token)) {
      score += 5;
    }
  });

  return score;
}

// Main RAG retrieval function
export function retrieveRelevantSchemes(query: string, database: Scheme[]): Scheme[] {
  if (!query.trim()) {
    return [];
  }

  const queryTokens = tokenize(query);

  // Score each scheme based on relevance
  const scoredSchemes = database.map((scheme) => {
    const similarity = calculateSimilarity(
      queryTokens,
      scheme.keywords,
      scheme.name,
      scheme.description
    );

    return {
      scheme,
      score: similarity,
    };
  });

  // Filter and sort by relevance score
  const relevantSchemes = scoredSchemes
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5) // Return top 5 most relevant schemes
    .map((item) => item.scheme);

  return relevantSchemes;
}

// Category-based filtering
export function filterByCategory(database: Scheme[], category: string): Scheme[] {
  return database.filter((scheme) => scheme.category.toLowerCase() === category.toLowerCase());
}

// Search within a category
export function searchByQuery(query: string, database: Scheme[], category?: string): Scheme[] {
  let filtered = database;

  if (category) {
    filtered = filterByCategory(database, category);
  }

  return retrieveRelevantSchemes(query, filtered);
}
