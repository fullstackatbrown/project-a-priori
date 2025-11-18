"use client";

import React, { useState } from "react";
import "../../app/globals.css";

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
    <div style={{ backgroundColor: 'var(--background)', minHeight: '100vh' }}>

      {/* Main Content */}
      <main style={{ maxWidth: '900px', margin: '0 auto', padding: '60px 20px' }}>
        <h2 style={{
          fontSize: '3rem',
          fontWeight: '400',
          textAlign: 'center',
          marginBottom: '60px',
          color: 'var(--foreground)'
        }}>
          Volumes
        </h2>

        { volumes.length === 0 && 
          <p style={{ textAlign: 'center', color: '#666' }}>No journal volumes found.</p>
        }

        <VolumesGrid volumes={volumes}/>
      </main>
    </div>
  );
}

function VolumesGrid({ volumes }: JournalsGridProps) {
  const sortedVolumes = [...volumes].sort((a, b) => {
    const yearA = parseInt(a.metadata.publication_year || "0", 10);
    const yearB = parseInt(b.metadata.publication_year || "0", 10);
    return yearB - yearA;
  });

  const mostRecentVolume = sortedVolumes[0];
  const pastVolumes = sortedVolumes.slice(1);

  if (volumes.length === 0) {
    return null;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '60px' }}>
      {/* Latest Volume */}
      {mostRecentVolume && (
        <section>
          <h3 style={{
            fontSize: '1.8rem',
            fontWeight: '400',
            marginBottom: '30px',
            color: 'var(--foreground)'
          }}>
            Latest Volume
          </h3>
          <div style={{
            display: 'flex',
            gap: '30px',
            alignItems: 'flex-start'
          }}>
            <div style={{
              width: '200px',
              height: '280px',
              backgroundColor: '#E8E4DF',
              flexShrink: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.9rem',
              color: '#999'
            }}>
              Cover Image
            </div>
            <div style={{ flex: 1 }}>
              <h4 style={{
                fontSize: '1.5rem',
                fontWeight: '600',
                marginBottom: '8px',
                color: 'var(--foreground)'
              }}>
                {mostRecentVolume.title}
              </h4>
              <p style={{
                fontSize: '0.95rem',
                color: '#666',
                marginBottom: '8px'
              }}>
                {mostRecentVolume.metadata.description}
              </p>
              <p style={{
                fontSize: '0.95rem',
                color: '#666',
                marginBottom: '20px'
              }}>
                ({mostRecentVolume.metadata.publication_year})
              </p>
              <p style={{
                fontSize: '0.9rem',
                color: '#888',
                marginBottom: '20px'
              }}>
                {mostRecentVolume.metadata.pdf?.url}
              </p>
              {mostRecentVolume.metadata.pdf?.url && (
                <button
                  onClick={() => window.open(mostRecentVolume.metadata.pdf.url, "_blank")}
                  style={{
                    backgroundColor: 'var(--primary-bright)',
                    color: 'white',
                    border: 'none',
                    padding: '10px 24px',
                    fontSize: '0.9rem',
                    fontWeight: '500',
                    cursor: 'pointer',
                    borderRadius: '4px'
                  }}
                >
                  Read more →
                </button>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Past Volumes */}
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