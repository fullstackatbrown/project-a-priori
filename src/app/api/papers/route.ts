import { NextRequest, NextResponse } from 'next/server';
import { getAllPapers, searchPapers, transformCosmicPaper } from '@/lib/cosmic-papers';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search');
    const limit = parseInt(searchParams.get('limit') || '10');
    const skip = parseInt(searchParams.get('skip') || '0');

    let cosmicResponse;
    
    if (search) {
      cosmicResponse = await searchPapers(search, limit);
    } else {
      cosmicResponse = await getAllPapers(limit, skip);
    }

    const papers = cosmicResponse.objects.map(transformCosmicPaper);

    return NextResponse.json({
      papers,
      total: cosmicResponse.total,
      hasMore: skip + limit < cosmicResponse.total
    });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch papers' },
      { status: 500 }
    );
  }
}