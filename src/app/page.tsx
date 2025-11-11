import cosmic from '@/cosmic/client';

interface Paper {
  id: string;
  title: string;
  slug: string;
  metadata?: {
    abstract?: string;
    image?: {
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
      console.log('Hero image URL:', heroImage);
    } catch (err) {
      console.error('Failed to fetch hero image from Cosmic:', err);
    }

  try {
    // Fetch papers
    const { objects } = await cosmic.objects.find({
      type: 'papers',
      sort: '-created_at'
    });
    papers = objects as Paper[];
  } catch (error) {
    console.error('Failed to fetch papers from Cosmic:', error);
    // Fallback to placeholder papers
    papers = [
      {
        id: '1',
        title: 'Paper Title 1',
        slug: 'paper-1',
        metadata: { abstract: 'Brief abstract of the paper...' }
      },
      {
        id: '2',
        title: 'Paper Title 2',
        slug: 'paper-2',
        metadata: { abstract: 'Brief abstract of the paper...' }
      },
      {
        id: '3',
        title: 'Paper Title 3',
        slug: 'paper-3',
        metadata: { abstract: 'Brief abstract of the paper...' }
      }
    ];
  }

  return (
    <div className="font-serif min-h-screen">

      {/* Hero Section - Image Bucket */}
      <section className="relative h-96 flex items-center justify-center">
        <div className="text-center bg-white bg-opacity-80 p-6 rounded-lg relative z-10">
          <h1 className="text-4xl font-bold text-foreground">A Priori</h1>
          <p className="text-lg text-foreground">Brown University's Undergraduate Philosophy Journal</p>
        </div>
        {/* Hero image */}
        <div className="absolute inset-0" style={{ backgroundImage: heroImage ? `url(${heroImage})` : 'linear-gradient(to right, #FAF0E6, #FFF8DC)', backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.5 }}></div>
      </section>

      {/* Latest Papers Section - Latest Papers Bucket */}
      <section className="py-16 px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-semibold mb-8 text-center">Latest Papers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {papers.map((paper) => (
              <div key={paper.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                {paper.metadata?.image?.url && (
                  <img 
                    src={paper.metadata.image.url} 
                    alt={paper.title}
                    className="w-full h-48 object-cover"
                  />
                )}
                <div className="p-6">
                  <h3 className="text-xl font-medium mb-2">{paper.title}</h3>
                  {paper.metadata?.abstract && (
                    <p className="text-gray-600 mb-4">{paper.metadata.abstract}</p>
                  )}
                  <a href={`/papers/${paper.slug}`} className="text-brown-600 hover:underline">Read More</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
