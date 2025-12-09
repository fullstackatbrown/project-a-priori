"use client";
import Link from 'next/link';
import { PaperCardProps } from '../../types/paper';

export default function PaperCard({ paper }: PaperCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.toLocaleDateString('en-US', { month: 'short' });
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  };

  return (
    <Link 
      href={`/papers/${paper.slug}`}
      className="block group h-full"
    >
      <article className="hover:bg-primary-light rounded-sm transition duration-300 h-full flex flex-col">
        {/* Large gray placeholder/image area - fixed dimensions */}
        <div className="p-2 w-full h-64 flex-shrink-0 overflow-hidden">
          {paper.thumbnail ? (
            <img
              src={paper.thumbnail}
              alt={paper.title}
              className="w-full h-full object-cover"
            />
          ) : null}
        </div>
        
        {/* Textual content section */}
        <div className="flex-grow flex flex-col pt-6 pb-4 px-4">
          {/* Title and Date row */}
          <div className="flex items-start justify-between gap-4 mb-3">
            <h2 
              className="text-2xl font-bold text-gray-900 font-serif flex-grow leading-tight"
            >
              {paper.title || ''}
            </h2>
            <span className="text-sm text-secondary font-serif whitespace-nowrap flex-shrink-0 pt-1">
              {formatDate(paper.publishedDate)}
            </span>
          </div>

          {/* Author */}
          <p className="text-lg text-gray-900 font-serif mb-4">
            {paper.author || ''}
          </p>

          {/* Tags */}
          {paper.tags && paper.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {paper.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 bg-background border border-[#b5aca1] text-secondary text-xs rounded-full font-serif"
                >
                  {tag}
                </span>
              ))}
              {paper.tags.length > 3 && (
                <span className="px-2 py-1 bg-background border border-[#b5aca1] text-secondary text-xs rounded-full font-serif">
                  +{paper.tags.length - 3} more
                </span>
              )}
            </div>
          )}

          {/* Read more and arrow */}
          <div className="flex items-center justify-between mt-auto">
            <div className="flex items-center text-sm text-gray-900 font-sans">
              <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              Read more
            </div>
            <svg className="w-4 h-4 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </article>
    </Link>
  );
}