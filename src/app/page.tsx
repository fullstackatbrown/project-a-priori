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

export default async function Home() {

  let papers: Paper[] = [];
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
    console.log(objects.map((o: any) => o.metadata?.published_date))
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

  return (
    <div className="font-serif min-h-screen">

      {/* Latest Papers Section - Latest Papers Bucket */}
      <section className="px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex min-w-0">
            {/* Most Recent Paper - Large Square (50% width) */}
            {papers[0] && (
              <div className="flex-[1_1_50%] min-w-0 border-r border-divider flex flex-col aspect-square" style={{ backgroundColor: '#FFFAF3' }}>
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
                    <Link href={`/papers/${papers[0].slug}`} className="cursor-pointer inline">
                      <h3 className="text-xl font-medium mb-2 overflow-hidden text-ellipsis whitespace-nowrap">{papers[0].title}</h3>
                    </Link>
                    {papers[0].metadata?.author && (
                      <Link href={`/papers/${papers[0].slug}`} className="cursor-pointer inline">
                        <p className="text-sm text-gray-500 mb-2 overflow-hidden text-ellipsis whitespace-nowrap">{papers[0].metadata.author}</p>
                      </Link>
                    )}
                    {papers[0].metadata?.abstract && (
                      <Link href={`/papers/${papers[0].slug}`} className="cursor-pointer inline">
                        <p className="text-gray-600 text-sm line-clamp-4 mb-4">{papers[0].metadata.abstract}</p>
                      </Link>
                    )}
                  </div>
                  <Link href={`/papers/${papers[0].slug}`} className="w-10 h-10 rounded-full flex items-center justify-center cursor-pointer" style={{ backgroundColor: 'var(--primary-mid)' }}>
                    <span className="text-foreground">→</span>
                  </Link>
                </div>
              </div>
            )}

            {/* 2nd and 3rd Papers - Tall Rectangles (25% width each) */}
            <div className="flex-[1_1_50%] min-w-0 flex">
              {papers[1] && (
                <div className="flex-1 min-w-0 border-r border-divider p-6 flex flex-col overflow-hidden" style={{ backgroundColor: '#FFFAF3' }}>
                  <div className="flex-1 min-h-0">
                    <Link href={`/papers/${papers[1].slug}`} className="cursor-pointer inline">
                      <h3 className="text-lg font-medium mb-2 overflow-hidden text-ellipsis whitespace-nowrap">{papers[1].title}</h3>
                    </Link>
                    {papers[1].metadata?.author && (
                      <Link href={`/papers/${papers[1].slug}`} className="cursor-pointer inline">
                        <p className="text-sm text-gray-500 mb-2 overflow-hidden text-ellipsis whitespace-nowrap">{papers[1].metadata.author}</p>
                      </Link>
                    )}
                    {papers[1].metadata?.abstract && (
                      <Link href={`/papers/${papers[1].slug}`} className="cursor-pointer inline">
                        <p className="text-gray-600 text-sm line-clamp-12 mb-4">{papers[1].metadata.abstract}</p>
                      </Link>
                    )}
                  </div>
                  <Link href={`/papers/${papers[1].slug}`} className="w-10 h-10 rounded-full flex items-center justify-center cursor-pointer" style={{ backgroundColor: 'var(--primary-mid)' }}>
                    <span className="text-foreground">→</span>
                  </Link>
                </div>
              )}

              {papers[2] && (
                <div className="flex-1 min-w-0 p-6 flex flex-col overflow-hidden">
                  <div className="flex-1 min-h-0">
                    <Link href={`/papers/${papers[2].slug}`} className="cursor-pointer inline">
                      <h3 className="text-lg font-medium mb-2 overflow-hidden text-ellipsis whitespace-nowrap">{papers[2].title}</h3>
                    </Link>
                    {papers[2].metadata?.author && (
                      <Link href={`/papers/${papers[2].slug}`} className="cursor-pointer inline">
                        <p className="text-sm text-gray-500 mb-2 overflow-hidden text-ellipsis whitespace-nowrap">{papers[2].metadata.author}</p>
                      </Link>
                    )}
                    {papers[2].metadata?.abstract && (
                      <Link href={`/papers/${papers[2].slug}`} className="cursor-pointer inline">
                        <p className="text-gray-600 text-sm line-clamp-12 mb-4">{papers[2].metadata.abstract}</p>
                      </Link>
                    )}
                  </div>
                  <Link href={`/papers/${papers[2].slug}`} className="w-10 h-10 rounded-full flex items-center justify-center cursor-pointer" style={{ backgroundColor: 'var(--primary-mid)' }}>
                    <span className="text-foreground">→</span>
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
              <h2 className="text-3xl font-semibold text-[#1F1412]">In the latest issue: A Priori Volume VII 2024</h2>
              <p className="text-lg text-[#1F1412] leading-relaxed">
                papers/authors...
              </p>
            </div>
          </div>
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
