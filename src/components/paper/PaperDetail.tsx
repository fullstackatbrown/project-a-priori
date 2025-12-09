"use client";
import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { PaperDetailProps } from "../../types/paper";

export default function PaperDetail({
  paper,
}: PaperDetailProps) {
  const [highlightedFootnote, setHighlightedFootnote] = useState<number | null>(
    null
  );
  const [copiedToClipboard, setCopiedToClipboard] = useState(false);
  const [referencesOpen, setReferencesOpen] = useState(false);
  const pathname = usePathname();

  // Calculate reading time based on word count
  // Average reading speed is 200-250 words per minute, using 200 for conservative estimate
  const readingTime = useMemo(() => {
    const text = paper.content + (paper.abstract || "");
    const words = text.split(/\s+/).filter(word => word.length > 0).length;
    const minutes = Math.ceil(words / 200);
    return minutes;
  }, [paper.content, paper.abstract]);

  // Function to handle print
  const handlePrint = () => {
    // Open references before printing so they're included in the PDF
    setReferencesOpen(true);
    // Small delay to ensure state updates before print dialog opens
    setTimeout(() => {
      window.print();
    }, 100);
  };

  // Listen for print events to automatically expand references
  useEffect(() => {
    const handleBeforePrint = () => {
      setReferencesOpen(true);
    };

    window.addEventListener('beforeprint', handleBeforePrint);

    return () => {
      window.removeEventListener('beforeprint', handleBeforePrint);
    };
  }, []);

  // Get the current page URL
  const getCurrentUrl = () => {
    if (typeof window !== 'undefined') {
      return window.location.href;
    }
    return '';
  };

  // Function to handle email share
  const handleEmailShare = () => {
    const url = getCurrentUrl();
    const subject = encodeURIComponent(`Check out this article: ${paper.title}`);
    const body = encodeURIComponent(`I thought you might be interested in this article:\n\n${paper.title}\n\n${url}`);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  // Function to copy link to clipboard
  const handleCopyLink = async () => {
    const url = getCurrentUrl();
    
    // Copy to clipboard
    try {
      await navigator.clipboard.writeText(url);
      setCopiedToClipboard(true);
      setTimeout(() => {
        setCopiedToClipboard(false);
      }, 2000);
    } catch (err) {
      console.error('Failed to copy to clipboard:', err);
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = url;
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand('copy');
        setCopiedToClipboard(true);
        setTimeout(() => {
          setCopiedToClipboard(false);
        }, 2000);
      } catch (err) {
        console.error('Fallback copy failed:', err);
      }
      document.body.removeChild(textArea);
    }
  };

  // Function to scroll to footnotes section and highlight specific footnote
  const scrollToFootnotes = (footnoteNumber: number) => {
    // Open the references dropdown if it's closed
    if (!referencesOpen) {
      setReferencesOpen(true);
    }

    // Wait a bit for the dropdown to open, then scroll
    setTimeout(() => {
      const footnotesSection = document.getElementById("footnotes-section");
      if (footnotesSection) {
        footnotesSection.scrollIntoView({ behavior: "smooth" });

        // Highlight the specific footnote
        setHighlightedFootnote(footnoteNumber);

        // Remove highlight after 1.5 seconds
        setTimeout(() => {
          setHighlightedFootnote(null);
        }, 1500);
      }
    }, 100);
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
              className="text-primary-bright hover:text-primary-bright cursor-pointer font-medium"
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

  // Format class year to show only last two digits
  const formatClassYear = (classYear?: number): string => {
    if (!classYear) return "";
    return `'${classYear.toString().slice(-2)}`;
  };

  // Determine if student has graduated based on class year and current date
  const hasGraduated = (classYear?: number): boolean => {
    if (!classYear) return false;
    
    const now = new Date();
    const currentYear = Number(now.getFullYear().toString().slice(-2));
    const classYearLastTwo = Number(classYear.toString().slice(-2));
    const currentMonth = now.getMonth() + 1; // 1-12 (January = 1)
    
    // If current year is greater than class year, definitely graduated
    if (currentYear > classYearLastTwo) {
      return true;
    }
    
    // If current year equals class year, check if it's after spring graduation (May/June)
    // Typically students graduate in May, so if it's May or later, they've graduated
    if (currentYear === classYearLastTwo) {
      // May = 5, June = 6, so if month >= 5, they've graduated
      return currentMonth >= 5;
    }
    
    // If current year is less than class year, not graduated yet
    return false;
  };

  // Generate author name display (with class year if only class year is provided)
  const getAuthorNameDisplay = (): string => {
    const classYear = paper.authorClassYear;
    const concentration = paper.authorConcentration;
    
    // If only class year is provided, include it in the name
    if (classYear && !concentration) {
      const formattedYear = formatClassYear(classYear);
      return `${paper.author} ${formattedYear}`;
    }
    
    // Otherwise, just return the author name
    return paper.author;
  };

  // Generate author description text
  const getAuthorDescription = (): string => {
    const classYear = paper.authorClassYear;
    const concentration = paper.authorConcentration;
    
    // If only class year is provided, don't show description (class year is in the name)
    if (classYear && !concentration) {
      return "";
    }
    
    // If only concentration is provided
    if (!classYear && concentration) {
      return `${paper.author} studied ${concentration} at Brown`;
    }
    
    // If both are provided
    if (classYear && concentration) {
      const formattedYear = formatClassYear(classYear);
      const verb = hasGraduated(classYear) ? "studied" : "studies";
      return `${paper.author} ${formattedYear} ${verb} ${concentration} at Brown`;
    }
    
    // Fallback if neither is provided - no description
    return "";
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
            isHighlighted ? "bg-primary-mid shadow-lg" : "hover:bg-primary-light"
          }`}
        >
          <span className="text-primary-bright font-medium text-sm min-w-[2rem]">
            [{footnote.id}]
          </span>
          <p className="text-gray-700 text-sm leading-relaxed">
            {footnote.content}
          </p>
        </div>
      );
    });
  };

  return (
    <div className="min-h-screen bg-[#FFFAF3]">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Title with light pink background */}
          <header className="mb-6">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight bg-[#F6D0C9] px-4 py-3 font-serif">
              {paper.title}
            </h1>

            {/* Author Name */}
            <p className="text-xl font-bold text-gray-900 mb-4 font-serif">
              {paper.author}
            </p>

            {/* Action Icons and Reading Time */}
            <div className="flex items-center gap-4 mb-6">
              {/* Copy link icon */}
              <button 
                onClick={handleCopyLink}
                className="w-6 h-6 flex items-center justify-center hover:opacity-70 transition-opacity cursor-pointer no-print relative"
                aria-label="Copy link"
                title="Copy link"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                  />
                </svg>
                {copiedToClipboard && (
                  <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 font-arial text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                    Link Copied!
                  </span>
                )}
              </button>

              {/* Email icon */}
              <button 
                onClick={handleEmailShare}
                className="w-6 h-6 flex items-center justify-center hover:opacity-70 transition-opacity cursor-pointer no-print"
                aria-label="Share via Email"
                title="Share via Email"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </button>

              {/* Printer icon */}
              <button
                onClick={handlePrint}
                className="w-6 h-6 flex items-center justify-center hover:opacity-70 transition-opacity cursor-pointer no-print"
                aria-label="Print as PDF"
                title="Print as PDF"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
                  />
                </svg>
              </button>

              {/* Reading Time */}
              <span className="text-gray-700 font-serif">
                {readingTime} min read
              </span>
            </div>
          </header>

          {/* Horizontal Line */}
          <hr className="border-gray-300 mb-8" />

          {/* Abstract */}
          {paper.abstract && (
            <section className="mb-8">
              <div className="border-3 border-primary-mid rounded-sm px-4 py-3 font-serif text-gray-800 leading-relaxed text-base italic">
                {paper.abstract}
              </div>
            </section>
          )}

          {/* Content */}
          <section className="mb-12">
            <div className="font-serif text-gray-800 leading-relaxed text-base">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  h1: ({ children, ...props }) => (
                    <h1
                      className="text-3xl font-bold text-gray-900 mb-6 mt-8 font-serif"
                      {...props}
                    >
                      {processFootnotes(children)}
                    </h1>
                  ),
                  h2: ({ children, ...props }) => (
                    <h2
                      className="text-2xl font-bold text-gray-900 mb-4 mt-6 font-serif"
                      {...props}
                    >
                      {processFootnotes(children)}
                    </h2>
                  ),
                  h3: ({ children, ...props }) => (
                    <h3
                      className="text-xl font-bold text-gray-900 mb-3 mt-5 font-serif"
                      {...props}
                    >
                      {processFootnotes(children)}
                    </h3>
                  ),
                  ul: ({ children, ...props }) => (
                    <ul
                      className="list-disc list-inside mb-4 space-y-2 font-serif"
                      {...props}
                    >
                      {children}
                    </ul>
                  ),
                  ol: ({ children, ...props }) => (
                    <ol
                      className="list-decimal list-inside mb-4 space-y-2 font-serif"
                      {...props}
                    >
                      {children}
                    </ol>
                  ),
                  li: ({ children, ...props }) => (
                    <li className="text-gray-800 leading-relaxed font-serif" {...props}>
                      {processFootnotes(children)}
                    </li>
                  ),
                  p: ({ children, ...props }) => (
                    <p
                      className="mb-4 text-gray-800 leading-relaxed font-serif"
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
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
                {paper.images.map((image) => (
                  <div key={image.id} className="space-y-2">
                    <img
                      src={image.url}
                      alt={image.alt}
                      className="w-full rounded-lg shadow-sm"
                    />
                    {image.caption && (
                      <p className="text-xs sm:text-sm text-gray-600 italic text-center font-serif">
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
              className="border-t border-gray-200 pt-6 sm:pt-8 mb-12"
            >
              <button
                onClick={() => setReferencesOpen(!referencesOpen)}
                className="flex items-center justify-between w-full text-left mb-4 sm:mb-6 hover:opacity-70 transition-opacity"
                aria-expanded={referencesOpen}
                aria-controls="references-content"
              >
                <h3 className="text-lg sm:text-xl font-semibold text-gray-800 font-serif">
                  References
                </h3>
                <svg
                  className={`w-5 h-5 text-gray-600 transition-transform duration-200 ${
                    referencesOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              <div 
                id="references-content" 
                className={`transition-all duration-200 ${referencesOpen ? 'block' : 'hidden'} print:block`}
              >
                {renderHighlightedFootnotes(paper.footnotes)}
              </div>
            </section>
          )}

          {/* Bottom Metadata Section */}
          <div className="mt-12 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Author Details */}
              <div className={`bg-[#F6D0C9] px-4 py-3 ${!getAuthorDescription() ? 'flex items-center' : ''}`}>
                <div>
                  <p className={`font-bold text-gray-900 font-serif text-lg ${getAuthorDescription() ? 'mb-1' : ''}`}>{getAuthorNameDisplay()}</p>
                  {getAuthorDescription() && (
                    <p className="text-gray-700 font-serif text-sm">
                      {getAuthorDescription()}
                    </p>
                  )}
                </div>
              </div>

              {/* Tags in individual rounded light gray boxes inside pink box */}
              {paper.tags && paper.tags.length > 0 && (
                <div className="bg-[#F6D0C9] px-4 py-3">
                  <p className="font-bold text-gray-900 font-serif text-lg mb-2">Tags</p>
                  <div className="flex flex-wrap gap-2">
                    {paper.tags.map((tag) => (
                      <div
                        key={tag}
                        className="bg-background rounded-3xl px-3 py-1 hover:bg-primary-mid transition-colors"
                      >
                        <p className="text-secondary font-serif text-sm">
                          {tag}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Publication Date */}
            <div>
              <p className="text-gray-700 font-serif">
                Published {formatDate(paper.publishedDate)}
              </p>
              {paper.updatedDate && (
                <p className="text-gray-700 font-serif text-sm mt-1">
                  Updated {formatDate(paper.updatedDate)}
                </p>
              )}
            </div>
          </div>
        </article>
      </div>
  );
}
