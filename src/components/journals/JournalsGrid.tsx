"use client";

import React, { useState } from "react";

export interface JournalArticle {
  slug?: string; 
  title: string; 
  metadata: {
    starting_page: number; 
    ending_page: number; 
    author: string; 
  }
}

export interface Volume {
  slug: string;
  title: string;
  metadata: {
    volume?: number;
    publication_year?: string;
    table_of_contents: JournalArticle[];
    description?: string; 
    pdf?: {
      url?: string;
    };
  };
}

interface JournalsGridProps {
  volumes: Volume[];
}

export default function JournalsHomePage({ volumes }: JournalsGridProps) {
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
      <header className="flex-col items-start gap-2 text-center">
        <h1 className="text-5xl font-bold">Journals</h1>
        <p className="text-gray-600 text-lg">
          Explore current and past issues.
        </p>
      </header>

      { volumes.length === 0 && 
        <p className="text-gray-500">No journal volumes found.</p>
      }

      <VolumesGrid volumes={volumes}/>

    </div>
  );
}

function VolumesGrid({ volumes }: JournalsGridProps) {
  const sortedVolumes = [...volumes].sort((a, b) => {
    const yearA =  a.metadata.publication_year || 0;
    const yearB =  b.metadata.publication_year || 0;
    return yearB - yearA;
  });

  const mostRecentVolume = sortedVolumes[0];
  const pastVolumes = sortedVolumes.slice(1);

  if (volumes.length === 0) {
    return <p className="text-gray-500">No journal volumes found.</p>
  }

  return (
    <div className="max-w-5xl mx-auto space-y-12">
      {/* Featured Edition */}
      {mostRecentVolume && (
        <section className="bg-primary-light rounded-2xl p-8 shadow-xl">
          <h2 className="text-3xl font-semibold mb-4">
            Featured Edition: {mostRecentVolume.title}
          </h2>
          <p className="text-gray-700 mb-4">
            <strong>Publication Year:</strong> {mostRecentVolume.metadata.publication_year || "N/A"}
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
            {pastVolumes.map((volume) => <VolumeCell key={volume.slug} {...volume}/>)}
          </div>
        </section>
      )}
    </div>
  );
}

function VolumeCell(volume: Volume) {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  return(
    <div
      key={volume.slug}
      className="border rounded-xl p-4 hover:shadow-md transition-shadow text-gray-700"
      onClick={toggleExpand}
    >
      <h3 className="text-xl mb-1">
        <strong>{volume.title}</strong>
        &nbsp; ({volume.metadata.publication_year})
      </h3>

      {isExpanded && (
        <div>
          <p>
            <strong>Authors: </strong> 
            {volume.metadata.table_of_contents != null && 
              getAuthors(volume)}
          </p>
          <p>{volume.metadata.description}</p>
        </div>
      )}

      {volume.metadata.pdf?.url && (
        <button
          onClick={() => window.open(volume.metadata.pdf.url, "_blank")}
          className="mt-2 px-3 py-1 bg-black text-white rounded-md text-xs hover:bg-gray-800 transition-colors"
        >
          Read Here
        </button>
      )}
    </div>
  )
}

function getAuthors(volume: Volume) {
  let authorList = ""; 
  let toc = volume.metadata.table_of_contents || [];

  if (toc.length === 0) return "No Information About Authors Available"

  for (let i = 0; i < toc.length; i++) {
    /* I'm not sure how to extract the author name given the cosmic ID. I 
    was trying to do something along the lines of: 

    const authorId = toc[i]?.metadata?.author;
    const author = await cosmic.objects.findOne({ id: authorId });
    const authorName = author.metadata.name;

    but that throws an error because that requires getAuthors to be an async
    function, and we can't call an async function from Volume Cell
    */ 

    if (i === toc.length - 1)
      authorList += "and " + (toc[i]?.metadata?.author || "Unknown Author")
    else
      authorList += (toc[i]?.metadata?.author || "Unknown Author") + ", "
  }

  return authorList;
}