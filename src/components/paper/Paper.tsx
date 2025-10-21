"use client";
import { useState } from "react";
import { highlightSearchTerms } from "../../utils/fuzzySearch";

interface Footnote {
  id: number;
  content: string;
}

interface PaperProps {
  id: string;
  title: string;
  author: string;
  abstract: string;
  content: string;
  footnotes: Footnote[];
  publishedDate: string;
  journal?: string;
  searchQuery?: string;
}

export default function Paper({
  title,
  author,
  abstract,
  content,
  footnotes,
  publishedDate,
  journal,
  searchQuery = "",
}: PaperProps) {
  const [showFootnotes, setShowFootnotes] = useState(false);

  // Function to render content with footnote references and search highlighting
  const renderContentWithFootnotes = (text: string) => {
    // Split text by footnote markers like [1], [2], etc.
    const parts = text.split(/(\[\d+\])/g);

    return parts.map((part, index) => {
      const footnoteMatch = part.match(/\[(\d+)\]/);
      if (footnoteMatch) {
        const footnoteNumber = parseInt(footnoteMatch[1]);
        return (
          <sup
            key={index}
            className="text-blue-600 hover:text-blue-800 cursor-pointer font-medium"
            onClick={() => setShowFootnotes(true)}
            title="Click to view footnotes"
          >
            [{footnoteNumber}]
          </sup>
        );
      }
      // Apply search highlighting to non-footnote text
      if (searchQuery.trim()) {
        return (
          <span
            key={index}
            dangerouslySetInnerHTML={{
              __html: highlightSearchTerms(part, searchQuery),
            }}
          />
        );
      }
      return part;
    });
  };

  // Function to highlight search terms in footnotes
  const renderHighlightedFootnotes = (footnotes: Footnote[]) => {
    return footnotes.map((footnote) => (
      <div key={footnote.id} className="flex gap-3">
        <span className="text-blue-600 font-medium text-sm min-w-[2rem]">
          [{footnote.id}]
        </span>
        <p
          className="text-gray-700 text-sm leading-relaxed"
          dangerouslySetInnerHTML={{
            __html: searchQuery.trim()
              ? highlightSearchTerms(footnote.content, searchQuery)
              : footnote.content,
          }}
        />
      </div>
    ));
  };

  return (
    <article className="bg-white border border-gray-200 rounded-lg shadow-sm p-8 mb-8 max-w-4xl mx-auto">
      {/* Header */}
      <header className="mb-6">
        <h1
          className="text-3xl font-bold text-gray-900 mb-4 leading-tight"
          dangerouslySetInnerHTML={{
            __html: searchQuery.trim()
              ? highlightSearchTerms(title, searchQuery)
              : title,
          }}
        />
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-gray-600 mb-4">
          <p
            className="text-lg font-medium"
            dangerouslySetInnerHTML={{
              __html: searchQuery.trim()
                ? `By ${highlightSearchTerms(author, searchQuery)}`
                : `By ${author}`,
            }}
          />
          <div className="text-sm">
            {journal && (
              <span
                className="mr-4"
                dangerouslySetInnerHTML={{
                  __html: searchQuery.trim()
                    ? `Published in ${highlightSearchTerms(
                        journal,
                        searchQuery
                      )}`
                    : `Published in ${journal}`,
                }}
              />
            )}
            <span>{publishedDate}</span>
          </div>
        </div>
      </header>

      {/* Abstract */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-3">Abstract</h2>
        <p
          className="text-gray-700 leading-relaxed italic"
          dangerouslySetInnerHTML={{
            __html: searchQuery.trim()
              ? highlightSearchTerms(abstract, searchQuery)
              : abstract,
          }}
        />
      </section>

      {/* Content */}
      <section className="mb-8">
        <div className="prose prose-lg max-w-none text-gray-800 leading-relaxed">
          {renderContentWithFootnotes(content)}
        </div>
      </section>

      {/* Footnotes Section */}
      {footnotes.length > 0 && (
        <section className="border-t border-gray-200 pt-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Footnotes</h3>
            <button
              onClick={() => setShowFootnotes(!showFootnotes)}
              className="text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors"
            >
              {showFootnotes ? "Hide" : "Show"} Footnotes
            </button>
          </div>

          {showFootnotes && (
            <div className="space-y-3">
              {renderHighlightedFootnotes(footnotes)}
            </div>
          )}
        </section>
      )}
    </article>
  );
}
