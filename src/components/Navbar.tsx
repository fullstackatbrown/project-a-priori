"use client";
import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm px-6 py-6 border-b border-gray-200">
      <div className="text-center">
        <Link
          href="/"
          className="block text-4xl font-serif tracking-wide text-gray-900 hover:text-gray-700 transition duration-300"
        >
          A PRIORI
        </Link>
        <p className="text-base text-gray-600 mt-1">Undergraduate Philosophy Journal</p>

        <div className="hidden md:flex justify-center mt-4 space-x-8 text-lg font-light text-gray-700">
          <Link href="/about" className="hover:text-gray-700 transition duration-300">About</Link>
          <Link href="/journals" className="hover:text-gray-700 transition duration-300">Journals</Link>
          <Link href="/submission" className="hover:text-gray-700 transition duration-300">Submit</Link>
          <Link href="/papers" className="hover:text-gray-700 transition duration-300">Papers</Link>
          <Link href="/staff" className="hover:text-gray-700 transition duration-300">Staff</Link>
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
              <Link href="/journals" className="hover:text-gray-700 transition duration-300">Journals</Link>
              <Link href="/papers" className="hover:text-gray-700 transition duration-300">Papers</Link>
              <Link href="/about" className="hover:text-gray-700 transition duration-300">About</Link>
              <Link href="/staff" className="hover:text-gray-700 transition duration-300">Staff</Link>
              <Link href="/submission" className="hover:text-gray-700 transition duration-300">Submission</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
