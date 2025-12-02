"use client";
import Link from 'next/link';

export default function Footer() {
  return (<section className="py-16 px-8 bg-[var(--color-secondary)] border-t border-[var(--color-divider)] font-serif">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-4 text-[var(--color-background)]">About</h3>
              <ul className="space-y-2">
                <li><Link href="/about" className="text-[var(--color-background)] hover:text-[var(--color-primary-light)]">About us</Link></li>
                {/* Link needed here */}
                <li><a href="#" className="text-[var(--color-background)] hover:text-[var(--color-primary-light)]">Publication schedule</a></li>
                {/* Link needed here */}
                <li><Link href="/journals" className="text-[var(--color-background)] hover:text-[var(--color-primary-light)]">Past journals</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4 text-[var(--color-background)]">Contact</h3>
              <ul className="space-y-2">
                {/* Link needed here */}
                <li><a href="#" className="text-[var(--color-background)] hover:text-[var(--color-primary-light)]">Contact us</a></li>
                <li><Link href="/submission" className="text-[var(--color-background)] hover:text-[var(--color-primary-light)]">Submit your entries!</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4 text-[var(--color-background)]">Follow Us</h3>
              <ul className="space-y-2">
                <li><a href="https://www.instagram.com/aprioriatbrown/" target="_blank" rel="noopener noreferrer" className="text-[var(--color-background)] hover:text-[var(--color-primary-light)]">Instagram</a></li>
                {/* Link needed here */}
                <li><a href="#" className="text-[var(--color-background)] hover:text-[var(--color-primary-light)]">Join the mail list!</a></li>
              </ul>
            </div>
          </div>
        </div>
      </section>);
}