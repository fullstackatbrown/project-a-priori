import cosmic from "../cosmic/client";

export interface CosmicPaper {
  id: string;
  slug: string;
  title: string;
  type: string;
  metadata: {
    author: string;
    author_concentration?: string;
    author_class_year?: number;
    abstract?: string;
    content: string;
    published_date: string;
    updated_date?: string;
    thumbnail?: {
      url: string;
      alt?: string;
    };
    images?: Array<{
      url: string;
      alt?: string;
      caption?: string;
    }>;
    footnotes?: Array<{
      footnote_number: number;
      content: string;
    }>;
    tags?: string[];
    seo_title?: string;
    seo_description?: string;
  };
  created_at: string;
  modified_at: string;
}

export interface CosmicResponse {
  objects: CosmicPaper[];
  total: number;
}

// Fetch all papers with pagination
export async function getAllPapers(
  limit: number = 10,
  skip: number = 0
): Promise<CosmicResponse> {
  try {
    const response = await cosmic.objects
      .find({ type: "papers" })
      .limit(limit)
      .skip(skip)
      .props("slug,title,metadata,type")
      .depth(1);

    return response;
  } catch (error) {
    console.error("Error fetching papers from Cosmic:", error);
    throw new Error("Failed to fetch papers");
  }
}

// Fetch a single paper by slug
export async function getPaperBySlug(
  slug: string
): Promise<CosmicPaper | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: "papers", slug })
      .props("slug,title,metadata,type")
      .depth(1);

    return response.object || null;
  } catch (error) {
    console.error("Error fetching paper by slug:", error);
    throw new Error("Failed to fetch paper");
  }
}

// Search papers by title and tags
export async function searchPapers(
  query: string,
  limit: number = 10,
  skip: number = 0
): Promise<CosmicResponse> {
  try {
    const response = await cosmic.objects
      .find({
        type: "papers",
        $or: [
          { title: { $regex: query, $options: "i" } },
          { "metadata.tags": { $regex: query, $options: "i" } },
        ],
      })
      .limit(limit)
      .skip(skip)
      .props("slug,title,metadata,type")
      .depth(1);

    return response;
  } catch (error) {
    return { objects: [], total: 0 };
  }
}

// Fetch papers by tag
export async function getPapersByTag(
  tag: string,
  limit: number = 10
): Promise<CosmicResponse> {
  try {
    const response = await cosmic.objects
      .find({
        type: "papers",
        "metadata.tags": { $in: [tag] },
      })
      .limit(limit)
      .props("slug,title,metadata,type")
      .depth(1);

    return response;
  } catch (error) {
    console.error("Error fetching papers by tag:", error);
    throw new Error("Failed to fetch papers by tag");
  }
}

/**
 * Available fields for searching papers in advanced search
 */
export type SearchField = "anywhere" | "title" | "author" | "abstract" | "content";

/**
 * Labels for search fields used in advanced search queries
 */
const SearchFieldLabels: { [key in Exclude<SearchField, "anywhere">]: string } = {
  title: "title",
  author: "metadata.author",
  abstract: "metadata.abstract",
  content: "metadata.content",
};

/**
 * A single search item in advanced search
 */
export interface SearchItem {
  field: SearchField;
  searchTerm: string;
}

/**
 * Advanced search parameters
 */
export interface AdvancedSearchParams {
  from?: string;
  to?: string;
  tags?: string;
  searchItems: SearchItem[];
}

/**
 * Search papers using advanced search parameters
 * 
 * @param params Advanced search parameters
 * @param limit Number of results to return
 * @param skip Number of results to skip (for pagination)
 * @returns Promise resolving to CosmicResponse containing search results
 */
