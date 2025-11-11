"use client";
import { useState, useEffect, useCallback } from "react";
import PaperCard from "../../components/paper/PaperCard";
import Pagination from "../../components/ui/Pagination";
import { Paper } from "../../types/paper";
import PaperSearchPanel from "../../components/paper/PaperSearchPanel";
import { 
  AdvancedSearchParams, 
  CosmicPaper, 
  transformCosmicPaper 
} from "@/lib/cosmic-papers";
import cosmic from "@/cosmic/client";

export default function Papers() {
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [advancedSearchQuery, setAdvancedSearchQuery] = useState<AdvancedSearchParams>({});
  const [papers, setPapers] = useState<Paper[]>([]);
  const [loading, setLoading] = useState(true);
  const [displayAdvancedSearch, setDisplayAdvancedSearch] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalPapers, setTotalPapers] = useState(0);
  const pageSize = 10;

  // Fetch papers from API with pagination
  const fetchPapers = useCallback(
    async (page: number = 1, search: string = "", advancedSearch: AdvancedSearchParams = {}) => {
      try {
        setLoading(true);
        const params = new URLSearchParams({
          page: page.toString(),
          limit: pageSize.toString(),
        });

        if (search) {
          params.append("search", search);
        }
        
        // check if advanced search has any fields set
        const isAdvancedSearch = Object.values(advancedSearch).some(
          (value) => value !== undefined && value !== ""
        );
        if (isAdvancedSearch) {
          for (const [key, value] of Object.entries(advancedSearch)) {
            if (value && value !== "") {
              params.append(key, value);
            }
          }
          params.append("advanced", "1");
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
      }
    },
    [pageSize]
  );

  // Initial fetch and when page changes
  useEffect(() => {
    fetchPapers(currentPage, searchQuery, advancedSearchQuery);
  }, [currentPage, searchQuery, fetchPapers]);

  // Search papers function - only called on Enter key press or button click
  const handleSearch = () => {
    const query = searchInput.trim();
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const searchPapersAdvanced = async (filters: {
    author?: string;
    abstract?: string;
    title?: string;
    content?: string;
    dateRange?: { from: string; to: string };
    anywhere?: string;
    keywords?: string[];
  }) => {
    const buildTextSearchCondition = (text: string, key: string) => {
      const words = text.trim().split(" ");
      const conditions: any[] = [];
      words.forEach((word) => {
        conditions.push({
          [key]: { $regex: word, $options: "i" },
        });
      });
      return { $and: conditions };
    };

    try {
      setLoading(true);
      const query: any = {
        type: "papers",
        $and: [],
      };
      const conditions = [];
      if (filters.title) {
        conditions.push(buildTextSearchCondition(filters.title, "title"));
      }
      if (filters.abstract) {
        conditions.push(
          buildTextSearchCondition(filters.abstract, "metadata.abstract")
        );
      }
      if (filters.author) {
        conditions.push(
          buildTextSearchCondition(filters.author, "metadata.author")
        );
      }

      if (filters.content) {
        conditions.push(
          buildTextSearchCondition(filters.content, "metadata.content")
        );
      }

      if (filters.dateRange) {
        if (filters.dateRange.from) {
          const fromDate = new Date(filters.dateRange.from);
          fromDate.setUTCHours(0, 0, 0, 0);
          conditions.push({
            "metadata.published_date": {
              $gte: fromDate.toISOString(),
            },
          });
        }
        if (filters.dateRange.to) {
          const toDate = new Date(filters.dateRange.to);
          toDate.setUTCHours(23, 59, 59, 999);
          conditions.push({
            "metadata.published_date": {
              $lte: toDate.toISOString(),
            },
          });
        }
      }

      if (filters.keywords && filters.keywords.length > 0) {
        // This search filters papers that have at least one of the specified keywords
        conditions.push({
          "metadata.tags": { $in: filters.keywords },
        });
      }

      if (conditions.length !== 0) {
        query["$and"] = conditions;
      }

      const res = await cosmic.objects.find(query);
      const cosmicPapers: CosmicPaper[] = res.objects;
      const transformedPapers: Paper[] = cosmicPapers.map(transformCosmicPaper);
      setPapers(transformedPapers);
    } catch (err) {
      if ((err as any).status === 404) {
        setPapers([]);
        return;
      }
      console.error("Error performing advanced search:", err);
    } finally {
      setLoading(false);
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
  };

  return (
    <div className="font-serif min-h-screen p-8 pb-20 sm:p-20">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Academic Papers
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            A collection of scholarly articles exploring the philosophical
            foundations of a priori knowledge, mathematical intuition, and the
            nature of synthetic a priori judgments.
          </p>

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
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
                />
                {searchInput && (
                  <button
                    onClick={() => {
                      clear();
                    }}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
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
                disabled={loading}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
              >
                {loading ? "Searching..." : "Search"}
              </button>
              <button
                onClick={() => setDisplayAdvancedSearch(!displayAdvancedSearch)}
                className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 font-medium"
              >
                Advanced Search
              </button>
            </div>
          </div>

          <div>
            {displayAdvancedSearch && (
              <PaperSearchPanel searchQuery={advancedSearchQuery} setSearchQuery={setAdvancedSearchQuery} />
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
              <div className="mb-6 text-gray-600">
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

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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

        {papers.length === 0 && searchQuery && !loading && (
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
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No papers found
            </h3>
            <p className="text-gray-500 mb-4">
              Try adjusting your search terms or browse all papers.
            </p>
            <button
              onClick={() => {
                clear();
              }}
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              Clear search
            </button>
          </div>
        )}

        <footer className="mt-16 text-center text-gray-500">
          <p>
            For submission guidelines and editorial policies, please visit our
            <a
              href="/submission"
              className="text-blue-600 hover:text-blue-800 underline ml-1"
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
