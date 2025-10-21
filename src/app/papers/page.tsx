"use client";
import { useState, useMemo, useEffect } from 'react';
import PaperCard from '../../components/paper/PaperCard';
import { Paper } from '../../types/paper';

// Fallback data for when Cosmic is not available
const fallbackPapers: Paper[] = [
  {
    id: "1",
    title: "The Epistemological Foundations of A Priori Knowledge",
    author: "Dr. Sarah Chen",
    abstract: "This paper explores the philosophical foundations of a priori knowledge, examining how certain truths can be known independently of experience. We analyze the traditional rationalist approach and consider contemporary challenges to the notion of synthetic a priori judgments.",
    content: "The question of a priori knowledge has been central to epistemology since the time of Kant. A priori knowledge is typically characterized as knowledge that is independent of experience, yet this characterization raises numerous philosophical puzzles. [1] The traditional distinction between analytic and synthetic judgments, as proposed by Kant, provides a framework for understanding a priori knowledge. [2] However, contemporary philosophers have questioned whether this distinction can be maintained in light of modern developments in logic and mathematics. [3] In this paper, we will examine the current state of the debate and propose a modified account of a priori knowledge that addresses these contemporary challenges. [4]",
    footnotes: [
      {
        id: 1,
        content: "Kant, Immanuel. Critique of Pure Reason. Translated by Norman Kemp Smith. London: Macmillan, 1929, B1-B10."
      },
      {
        id: 2,
        content: "For a detailed analysis of Kant's distinction, see Strawson, P.F. The Bounds of Sense. London: Methuen, 1966, pp. 45-78."
      },
      {
        id: 3,
        content: "Quine, W.V.O. 'Two Dogmas of Empiricism.' The Philosophical Review 60, no. 1 (1951): 20-43."
      },
      {
        id: 4,
        content: "This modified account draws heavily on the work of BonJour, Laurence. In Defense of Pure Reason. Cambridge: Cambridge University Press, 1998."
      }
    ],
    publishedDate: "March 15, 2024",
    thumbnail: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    tags: ["Epistemology", "A Priori Knowledge", "Kant", "Philosophy"],
    slug: "epistemological-foundations-a-priori-knowledge"
  }
];

export default function Papers() {
  const [searchQuery, setSearchQuery] = useState('');
  const [papers, setPapers] = useState<Paper[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch papers from API
  useEffect(() => {
    const fetchPapers = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/papers');
        if (!response.ok) {
          throw new Error('Failed to fetch papers');
        }
        const data = await response.json();
        setPapers(data.papers || []);
      } catch (err) {
        console.error('Error fetching papers:', err);
        setError('Failed to load papers');
        // Fallback to static data
        setPapers(fallbackPapers);
      } finally {
        setLoading(false);
      }
    };

    fetchPapers();
  }, []);

  // Search papers
  useEffect(() => {
    const searchPapers = async () => {
      if (!searchQuery.trim()) {
        // Fetch all papers
        try {
          const response = await fetch('/api/papers');
          if (response.ok) {
            const data = await response.json();
            setPapers(data.papers || []);
          }
        } catch (err) {
          console.error('Error fetching papers:', err);
        }
        return;
      }

      try {
        const response = await fetch(`/api/papers?search=${encodeURIComponent(searchQuery)}`);
        if (response.ok) {
          const data = await response.json();
          setPapers(data.papers || []);
        }
      } catch (err) {
        console.error('Error searching papers:', err);
        // Fallback to client-side filtering
        const filtered = fallbackPapers.filter(paper => 
          paper.title.toLowerCase().includes(searchQuery.toLowerCase())
        );
        setPapers(filtered);
      }
    };

    const timeoutId = setTimeout(searchPapers, 300); // Debounce search
    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  return (
    <div className="font-serif min-h-screen p-8 pb-20 sm:p-20">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Academic Papers
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            A collection of scholarly articles exploring the philosophical foundations of a priori knowledge, 
            mathematical intuition, and the nature of synthetic a priori judgments.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg 
                  className="h-5 w-5 text-gray-400" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
                  />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search papers by title..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
            
            {/* Search Results Count */}
            {searchQuery && !loading && (
              <div className="mt-3 text-sm text-gray-600">
                {papers.length === 0 ? (
                  <span className="text-red-600">No papers found matching "{searchQuery}"</span>
                ) : (
                  <span>
                    Found {papers.length} paper{papers.length !== 1 ? 's' : ''} matching "{searchQuery}"
                  </span>
                )}
              </div>
            )}
          </div>
        </header>

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <div className="text-red-600 mb-4">
              <svg className="mx-auto h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Error Loading Papers</h3>
            <p className="text-gray-500 mb-4">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              Try Again
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {papers.map((paper) => (
              <PaperCard
                key={paper.slug || paper.id}
                paper={paper}
                searchQuery={searchQuery}
              />
            ))}
          </div>
        )}

        {papers.length === 0 && searchQuery && !loading && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <svg className="mx-auto h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.29-1.009-5.824-2.709M15 6.291A7.962 7.962 0 0012 4c-2.34 0-4.29 1.009-5.824 2.709" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No papers found</h3>
            <p className="text-gray-500 mb-4">
              Try adjusting your search terms or browse all papers.
            </p>
            <button
              onClick={() => setSearchQuery('')}
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              Clear search
            </button>
          </div>
        )}

        <footer className="mt-16 text-center text-gray-500">
          <p>For submission guidelines and editorial policies, please visit our 
            <a href="/submission" className="text-blue-600 hover:text-blue-800 underline ml-1">
              submission page
            </a>.
          </p>
        </footer>
      </div>
    </div>
  );
}
