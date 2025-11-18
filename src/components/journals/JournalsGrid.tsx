"use client";

import React, { useState } from "react";
import "../../app/globals.css";

interface JournalArticle {
  slug?: string; 
  title?: string; 
  metadata: {
    starting_page?: number; 
    ending_page?: number; 
    author?: string; 
  }
}

interface Volume {
  slug: string;
  title: string;
  metadata: {
    volume?: number;
    publication_year?: string;
    table_of_contents?: JournalArticle[];
    description?: string; 
    pdf?: {
      url?: string;
    };
  };
}

interface JournalsGridProps {
  volumes: Volume[];
}

export default function JournalsGrid({ volumes }: JournalsGridProps) {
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
          <h3 style={{
            fontSize: '1.8rem',
            fontWeight: '400',
            marginBottom: '30px',
            color: 'var(--foreground)'
          }}>
            Past Volumes
          </h3>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '30px'
          }}>
            {pastVolumes.map((volume) => <VolumeCell key={volume.slug} {...volume}/>)}
          </div>
        </section>
      )}
    </div>
  );
}

function VolumeCell(volume: Volume) {
  return(
    <div style={{
      display: 'flex',
      gap: '30px',
      alignItems: 'flex-start'
    }}>
      <div style={{
        width: '120px',
        height: '168px',
        backgroundColor: '#E8E4DF',
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '0.8rem',
        color: '#999'
      }}>
        Cover
      </div>
      <div style={{ flex: 1 }}>
        <h4 style={{
          fontSize: '1.3rem',
          fontWeight: '600',
          marginBottom: '6px',
          color: 'var(--foreground)'
        }}>
          {volume.title}
        </h4>
        <p style={{
          fontSize: '0.9rem',
          color: '#666',
          marginBottom: '6px'
        }}>
          {volume.metadata.description}
        </p>
        <p style={{
          fontSize: '0.9rem',
          color: '#666',
          marginBottom: '16px'
        }}>
          ({volume.metadata.publication_year})
        </p>
        <p style={{
          fontSize: '0.85rem',
          color: '#888',
          marginBottom: '16px'
        }}>
          {volume.metadata.pdf?.url}
        </p>
        {volume.metadata.pdf?.url && (
          <button
            onClick={() => window.open(volume.metadata.pdf.url, "_blank")}
            style={{
              backgroundColor: 'var(--primary-bright)',
              color: 'white',
              border: 'none',
              padding: '8px 20px',
              fontSize: '0.85rem',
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
  )
}

function getAuthors(volume: Volume) {
  const toc = volume.metadata.table_of_contents;
  
  if (!toc || toc.length === 0) {
    return " N/A";
  }

  let authorList = " "; 

  for (let i = 0; i < toc.length; i++) {
    if (i === toc.length - 1) {
      authorList += "and " + toc[i].metadata.author;
    } else {
      authorList += toc[i].metadata.author + ", ";
    }
  }

  return authorList;
}