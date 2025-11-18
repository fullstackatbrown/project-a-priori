"use client";

import React, { useState } from "react";

interface Article {
  title: string;
  metadata?: { starting_page?: number; ending_page?: number };
  starting_page?: number;
  ending_page?: number;
}

interface Volume {
  slug: string;
  title: string;
  metadata: {
    volume?: number;
    publication_year?: string;
    pdf?: { url: string };
    cover?: { url: string };
    table_of_contents?: Article[];
  };
}

interface Props {
  volumes: Volume[];
}

export default function JournalsHomePage({ volumes }: Props) {
  const [selectedVolume, setSelectedVolume] = useState<Volume | null>(null);

  const sorted = [...volumes].sort(
    (a, b) =>
      parseInt(b.metadata.publication_year || "0") -
      parseInt(a.metadata.publication_year || "0")
  );

  const latest = sorted[0];

  // Auto-open latest volume on load
  React.useEffect(() => {
    if (!selectedVolume && latest) setSelectedVolume(latest);
  }, [latest, selectedVolume]);

  return (
    <div className="min-h-screen px-6 py-24 max-w-7xl mx-auto">
      <h1 className="text-center text-6xl font-serif mb-20 tracking-tight">
        Volumes
      </h1>

      {/* Volume List */}
      <div className="space-y-10 mb-20">
        {sorted.map((volume) => (
          <VolumeRow
            key={volume.slug}
            volume={volume}
            isLatest={volume === latest}
            isSelected={volume === selectedVolume}
            onClick={() => setSelectedVolume(volume)}
          />
        ))}
      </div>

      {/* Full Volume View – appears when one is clicked */}
      {selectedVolume && <FullVolumeView volume={selectedVolume} />}
    </div>
  );
}

// Horizontal row (click to open)
function VolumeRow({
  volume,
  isLatest,
  isSelected,
  onClick,
}: {
  volume: Volume;
  isLatest: boolean;
  isSelected: boolean;
  onClick: () => void;
}) {
  const coverUrl = volume.metadata.cover?.url;

  return (
    <button
      onClick={onClick}
      className={`w-full text-left group block transition-all ${
        isSelected ? "opacity-60" : ""
      }`}
    >
      <div className="flex items-center gap-8 py-8 border-b border-[var(--divider)] hover:bg-[#f6d0c9]/20">
        <div className="flex-shrink-0">
          {coverUrl ? (
            <img
              src={coverUrl}
              alt=""
              width={isLatest ? 120 : 90}
              height={isLatest ? 160 : 120}
              className="rounded shadow-md border border-[var(--divider)] group-hover:border-[var(--primary-bright)] transition object-cover"
            />
          ) : (
            <div className="bg-gray-200 border-2 border-dashed rounded w-24 h-32" />
          )}
        </div>

        <div className="flex-1">
          {isLatest && (
            <p className="text-2xl font-medium mb-3 text-[var(--secondary)]">Latest Volume</p>
          )}
          <h3 className="text-3xl font-serif group-hover:text-[var(--primary-bright)] transition">
            Volume {volume.metadata.volume}
          </h3>
          <p className="text-lg text-[var(--secondary)] mt-1">
            The {volume.metadata.volume}th Editorial Board
          </p>
          <p className="text-sm opacity-80">({volume.metadata.publication_year})</p>
        </div>

        <div className="flex-shrink-0">
          <span className="inline-block px-6 py-2.5 bg-[var(--primary-bright)] text-white font-medium hover:bg-red-600 transition">
            {isSelected ? "Open" : "View"}
          </span>
        </div>
      </div>
    </button>
  );
}

// Full detailed view — 100% matches your screenshot
function FullVolumeView({ volume }: { volume: Volume }) {
  const toc = volume.metadata.table_of_contents || [];
  const pdfUrl = volume.metadata.pdf?.url;

  return (
    <div className="bg-white border border-[var(--divider)] rounded-lg p-10 -mx-6 md:mx-0">
      <div className="mb-8">
        <h1 className="text-5xl font-serif mb-2">Volume {volume.metadata.volume}</h1>
        <p className="text-lg text-[var(--secondary)]">
          A PRIORI: BROWN UNIVERSITY UNDERGRADUATE JOURNAL OF PHILOSOPHY
        </p>
        <p className="text-lg">The {volume.metadata.volume}th Editorial Board</p>
        <p className="text-sm opacity-80">({volume.metadata.publication_year})</p>

        <div className="mt-6 flex items-center gap-6">
          {pdfUrl && (
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[var(--primary-bright)] text-white px-8 py-3 font-medium hover:bg-red-600 transition"
            >
              Download
            </a>
          )}
        </div>
      </div>

      <hr className="border-[var(--divider)] mb-10" />

      <div className="grid md:grid-cols-2 gap-16">
        {/* Table of Contents */}
        <div>
          <h2 className="text-2xl font-serif mb-6">Table of Contents</h2>
          <ul className="space-y-4 text-sm leading-relaxed">
            {toc.map((a, i) => {
              const start = a.metadata?.starting_page ?? a.starting_page;
              const end = a.metadata?.ending_page ?? a.ending_page;
              return (
                <li key={i}>
                  {a.title}
                  {start && end && (
                    <span className="text-[var(--secondary)]">
                      {" "} (pp. {start}–{end})
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {/* PDF Embed */}
        <div className="bg-gray-200 border-2 border-dashed rounded-xl flex items-center justify-center min-h-96">
          {pdfUrl ? (
            <iframe
              src={pdfUrl}
              width="100%"
              height="800"
              className="rounded-lg"
              title={`Volume ${volume.metadata.volume}`}
            />
          ) : (
            <div className="text-center text-gray-600">
              <p className="text-5xl font-bold mb-4">PDF EMBED</p>
              <p>PDF will appear here</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}