export async function searchPapersAdvanced(
  params: AdvancedSearchParams,
  limit: number = 10,
  skip: number = 0
): Promise<CosmicResponse> {
  const query: any = {
    type: "papers",
    $and: [],
  }

  /* date range */
  for (const dateField of ["from", "to"] as const) {
    if (params[dateField]) {
      const condition = buildDateSearchCondition(params[dateField], dateField === "from");
      if (dateField === "from") {
        query.$and.push({ "metadata.published_date": { $gte: condition } });
      } else {
        query.$and.push({ "metadata.published_date": { $lte: condition } });
      }
    }
  }

  /* tags */
  if (params.tags && params.tags.trim() !== "") {
    // assuming metadata.tags is an json top level array
    const tagsArray = params.tags.split(",").map(tag => tag.trim());
    query.$and.push({ "metadata.tags": { $all: tagsArray } });
  }

  /* search items */
  if (params.searchItems && params.searchItems.length > 0) {
    for (const item of params.searchItems) {
      const { field, searchTerm } = item;
      if (searchTerm.trim() === "") continue;

      if (field === "anywhere") {
        const orConditions = [];
        for (const key of Object.values(SearchFieldLabels)) {
          orConditions.push({ [key]: { $regex: searchTerm, $options: "i" } });
        }
        query.$and.push({ $or: orConditions });
      } else {
        query.$and.push({
          [SearchFieldLabels[field]]: { $regex: searchTerm, $options: "i" }
        });
      }
    }
  }

  try {
    const response = await cosmic.objects
      .find(query)
      .limit(limit)
      .skip(skip)
      .props("slug,title,metadata,type")
      .depth(1);
    return response;
  } catch (error) {
    if (typeof error === "object" && error !== null && "status" in error) {
      if (error.status === 404) {
        console.log("No papers found for the given advanced search parameters.");
        return { objects: [], total: 0 };
      }
    }
    console.error("Error fetching papers by advanced search:", error);
    throw new Error("Failed to fetch papers by advanced search");
  }
}

/**
 * Build date search condition for Cosmic CMS
 * @param date date string
 * @param isStart whether the date is the start of the range
 * @returns ISO string of the date
 */
const buildDateSearchCondition = (date: string, isStart: boolean) => {
  const parsedDate = new Date(date);
  if (isStart) {
    parsedDate.setUTCHours(0, 0, 0, 0);
  } else {
    parsedDate.setUTCHours(23, 59, 59, 999);
  }
  return parsedDate.toISOString();
};

/**
 * Build text search condition for Cosmic CMS by splitting the query text into words
 * @param key field key
 * @param queryText text to search
 * @returns search condition object
 */
const buildTextSearchCondition = (key: string, queryText: string) => {
  const words = queryText.trim().split(" ");
  const conditions: any[] = [];
  words.forEach((word) => {
    if (word === "") return;
    conditions.push({
      [key]: { $regex: word, $options: "i" },
    });
  });
  return { $and: conditions };
};

// Transform Cosmic paper to our Paper interface
export function transformCosmicPaper(cosmicPaper: CosmicPaper) {
  return {
    id: cosmicPaper.id,
    title: cosmicPaper.title,
    authorConcentration: cosmicPaper.metadata.author_concentration,
    authorClassYear: cosmicPaper.metadata.author_class_year,
    author: cosmicPaper.metadata.author,
    abstract: cosmicPaper.metadata.abstract,
    content: cosmicPaper.metadata.content,
    publishedDate: cosmicPaper.metadata.published_date,
    updatedDate: cosmicPaper.metadata.updated_date,
    thumbnail: cosmicPaper.metadata.thumbnail?.url,
    images: cosmicPaper.metadata.images?.map((img) => ({
      id: `img-${Math.random().toString(36).substr(2, 9)}`,
      url: img.url,
      alt: img.alt || "",
      caption: img.caption,
    })),
    footnotes: cosmicPaper.metadata.footnotes?.map((fn) => ({
      id: fn.footnote_number,
      content: fn.content,
    })),
    tags: cosmicPaper.metadata.tags || [],
    slug: cosmicPaper.slug,
  };
}
