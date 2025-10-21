import cosmic from '../cosmic/client';

interface Article {
  id: string;
  title: string;
  slug: string;
  metadata?: {
    synopsis?: string;
  };
}

export default async function Home() {
  let articles: Article[] = [];

  try {
    // Fetch latest 3 articles
    const { objects } = await cosmic.objects.find({
      type: 'Articles',
      limit: 3,
      sort: '-created_at' // Assuming created_at is available
    });
    articles = objects as Article[];
  } catch (error) {
    console.error('Failed to fetch articles from Cosmic:', error);
    // Fallback to placeholder articles
    articles = [
      {
        id: '1',
        title: 'Article Title 1',
        slug: 'article-1',
        metadata: { synopsis: 'Brief synopsis of the article...' }
      },
      {
        id: '2',
        title: 'Article Title 2',
        slug: 'article-2',
        metadata: { synopsis: 'Brief synopsis of the article...' }
      },
      {
        id: '3',
        title: 'Article Title 3',
        slug: 'article-3',
        metadata: { synopsis: 'Brief synopsis of the article...' }
      }
    ];
  }

  return (
    <div className="font-serif min-h-screen">
      {/* Hero Section - Image Bucket */}
      <section className="relative h-96 bg-gray-200 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800">A Priori</h1>
          <p className="text-lg text-gray-600">Brown University's Undergraduate Philosophy Journal</p>
        </div>
        {/* Placeholder for hero image */}
        <div className="absolute inset-0 bg-gradient-to-r from-brown-500 to-red-500 opacity-20"></div>
      </section>

      {/* Welcome Text Section - Text Bucket */}
            {/* Latest Articles Section - Latest Articles Bucket */}
      <section className="py-16 px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-semibold mb-8 text-center">Latest Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {articles.map((article) => (
              <div key={article.id} className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-medium mb-2">{article.title}</h3>
                <p className="text-gray-600 mb-4">{article.metadata?.synopsis || 'Synopsis not available'}</p>
                <a href={`/papers/${article.slug}`} className="text-brown-600 hover:underline">Read More</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <section className="py-16 px-8 bg-gray-100 border-t border-gray-300">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-8">A Priori</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="/contact"
              className="bg-blue-600 text-gray-800 px-8 py-3 rounded-lg hover:bg-blue-700 transition duration-300 font-semibold"
            >
              Contact
            </a>
            <a
              href="/submission"
              className="bg-blue-600 text-gray-800 px-8 py-3 rounded-lg hover:bg-blue-700 transition duration-300 font-semibold"
            >
              Submissions
            </a>
            <a
              href="/join"
              className="bg-blue-600 text-gray-800 px-8 py-3 rounded-lg hover:bg-blue-700 transition duration-300 font-semibold"
            >
              Join Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
