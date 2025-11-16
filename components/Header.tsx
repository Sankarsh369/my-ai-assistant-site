'use client';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white shadow-md py-4">
      <nav className="max-w-7xl mx-auto px-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-primary">AI Assistant</Link>
        <ul className="flex space-x-6">
          <li><Link href="/features" className="text-secondary hover:text-primary">Features</Link></li>
          <li><Link href="/pricing" className="text-secondary hover:text-primary">Pricing</Link></li>
          <li><Link href="/about" className="text-secondary hover:text-primary">About</Link></li>
          <li><Link href="/contact" className="text-secondary hover:text-primary">Contact</Link></li>
        </ul>
      </nav>
    </header>
  );
}