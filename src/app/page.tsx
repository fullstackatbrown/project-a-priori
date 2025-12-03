import cosmic from '@/cosmic/client';
import Link from 'next/link';

interface Paper {
  id: string;
  title: string;
  slug: string;
  metadata?: {
    author?: string;
    abstract?: string;
    published_date?: string;
    thumbnail?: {
      url: string;
      imgix_url?: string;
    };
  };
}

interface JournalArticle {
  id: string;
  title: string;
  metadata?: {
    author?: string;
    starting_page?: number;
    ending_page?: number;
  };
}

interface Journal {
  id: string;
  title: string;
  slug: string;
  metadata?: {
    volume?: number;
    publication_year?: string;
    table_of_contents?: JournalArticle[];
    pdf?: {
      url: string;
      imgix_url?: string;
    };
    cover?: {
      url: string;
      imgix_url?: string;
    };
  };
}

export default async function Home() {

  let papers: Paper[] = [];
  let journal: Journal | null = null;
  let heroImage = '';

    // Fetch hero image
    try {
      const { objects } = await cosmic.objects.find({
        type: 'hero-image',
        limit: 1
      });
      heroImage = objects[0]?.metadata?.hero?.url || '';
    } catch (err) {
      console.error('Failed to fetch hero image from Cosmic:', err);
    }

  try {
    // Fetch papers
    const { objects } = await cosmic.objects
      .find({ type: 'papers' })
      .props('id,slug,title,metadata.author,metadata.abstract,metadata.published_date,metadata.thumbnail')
      .sort('-metadata.published_date');
    papers = objects as Paper[];
    // console.log(objects.map((o: any) => o.metadata?.published_date))
  } catch (error) {
    console.error('Failed to fetch papers from Cosmic:', error);
    // Fallback to placeholder papers
    papers = [
      {
        id: '1',
        title: 'Paper Title 1',
        slug: 'paper-1',
        metadata: { abstract: 'Brief abstract of the paper...', author: 'John Doe' }
      },
      {
        id: '2',
        title: 'Paper Title 2',
        slug: 'paper-2',
        metadata: { abstract: 'Brief abstract of the paper...', author: 'Jane Smith' }
      },
      {
        id: '3',
        title: 'Paper Title 3',
        slug: 'paper-3',
        metadata: { abstract: 'Brief abstract of the paper...', author: 'Bob Johnson' }
      }
    ];
  }

  try {
    // Fetch most recent journal (sorted by highest volume number)
    const { objects } = await cosmic.objects
      .find({ type: 'journals' })
      .props('id,slug,title,metadata.volume,metadata.publication_year,metadata.table_of_contents,metadata.pdf,metadata.cover')
      .sort('-metadata.volume')
      .limit(1);
    if (objects && objects.length > 0) {
      journal = objects[0] as Journal;
    }
  } catch (error) {
    console.error('Failed to fetch journal from Cosmic:', error);
  }

  return (
    <div className="font-serif min-h-screen">

      {/* Latest Papers Section - Latest Papers Bucket */}
      <section className="px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex min-w-0">
            {/* Most Recent Paper - Large Square (50% width) */}
            {papers[0] && (
              <div className="flex-[1_1_50%] min-w-0 border-r border-divider border-l flex flex-col aspect-square" style={{ backgroundColor: 'var(--background)', borderLeftColor: 'var(--background)' }}>
                {/* Image in top half */}
                <Link href={`/papers/${papers[0].slug}`} className="flex-[0_0_50%] p-6 pb-3 cursor-pointer overflow-hidden">
                  {papers[0].metadata?.thumbnail?.imgix_url && (
                    <img 
                      src={papers[0].metadata.thumbnail.imgix_url} 
                      alt={papers[0].title}
                      className="w-full h-full object-cover object-center"
                    />
                  )}
                </Link>
                {/* Text in bottom half */}
                <div className="flex-1 px-6 pb-6 pt-3 flex flex-col overflow-hidden">
                  <div className="flex-1 overflow-hidden">
                    <Link href={`/papers/${papers[0].slug}`} className="block hover:opacity-80 transition-opacity cursor-pointer">
                      <h3 className="text-xl font-medium mb-2 line-clamp-2">{papers[0].title}</h3>
                      {papers[0].metadata?.author && (
                        <p className="text-sm mb-2 line-clamp-1" style={{ color: 'var(--secondary)' }}>{papers[0].metadata.author}</p>
                      )}
                      {papers[0].metadata?.abstract && (
                        <p className="text-secondary text-sm line-clamp-6 mb-4">{papers[0].metadata.abstract}</p>
                      )}
                    </Link>
                  </div>
                  <Link href={`/papers/${papers[0].slug}`} className="w-10 h-10 rounded-full flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity" style={{ backgroundColor: 'var(--primary-mid)' }}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4 2 L12 8 M4 14 L12 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </Link>
                </div>
              </div>
            )}

            {/* 2nd and 3rd Papers - Tall Rectangles (25% width each) */}
            <div className="flex-[1_1_50%] min-w-0 flex">
              {papers[1] && (
                <div className="flex-1 min-w-0 border-r border-divider p-6 flex flex-col overflow-hidden" style={{ backgroundColor: 'var(--background)' }}>
                  <div className="flex-1 min-h-0">
                    <Link href={`/papers/${papers[1].slug}`} className="block hover:opacity-80 transition-opacity cursor-pointer">
                      <h3 className="text-lg font-medium mb-2 line-clamp-4">{papers[1].title}</h3>
                      {papers[1].metadata?.author && (
                        <p className="text-sm mb-2 line-clamp-2" style={{ color: 'var(--secondary)' }}>{papers[1].metadata.author}</p>
                      )}
                      {papers[1].metadata?.abstract && (
                        <p className="text-secondary text-sm line-clamp-12 mb-4">{papers[1].metadata.abstract}</p>
                      )}
                    </Link>
                  </div>
                  <Link href={`/papers/${papers[1].slug}`} className="w-10 h-10 rounded-full flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity" style={{ backgroundColor: 'var(--primary-mid)' }}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4 2 L12 8 M4 14 L12 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </Link>
                </div>
              )}

              {papers[2] && (
                <div className="flex-1 min-w-0 border-r p-6 flex flex-col overflow-hidden" style={{ borderRightColor: 'var(--background)', backgroundColor: 'var(--background)' }}>
                  <div className="flex-1 min-h-0">
                    <Link href={`/papers/${papers[2].slug}`} className="block hover:opacity-80 transition-opacity cursor-pointer">
                      <h3 className="text-lg font-medium mb-2 line-clamp-4">{papers[2].title}</h3>
                      {papers[2].metadata?.author && (
                        <p className="text-sm mb-2 line-clamp-2" style={{ color: 'var(--secondary)' }}>{papers[2].metadata.author}</p>
                      )}
                      {papers[2].metadata?.abstract && (
                        <p className="text-secondary text-sm line-clamp-12 mb-4">{papers[2].metadata.abstract}</p>
                      )}
                    </Link>
                  </div>
                  <Link href={`/papers/${papers[2].slug}`} className="w-10 h-10 rounded-full flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity" style={{ backgroundColor: 'var(--primary-mid)' }}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4 2 L12 8 M4 14 L12 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Latest Volume Section */}
      <section className="py-16 px-8" style={{ backgroundColor: 'var(--primary-light)' }}>
        <div className="max-w-6xl mx-auto">
          {journal ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
              {/* Cover Image */}
              <div className="md:col-span-1">
                <a href={journal.metadata?.pdf?.url} target="_blank" rel="noopener noreferrer" className="block">
                  {journal.metadata?.cover?.imgix_url ? (
                    <img 
                      src={journal.metadata.cover.imgix_url} 
                      alt={journal.title}
                      className="w-full h-auto border border-black"
                    />
                  ) : (
                    <div className="aspect-[3/4] bg-gray-300 rounded-lg flex items-center justify-center">
                      <div className="text-center text-gray-600">
                        <div className="text-6xl mb-4">📖</div>
                        <p className="text-lg">Volume Cover</p>
                      </div>
                    </div>
                  )}
                </a>
              </div>
              
              {/* Journal Title */}
              <div className="md:col-span-1">
                <a href={journal.metadata?.pdf?.url} target="_blank" rel="noopener noreferrer" className="block hover:opacity-80 transition-opacity">
                  <h2 className="text-3xl font-semibold text-foreground">
                    In the latest issue:
                    <span className="block mt-4">{journal.title} ({journal.metadata?.publication_year})</span>
                  </h2>
                </a>
              </div>
              
              {/* Table of Contents */}
              <div className="md:col-span-1">
                {journal.metadata?.table_of_contents && journal.metadata.table_of_contents.length > 0 && (
                  <ul className="space-y-2 list-disc list-inside text-secondary">
                    {journal.metadata.table_of_contents.map((article) => (
                      <li key={article.id} className="text-base">
                        {article.metadata?.author}: {article.title}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              {/* Placeholder Image */}
              <div className="aspect-square bg-gray-300 rounded-lg flex items-center justify-center">
                <div className="text-center text-gray-600">
                  <div className="text-6xl mb-4">📖</div>
                  <p className="text-lg">Latest Volume Cover</p>
                </div>
              </div>
              
              {/* Text Content */}
              <div className="space-y-4">
                <h2 className="text-3xl font-semibold text-foreground">In the latest issue: A Priori Volume VII 2024</h2>
                <p className="text-lg text-foreground leading-relaxed">
                  papers/authors...
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Instagram Section */}
      <section className="py-16 px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-semibold mb-8 text-center">Instagram block [try elfsight if keeping]</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* Placeholder Instagram posts - replace with actual Instagram API integration */}
            <div className="aspect-square bg-gray-200 rounded-lg flex items-center justify-center">
              <div className="text-center text-gray-500">
                <div className="text-4xl mb-2">📷</div>
                <p className="text-sm">Instagram Post 1</p>
              </div>
            </div>
            <div className="aspect-square bg-gray-200 rounded-lg flex items-center justify-center">
              <div className="text-center text-gray-500">
                <div className="text-4xl mb-2">📷</div>
                <p className="text-sm">Instagram Post 2</p>
              </div>
            </div>
            <div className="aspect-square bg-gray-200 rounded-lg flex items-center justify-center">
              <div className="text-center text-gray-500">
                <div className="text-4xl mb-2">📷</div>
                <p className="text-sm">Instagram Post 3</p>
              </div>
            </div>
            <div className="aspect-square bg-gray-200 rounded-lg flex items-center justify-center">
              <div className="text-center text-gray-500">
                <div className="text-sm">View on Instagram</div>
                <a href="https://www.instagram.com/aprioriatbrown/" target="_blank" rel="noopener noreferrer" className="text-brown-600 hover:underline text-sm mt-1 block">
                  @aprioriatbrown
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
