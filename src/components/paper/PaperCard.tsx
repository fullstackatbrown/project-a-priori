"use client";
import Link from 'next/link';
import { PaperCardProps } from '../../types/paper';
import { highlightSearchTerms } from '../../utils/fuzzySearch';

export default function PaperCard({ paper, searchQuery = '' }: PaperCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };


  return (
    <Link 
      href={`/papers/${paper.slug}`}
      className="block group"
    >
      <article className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden">
        {/* Thumbnail */}
        {paper.thumbnail && (
          <div className="aspect-video w-full overflow-hidden">
            <img
              src={paper.thumbnail}
              alt={paper.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
            />
          </div>
        )}
        
        <div className="p-6">
          {/* Header */}
          <header className="mb-4">
            <h2 
              className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors"
              dangerouslySetInnerHTML={{ 
                __html: searchQuery.trim() ? highlightSearchTerms(paper.title, searchQuery) : paper.title 
              }}
            />
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-sm text-gray-600 mb-3">
              <p 
                className="font-medium"
                dangerouslySetInnerHTML={{ 
                  __html: searchQuery.trim() ? highlightSearchTerms(paper.author, searchQuery) : paper.author
                }}
              />
              <div className="mt-1 sm:mt-0">
                <span>{formatDate(paper.publishedDate)}</span>
              </div>
            </div>
          </header>

          {/* Abstract */}
          <div className="mb-4">
            <p 
              className="text-gray-700 text-sm leading-relaxed line-clamp-3"
              dangerouslySetInnerHTML={{ 
                __html: searchQuery.trim() ? highlightSearchTerms(paper.abstract, searchQuery) : paper.abstract 
              }}
            />
          </div>

          {/* Tags */}
          {paper.tags && paper.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {paper.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
                >
                  {tag}
                </span>
              ))}
              {paper.tags.length > 3 && (
                <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                  +{paper.tags.length - 3} more
                </span>
              )}
            </div>
          )}

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <div className="flex items-center text-sm text-gray-500">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              Read more
            </div>
            <svg className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </article>
    </Link>
  );
}