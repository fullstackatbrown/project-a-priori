"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentDate, setCurrentDate] = useState("");

  // Format: Month Day, Year

  useEffect(() => {
    const now = new Date();
    const formattedDate = now.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
    setCurrentDate(formattedDate);
  }, []);

  const colors = [
    { name: "Background", class: "bg-background" },
    { name: "Foreground", class: "bg-foreground" },
    { name: "Divider", class: "bg-divider" },
    { name: "Primary Bright", class: "bg-primary-bright" },
    { name: "Primary Mid", class: "bg-primary-mid" },
    { name: "Primary Light", class: "bg-primary-light" },
    { name: "Secondary", class: "bg-secondary" },
  ];

  return (
    <nav className="mx-10 py-3 pt-5 text-center border-b border-divider">
      <div className="font-sans md:flex justify-end mr-4">{currentDate}</div>
      <div>
        <Link
          href="/"
          className="border-b border-t py-4 border-divider block font-serif tracking-wide text-foreground hover:text-orange-900 transition duration-300"
        >
          <h1 className="text-6xl">A Priori</h1>
          <p className="text-md">Brown University Undergraduate Journal of Philosophy</p>
        </Link>
      </div>

      <div className="hidden md:flex justify-center mt-2 space-x-11 text-lg font-light text-foreground">
        <Link href="/" className="hover:text-gray-700 transition duration-300">HOME</Link>
        <Link href="/journals" className="hover:text-gray-700 transition duration-300">VOLUMES</Link>
        <Link href="/papers" className="hover:text-gray-700 transition duration-300">PAPERS</Link>
        <Link href="/about" className="hover:text-gray-700 transition duration-300">ABOUT</Link>
        <Link href="/staff" className="hover:text-gray-700 transition duration-300">STAFF</Link>
        <Link href="/submission" className="hover:text-gray-700 transition duration-300">SUBMIT</Link>
      </div>

      <div className="md:hidden mt-4">
        <button
          className="text-gray-700 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <svg
            className="h-6 w-6 mx-auto"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>

        {isOpen && (
          <div className="mt-3 flex flex-col space-y-2 text-base text-gray-700">
            <Link href="/" className="hover:text-gray-700 transition duration-300">Home</Link>
            <Link href="/journals" className="hover:text-gray-700 transition duration-300">Journals</Link>
            <Link href="/papers" className="hover:text-gray-700 transition duration-300">Papers</Link>
            <Link href="/about" className="hover:text-gray-700 transition duration-300">About</Link>
            <Link href="/staff" className="hover:text-gray-700 transition duration-300">Staff</Link>
            <Link href="/submission" className="hover:text-gray-700 transition duration-300">Submission</Link>
          </div>
        )}
      </div>

      {/* Remove later */}

      {/*<div className="p-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
      {colors.map((color) => (
        <div
          key={color.name}
          className="rounded-2xl overflow-hidden border shadow-sm"
        >
          <div className={`h-24 ${color.class}`} />
          <div className="p-3 text-center text-sm">
            <p className="font-medium">{color.name}</p>
            <p className="text-xs text-gray-500">{color.class}</p>
          </div>
        </div>
      ))}
    </div>*/}
    </nav>
  );
}
