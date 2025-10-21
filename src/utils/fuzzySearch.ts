// Simple fuzzy search implementation
export function fuzzySearch(query: string, text: string | null | undefined): boolean {
  if (!query.trim() || !text) return false;
  
  const queryLower = query.toLowerCase();
  const textLower = text.toLowerCase();
  
  // If query is empty, match everything
  if (queryLower.length === 0) return true;
  
  // Exact match gets highest priority
  if (textLower.includes(queryLower)) return true;
  
  // Fuzzy matching: check if all characters in query appear in order in text
  let queryIndex = 0;
  for (let i = 0; i < textLower.length && queryIndex < queryLower.length; i++) {
    if (textLower[i] === queryLower[queryIndex]) {
      queryIndex++;
    }
  }
  
  // If we found all characters in order, it's a match
  return queryIndex === queryLower.length;
}

// Search through paper data
export function searchPapers(papers: any[], query: string) {
  if (!query.trim()) return papers;
  
  return papers.filter(paper => {
    // Search in title
    if (paper.title && fuzzySearch(query, paper.title)) return true;
    
    // Search in abstract
    if (paper.abstract && fuzzySearch(query, paper.abstract)) return true;
    
    // Search in author
    if (paper.author && fuzzySearch(query, paper.author)) return true;
    
    // Search in footnotes content
    if (paper.footnotes && Array.isArray(paper.footnotes) && paper.footnotes.some((footnote: any) => footnote.content && fuzzySearch(query, footnote.content))) return true;
    
    // Search in journal name
    if (paper.journal && fuzzySearch(query, paper.journal)) return true;
    
    return false;
  });
}

// This function is no longer needed since we removed search highlighting
// Keeping it for backward compatibility but it just returns the text as-is
export function highlightSearchTerms(text: string | null | undefined, query: string): string {
  return text || '';
}