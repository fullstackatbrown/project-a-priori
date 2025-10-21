"use client"; 
import cosmic from '@/cosmic/client';

export default function Journals() {
  return (
    <main className="font-serif min-h-screen bg-white text-gray-900 p-8">
      <div className="max-w-4xl mx-auto space-y-10">
        {/* Header */}
        <header>
          <h1 className="text-4xl font-bold mb-2">A Priori — Journals</h1>
          <p className="text-gray-600">
            Explore current and past issues of A Priori.
          </p>
        </header>

        {/* Featured Edition (placeholder) */}
        <section className="bg-gray-100 rounded-xl p-6 shadow">
          <h2 className="text-2xl font-semibold mb-2">Featured Edition</h2>
          <p className="text-sm text-gray-600 mb-4">
            Details about the newest issue will appear here.
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => window.open("#", "_blank")}
              className="px-4 py-2 bg-black text-white rounded-md text-sm"
            >
              Read Edition
            </button>
          </div>
        </section>

        {/* Other Editions (placeholder) */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">Past Editions</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {/* Add editions here later */}
            <div className="border rounded-lg p-4 text-gray-500 text-sm">
              No editions available yet.
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
