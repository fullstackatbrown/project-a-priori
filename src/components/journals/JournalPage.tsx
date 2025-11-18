"use client";

import { Volume } from "./JournalsGrid";
import Link from "next/link";

export default function JournalPage(volume: Volume) {
  return (
    <div className="px-20 py-10">
      <header>
        <div className="flex pb-4 items-center space-x-2 text-secondary text-sm">
          <Link href="/">A PRIORI</Link>
          <span>&gt;</span>
          <Link href="/journals">VOLUMES</Link>
        </div>

        <h1 className="text-3xl font-serif font-bold">
          Volume {volume.metadata.volume}
        </h1>
        <p className="text-sm text-secondary">
          ({volume.metadata.publication_year})
        </p>

        {volume.metadata.pdf?.url && (
          <a
            href={volume.metadata.pdf.url}
            target="_blank"
            className="inline-block text-primary-bright underline text-sm mt-2"
          >
            Download PDF
          </a>
        )}
      </header>

      <div className="flex justify-between mt-10">
        <div className="flex-1 pr-10">
          <h2 className="text-xl mb-4">Table of Contents</h2>

          <ul className="space-y-4">
            {volume.metadata.table_of_contents.map((article, i) => (
              <li key={i}>
                <p className="text-sm font-semibold">{article.title}</p>
                <p className="text-xs text-secondary">
                  (pp. {article.metadata.starting_page}–{article.metadata.ending_page})
                </p>
                <p className="text-xs text-secondary">{article.metadata.author}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="w-[40%] text-secondary text-sm">
          [PDF PREVIEW PLACEHOLDER]
        </div>
      </div>
    </div>
  );
}
