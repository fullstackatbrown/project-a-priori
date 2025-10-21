"use client";
import React, { useState } from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { highlightSearchTerms } from "../../utils/fuzzySearch";
import { PaperDetailProps } from "../../types/paper";

export default function PaperDetail({
  paper,
  searchQuery = "",
}: PaperDetailProps) {
  const [highlightedFootnote, setHighlightedFootnote] = useState<number | null>(
    null
  );

  // Function to scroll to footnotes section and highlight specific footnote
  const scrollToFootnotes = (footnoteNumber: number) => {
    const footnotesSection = document.getElementById("footnotes-section");
    if (footnotesSection) {
      footnotesSection.scrollIntoView({ behavior: "smooth" });

      // Highlight the specific footnote
      setHighlightedFootnote(footnoteNumber);

      // Remove highlight after 5 seconds
      setTimeout(() => {
        setHighlightedFootnote(null);
      }, 1500);
    }
  };

  // Function to process footnote references in text
  const processFootnotes = (children: any): React.ReactNode => {
    if (typeof children === "string") {
      const parts = children.split(/(\[\d+\])/g);
      return parts.map((part, index) => {
        const footnoteMatch = part.match(/\[(\d+)\]/);
        if (footnoteMatch) {
          const footnoteNumber = parseInt(footnoteMatch[1]);
          return (
            <sup
              key={index}
              className="text-blue-600 hover:text-blue-800 cursor-pointer font-medium"
              onClick={() => scrollToFootnotes(footnoteNumber)}
              title="Click to view footnotes"
            >
              [{footnoteNumber}]
            </sup>
          );
        }
        return part;
      });
    }

    // If children is an array (from ReactMarkdown), process each element
    if (Array.isArray(children)) {
      return children.map((child, index) => {
        if (typeof child === "string") {
          return processFootnotes(child);
        }
        // If it's a React element, recursively process its children
        if (
          child &&
          typeof child === "object" &&
          child.props &&
          child.props.children
        ) {
          return {
            ...child,
            props: {
              ...child.props,
              children: processFootnotes(child.props.children),
            },
          };
        }
        return child;
      });
    }

    return children;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Function to highlight search terms in footnotes
  const renderHighlightedFootnotes = (footnotes: typeof paper.footnotes) => {
    if (!footnotes) return null;

    return footnotes.map((footnote) => {
      const isHighlighted = Number(highlightedFootnote) === Number(footnote.id);

      return (
        <div
          key={footnote.id}
          className={`flex p-2 rounded-lg transition-all duration-500 ${
            isHighlighted ? "bg-yellow-200 shadow-lg" : "hover:bg-gray-100"
          }`}
        >
          <span className="text-blue-600 font-medium text-sm min-w-[2rem]">
            [{footnote.id}]
          </span>
          <p className="text-gray-700 text-sm leading-relaxed">
            {searchQuery.trim() ? (
              <span
                dangerouslySetInnerHTML={{
                  __html: highlightSearchTerms(footnote.content, searchQuery),
                }}
              />
            ) : (
              footnote.content
            )}
          </p>
        </div>
      );
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Back Navigation */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            href="/papers"
            className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 transition-colors"
          >
            <svg
              className="w-4 h-4 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to Papers
          </Link>
        </div>
      </div>

      <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          {/* Thumbnail */}
          {paper.thumbnail && (
            <div className="aspect-video w-full overflow-hidden">
              <img
                src={paper.thumbnail}
                alt={paper.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="p-6 sm:p-8 lg:p-12">
            {/* Header */}
            <header className="mb-8">
              <h1
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight"
                dangerouslySetInnerHTML={{
                  __html: searchQuery.trim()
                    ? highlightSearchTerms(paper.title, searchQuery)
                    : paper.title,
                }}
              />

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-gray-600 mb-6">
                <p
                  className="text-lg sm:text-xl font-medium"
                  dangerouslySetInnerHTML={{
                    __html: searchQuery.trim()
                      ? `By ${highlightSearchTerms(paper.author, searchQuery)}`
                      : `By ${paper.author}`,
                  }}
                />
                <div className="flex flex-col sm:items-end mt-2 sm:mt-0">
                  <div className="text-sm sm:text-base">
                    <span>Published {formatDate(paper.publishedDate)}</span>
                  </div>
                  {paper.updatedDate && (
                    <div className="text-xs sm:text-sm text-gray-500 mt-1">
                      Updated {formatDate(paper.updatedDate)}
                    </div>
                  )}
                </div>
              </div>

              {/* Tags */}
              {paper.tags && paper.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {paper.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </header>

            {/* Abstract */}
            {paper.abstract && (
              <section className="mb-8">
                <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-4">
                  Abstract
                </h2>
                <div className="bg-gray-50 p-4 sm:p-6 rounded-lg">
                  <p className="text-gray-700 leading-relaxed text-base sm:text-lg italic">
                    {searchQuery.trim() ? (
                      <span
                        dangerouslySetInnerHTML={{
                          __html: highlightSearchTerms(
                            paper.abstract,
                            searchQuery
                          ),
                        }}
                      />
                    ) : (
                      paper.abstract
                    )}
                  </p>
                </div>
              </section>
            )}

            {/* Content */}
            <section className="mb-8">
              <div className="prose prose-base sm:prose-lg lg:prose-xl max-w-none text-gray-800 leading-relaxed prose-headings:text-gray-900 prose-headings:font-bold prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl prose-ul:list-disc prose-ol:list-decimal prose-li:marker:text-gray-600 prose-p:mb-4 prose-p:leading-relaxed">
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    h1: ({ children, ...props }) => (
                      <h1
                        className="text-3xl font-bold text-gray-900 mb-6 mt-8"
                        {...props}
                      >
                        {processFootnotes(children)}
                      </h1>
                    ),
                    h2: ({ children, ...props }) => (
                      <h2
                        className="text-2xl font-bold text-gray-900 mb-4 mt-6"
                        {...props}
                      >
                        {processFootnotes(children)}
                      </h2>
                    ),
                    h3: ({ children, ...props }) => (
                      <h3
                        className="text-xl font-bold text-gray-900 mb-3 mt-5"
                        {...props}
                      >
                        {processFootnotes(children)}
                      </h3>
                    ),
                    ul: ({ children, ...props }) => (
                      <ul
                        className="list-disc list-inside mb-4 space-y-2"
                        {...props}
                      >
                        {children}
                      </ul>
                    ),
                    ol: ({ children, ...props }) => (
                      <ol
                        className="list-decimal list-inside mb-4 space-y-2"
                        {...props}
                      >
                        {children}
                      </ol>
                    ),
                    li: ({ children, ...props }) => (
                      <li className="text-gray-800 leading-relaxed" {...props}>
                        {processFootnotes(children)}
                      </li>
                    ),
                    p: ({ children, ...props }) => (
                      <p
                        className="mb-4 text-gray-800 leading-relaxed"
                        {...props}
                      >
                        {processFootnotes(children)}
                      </p>
                    ),
                  }}
                >
                  {paper.content}
                </ReactMarkdown>
              </div>
            </section>

            {/* Images */}
            {paper.images && paper.images.length > 0 && (
              <section className="mb-8">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4">
                  Images
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
                  {paper.images.map((image) => (
                    <div key={image.id} className="space-y-2">
                      <img
                        src={image.url}
                        alt={image.alt}
                        className="w-full rounded-lg shadow-sm"
                      />
                      {image.caption && (
                        <p className="text-xs sm:text-sm text-gray-600 italic text-center">
                          {image.caption}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Footnotes Section */}
            {paper.footnotes && paper.footnotes.length > 0 && (
              <section
                id="footnotes-section"
                className="border-t border-gray-200 pt-6 sm:pt-8"
              >
                <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 sm:mb-6">
                  References
                </h3>

                <div>{renderHighlightedFootnotes(paper.footnotes)}</div>
              </section>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}
