import { useState } from 'react';

export interface PaperSearchPanelProps {
    search(filters: {
        author?: string;
        abstract?: string;
        title?: string;
        content?: string;
        dateRange?: { from: string; to: string };
        keywords?: string[];
    }): void;
}

export default function PaperSearchPanel({ search }: PaperSearchPanelProps) {
    const [author, setAuthor] = useState('');
    const [abstract, setAbstract] = useState('');
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');
    const [keywords, setKeywords] = useState('');

    const handleSearch = () => {
        const filters = {
            author: author || undefined,
            abstract: abstract || undefined,
            title: title || undefined,
            content: content || undefined,
            dateRange: dateFrom && dateTo ? { from: dateFrom, to: dateTo } : undefined,
            keywords: keywords ? keywords.split(',').map(k => k.trim()) : undefined,
        };
        search(filters);
    };

    return (
      <div className="px-4 py-10 border border-gray-300 rounded-lg mt-4 bg-gray-50">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block mb-1 font-medium">Author</label>
            <input
              type="text"
              className="w-full p-2 border border-gray-300 rounded-lg"
              placeholder="Search author"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Abstract</label>
            <input
              type="text"
              className="w-full p-2 border border-gray-300 rounded-lg"
              placeholder="Search abstract"
              value={abstract}
              onChange={(e) => setAbstract(e.target.value)}
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Title</label>
            <input
              type="text"
              className="w-full p-2 border border-gray-300 rounded-lg"
              placeholder="Search paper title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Content</label>
            <input
              type="text"
              className="w-full p-2 border border-gray-300 rounded-lg"
              placeholder="Search content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Date Range</label>
            <div className="flex gap-2">
              <input
                type="date"
                className="w-full p-2 border border-gray-300 rounded-lg uppercase"
                max={dateTo}
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
              />
              <input
                type="date"
                className="w-full p-2 border border-gray-300 rounded-lg uppercase"
                min={dateFrom}
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
              />
            </div>
          </div>
          <div>
            <label className="block mb-1 font-medium">Keywords</label>
            <input
              type="text"
              className="w-full p-2 border border-gray-300 rounded-lg"
              placeholder="Enter keywords"
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
            />
          </div>
        </div>
        <div className="flex justify-center mt-4">
          <button
            onClick={handleSearch}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            Search
          </button>
        </div>
      </div>
    );  
}
