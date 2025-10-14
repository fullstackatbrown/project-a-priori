"use client";
import { useState, useMemo } from 'react';
import Paper from '../../components/Paper';
import { searchPapers } from '../../utils/fuzzySearch';

// Sample paper data
const samplePapers = [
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
    journal: "Journal of Philosophical Studies"
  },
  {
    id: "2",
    title: "Mathematical Intuition and the A Priori",
    author: "Prof. Michael Rodriguez",
    abstract: "This article investigates the relationship between mathematical intuition and a priori knowledge. We argue that mathematical truths provide the clearest examples of a priori knowledge and examine how mathematical intuition functions as a source of such knowledge.",
    content: "Mathematics has long been considered the paradigmatic example of a priori knowledge. Mathematical truths appear to be necessary, universal, and knowable independently of experience. [1] The question of how we come to know mathematical truths has puzzled philosophers for centuries. [2] Some have argued that mathematical knowledge is based on pure intuition, while others have claimed that it is derived from logical principles. [3] In this paper, we will explore the nature of mathematical intuition and its role in mathematical knowledge. [4] We will argue that mathematical intuition provides a direct, non-inferential route to mathematical truth that is both reliable and a priori. [5]",
    footnotes: [
      {
        id: 1,
        content: "Descartes, René. Meditations on First Philosophy. Translated by John Cottingham. Cambridge: Cambridge University Press, 1996, Meditation V."
      },
      {
        id: 2,
        content: "For a comprehensive overview of this debate, see Shapiro, Stewart. Thinking About Mathematics. Oxford: Oxford University Press, 2000."
      },
      {
        id: 3,
        content: "See Frege, Gottlob. The Foundations of Arithmetic. Translated by J.L. Austin. Evanston: Northwestern University Press, 1980."
      },
      {
        id: 4,
        content: "The concept of mathematical intuition has been developed in various ways. See Parsons, Charles. Mathematical Thought and Its Objects. Cambridge: Cambridge University Press, 2008."
      },
      {
        id: 5,
        content: "This view is defended in detail in Chudnoff, Elijah. Intuition. Oxford: Oxford University Press, 2013."
      }
    ],
    publishedDate: "February 28, 2024",
    journal: "Philosophy of Mathematics Quarterly"
  },
  {
    id: "3",
    title: "The Problem of Synthetic A Priori Knowledge",
    author: "Dr. Emily Watson",
    abstract: "This paper addresses one of the most challenging problems in epistemology: the possibility of synthetic a priori knowledge. We examine Kant's original formulation of the problem and consider various contemporary responses to it.",
    content: "The problem of synthetic a priori knowledge represents one of the most enduring challenges in philosophy. [1] Kant famously claimed that mathematics and natural science contain synthetic a priori judgments, but this claim has been met with considerable skepticism. [2] The challenge is to explain how we can have knowledge that is both synthetic (informative) and a priori (independent of experience). [3] In this paper, we will examine several contemporary approaches to this problem, including those of Kripke, Putnam, and others. [4] We will argue that while the traditional Kantian account faces serious difficulties, a modified version of the synthetic a priori remains defensible. [5]",
    footnotes: [
      {
        id: 1,
        content: "Kant, Immanuel. Critique of Pure Reason, B14-B15."
      },
      {
        id: 2,
        content: "For a critical assessment, see Ayer, A.J. Language, Truth and Logic. London: Victor Gollancz, 1936, Chapter 4."
      },
      {
        id: 3,
        content: "The distinction between analytic and synthetic judgments is discussed in detail in Quine, W.V.O. 'Two Dogmas of Empiricism.'"
      },
      {
        id: 4,
        content: "See Kripke, Saul. Naming and Necessity. Cambridge, MA: Harvard University Press, 1980, and Putnam, Hilary. 'The Analytic and the Synthetic.' In Mind, Language and Reality. Cambridge: Cambridge University Press, 1975."
      },
      {
        id: 5,
        content: "This modified account is developed in detail in Casullo, Albert. A Priori Justification. Oxford: Oxford University Press, 2003."
      }
    ],
    publishedDate: "January 12, 2024",
    journal: "Epistemology Today"
  }
];

export default function Papers() {
  const [searchQuery, setSearchQuery] = useState('');
  
  // Filter papers based on search query
  const filteredPapers = useMemo(() => {
    return searchPapers(samplePapers, searchQuery);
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
                placeholder="Search papers by title, author, abstract, or footnotes..."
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
            {searchQuery && (
              <div className="mt-3 text-sm text-gray-600">
                {filteredPapers.length === 0 ? (
                  <span className="text-red-600">No papers found matching "{searchQuery}"</span>
                ) : filteredPapers.length === samplePapers.length ? (
                  <span>Showing all {samplePapers.length} papers</span>
                ) : (
                  <span>
                    Found {filteredPapers.length} paper{filteredPapers.length !== 1 ? 's' : ''} matching "{searchQuery}"
                  </span>
                )}
              </div>
            )}
          </div>
        </header>

        <div className="space-y-8">
          {filteredPapers.map((paper) => (
            <Paper
              key={paper.id}
              id={paper.id}
              title={paper.title}
              author={paper.author}
              abstract={paper.abstract}
              content={paper.content}
              footnotes={paper.footnotes}
              publishedDate={paper.publishedDate}
              journal={paper.journal}
              searchQuery={searchQuery}
            />
          ))}
        </div>

        {filteredPapers.length === 0 && searchQuery && (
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
