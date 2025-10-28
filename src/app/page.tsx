import cosmic from '@/cosmic/client';
import ContactInfo from '@/components/about/ContactInfo';

interface Paper {
  id: string;
  title: string;
  slug: string;
  metadata?: {
    synopsis?: string;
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
      heroImage = objects[0]?.metadata?.Hero?.url || '';
    } catch (err) {
      console.error('Failed to fetch hero image from Cosmic:', err);
    }

  try {
    // Fetch papers
    const { objects } = await cosmic.objects.find({
      type: 'papers',
      sort: '-created_at' // Assuming created_at is available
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
        metadata: { synopsis: 'Brief synopsis of the paper...' }
      },
      {
        id: '2',
        title: 'Paper Title 2',
        slug: 'paper-2',
        metadata: { synopsis: 'Brief synopsis of the paper...' }
      },
      {
        id: '3',
        title: 'Paper Title 3',
        slug: 'paper-3',
        metadata: { synopsis: 'Brief synopsis of the paper...' }
      }
    ];
  }

  return (
    <div className="font-serif min-h-screen">

      {/* Hero Section - Image Bucket */}
      <section className="relative h-96 flex items-center justify-center">
        <div className="text-center bg-white bg-opacity-80 p-6 rounded-lg">
          <h1 className="text-4xl font-bold text-black" style={{ textShadow: '2px 2px 4px rgba(255, 255, 255, 0.8)' }}>A Priori</h1>
          <p className="text-lg text-black" style={{ textShadow: '1px 1px 2px rgba(255, 255, 255, 0.8)' }}>Brown University's Undergraduate Philosophy Journal</p>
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
              <div key={paper.id} className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-medium mb-2">{paper.title}</h3>
                <p className="text-gray-600 mb-4">{paper.metadata?.synopsis || 'Synopsis not available'}</p>
                <a href={`/papers/${paper.slug}`} className="text-brown-600 hover:underline">Read More</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <section className="py-16 px-8 bg-custom-brown border-t border-gray-300">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-4 text-amber-100">About</h3>
              <ul className="space-y-2">
                <li><a href="/about" className="text-amber-100 hover:text-amber-200">About us</a></li>
                <li><a href="/publication-schedule" className="text-amber-100 hover:text-amber-200">Publication schedule</a></li>
                <li><a href="/past-journals" className="text-amber-100 hover:text-amber-200">Past journals</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4 text-amber-100">Contact</h3>
              <ul className="space-y-2">
                <li><a href="/contact" className="text-amber-100 hover:text-amber-200">Contact us</a></li>
                <li><a href="mailto:info@apriori.com" className="text-amber-100 hover:text-amber-200">Submit your entries!</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4 text-amber-100">Follow Us</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-amber-100 hover:text-amber-200">Instragram</a></li>
                <li><a href="#" className="text-amber-100 hover:text-amber-200">Join the mail list!</a></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
