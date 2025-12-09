import { NextRequest, NextResponse } from "next/server";
import {
  getAllPapers,
  searchPapers,
  searchPapersAdvanced,
  AdvancedSearchParams,
  transformCosmicPaper,
  SearchItem,
} from "@/lib/cosmic-papers";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search");
    /* advanced search params */
    const advanced = searchParams.get("advanced");
    const from = searchParams.get("from");
    const to = searchParams.get("to");
    const tags = searchParams.get("tags");
    const itemsParam = searchParams.getAll("items[]");
    /* advanced search params end */
    const limit = parseInt(searchParams.get("limit") || "10");
    // Support both 'page' and 'skip' parameters for flexibility
    const pageParam = searchParams.get("page");
    const skipParam = searchParams.get("skip");
    const skip = pageParam 
      ? (parseInt(pageParam) - 1) * limit 
      : parseInt(skipParam || "0");

    let cosmicResponse;

    if (advanced) {
      const searchItems: SearchItem[] = itemsParam.map(item => {
        try {
          return JSON.parse(item) as SearchItem;
        } catch {
          throw new Error("Invalid search item format");
        }
      });
      cosmicResponse = await searchPapersAdvanced(
        { from, to, tags, searchItems } as AdvancedSearchParams,
        limit,
        skip
      );
    } else if (search) {
      cosmicResponse = await searchPapers(search, limit, skip);
    } else {
      cosmicResponse = await getAllPapers(limit, skip);
    }

    const papers = cosmicResponse.objects.map(transformCosmicPaper);

    return NextResponse.json({
      papers,
      total: cosmicResponse.total,
      hasMore: skip + limit < cosmicResponse.total,
    });
  } catch (error: any) {
    console.error("Papers API Error:", error);
    console.error("Error details:", {
      message: error.message,
      stack: error.stack,
      name: error.name,
    });

    return NextResponse.json(
      {
        error: "Failed to fetch papers",
        details: error.message,
        debug: {
          hasBucketSlug: !!process.env.BUCKET_SLUG,
          hasReadKey: !!process.env.BUCKET_READ_KEY,
        },
      },
      { status: 500 }
    );
  }
}
