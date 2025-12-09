"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import PaperCard from "../../components/paper/PaperCard";
import Pagination from "../../components/ui/Pagination";
import { Paper } from "../../types/paper";
import PaperSearchPanel from "../../components/paper/PaperSearchPanel";
import { AdvancedSearchParams } from "@/lib/cosmic-papers";

export default function Papers() {
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [advancedSearchQuery, setAdvancedSearchQuery] = useState<AdvancedSearchParams>({ searchItems: [] });
  const [papers, setPapers] = useState<Paper[]>([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [useAdvancedSearch, setUseAdvancedSearch] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalPapers, setTotalPapers] = useState(0);
  const pageSize = 9;

  // Fetch papers from API with pagination
  const fetchPapers = useCallback(
    async (page: number = 1, search: string = "", advancedSearch: AdvancedSearchParams = { searchItems: [] }) => {
      try {
        setLoading(true);
        const params = new URLSearchParams({
          page: page.toString(),
          limit: pageSize.toString(),
        });

        if (!search) {
          params.append("advanced", "1");
          if (advancedSearch.from) {
            params.append("from", advancedSearch.from);
          }
          if (advancedSearch.to) {
            params.append("to", advancedSearch.to);
          }
          if (advancedSearch.tags) {
            params.append("tags", advancedSearch.tags);
          }
          advancedSearch.searchItems.forEach((item) => {
            params.append("items[]", JSON.stringify(item));
          });
        } else {
          params.append("search", search);
        }

        const response = await fetch(`/api/papers?${params.toString()}`);
        if (!response.ok) {
          throw new Error("Failed to fetch papers");
        }
        const data = await response.json();
        setPapers(data.papers || []);
        setTotalPapers(data.total || 0);
        setTotalPages(Math.ceil((data.total || 0) / pageSize));
      } catch (err) {
        console.error("Error fetching papers:", err);
        setError("Failed to load papers");
        // Fallback to static data
        setPapers([]);
        setTotalPapers(0);
        setTotalPages(1);
      } finally {
        setLoading(false);
        setSearchLoading(false);
      }
    },
    [pageSize]
  );

  // Initial fetch and when page changes
  useEffect(() => {
    fetchPapers(currentPage, searchQuery, advancedSearchQuery);
  }, [currentPage, fetchPapers]);

  // Search papers function - only called on Enter key press or button click
  const handleSearch = () => {
    const query = searchInput.trim();
    setSearchQuery(query);
    setCurrentPage(1);
    setSearchLoading(true);
    if (!useAdvancedSearch) {
      fetchPapers(1, query, { searchItems: [] });
    } else {
      fetchPapers(1, "", advancedSearchQuery);
    }
  };

  // Handle Enter key press in search input
  const handleSearchKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const clear = () => {
    setSearchInput("");
    setSearchQuery("");
    setCurrentPage(1);
    fetchPapers(1, "", { searchItems: [] });
  };

  const clearAll = () => {
    setAdvancedSearchQuery({ searchItems: [] });
    clear();
  };

  return (
    <div className="font-serif min-h-screen p-8 pb-20 sm:p-10">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="font-serif text-6xl text-secondary mb-4">Our Papers</h1>
          <p className="font-serif text-xl text-foreground max-w-3xl mx-auto mb-8">
            A collection of scholarly articles from students.
          </p>
          {/* exploring the philosophical
            foundations of a priori knowledge, mathematical intuition, and the
            nature of synthetic a priori judgments. */}

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="flex gap-2">
              <div className="relative flex-1">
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
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  onKeyPress={handleSearchKeyPress}
                  disabled={useAdvancedSearch || searchLoading}
                  className="transition duration-100 w-full pl-10 pr-4 py-2 bg-background border rounded-sm border-black focus:ring-primary-bright focus:border-transparent text-lg disabled:cursor-not-allowed disabled:opacity-50 transition-opacity duration-200"
                />
                {searchInput && (
                  <button
                    onClick={() => {
                      clear();
                    }}
                    disabled={useAdvancedSearch}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 enabled:hover:text-gray-600 disabled:cursor-not-allowed"
                  >
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                )}
              </div>
              <button
                onClick={handleSearch}
                disabled={useAdvancedSearch || searchLoading}
                className="px-6 py-2 bg-primary-bright rounded-sm border-black text-white hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-opacity duration-200"
              >
                {(!useAdvancedSearch && searchLoading) ? "Searching..." : "Search"}
              </button>
              <button
                onClick={() => setUseAdvancedSearch(!useAdvancedSearch)}
                className={`transition duration-200 px-6 py-2 border-black rounded-sm font-medium ${
                  useAdvancedSearch
                    ? "bg-primary-light hover:bg-primary-mid text-gray-800"
                    : "bg-primary-light hover:bg-primary-mid text-gray-800"
                }`}
              >
                {useAdvancedSearch ? "Close Advanced Search" : "Advanced Search"}
              </button>
            </div>
          </div>

          <div>
            {useAdvancedSearch && (
              <PaperSearchPanel
                searchQuery={advancedSearchQuery}
                setSearchQuery={setAdvancedSearchQuery}
                onSubmit={handleSearch}
                loading={useAdvancedSearch && searchLoading}
              />
            )}
          </div>
        </header>

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <>
            {/* Results count */}
            {!searchQuery && totalPapers > 0 && (
              <div className="mb-6 text-secondary">
                <p>
                  Showing{" "}
                  {Math.min((currentPage - 1) * pageSize + 1, totalPapers)} -{" "}
                  {Math.min(currentPage * pageSize, totalPapers)} of{" "}
                  {totalPapers} papers
                </p>
              </div>
            )}
            {searchQuery && papers.length > 0 && (
              <div className="mb-6 text-gray-600">
                <p>
                  Found {papers.length} paper{papers.length !== 1 ? "s" : ""}{" "}
                  matching "{searchQuery}"
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {papers.map((paper) => (
                <PaperCard key={paper.slug || paper.id} paper={paper} />
              ))}
            </div>

            {/* Pagination */}
            {!searchQuery && totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={(page) => {
                  setCurrentPage(page);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              />
            )}
          </>
        )}

        {papers.length === 0 && !loading && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <svg
                className="mx-auto h-12 w-12"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {/* Magnifying glass circle */}
                <circle
                  cx="11"
                  cy="11"
                  r="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                />
                {/* Magnifying glass handle */}
                <path
                  d="m21 21-5-5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-secondary mb-2">
              No papers found
            </h3>
            <p className="text-secondary mb-4">
              Try adjusting your search terms or browse all papers.
            </p>
            <button
              onClick={() => {
                clearAll();
              }}
              className="text-primary-bright hover:text-primary-mid font-medium"
            >
              Clear search
            </button>
          </div>
        )}

        <footer className="mt-16 text-center text-secondary">
          <p>
            For submission guidelines and editorial policies, please visit our
            <a
              href="/submission"
              className="transition duration-300 text-primary-bright hover:text-primary-mid underline ml-1"
            >
              submission page
            </a>
            .
          </p>
        </footer>
      </div>
    </div>
  );
}
