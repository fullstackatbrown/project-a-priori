"use client";
import cosmic from '@/cosmic/client';
import React from 'react';

// We want to search journal publication date, topics, and authors


async function fetchVolumes() {
  try {
    const { objects } = await cosmic.objects
      .find({ type: "Journals" })
      .props("slug,title,metadata") 
      .depth(1)
      .sort("metadata.date");

    return (objects || []).map((obj: any) => ({
      title: obj.title,
      slug: obj.slug,
      volumeNumber: obj.metadata?.volume,
      date: obj.metadata?.date,
      pdf: obj.metadata?.pdf,
    }));
  } catch (error) {
    console.error("Error fetching volumes:", error);
    return [];
  }
}


function getMostRecentVolume(volumes: any[] = []) {
  if (volumes.length === 0) return null; // handle empty array safely

  return volumes.reduce((latest, current) => {
    const latestDate = new Date(latest.date);
    const currentDate = new Date(current.date);
    return currentDate > latestDate ? current : latest;
  });
}

export default function Journals() {
  const [volumes, setVolumes] = React.useState<any[]>([]);
  const mostRecentVolume = getMostRecentVolume();

  React.useEffect(() => {
    fetchVolumes().then(setVolumes);
  }, []);
  return (
    <main className="font-serif min-h-screen bg-white text-gray-900 p-8">
      <div className="max-w-4xl mx-auto space-y-10">
        {/* Header */}
        <header className="flex items-center">
          <div className="flex flex-row gap-3">
            <div>
              <h1 className="text-4xl font-bold mb-2">A Priori — Journals</h1>
              <p className="text-gray-600"> Explore current and past issues of 
                A Priori.</p>
            </div>
          </div>
        </header>

        {/* Featured Edition (placeholder) */}
        {/* Using the most recent volume as featured edition */}
        <section className="bg-gray-100 rounded-xl p-6 shadow">
          <h2 className="text-2xl font-semibold mb-2">Featured Edition</h2>
          <p className="text-sm text-gray-600 mb-4">
            Details about the newest issue will appear here.
            {mostRecentVolume && (
              <span>
                <br />
                <strong>Volume:</strong> {mostRecentVolume.volumeNumber}
                <br />
                <strong>Publication Date:</strong> {mostRecentVolume.date}
              </span>
            )}
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => {
                if (mostRecentVolume?.pdf) {
                  window.open(mostRecentVolume.pdf, '_blank');
                }
              }}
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
              {volumes && (
                volumes.map((volume) => (
                  <div key={volume.slug} className="mb-2">
                    <h3 className="font-semibold">{volume.title}</h3>
                    <p>Volume: {volume.volumeNumber}</p>
                    <p>Date: {volume.date}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
