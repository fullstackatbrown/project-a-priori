"use client";

import React from "react";

interface Volume {
  slug: string;
  title: string;
  metadata: {
    volume?: number;
    publication_date?: string;
    pdf?: {
      url?: string;
    };
  };
}

interface JournalsGridProps {
  volumes: Volume[];
}

export default function JournalsGrid({ volumes }: JournalsGridProps) {
  if (volumes.length === 0) {
    return <p className="text-gray-500">No journal volumes found.</p>;
  }

  // Sort volumes by publication_date descending
  const sortedVolumes = [...volumes].sort((a, b) => {
    const yearA =  a.metadata.publication_year || 0;
    const yearB =  b.metadata.publication_year || 0;
    return yearB - yearA;
  });

  const mostRecentVolume = sortedVolumes[0];
  const pastVolumes = sortedVolumes.slice(1);

  return (
    <div className="max-w-5xl mx-auto space-y-12">
      {/* Header */}
      <header className="flex flex-col items-start gap-2">
        <h1 className="text-5xl font-bold">A Priori — Journals</h1>
        <p className="text-gray-600 text-lg">
          Explore current and past issues of A Priori.
        </p>
      </header>

      {/* Featured Edition */}
      {mostRecentVolume && (
        <section className="bg-gradient-to-r from-gray-100 to-gray-200 rounded-2xl p-8 shadow-xl">
          <h2 className="text-3xl font-semibold mb-4">Featured Edition</h2>
          <h3 className="text-xl font-bold mb-2">{mostRecentVolume.title}</h3>
          <p className="text-gray-700 mb-4">
            <strong>Volume:</strong> {mostRecentVolume.metadata.volume || "N/A"}
            <br />
            <strong>Publication Date:</strong> {mostRecentVolume.metadata.publication_year || "N/A"}
          </p>
          {mostRecentVolume.metadata.pdf?.url && (
            <button
              onClick={() => window.open(mostRecentVolume.metadata.pdf.url, "_blank")}
              className="px-5 py-3 bg-black text-white rounded-lg font-medium hover:bg-gray-800 transition-colors"
            >
              Read Edition
            </button>
          )}
        </section>
      )}

      {/* Past Editions */}
      {pastVolumes.length > 0 && (
        <section>
          <h2 className="text-2xl font-semibold mb-4">Past Editions</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {pastVolumes.map((volume) => (
              <div
                key={volume.slug}
                className="border rounded-xl p-4 hover:shadow-md transition-shadow text-gray-700"
              >
                <h3 className="font-semibold mb-1">{volume.title}</h3>
                <p className="text-sm">
                  <strong>Volume:</strong> {volume.metadata.volume || "N/A"}
                </p>
                <p className="text-sm">
                  <strong>Publication Year:</strong> {volume.metadata.publication_year || "N/A"}
                </p>
                {volume.metadata.pdf?.url && (
                  <button
                    onClick={() => window.open(volume.metadata.pdf.url, "_blank")}
                    className="mt-2 px-3 py-1 bg-black text-white rounded-md text-xs hover:bg-gray-800 transition-colors"
                  >
                    Read
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
