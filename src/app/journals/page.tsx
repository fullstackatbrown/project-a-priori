"use client"; 
import cosmic from '@/cosmic/client';
import Journal from "../../components/Journal"; 
import { JournalTopic } from '../../components/Journal';

// sample file for now 
const sampleJournals = [{
  year: 2024, 
  title: "Sample Title",
  topics: [JournalTopic.Epistemology, JournalTopic.Logic, JournalTopic.Ethics],
  authors: ["John Doe", "Jane Doe"], 
  description: "Sample Description",
  filepath: "../../../public/journals/blank.pdf", 
  featured: false,
  expanded: true 
}]; 

// We want to search journal publication date, topics, and authors

export default function Journals() {
  return (
    <main className="font-serif min-h-screen bg-white text-gray-900 p-8">
      <div className="max-w-4xl mx-auto space-y-10">
        {/* Header */}
        <header className="text-center">
          <div>
            <h1 className="text-4xl font-bold mb-2">A Priori — Journals</h1>
            <p className="text-gray-600"> Explore current and past issues of 
              A Priori.</p>
          </div>
        </header>

        <div className="flex items-center w-3/4 h-fit 
              border-1 border-gray-300 bg-gray-300 rounded-md">
              <svg
                className="w-6 bg-gray-300 h-full" 
                fill = "none"
                stroke = "#6e6e6eff"
                strokeWidth="32"
                viewBox="0 0 512 512">
                <path d="M221.09,64A157.09,157.09,0,1,0,378.18,221.09,157.1,157.1,0,0,0,221.09,64Z"/>
                <line x1="338.29" y1="338.29" x2="448" y2="448"></line>
              </svg>
              <input 
                className="w-full p-1 bg-white rounded-tr-md rounded-br-md"
                type="text"
                placeholder="Search by publication date, topic, authors and more..."
                id="query"
              />
            </div>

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
          <div className="columns-1">
            {sampleJournals.map((journal) => (
              <Journal
                year={journal.year}
                title={journal.title}
                authors={journal.authors}
                description={journal.description}
                filepath={journal.filepath}
                featured={journal.featured}
                expanded={journal.expanded}
                topics={journal.topics}
              />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
