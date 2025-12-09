"use client";

import React from "react";

export interface Volume {
  slug: string;
  title: string;
  metadata: {
    volume?: number;
    publication_year?: string;
    pdf?: { url: string };
    cover?: { url: string };
    table_of_contents: JournalArticle[];
  };
}

export interface JournalArticle {
  title: string;
  metadata: {
    starting_page: number;
    ending_page: number;
    author: string;
    journal: Volume; 
  };
}

interface Props {
  volumes: Volume[];
}

export default function JournalsHomePage({ volumes }: Props) {
  const sorted = [...volumes].sort(
    (a, b) =>
      parseInt(b.metadata.publication_year || "0") -
      parseInt(a.metadata.publication_year || "0")
  );

  const latest = sorted[0];
  const past = sorted.slice(1);

  return (
    <div className="min-h-screen px-6 py-10 max-w-5xl mx-auto">
      <h1 className="text-center text-6xl font-serif mb-10 tracking-tight">
        Volumes
      </h1>

      <h2 className="text-4xl font-serif mb-5">Latest Volume</h2>

      {/* Latest Volume */}
      {latest && <VolumeRow volume={latest} isLatest />}


      {/* Past Volumes */}
      {past.length > 0 && (
        <section className="mt-20">
          <h2 className="text-4xl font-serif mb-5">Past Volumes</h2>
          <div className="space-y-10">
            {past.map((v) => (
              <VolumeRow key={v.slug} volume={v} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function VolumeRow({ volume, isLatest = false }: { volume: Volume; isLatest?: boolean }) {
  const pdfUrl = volume.metadata.pdf?.url;
  const coverUrl = volume.metadata.cover?.url;

  if (!pdfUrl) return null;

  return (
    <a
      href={`/journals/${volume.slug}`}
      target="_blank"
      rel="noopener noreferrer"
      className="group block"
    >
      <div className="flex items-center gap-8 px-4 py-8 border-b hover:bg-[var(--primary-light)]/30 transition">
        {/* Cover */}
        <div className="flex-shrink-0">
          {isLatest && coverUrl && (
            <img
              src={coverUrl}
              alt={`Volume ${volume.metadata.volume} cover`}
              width={isLatest ? 120 : 90}
              height={isLatest ? 160 : 120}
              className="rounded shadow-md border border-[var(--divider)] object-cover group-hover:border-[var(--primary-bright)] transition"
            />
          ) }
        </div>

        {/* Text */}
        <div className="flex-1">

          <h2 className="text-3xl font-serif font-bold group-hover:text-[var(--primary-bright)] transition">
            Volume {volume.metadata.volume}
          </h2>
          <p className="text-lg text-[var(--secondary)] mt-1">
            The {volume.metadata.volume}th Editorial Board
          </p>
          <p className="text-sm opacity-80">({volume.metadata.publication_year})</p>

          <p className="text-sm font-mono text-[var(--foreground)]/70 mt-3 flex items-center gap-1">
            https://www.brownapriori.org/journals/{volume.slug}
            <span className="text-xs opacity-60">Link</span>
          </p>
        </div>

        {/* Red button */}
        <div className="flex-shrink-0">
          <span className="font-sans inline-block px-6 py-2.5 bg-[var(--primary-bright)] text-white font-medium hover:bg-red-600 transition">
            Read more
          </span>
        </div>
      </div>
    </a>
  );
}