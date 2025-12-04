import { AdvancedSearchParams, SearchField, SearchItem } from '@/lib/cosmic-papers';
import { useState } from 'react';

export interface PaperSearchPanelProps {
  searchQuery: AdvancedSearchParams;
  setSearchQuery: (query: AdvancedSearchParams) => void;
  onSubmit: () => void;
}

const defaultSearchItem: SearchItem = {
  field: "anywhere",
  searchTerm: ""
};

export default function PaperSearchPanel(
  { searchQuery, setSearchQuery, onSubmit }: PaperSearchPanelProps
) {
  return (
    <div className="px-4 py-10 border border-gray-300 rounded-lg mt-4 bg-gray-50">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block mb-1 font-medium">Author</label>
          <input
            type="text"
            className="w-full p-2 border border-gray-300 rounded-lg"
            placeholder="author1, author2, ...."
            value={searchQuery.author || ''}
            onChange={(e) => setSearchQuery({ ...searchQuery, author: e.target.value })}
          />
        </div>
        <div>
          <label className="block mb-1 font-medium">Abstract</label>
          <input
            type="text"
            className="w-full p-2 border border-gray-300 rounded-lg"
            placeholder="Search abstract"
            value={searchQuery.abstract || ''}
            onChange={(e) => setSearchQuery({ ...searchQuery, abstract: e.target.value })}
          />
        </div>
        <div>
          <label className="block mb-1 font-medium">Title</label>
          <input
            type="text"
            className="w-full p-2 border border-gray-300 rounded-lg"
            placeholder="Search title"
            value={searchQuery.title || ''}
            onChange={(e) => setSearchQuery({ ...searchQuery, title: e.target.value })}
          />
        </div>
        <div>
          <label className="block mb-1 font-medium">Content</label>
          <input
            type="text"
            className="w-full p-2 border border-gray-300 rounded-lg"
            placeholder="Search content"
            value={searchQuery.content || ''}
            onChange={(e) => setSearchQuery({ ...searchQuery, content: e.target.value })}
          />
        </div>
        <div>
          <label className="block mb-1 font-medium">Date Range</label>
          <div className="flex gap-2">
            <input
              type="date"
              className="w-full p-2 border border-gray-300 rounded-lg uppercase"
              max={searchQuery.to || ''}
              value={searchQuery.from || ''}
              onChange={(e) => setSearchQuery({ ...searchQuery, from: e.target.value })}
            />
            <input
              type="date"
              className="w-full p-2 border border-gray-300 rounded-lg uppercase"
              min={searchQuery.from || ''}
              value={searchQuery.to || ''}
              onChange={(e) => setSearchQuery({ ...searchQuery, to: e.target.value })}
            />
          </div>
        </div>
        <div>
          <label className="block mb-1 font-medium">Keywords</label>
          <input
            type="text"
            className="w-full p-2 border border-gray-300 rounded-lg"
            placeholder="tag1, tag2, ...."
            value={searchQuery.tags || ''}
            onChange={(e) => setSearchQuery({ ...searchQuery, tags: e.target.value })}
          />
        </div>
      </div>
    </div>
  );
}
