// Simple fuzzy search implementation
export function fuzzySearch(query: string, text: string): boolean {
  if (!query.trim()) return true;
  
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
    if (fuzzySearch(query, paper.title)) return true;
    
    // Search in abstract
    if (fuzzySearch(query, paper.abstract)) return true;
    
    // Search in author
    if (fuzzySearch(query, paper.author)) return true;
    
    // Search in footnotes content
    if (paper.footnotes.some((footnote: any) => fuzzySearch(query, footnote.content))) return true;
    
    // Search in journal name
    if (paper.journal && fuzzySearch(query, paper.journal)) return true;
    
    return false;
  });
}

// Highlight search terms in text
export function highlightSearchTerms(text: string, query: string): string {
  if (!query.trim()) return text;
  
  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  return text.replace(regex, '<mark class="bg-yellow-200 px-1 rounded">$1</mark>');
}