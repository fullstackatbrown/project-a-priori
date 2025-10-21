import { NextRequest, NextResponse } from 'next/server';
import { getPaperBySlug, transformCosmicPaper } from '@/lib/cosmic-papers';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    
    const cosmicPaper = await getPaperBySlug(slug);
    
    if (!cosmicPaper) {
      return NextResponse.json(
        { error: 'Paper not found' },
        { status: 404 }
      );
    }

    const paper = transformCosmicPaper(cosmicPaper);

    return NextResponse.json({ paper });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch paper' },
      { status: 500 }
    );
  }
}